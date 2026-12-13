-- Delete the 39 grammar lessons the rebuilt curriculum replaced, after moving
-- what still hung off them to the lessons that replaced them.
--
-- The N5 to N1 rebuilds (191 to 213) unpublished them rather than deleting:
-- live content still pointed at them, and a grammar point's delete cascades.
-- Each successor is the one the level's spine names (curriculum/n5.md to
-- n1.md, the retired and split tables); for a lesson split in two, the half
-- whose content the moved row is about.
--
-- 1. Particle sets (one per lesson): が for desire, に for direction and the
--    two と sets move to wa-ga, ni-destination, to-and and to-together, under
--    their old ids (data/particles carries the same `id`). The へ and で-tool
--    sets merge into ni-destination and de-means, as their lessons did, as new
--    numbered questions of those sets.
-- 2. The 125 te-form conjugation drills unlock with te-form-godan, the lesson
--    after which every verb group's て is known.
-- 3. Etymology: 35 entries move to the new lessons and go back to the review
--    queue, since a reviewed claim now describes another lesson. Four are
--    left to go with their lessons because the new lesson already makes the
--    same claim (出来る "come out", 前 and 後 with tense, なくてもいい, たら
--    from たり).
-- 4. Example sentences only these lessons used, and that no particle question
--    or other prompt uses, are deleted; then the lessons, with their study
--    items, facets, prompts, formations, mistakes and relations.
--
-- No learner had a card, review, lesson view or miss on any of them; the
-- seed stops rather than delete one that has. Idempotent: a second run finds
-- nothing left to move or delete.

CREATE TEMP TABLE retired (slug text PRIMARY KEY) ON COMMIT DROP;
INSERT INTO retired VALUES
  ('agaku'), ('arimasu-imasu'), ('causative'), ('chuu'), ('counter-ji-fun'), ('de-tool'),
  ('ga-desire'), ('hajimeru-owaru'), ('he-direction'), ('kkiri'), ('koto-ga-dekiru'),
  ('mada-mou'), ('made-madeni'), ('mae-ni-ato-de'), ('muke-muki'), ('na-adj-past'), ('nado'),
  ('nakutemo-ii'), ('ni-direction'), ('ni-shiro'), ('ni-yotte'), ('nominalise'), ('potential'),
  ('question-words'), ('tame-cause'), ('tara-conditional'), ('tari-tari'), ('te-bakari-iru'),
  ('te-form'), ('te-iku-kuru'), ('te-shimau'), ('to-ittatte'), ('to-together-n5'), ('to-with'),
  ('tokoro'), ('tokoro-da'), ('tte-quote'), ('yasui-nikui'), ('yori-hoka-nai');

CREATE TEMP TABLE old_points ON COMMIT DROP AS
SELECT g.id FROM grammar_points g JOIN retired r ON r.slug = g.slug
WHERE g.language_id = 'lang-ja' AND NOT g.published;

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM study_items si
    JOIN study_item_facets f ON f.study_item_id = si.id
    WHERE si.grammar_point_id IN (SELECT id FROM old_points)
      AND (EXISTS (SELECT 1 FROM learner.srs_cards c WHERE c.facet_id = f.id)
        OR EXISTS (SELECT 1 FROM learner.srs_review_logs l WHERE l.facet_id = f.id)
        OR EXISTS (SELECT 1 FROM exercise_prompts p JOIN learner.lesson_misses m ON m.prompt_id = p.id WHERE p.facet_id = f.id))
  ) OR EXISTS (
    SELECT 1 FROM study_items si
    WHERE si.grammar_point_id IN (SELECT id FROM old_points)
      AND (EXISTS (SELECT 1 FROM learner.srs_review_logs l WHERE l.study_item_id = si.id)
        OR EXISTS (SELECT 1 FROM learner.lesson_views v WHERE v.study_item_id = si.id))
  ) THEN
    RAISE EXCEPTION '222: a learner has history on a retired grammar lesson; nothing deleted';
  END IF;
END $$;

-- 1. Particle sets.
UPDATE particle_sets ps SET grammar_point_id = g.id, updated_at = now()
FROM (VALUES
  ('pts-ja-ga-desire', 'wa-ga'),
  ('pts-ja-ni-direction', 'ni-destination'),
  ('pts-ja-to-with', 'to-and'),
  ('pts-ja-to-together-n5', 'to-together')
) AS v(set_id, slug)
JOIN grammar_points g ON g.language_id = 'lang-ja' AND g.slug = v.slug AND g.published
WHERE ps.id = v.set_id AND ps.grammar_point_id IS DISTINCT FROM g.id;

-- The ids are written out, not derived: seed:particles counts a question as
-- shipped when a seed file holds its id in quotes, and data/particles lists
-- these as questions 10 to 19 of ni-destination's set and 11 to 20 of
-- de-means's.
INSERT INTO particle_questions (id, set_id, sentence_id, blank_start, blank_end, answer, also_right, wrong, note, sort_index)
SELECT v.new_id, v.into_set, q.sentence_id, q.blank_start, q.blank_end, q.answer, q.also_right, q.wrong, q.note, v.sort_index
FROM (VALUES
  ('pts-ja-he-direction-q0', 'pts-ja-ni-direction-q10', 'pts-ja-ni-direction', 10),
  ('pts-ja-he-direction-q1', 'pts-ja-ni-direction-q11', 'pts-ja-ni-direction', 11),
  ('pts-ja-he-direction-q2', 'pts-ja-ni-direction-q12', 'pts-ja-ni-direction', 12),
  ('pts-ja-he-direction-q3', 'pts-ja-ni-direction-q13', 'pts-ja-ni-direction', 13),
  ('pts-ja-he-direction-q4', 'pts-ja-ni-direction-q14', 'pts-ja-ni-direction', 14),
  ('pts-ja-he-direction-q5', 'pts-ja-ni-direction-q15', 'pts-ja-ni-direction', 15),
  ('pts-ja-he-direction-q6', 'pts-ja-ni-direction-q16', 'pts-ja-ni-direction', 16),
  ('pts-ja-he-direction-q7', 'pts-ja-ni-direction-q17', 'pts-ja-ni-direction', 17),
  ('pts-ja-he-direction-q8', 'pts-ja-ni-direction-q18', 'pts-ja-ni-direction', 18),
  ('pts-ja-he-direction-q9', 'pts-ja-ni-direction-q19', 'pts-ja-ni-direction', 19),
  ('pts-ja-de-tool-q0', 'pts-ja-de-means-q11', 'pts-ja-de-means', 11),
  ('pts-ja-de-tool-q1', 'pts-ja-de-means-q12', 'pts-ja-de-means', 12),
  ('pts-ja-de-tool-q2', 'pts-ja-de-means-q13', 'pts-ja-de-means', 13),
  ('pts-ja-de-tool-q3', 'pts-ja-de-means-q14', 'pts-ja-de-means', 14),
  ('pts-ja-de-tool-q4', 'pts-ja-de-means-q15', 'pts-ja-de-means', 15),
  ('pts-ja-de-tool-q5', 'pts-ja-de-means-q16', 'pts-ja-de-means', 16),
  ('pts-ja-de-tool-q6', 'pts-ja-de-means-q17', 'pts-ja-de-means', 17),
  ('pts-ja-de-tool-q7', 'pts-ja-de-means-q18', 'pts-ja-de-means', 18),
  ('pts-ja-de-tool-q8', 'pts-ja-de-means-q19', 'pts-ja-de-means', 19),
  ('pts-ja-de-tool-q9', 'pts-ja-de-means-q20', 'pts-ja-de-means', 20)
) AS v(old_id, new_id, into_set, sort_index)
JOIN particle_questions q ON q.id = v.old_id
WHERE EXISTS (SELECT 1 FROM particle_sets WHERE id = v.into_set)
ON CONFLICT DO NOTHING;

-- 2. The te-form drills.
UPDATE exercise_prompts p SET requires_grammar_point_id = g.id, updated_at = now()
FROM grammar_points g
WHERE g.language_id = 'lang-ja' AND g.slug = 'te-form-godan'
  AND p.requires_grammar_point_id IN (SELECT gp.id FROM grammar_points gp WHERE gp.language_id = 'lang-ja' AND gp.slug = 'te-form' AND NOT gp.published);

-- 3. Etymology, moved and queued for review again.
CREATE TEMP TABLE moved ON COMMIT DROP AS
SELECT e.id, v.old_slug, g.id AS new_point, v.lead
FROM (VALUES
  ('agaku', 'ageku', true), ('arimasu-imasu', 'arimasu', true), ('causative', 'causative-make', true),
  ('chuu', 'juu-chuu', true), ('counter-ji-fun', 'counter-ji', true), ('de-tool', 'de-means', false),
  ('ga-desire', 'wa-ga', true), ('hajimeru-owaru', 'hajimeru', true), ('he-direction', 'ni-destination', false),
  ('kkiri', 'kiri', true), ('mada-mou', 'mada', true), ('made-madeni', 'made-ni', true),
  ('muke-muki', 'muke', true), ('na-adj-past', 'na-adj-negative', true), ('nado', 'ya-particle', false),
  ('ni-direction', 'ni-destination', true), ('ni-shiro', 'ni-shiro-ni-shiro', true), ('ni-yotte', 'ni-yotte-means', true),
  ('nominalise', 'nominalise-koto', true), ('potential', 'potential-ichidan', true), ('question-words', 'dou', true),
  ('tame-cause', 'tame-ni-cause', true), ('tari-tari', 'tari', true), ('te-bakari-iru', 'te-bakari', true),
  ('te-form', 'kudasai', false), ('te-iku-kuru', 'te-iku-kuru-motion', true), ('te-shimau', 'te-shimau-finish', true),
  ('to-ittatte', 'to-shitatte', true), ('to-together-n5', 'to-together', true), ('to-with', 'to-and', true),
  ('tokoro', 'te-iru-tokoro', true), ('tokoro-da', 'ta-tokoro', true), ('tte-quote', 'tte', true),
  ('yasui-nikui', 'yasui', true), ('yori-hoka-nai', 'hoka-nai', true)
) AS v(old_slug, new_slug, lead)
JOIN grammar_points o ON o.language_id = 'lang-ja' AND o.slug = v.old_slug AND NOT o.published
JOIN etymology_entries e ON e.grammar_point_id = o.id
JOIN grammar_points g ON g.language_id = 'lang-ja' AND g.slug = v.new_slug AND g.published;

UPDATE etymology_entries e
SET grammar_point_id = m.new_point, is_primary = m.lead, status = 'in-review',
    reviewed_by = NULL, reviewed_at = NULL, published_at = NULL,
    review_notes = 'Moved from the retired lesson ' || m.old_slug || ': check it fits this one.',
    updated_at = now()
FROM moved m
WHERE e.id = m.id;

INSERT INTO content_review_queue (id, language_id, target_table, target_id, change_type, proposed, origin, priority, status)
SELECT 'crq-moved-' || e.id, 'lang-ja', 'etymology_entries', e.id, 'update',
       jsonb_build_object('claim', e.claim, 'body', e.body, 'confidence', e.confidence, 'aspect', e.aspect, 'movedFrom', m.old_slug),
       'human', 10, 'pending'
FROM moved m JOIN etymology_entries e ON e.id = m.id
WHERE NOT EXISTS (SELECT 1 FROM content_review_queue q WHERE q.target_table = 'etymology_entries' AND q.target_id = e.id AND q.status = 'pending')
ON CONFLICT DO NOTHING;

-- Nothing reaches the deletes that should have moved: an entry left on an old
-- lesson other than the four duplicates, a merged question that did not land
-- (a clash with one already in the set), a set or a drill gate still on an old
-- lesson (the delete would drop the set, or ungate the drills), or a live
-- unit or lesson that still leans on an old lesson's item stops the seed.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM particle_sets WHERE grammar_point_id IN (SELECT id FROM old_points)
             AND id NOT IN ('pts-ja-he-direction', 'pts-ja-de-tool')) THEN
    RAISE EXCEPTION '222: a particle set is still on a retired lesson';
  END IF;
  IF EXISTS (SELECT 1 FROM exercise_prompts WHERE requires_grammar_point_id IN (SELECT id FROM old_points)) THEN
    RAISE EXCEPTION '222: a prompt is still gated on a retired lesson (is te-form-godan there?)';
  END IF;
  IF EXISTS (
    SELECT 1 FROM study_items si
    WHERE si.grammar_point_id IN (SELECT id FROM old_points)
      AND (EXISTS (SELECT 1 FROM curriculum_unit_items u WHERE u.study_item_id = si.id)
        OR EXISTS (SELECT 1 FROM study_item_prerequisites r JOIN study_items o ON o.id = r.item_id
                   WHERE r.requires_item_id = si.id AND o.grammar_point_id IS DISTINCT FROM si.grammar_point_id
                     AND (o.grammar_point_id IS NULL OR o.grammar_point_id NOT IN (SELECT id FROM old_points))))
  ) THEN
    RAISE EXCEPTION '222: a unit or a live lesson still uses a retired lesson''s item';
  END IF;
  IF EXISTS (
    SELECT 1 FROM etymology_entries e JOIN grammar_points g ON g.id = e.grammar_point_id
    WHERE g.id IN (SELECT id FROM old_points)
      AND g.slug NOT IN ('koto-ga-dekiru', 'mae-ni-ato-de', 'nakutemo-ii', 'tara-conditional')
  ) THEN
    RAISE EXCEPTION '222: an etymology entry was not moved (its new lesson is missing or unpublished)';
  END IF;
  IF EXISTS (SELECT 1 FROM particle_sets WHERE id = 'pts-ja-he-direction')
    AND (SELECT count(*) FROM particle_questions WHERE id ~ '^pts-ja-ni-direction-q1[0-9]$') <> 10 THEN
    RAISE EXCEPTION '222: the へ questions did not all move into ni-destination''s set';
  END IF;
  IF EXISTS (SELECT 1 FROM particle_sets WHERE id = 'pts-ja-de-tool')
    AND (SELECT count(*) FROM particle_questions WHERE id ~ '^pts-ja-de-means-q(1[1-9]|20)$') <> 10 THEN
    RAISE EXCEPTION '222: the で-tool questions did not all move into de-means''s set';
  END IF;
END $$;

-- 4. Their own example sentences, then the lessons.
DELETE FROM sentences s
WHERE s.id IN (SELECT gps.sentence_id FROM grammar_point_sentences gps WHERE gps.grammar_point_id IN (SELECT id FROM old_points))
  AND NOT EXISTS (SELECT 1 FROM grammar_point_sentences gps WHERE gps.sentence_id = s.id AND gps.grammar_point_id NOT IN (SELECT id FROM old_points))
  AND NOT EXISTS (SELECT 1 FROM particle_questions pq WHERE pq.sentence_id = s.id)
  AND NOT EXISTS (SELECT 1 FROM study_items si WHERE si.sentence_id = s.id)
  AND NOT EXISTS (
    SELECT 1 FROM exercise_prompts p
    JOIN study_item_facets f ON f.id = p.facet_id
    JOIN study_items si ON si.id = f.study_item_id
    WHERE p.assets ->> 'sentenceId' = s.id
      AND (si.grammar_point_id IS NULL OR si.grammar_point_id NOT IN (SELECT id FROM old_points)));

-- The two sets whose questions moved.
DELETE FROM particle_sets WHERE id IN ('pts-ja-he-direction', 'pts-ja-de-tool');

-- Anything still waiting for review on what goes (none today).
DELETE FROM content_review_queue
WHERE status = 'pending'
  AND (target_id IN (SELECT id FROM old_points)
    OR target_id IN (SELECT id FROM etymology_entries WHERE grammar_point_id IN (SELECT id FROM old_points))
    OR target_id IN (SELECT id FROM study_items WHERE grammar_point_id IN (SELECT id FROM old_points)));

DELETE FROM grammar_points WHERE id IN (SELECT id FROM old_points);
