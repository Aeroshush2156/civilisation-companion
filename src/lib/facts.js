// Basic facts about the work a clip shows (painting, building, ...), as label/value rows for display.
// Only facts that are known are listed.

// Negative years are BC: -447 is 447 BC.
function year(n) { return n < 0 ? `${-n}` : `${n}` }

export function formatYears({ yearStarted, yearCompleted, circa }) {
  const prefix = circa ? 'c. ' : ''
  const bc = (yearCompleted ?? yearStarted) < 0 ? ' BC' : ''
  if (yearStarted != null && yearCompleted != null) {
    return yearStarted === yearCompleted ? `${prefix}${year(yearCompleted)}${bc}` : `${prefix}${year(yearStarted)}–${year(yearCompleted)}${bc}`
  }
  if (yearCompleted != null) return `${prefix}${year(yearCompleted)}${bc}`
  if (yearStarted != null) return `begun ${prefix}${year(yearStarted)}${bc}`
  return null
}

const CREATOR_LABEL = { painting: 'Artist', sculpture: 'Artist', building: 'Architect', interior: 'Designer', object: 'Maker', site: 'Designer' }

export function workFacts(work) {
  if (!work) return []
  const dateLabel = work.kind === 'building' ? 'Built' : work.kind === 'site' ? 'Laid out' : 'Completed'
  const rows = [
    [CREATOR_LABEL[work.kind] ?? 'Creator', work.creator],
    [dateLabel, formatYears(work)],
    ['Style', work.style],
    ['Commissioned by', work.commissioner],
    ['Medium', work.medium],
    ['Size', work.size],
    ['Now in', work.museum],
    ['Visiting', work.visiting],
    ['Artists of the same time', work.contemporaries],
    ['Checked against', work.sources?.length ? work.sources.join(', ') : 'Unchecked'],
  ]
  return rows.filter(([, value]) => value).map(([label, value]) => ({ label, value }))
}
