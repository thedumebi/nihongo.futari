-- Two N4 example sentences, re-cut with the N3 glossary.
--
-- Tokens only. The N4 lessons are unchanged and stay approved, so this does
-- not re-run 195-grammar-n4.sql (which would return all 132 lessons to
-- draft). Cut from a fresh `seed:grammar-lessons -- n4` run; every other N4
-- and N5 sentence cuts exactly as stored.
--
-- What changes: きょう in 14.1 and 14.2 was linked to 橋 "bridge". Reading N3
-- words in kana gave it to 今日 "today".
DELETE FROM sentence_tokens WHERE sentence_id IN ('sent-n4-shi-ex3', 'sent-n4-sore-ni-ex2');
INSERT INTO sentence_tokens (id, sentence_id, index, surface, reading, word_id, char_start, char_end, furigana) VALUES
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 0, 'きょう', 'きょう', (select id from words where primary_form = '今日' and language_id = 'lang-ja' and published order by id limit 1), 0, 3, '[{"t":"きょう"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 1, 'は', 'は', (select id from words where primary_form = 'は' and language_id = 'lang-ja' and published order by id limit 1), 3, 4, '[{"t":"は"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 2, '日曜日', 'にちようび', (select id from words where primary_form = '日曜日' and language_id = 'lang-ja' and published order by id limit 1), 4, 7, '[{"t":"日曜日","r":"にちようび"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 3, 'だ', 'だ', NULL, 7, 8, '[{"t":"だ"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 4, 'し', 'し', (select id from words where primary_form = 'し' and language_id = 'lang-ja' and published order by id limit 1), 8, 9, '[{"t":"し"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 5, '、', '、', NULL, 9, 10, '[{"t":"、"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 6, '店', 'みせ', (select id from words where primary_form = '店' and language_id = 'lang-ja' and published order by id limit 1), 10, 11, '[{"t":"店","r":"みせ"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 7, 'は', 'は', (select id from words where primary_form = 'は' and language_id = 'lang-ja' and published order by id limit 1), 11, 12, '[{"t":"は"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 8, '休み', 'やすみ', (select id from words where primary_form = '休み' and language_id = 'lang-ja' and published order by id limit 1), 12, 14, '[{"t":"休","r":"やす"},{"t":"み"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 9, 'でしょう', 'でしょう', NULL, 14, 18, '[{"t":"でしょう"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-shi-ex3', 10, '。', '。', NULL, 18, 19, '[{"t":"。"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 0, 'きょう', 'きょう', (select id from words where primary_form = '今日' and language_id = 'lang-ja' and published order by id limit 1), 0, 3, '[{"t":"きょう"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 1, 'は', 'は', (select id from words where primary_form = 'は' and language_id = 'lang-ja' and published order by id limit 1), 3, 4, '[{"t":"は"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 2, 'さむい', 'さむい', (select id from words where primary_form = '寒い' and language_id = 'lang-ja' and published order by id limit 1), 4, 7, '[{"t":"さむい"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 3, 'です', 'です', NULL, 7, 9, '[{"t":"です"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 4, '。', '。', NULL, 9, 10, '[{"t":"。"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 5, 'それに', 'それに', NULL, 10, 13, '[{"t":"それに"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 6, '、', '、', NULL, 13, 14, '[{"t":"、"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 7, '雨', 'あめ', (select id from words where primary_form = '雨' and language_id = 'lang-ja' and published order by id limit 1), 14, 15, '[{"t":"雨","r":"あめ"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 8, 'も', 'も', NULL, 15, 16, '[{"t":"も"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 9, '降って', 'ふって', (select id from words where primary_form = '降る' and language_id = 'lang-ja' and published order by id limit 1), 16, 19, '[{"t":"降","r":"ふ"},{"t":"って"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 10, 'います', 'います', (select id from words where primary_form = '居る' and language_id = 'lang-ja' and published order by id limit 1), 19, 22, '[{"t":"います"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-ni-ex2', 11, '。', '。', NULL, 22, 23, '[{"t":"。"}]'::jsonb);
