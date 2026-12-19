-- Kanji inside English text that carries no readings.
--
-- A translation and a conversation's note are shown as plain English, so a
-- reader on romaji or hiragana met 書く and 大きい there with nothing to say how
-- they read. They are now in romaji, as the rest of the note already was.
--
-- Each row changes only while it still holds the old text. Idempotent.

UPDATE content.sentence_translations t
SET text = v.new
FROM (VALUES
  ('sent-ex-vclass-1', 'I get up early every morning. (起きる: ichidan)', 'I get up early every morning. (okiru: ichidan)'),
  ('sent-ex-vclass-2', 'I write a letter. (書く: godan)', 'I write a letter. (kaku: godan)'),
  ('sent-ex-vclass-3', 'I phone every day. (電話する: irregular)', 'I phone every day. (denwa suru: irregular)'),
  ('sent-ex-vclass-4', 'A friend is coming. (来る: irregular)', 'A friend is coming. (kuru: irregular)')
) AS v(sentence_id, old, new)
WHERE t.sentence_id = v.sentence_id AND t.text = v.old;

UPDATE content.dialogue_replies
SET why_wrong = 'Dropping no leaves ookii and chiisai with nothing to modify; no stands in for koppu and has to stay.', updated_at = now()
WHERE id = 'dlg-ja-cooking-table-t5-r3'
  AND why_wrong = 'Dropping no leaves 大きい and 小さい with nothing to modify; no stands in for koppu and has to stay.';
