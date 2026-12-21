// The 13 episodes of Civilisation (BBC, 1969). Titles are public facts; the app also stores
// them in the episodes table, this copy is used for fast first paint and demo mode.
export const EPISODES = [
  'The Skin of Our Teeth',
  'The Great Thaw',
  'Romance and Reality',
  'Man: The Measure of All Things',
  'The Hero as Artist',
  'Protest and Communication',
  'Grandeur and Obedience',
  'The Light of Experience',
  'The Pursuit of Happiness',
  'The Smile of Reason',
  'The Worship of Nature',
  'The Fallacies of Hope',
  'Heroic Materialism',
]

export const episodeTitle = (n) => EPISODES[n - 1] ?? `Episode ${n}`
