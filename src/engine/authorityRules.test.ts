import { describe, expect, it } from 'vitest'
import type { GovernmentRegion } from '../types/game'
import { canRegionPerform } from './authorityRules'

function region(level: GovernmentRegion['level']): GovernmentRegion {
  return { level } as GovernmentRegion
}

describe('authorityRules', () => {
  it('allows national policy only for pusat', () => {
    expect(canRegionPerform(region('pusat'), 'national-policy')).toBe(true)
    expect(canRegionPerform(region('provinsi'), 'national-policy')).toBe(false)
  })

  it('allows local services for provincial and local governments', () => {
    expect(canRegionPerform(region('provinsi'), 'local-service')).toBe(true)
    expect(canRegionPerform(region('pusat'), 'local-service')).toBe(false)
  })
})