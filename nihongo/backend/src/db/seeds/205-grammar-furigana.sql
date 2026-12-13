-- Grammar prose furigana, precomputed by seed:grammar-furigana
-- (pipeline/make-grammar-furigana-seed.ts). 1 texts, new or changed.
-- Keyed by sha256 of the text. A row a person corrected (source 'corrected')
-- is never overwritten.
INSERT INTO content.grammar_furigana (text_hash, text, segments)
VALUES
  ('a7df1a2204c8015fa374bf2c7d1f0570335f7b167af68dd3aa68c522bf611794', 'Old Japanese さへ added something on top of what was already there. The modern sense is that addition narrowed to its most surprising case: the one you would not have added.

The "if only" use came from elsewhere. In classical Japanese that job belonged to a different particle (だに, 命だに〜ば), and さえ took over だに''s territory in the medieval period, which is how one particle ended up carrying both "even" and "if only". Reading 来さえすればいい as "if only the coming is added" is a serviceable mnemonic but not the history.', '[{"t":"Old Japanese "},{"t":"さへ"},{"t":" added something on top of what was already there. The modern sense is that addition narrowed to its most surprising case: the one you would not have added.\n\nThe \"if only\" use came from elsewhere. In classical Japanese that job belonged to a different particle ("},{"t":"だに"},{"t":", "},{"t":"命","r":"いのち"},{"t":"だに"},{"t":"〜"},{"t":"ば"},{"t":"), and "},{"t":"さえ"},{"t":" took over "},{"t":"だに"},{"t":"''s territory in the medieval period, which is how one particle ended up carrying both \"even\" and \"if only\". Reading "},{"t":"来","r":"き"},{"t":"さえすればいい"},{"t":" as \"if only the coming is added\" is a serviceable mnemonic but not the history."}]'::jsonb)
ON CONFLICT (text_hash) DO UPDATE
SET segments = excluded.segments, updated_at = now()
WHERE content.grammar_furigana.source = 'annotator';
