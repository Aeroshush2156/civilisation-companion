import { describe, it, expect } from 'vitest'
import { workFacts, formatYears } from '@/lib/facts'

describe('formatYears', () => {
  it('shows a single year, a range, or nothing', () => {
    expect(formatYears({ yearStarted: 1738, yearCompleted: 1738, circa: false })).toBe('1738')
    expect(formatYears({ yearStarted: 1743, yearCompleted: 1772, circa: false })).toBe('1743–1772')
    expect(formatYears({ yearStarted: null, yearCompleted: 1512, circa: false })).toBe('1512')
    expect(formatYears({ yearStarted: 1664, yearCompleted: null, circa: false })).toBe('begun 1664')
    expect(formatYears({ yearStarted: null, yearCompleted: null, circa: false })).toBeNull()
  })
  it('marks approximate dates with c.', () => {
    expect(formatYears({ yearStarted: 1718, yearCompleted: 1719, circa: true })).toBe('c. 1718–1719')
  })
})

describe('formatYears BC', () => {
  it('writes negative years as BC', () => {
    expect(formatYears({ yearStarted: -447, yearCompleted: -432, circa: false })).toBe('447–432 BC')
    expect(formatYears({ yearStarted: null, yearCompleted: -16, circa: true })).toBe('c. 16 BC')
  })
})

describe('workFacts', () => {
  it('lists only the facts that are known, creator first', () => {
    const rows = workFacts({ kind: 'painting', creator: 'Antoine Watteau', yearStarted: 1718, yearCompleted: 1719, circa: true,
      style: 'Rococo', commissioner: null, medium: 'Oil on canvas', size: '184 × 149 cm', museum: 'Louvre, Paris', visiting: null })
    expect(rows.map((r) => r.label)).toEqual(['Artist', 'Completed', 'Style', 'Medium', 'Size', 'Now in', 'Checked against'])
    expect(rows.at(-1).value).toBe('Unchecked')
    expect(rows[0].value).toBe('Antoine Watteau')
  })
  it('calls the creator architect for buildings and adds visiting', () => {
    const rows = workFacts({ kind: 'building', creator: 'Balthasar Neumann', yearStarted: 1743, yearCompleted: 1772, circa: false,
      style: 'Rococo', commissioner: 'Langheim Abbey', medium: null, size: null, museum: null, visiting: 'Yes: open daily' })
    expect(rows.map((r) => r.label)).toEqual(['Architect', 'Built', 'Style', 'Commissioned by', 'Visiting', 'Checked against'])
  })
  it('calls the creator designer for sites such as gardens and squares', () => {
    const rows = workFacts({ kind: 'site', creator: 'André Le Nôtre', yearStarted: 1664, yearCompleted: 1664, circa: false })
    expect(rows.map((r) => r.label).slice(0, 2)).toEqual(['Designer', 'Laid out'])
  })
  it('lists the sources a work was checked against', () => {
    const rows = workFacts({ kind: 'object', creator: 'X', sources: ['V&A', 'Wikipedia'] })
    expect(rows.at(-1)).toEqual({ label: 'Checked against', value: 'V&A, Wikipedia' })
  })
  it('lists artists of the same time before the sources', () => {
    const rows = workFacts({ kind: 'painting', creator: 'X', contemporaries: 'Lancret (1690–1743), Pater (1695–1736)', sources: ['Wikipedia'] })
    expect(rows.map((r) => r.label)).toEqual(['Artist', 'Artists of the same time', 'Checked against'])
    expect(rows[1].value).toBe('Lancret (1690–1743), Pater (1695–1736)')
  })
  it('returns nothing when there is no work', () => {
    expect(workFacts(null)).toEqual([])
  })
})
