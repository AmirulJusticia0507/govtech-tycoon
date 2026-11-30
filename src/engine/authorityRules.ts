import type { AuthorityLevel, GovernmentRegion } from '../types/game'

export type RegionalAction = 'national-policy' | 'interprovince-network' | 'regional-budget' | 'local-service'

const authorityByAction: Record<RegionalAction, AuthorityLevel[]> = {
  'national-policy': ['pusat'],
  'interprovince-network': ['pusat'],
  'regional-budget': ['pusat', 'provinsi', 'kabupaten', 'kota'],
  'local-service': ['provinsi', 'kabupaten', 'kota'],
}

export function canRegionPerform(region: GovernmentRegion, action: RegionalAction): boolean {
  return authorityByAction[action].includes(region.level)
}

export function getAuthorityLabel(level: AuthorityLevel): string {
  return {
    pusat: 'Kewenangan nasional',
    provinsi: 'Koordinasi lintas kabupaten/kota',
    kabupaten: 'Layanan dan infrastruktur kabupaten',
    kota: 'Layanan dan infrastruktur kota',
  }[level]
}
