/**
 * The course order, as SQL: where every study item sits within its level.
 *
 * One statement, shared by `build:curriculum` (run on a laptop) and any seed
 * that moves items between levels (run on deploy), so the order production
 * gets is the order the builder would have written. See build-curriculum.ts
 * for why each kind takes the slice of the level it does.
 */

/** The slice of the level each kind occupies, as fractions. */
const SPAN: Record<string, readonly [number, number]> = {
  kana: [0, 0.06],
  grammar: [0.05, 1],
  word: [0.05, 1],
  kanji: [0.12, 1],
  sentence: [0.35, 1],
  // Last of all. A conversation needs the words and the patterns in it to be
  // familiar already, or every turn is four unknowns and a guess.
  dialogue: [0.45, 1]
}

/**
 * One end of the per-kind span, as a SQL CASE over `kind`.
 *
 * A kind not listed in SPAN falls back to the middle of the level rather than
 * the start, so a content type added later cannot silently jump the queue.
 */
export function spanCase(edge: 0 | 1): string {
  const arms = Object.entries(SPAN)
    .map(([kind, span]) => `when '${kind}' then ${span[edge]}`)
    .join(' ')
  return `(case kind ${arms} else ${edge === 0 ? 0.5 : 1} end)`
}

/**
 * The UPDATE that rewrites `study_items.sort_index` as a position within each
 * level. `levelFilter` is a SQL condition on `si.level_id`, pasted in as is:
 * build any literal in it with `sqlText`, and never from input. Every level is
 * ordered on its own, so passing several is the same as passing them one by one.
 * Only rows whose position changes are written, so a second run changes nothing.
 */
export function curriculumOrderSql(levelFilter: string): string {
  return `with ranked as (
  select
    si.id,
    si.kind,
    si.level_id,
    row_number() over (
      partition by si.level_id, si.kind
      order by
        -- Kana follow the gojuon order they are always taught in.
        ka.order_index asc nulls last,
        -- Words and kanji by frequency; unranked ones last.
        w.frequency_rank asc nulls last,
        k.frequency_rank asc nulls last,
        -- Grammar keeps the order its seeds set.
        g.sort_index asc nulls last,
        si.sort_index asc,
        si.id asc
    ) as position,
    count(*) over (partition by si.level_id, si.kind) as span
  from study_items si
  left join kana ka on ka.id = si.kana_id
  left join kanji k on k.id = si.kanji_id
  left join words w on w.id = si.word_id
  left join grammar_points g on g.id = si.grammar_point_id
  where ${levelFilter}
    -- Speak prompts are not curriculum: they become cards only when missed
    -- in a session, so they have no place in a stage.
    and si.kind <> 'speak'
),
placed as (
  select
    id,
    level_id,
    -- The kind's own 0..1 position, mapped onto its slice of the level.
    ${spanCase(0)}
      + (${spanCase(1)} - ${spanCase(0)})
        * (position::float / greatest(span, 1))
      as slot
  from ranked
)
update study_items t
set sort_index = o.ordinal, updated_at = now()
from (
  select id, row_number() over (partition by level_id order by slot, id) as ordinal
  from placed
) o
where t.id = o.id and t.sort_index is distinct from o.ordinal`
}
