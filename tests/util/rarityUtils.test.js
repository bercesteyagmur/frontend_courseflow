// tests/util/rarityUtils.test.js
import { describe, it, expect } from 'vitest'
import getRarityColor from '../../src/util/rarityUtils.js'

describe('getRarityColor', () => {
  it('should return correct color for COMMON rarity', () => {
    expect(getRarityColor('COMMON')).toBe('#6c757d')
  })

  it('should return correct color for UNCOMMON rarity', () => {
    expect(getRarityColor('UNCOMMON')).toBe('#198754')
  })

  it('should return correct color for LEGENDARY rarity', () => {
    expect(getRarityColor('LEGENDARY')).toBe('#ffc107')
  })

  it('should handle lowercase input', () => {
    expect(getRarityColor('rare')).toBe('#0d6efd')
  })

  it('should handle mixed input', () => {
    expect(getRarityColor('ePiC')).toBe('#0dcaf0')
  })

  it('should return default color for unknown rarity', () => {
    expect(getRarityColor('UNKNOWN')).toBe('#6c757d')
  })

  it('should handle null/undefined', () => {
    expect(getRarityColor(null)).toBe('#6c757d')
    expect(getRarityColor(undefined)).toBe('#6c757d')
  })
})
