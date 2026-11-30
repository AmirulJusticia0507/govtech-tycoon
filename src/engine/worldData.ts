import type { AdministrativeArea, AdministrativeLevel } from '../types/game'

type CsvRow = Record<string, string>

const provincePositions: Record<string, [number, number]> = {
  '11': [12, 24], '12': [23, 36], '13': [22, 48], '14': [21, 41], '15': [23, 50],
  '16': [29, 57], '17': [26, 60], '18': [31, 65], '19': [36, 55], '21': [32, 37],
  '31': [39, 70], '32': [43, 72], '33': [50, 73], '34': [49, 77], '35': [57, 74], '36': [35, 69],
  '51': [65, 78], '52': [70, 80], '53': [77, 82], '61': [47, 40], '62': [52, 54], '63': [60, 56],
  '64': [57, 48], '65': [57, 34], '71': [67, 37], '72': [67, 51], '73': [74, 59], '74': [74, 63],
  '75': [69, 44], '76': [63, 58], '81': [80, 54], '82': [82, 43], '91': [86, 46], '92': [83, 52],
  '94': [92, 50], '95': [94, 62], '96': [90, 56], '97': [94, 43],
}

function rowsFromCsv(text: string): CsvRow[] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index]
    if (character === '"') {
      if (quoted && text[index + 1] === '"') {
        cell += '"'
        index += 1
      } else quoted = !quoted
    } else if (character === ',' && !quoted) {
      row.push(cell)
      cell = ''
    } else if ((character === '\n' || character === '\r') && !quoted) {
      if (character === '\r' && text[index + 1] === '\n') index += 1
      row.push(cell)
      if (row.some((value) => value.length > 0)) rows.push(row)
      row = []
      cell = ''
    } else cell += character
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell)
    rows.push(row)
  }

  const [headers = [], ...records] = rows
  return records.map((record) => Object.fromEntries(headers.map((header, index) => [header, record[index] ?? ''])))
}

function stableHash(value: string, salt: number): number {
  let hash = 2166136261 ^ salt
  for (let index = 0; index < value.length; index += 1) hash = Math.imul(hash ^ value.charCodeAt(index), 16777619)
  return hash >>> 0
}

function childPosition(code: string, parent: AdministrativeArea, level: AdministrativeLevel): [number, number] {
  const spread = level === 'regency' ? 2.1 : level === 'district' ? 2.8 : 3.4
  const xOffset = ((stableHash(code, 1) % 10000) / 5000 - 1) * spread
  const yOffset = ((stableHash(code, 2) % 10000) / 5000 - 1) * spread
  return [Math.max(2, Math.min(98, parent.x + xOffset)), Math.max(3, Math.min(95, parent.y + yOffset))]
}

function governanceProfile(code: string, level: AdministrativeLevel, type: string): Pick<AdministrativeArea, 'leaderTitle' | 'leaderName' | 'authority' | 'budget' | 'satisfaction' | 'priorityWeight'> {
  const title = level === 'country' ? 'Presiden' : level === 'province' ? 'Gubernur' : level === 'regency' ? type === 'KOTA' ? 'Wali Kota' : 'Bupati' : level === 'district' ? 'Camat' : type === 'KELURAHAN' ? 'Lurah' : 'Kepala Desa'
  const authority = level === 'country'
    ? ['Kebijakan nasional', 'Standar layanan dan data', 'Koordinasi antarprovinsi', 'Transfer APBN']
    : level === 'province'
    ? ['Koordinasi kabupaten/kota', 'Jaringan dan layanan provinsi', 'Alokasi APBD provinsi']
    : level === 'regency'
      ? ['Layanan kabupaten/kota', 'Koordinasi kecamatan', 'Alokasi APBD lokal']
      : level === 'district'
        ? ['Koordinasi layanan kecamatan', 'Pelaksanaan program daerah', 'Pengelolaan pengaduan wilayah']
        : ['Administrasi warga', 'Layanan sosial dasar', 'Pengaduan dan kebutuhan lokal']
  const multiplier = level === 'country' ? 500 : level === 'province' ? 24 : level === 'regency' ? 8 : level === 'district' ? 2 : 0.2
  const hash = stableHash(code, 19)
  return {
    leaderTitle: title,
    leaderName: `Pemimpin Simulasi ${code}`,
    authority,
    budget: Math.round((40 + hash % 160) * multiplier * 1_000_000),
    satisfaction: 72 + (hash % 25),
    priorityWeight: 1,
  }
}

function requireField(row: CsvRow, field: string): string {
  const value = row[field]?.trim()
  if (!value) throw new Error(`Dataset wilayah tidak memiliki kolom ${field}.`)
  return value
}

export function parseAdministrativeData(files: { provinces: string; regencies: string; districts: string; villages: string }): AdministrativeArea[] {
  const areas: AdministrativeArea[] = [{ code: 'ID', parentCode: null, name: 'Indonesia', level: 'country', type: 'NEGARA', ...governanceProfile('ID', 'country', 'NEGARA'), x: 51, y: 20 }]
  const byCode = new Map<string, AdministrativeArea>()
  byCode.set('ID', areas[0])

  for (const row of rowsFromCsv(files.provinces)) {
    const code = requireField(row, 'code')
    const position = provincePositions[code]
    if (!position) throw new Error(`Koordinat simulasi untuk provinsi ${code} belum tersedia.`)
    const type = 'PROVINSI'
    const area: AdministrativeArea = { code, parentCode: 'ID', name: requireField(row, 'name'), level: 'province', type, ...governanceProfile(code, 'province', type), x: position[0], y: position[1] }
    areas.push(area)
    byCode.set(code, area)
  }

  const childFiles: { text: string; level: AdministrativeLevel; codeField: string; parentField: string; nameField: string; typeField?: string }[] = [
    { text: files.regencies, level: 'regency', codeField: 'code', parentField: 'province_code', nameField: 'name', typeField: 'type' },
    { text: files.districts, level: 'district', codeField: 'code', parentField: 'regency_code', nameField: 'name' },
    { text: files.villages, level: 'village', codeField: 'code', parentField: 'district_code', nameField: 'name', typeField: 'type' },
  ]

  for (const file of childFiles) {
    for (const row of rowsFromCsv(file.text)) {
      const code = requireField(row, file.codeField)
      const parentCode = requireField(row, file.parentField)
      const parent = byCode.get(parentCode)
      if (!parent) throw new Error(`Wilayah induk ${parentCode} tidak ditemukan untuk ${code}.`)
      const [x, y] = childPosition(code, parent, file.level)
      const rawType = file.typeField ? row[file.typeField]?.trim().toUpperCase().replaceAll('_', '-') : undefined
      const type = rawType === 'CITY' || rawType === 'KOTA' ? 'KOTA'
        : rawType === 'REGENCY' || rawType === 'KABUPATEN' ? 'KABUPATEN'
          : rawType === 'URBAN-VILLAGE' || rawType === 'KELURAHAN' ? 'KELURAHAN'
            : rawType === 'VILLAGE' || rawType === 'DESA' ? 'DESA'
              : rawType || file.level.toUpperCase()
      const area: AdministrativeArea = { code, parentCode, name: requireField(row, file.nameField), level: file.level, type, ...governanceProfile(code, file.level, type), x, y }
      areas.push(area)
      byCode.set(code, area)
    }
  }

  const counts = {
    provinces: areas.filter((area) => area.level === 'province').length,
    regencies: areas.filter((area) => area.level === 'regency').length,
    districts: areas.filter((area) => area.level === 'district').length,
    villages: areas.filter((area) => area.level === 'village').length,
  }
  if (counts.provinces !== 38 || counts.regencies !== 514 || counts.districts !== 7285 || counts.villages !== 83762) {
    throw new Error(`Dataset wilayah tidak lengkap (provinsi ${counts.provinces}/38, kab/kota ${counts.regencies}/514, kecamatan ${counts.districts}/7.285, desa/kelurahan ${counts.villages}/83.762).`)
  }
  return areas
}
