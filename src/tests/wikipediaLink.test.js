import { describe, it, expect } from 'vitest'
import { wikipediaLink } from '@/lib/wikipediaLink'

describe('wikipediaLink', () => {
  it('labels a work\'s own article plainly', () => {
    expect(wikipediaLink({ url: 'https://en.wikipedia.org/wiki/The_Milkmaid_(Vermeer)', title: 'The Milkmaid (Vermeer)', kind: 'article' }))
      .toEqual({ url: 'https://en.wikipedia.org/wiki/The_Milkmaid_(Vermeer)', label: 'Read on Wikipedia' })
  })

  it('says what a related article is about', () => {
    expect(wikipediaLink({ url: 'https://en.wikipedia.org/wiki/Bargello', title: 'Bargello', kind: 'related' }))
      .toEqual({ url: 'https://en.wikipedia.org/wiki/Bargello', label: 'Wikipedia: Bargello' })
  })

  it('returns null when there is no link', () => {
    expect(wikipediaLink({ url: null, title: null, kind: null })).toBeNull()
    expect(wikipediaLink(undefined)).toBeNull()
  })

  it('refuses anything that is not an English Wikipedia https link', () => {
    expect(wikipediaLink({ url: 'http://en.wikipedia.org/wiki/X', title: 'X', kind: 'article' })).toBeNull()
    expect(wikipediaLink({ url: 'https://evil.example/wiki/X', title: 'X', kind: 'article' })).toBeNull()
    expect(wikipediaLink({ url: 'javascript:alert(1)', title: 'X', kind: 'article' })).toBeNull()
  })
})
