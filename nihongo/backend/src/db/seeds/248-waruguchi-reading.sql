-- 悪口 is わるぐち, as its word card teaches it.
--
-- Two example sentences (sent-n1-ni-taenai-ex1, sent-n2-mono-dewa-nai-ex4) read
-- it わるくち, as did their word-order exercises. The recordings already said
-- わるぐち. Idempotent: a second run finds nothing to change.

UPDATE content.sentences
SET reading_kana = replace(reading_kana, 'わるくち', 'わるぐち'), updated_at = now()
WHERE text LIKE '%悪口%' AND reading_kana LIKE '%わるくち%';

UPDATE content.sentence_tokens
SET reading = replace(reading, 'わるくち', 'わるぐち'),
    furigana = replace(furigana::text, 'わるくち', 'わるぐち')::jsonb,
    updated_at = now()
WHERE surface LIKE '%悪口%' AND (reading LIKE '%わるくち%' OR furigana::text LIKE '%わるくち%');

UPDATE content.exercise_prompts
SET prompt = replace(prompt::text, 'わるくち', 'わるぐち')::jsonb,
    answer = replace(answer::text, 'わるくち', 'わるぐち')::jsonb
WHERE prompt->>'kind' = 'word-order'
  AND (prompt::text LIKE '%わるくち%' OR answer::text LIKE '%わるくち%');

-- The dictations of those sentences accepted only わるくち, so typing what was
-- heard counted as a mistake. Both are right in Japanese: accept both.
UPDATE content.exercise_prompts
SET answer = jsonb_set(
      replace(answer::text, '["悪口", "わるくち"]', '["悪口", "わるぐち", "わるくち"]')::jsonb,
      '{accepted}',
      (answer->'accepted') || (
        SELECT jsonb_agg(replace(a, 'わるくち', 'わるぐち'))
        FROM jsonb_array_elements_text(answer->'accepted') a
        WHERE a LIKE '%わるくち%'))
WHERE prompt->>'kind' = 'dictation'
  AND answer->'accepted' IS NOT NULL
  AND answer::text LIKE '%わるくち%'
  AND answer::text NOT LIKE '%わるぐち%';
