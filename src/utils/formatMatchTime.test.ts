import { describe, it, expect } from 'vitest'
import { formatMatchTime } from './formatMatchTime'

describe('formatMatchTime', () => {
  it('returns empty string for undefined', () => {
    expect(formatMatchTime(undefined)).toBe('')
  })

  it('formats regular minutes with prime symbol', () => {
    expect(formatMatchTime(0)).toBe("0'")
    expect(formatMatchTime(1)).toBe("1'")
    expect(formatMatchTime(45)).toBe("45'")
    expect(formatMatchTime(89)).toBe("89'")
  })

  it('formats 90+ minutes as extra time', () => {
    expect(formatMatchTime(90)).toBe("90+0'")
    expect(formatMatchTime(91)).toBe("90+1'")
    expect(formatMatchTime(93)).toBe("90+3'")
    expect(formatMatchTime(120)).toBe("90+30'")
  })
})
