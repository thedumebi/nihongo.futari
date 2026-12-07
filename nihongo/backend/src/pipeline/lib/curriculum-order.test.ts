import { describe, expect, it } from 'vitest'

import { curriculumOrderSql, spanCase } from './curriculum-order.js'

describe('the course order', () => {
  it('starts kanji a little after the words they appear in', () => {
    expect(spanCase(0)).toContain('when \'kanji\' then 0.12')
  })

  it('puts a kind it does not know in the middle of the level, not at the front', () => {
    expect(spanCase(0)).toMatch(/else 0\.5 end\)$/)
    expect(spanCase(1)).toMatch(/else 1 end\)$/)
  })

  it('numbers items afresh within each level', () => {
    expect(curriculumOrderSql('true')).toContain('row_number() over (partition by level_id order by slot, id)')
  })

  it('leaves speak prompts out of the order', () => {
    expect(curriculumOrderSql('true')).toContain('and si.kind <> \'speak\'')
  })

  it('writes only the items whose place changes, so a second run does nothing', () => {
    expect(curriculumOrderSql('true')).toMatch(/where t\.id = o\.id and t\.sort_index is distinct from o\.ordinal$/)
  })
})
