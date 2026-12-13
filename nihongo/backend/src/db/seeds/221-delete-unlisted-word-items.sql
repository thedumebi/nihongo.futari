-- Delete the study items of words no JLPT list names: 946 rows, with their
-- facets, exercise prompts and scenario-unit links (all by ON DELETE CASCADE).
--
-- 217-word-jlpt-levels.sql unpublished them: homographs the vocabulary import
-- had taken in by spelling, such as 西 read シャー "west wind tile" (it was a
-- card in the Station unit) or 水 read すい "Wednesday" (Restaurant). The
-- words themselves stay, unpublished items only go: a sentence token, the
-- glossary and the dictionary still use the word rows.
--
-- Only an item no learner has touched. Deleting a facet deletes its review
-- log, and srs_review_logs is the source of truth, so an item with any card,
-- review, lesson view or lesson miss is left in place. In production none of
-- the 946 had any. Idempotent: a second run finds nothing to delete.

DELETE FROM study_items si
USING words w
WHERE si.word_id = w.id
  AND si.kind = 'word'
  AND NOT si.published
  AND w.language_id = 'lang-ja'
  AND w.level_id IS NULL
  AND NOT EXISTS (
    SELECT 1 FROM study_item_facets f
    WHERE f.study_item_id = si.id
      AND (EXISTS (SELECT 1 FROM learner.srs_cards c WHERE c.facet_id = f.id)
        OR EXISTS (SELECT 1 FROM learner.srs_review_logs l WHERE l.facet_id = f.id)
        OR EXISTS (SELECT 1 FROM exercise_prompts p JOIN learner.lesson_misses m ON m.prompt_id = p.id WHERE p.facet_id = f.id)))
  AND NOT EXISTS (SELECT 1 FROM learner.srs_review_logs l WHERE l.study_item_id = si.id)
  AND NOT EXISTS (SELECT 1 FROM learner.lesson_views v WHERE v.study_item_id = si.id);
