// 카드에 쓰는 코스. (PRD 5장)
export type Course = {
  title: string
  area: string // 시·군. 지도 검색어에 붙인다.
  places: [string, string, string]
  cost: number
  source: 'ai' | 'backup' // ai일 때만 "AI가 묶은 코스"를 보여 준다. (PRD R29)
}

export const COMPANIONS = ['solo', 'together'] as const // 혼자, 함께
export type Companion = (typeof COMPANIONS)[number]

export const REGIONS = [
  '서울', '인천', '경기', '강원', '대전', '세종', '충북', '충남', '광주',
  '전북', '전남', '부산', '대구', '울산', '경북', '경남', '제주',
]

// 이번에 고를 수 있는 출발 지역. 여기에 없는 지역은 "준비 중"으로 보인다. (PRD R2)
export const OPEN_REGIONS = ['서울', '인천', '경기']

export function formatCost(cost: number) {
  if (cost === 0) return '0원 (교통비·식비 제외)'
  const withCommas = String(cost).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `약 ${withCommas}원 (교통비·식비 제외)`
}

export function mapSearchUrl(area: string, place: string) {
  return `https://map.naver.com/p/search/${encodeURIComponent(`${area} ${place}`)}`
}
