-- 何曜日 is なんようび, as every other line of the course reads it.
--
-- One conversation (dlg-ja-home-visitor) read it なにようび, in a turn, its three
-- replies and the copies its review card keeps. The recordings already said
-- なんようび. Idempotent: a second run finds nothing to change.

UPDATE content.dialogue_turns
SET reading_kana = replace(reading_kana, 'なにようび', 'なんようび'), updated_at = now()
WHERE text LIKE '%何曜日%' AND reading_kana LIKE '%なにようび%';

UPDATE content.dialogue_replies
SET reading_kana = replace(reading_kana, 'なにようび', 'なんようび')
WHERE text LIKE '%何曜日%' AND reading_kana LIKE '%なにようび%';

UPDATE content.exercise_prompts
SET prompt = replace(prompt::text, 'なにようび', 'なんようび')::jsonb
WHERE prompt->>'kind' = 'dialogue' AND prompt::text LIKE '%なにようび%';
