import db from '@nihongo/shared/db'
import { sql } from 'drizzle-orm'

/**
 * Each kanji's word rank: the level (as a rank, N5 = 1) of the easiest
 * published word that writes it; null when no word does.
 *
 * This is what the authoring checks mean by "may this kanji appear at this
 * level": 会社 is an N5 word, so 会 and 社 may be written in N5 content even
 * though the JLPT kanji lists put them at N4 and N3. It used to be stored as
 * the kanji's own level; that now follows the JLPT kanji lists (seed 190), so
 * the checks work it out from the words instead.
 *
 * The easier of the two wins, so a kanji on a level's own list is always
 * allowed there: the word data labels 円 and 中 N3, which barred two kanji
 * every N5 textbook teaches in its first weeks.
 */
export async function kanjiWordRanks(languageCode: string): Promise<Map<string, number | null>> {
  const rows = await db.execute(sql`
    select k.character, least(min(l.rank), min(kl.rank)) as rank
    from kanji k
    join languages lang on lang.id = k.language_id and lang.code = ${languageCode}
    left join language_levels kl on kl.id = k.level_id
    left join words w
      on w.language_id = k.language_id
     and w.published
     and position(k.character in w.primary_form) > 0
    left join language_levels l on l.id = w.level_id
    group by k.character
  `)
  return new Map((rows.rows as Array<{ character: string, rank: number | string | null }>)
    .map(r => [r.character, r.rank === null ? null : Number(r.rank)]))
}
