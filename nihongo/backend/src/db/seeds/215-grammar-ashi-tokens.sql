-- Five N4 and N3 example sentences, re-cut now that 足 "foot" is a word.
--
-- Tokens only. The N4 and N3 lessons are unchanged and stay approved, so
-- this does not re-run their lesson seeds. Cut with `tokenise` from
-- lib/authored-tokens.ts from each sentence's stored text and reading;
-- every other N5 to N1 sentence cuts exactly as stored.
--
-- What changes: the import has no 足 "foot", so the tokeniser read it as
-- the stem of 足す "to add" and swallowed the kana after it. 足がいたいです
-- was one chip glossed "to add", and 足の one chip. Now 足 | が | いたい |
-- です and 足 | の. 足りなくなった was one chip by the same fallback; it is
-- 足りなく | なった, so the がち and したがって lessons show their own word.
DELETE FROM sentence_tokens WHERE sentence_id IN ('sent-n4-sore-de-ex4', 'sent-n3-mi-after', 'sent-n3-gachi-ex1', 'sent-n3-shitagatte-before', 'sent-n3-shitagatte-after');
INSERT INTO sentence_tokens (id, sentence_id, index, surface, reading, word_id, char_start, char_end, furigana) VALUES
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 0, '一人暮らし', 'ひとりぐらし', NULL, 0, 5, '[{"t":"一人暮","r":"ひとりぐ"},{"t":"らし"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 1, 'だ', 'だ', NULL, 5, 6, '[{"t":"だ"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 2, 'と', 'と', (select id from words where primary_form = 'と' and language_id = 'lang-ja' and published order by id limit 1), 6, 7, '[{"t":"と"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 3, '、', '、', NULL, 7, 8, '[{"t":"、"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 4, '野菜', 'やさい', (select id from words where primary_form = '野菜' and language_id = 'lang-ja' and published order by id limit 1), 8, 10, '[{"t":"野菜","r":"やさい"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 5, 'が', 'が', NULL, 10, 11, '[{"t":"が"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 6, '足りなく', 'たりなく', (select id from words where primary_form = '足りる' and language_id = 'lang-ja' and published order by id limit 1), 11, 15, '[{"t":"足","r":"た"},{"t":"りなく"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 7, 'なり', 'なり', (select id from words where primary_form = '形' and language_id = 'lang-ja' and published order by id limit 1), 15, 17, '[{"t":"なり"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 8, 'がち', 'がち', (select id from words where primary_form = '勝ち' and language_id = 'lang-ja' and published order by id limit 1), 17, 19, '[{"t":"がち"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 9, 'だ', 'だ', NULL, 19, 20, '[{"t":"だ"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-gachi-ex1', 10, '。', '。', NULL, 20, 21, '[{"t":"。"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-mi-after', 0, '足', 'あし', NULL, 0, 1, '[{"t":"足","r":"あし"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-mi-after', 1, 'の', 'の', NULL, 1, 2, '[{"t":"の"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-mi-after', 2, '痛み', 'いたみ', (select id from words where primary_form = '痛み' and language_id = 'lang-ja' and published order by id limit 1), 2, 4, '[{"t":"痛","r":"いた"},{"t":"み"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-mi-after', 3, 'が', 'が', NULL, 4, 5, '[{"t":"が"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-mi-after', 4, '強い', 'つよい', (select id from words where primary_form = '強い' and language_id = 'lang-ja' and published order by id limit 1), 5, 7, '[{"t":"強","r":"つよ"},{"t":"い"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-mi-after', 5, '。', '。', NULL, 7, 8, '[{"t":"。"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 0, 'きのう', 'きのう', (select id from words where primary_form = '昨日' and language_id = 'lang-ja' and published order by id limit 1), 0, 3, '[{"t":"きのう"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 1, 'は', 'は', (select id from words where primary_form = 'は' and language_id = 'lang-ja' and published order by id limit 1), 3, 4, '[{"t":"は"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 2, 'たくさん', 'たくさん', (select id from words where primary_form = '沢山' and language_id = 'lang-ja' and published order by id limit 1), 4, 8, '[{"t":"たくさん"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 3, '歩きました', 'あるきました', (select id from words where primary_form = '歩く' and language_id = 'lang-ja' and published order by id limit 1), 8, 13, '[{"t":"歩","r":"ある"},{"t":"きました"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 4, '。', '。', NULL, 13, 14, '[{"t":"。"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 5, 'それで', 'それで', (select id from words where primary_form = 'それで' and language_id = 'lang-ja' and published order by id limit 1), 14, 17, '[{"t":"それで"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 6, '、', '、', NULL, 17, 18, '[{"t":"、"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 7, '足', 'あし', NULL, 18, 19, '[{"t":"足","r":"あし"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 8, 'が', 'が', NULL, 19, 20, '[{"t":"が"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 9, 'いたい', 'いたい', (select id from words where primary_form = '居る' and language_id = 'lang-ja' and published order by id limit 1), 20, 23, '[{"t":"いたい"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 10, 'です', 'です', NULL, 23, 25, '[{"t":"です"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n4-sore-de-ex4', 11, '。', '。', NULL, 25, 26, '[{"t":"。"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 0, '人', 'ひと', (select id from words where primary_form = '人' and language_id = 'lang-ja' and published order by id limit 1), 0, 1, '[{"t":"人","r":"ひと"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 1, 'が', 'が', NULL, 1, 2, '[{"t":"が"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 2, '増えた', 'ふえた', (select id from words where primary_form = '増える' and language_id = 'lang-ja' and published order by id limit 1), 2, 5, '[{"t":"増","r":"ふ"},{"t":"えた"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 3, '。', '。', NULL, 5, 6, '[{"t":"。"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 4, 'したがって', 'したがって', (select id from words where primary_form = '従う' and language_id = 'lang-ja' and published order by id limit 1), 6, 11, '[{"t":"したがって"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 5, '、', '、', NULL, 11, 12, '[{"t":"、"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 6, '家', 'いえ', (select id from words where primary_form = '家' and language_id = 'lang-ja' and published order by id limit 1), 12, 13, '[{"t":"家","r":"いえ"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 7, 'が', 'が', NULL, 13, 14, '[{"t":"が"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 8, '足りなく', 'たりなく', (select id from words where primary_form = '足りる' and language_id = 'lang-ja' and published order by id limit 1), 14, 18, '[{"t":"足","r":"た"},{"t":"りなく"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 9, 'なった', 'なった', (select id from words where primary_form = '成る' and language_id = 'lang-ja' and published order by id limit 1), 18, 21, '[{"t":"なった"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-after', 10, '。', '。', NULL, 21, 22, '[{"t":"。"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 0, '人', 'ひと', (select id from words where primary_form = '人' and language_id = 'lang-ja' and published order by id limit 1), 0, 1, '[{"t":"人","r":"ひと"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 1, 'が', 'が', NULL, 1, 2, '[{"t":"が"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 2, '増える', 'ふえる', (select id from words where primary_form = '増える' and language_id = 'lang-ja' and published order by id limit 1), 2, 5, '[{"t":"増","r":"ふ"},{"t":"える"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 3, 'にしたがって', 'にしたがって', NULL, 5, 11, '[{"t":"にしたがって"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 4, '、', '、', NULL, 11, 12, '[{"t":"、"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 5, '家', 'いえ', (select id from words where primary_form = '家' and language_id = 'lang-ja' and published order by id limit 1), 12, 13, '[{"t":"家","r":"いえ"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 6, 'が', 'が', NULL, 13, 14, '[{"t":"が"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 7, '足りなく', 'たりなく', (select id from words where primary_form = '足りる' and language_id = 'lang-ja' and published order by id limit 1), 14, 18, '[{"t":"足","r":"た"},{"t":"りなく"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 8, 'なった', 'なった', (select id from words where primary_form = '成る' and language_id = 'lang-ja' and published order by id limit 1), 18, 21, '[{"t":"なった"}]'::jsonb),
  (gen_random_uuid()::text, 'sent-n3-shitagatte-before', 9, '。', '。', NULL, 21, 22, '[{"t":"。"}]'::jsonb);
