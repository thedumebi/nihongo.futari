-- Every achievement gets its own icon.
--
-- Tiers of the same achievement shared one (all four streaks were a flame,
-- all three conversation counts the same bubbles), so the badges on a
-- page looked alike and an earned one could not be told from the next at a
-- glance. A tier now grows as it climbs: a streak is a sprout at a week, a
-- flower at a month, a tree at a hundred days and Fuji at a year. The
-- streak is go's flower, not a flame, so the streak badges are too.
--
-- Derived and idempotent: the WHERE skips rows that already hold the icon,
-- so a second run reports UPDATE 0.
UPDATE achievements AS a
SET icon = v.icon
FROM (VALUES
  ('first-review',      'sparkles'),
  ('reviews-100',       'check'),
  ('reviews-1000',      'check-check'),
  ('reviews-10000',     'crown'),
  ('streak-7',          'sprout'),
  ('streak-30',         'flower-2'),
  ('streak-100',        'tree-deciduous'),
  ('streak-365',        'mountain-snow'),
  ('kanji-100',         'pen-tool'),
  ('kanji-500',         'brush'),
  ('kanji-2136',        'gem'),
  ('items-500',         'library'),
  ('accuracy-90',       'target'),
  ('handwriting-50',    'pencil-line'),
  ('lessons-1',         'book-open'),
  ('lessons-10',        'book-marked'),
  ('lessons-50',        'graduation-cap'),
  ('speak-1',           'mic'),
  ('speak-10',          'mic-vocal'),
  ('speak-30',          'megaphone'),
  ('conversations-1',   'message-circle'),
  ('conversations-25',  'messages-square'),
  ('conversations-100', 'users'),
  ('recall-1',          'headphones'),
  ('readings-1',        'scroll-text'),
  ('readings-15',       'scroll'),
  ('crosswords-1',      'grid-3x3'),
  ('crosswords-25',     'puzzle')
) AS v(code, icon)
WHERE a.code = v.code
  AND a.icon IS DISTINCT FROM v.icon;
