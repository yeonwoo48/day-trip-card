// 카드에 쓰는 코스. (PRD 5장)
export type Course = {
  title: string
  area: string // 시·군. 지도 검색어에 붙인다.
  places: [string, string, string]
  travelMinutes: number // 기준역에서 첫 장소까지, 대중교통 편도
  cost: number
}

export const COURSES: Course[] = [
  { title: '수원 성곽길 한 바퀴', area: '수원', places: ['화성행궁', '방화수류정', '행궁동 골목'], travelMinutes: 60, cost: 2000 },
  { title: '인천 개항장 산책', area: '인천', places: ['차이나타운', '자유공원', '신포국제시장'], travelMinutes: 75, cost: 0 },
  { title: '전주 한옥 골목', area: '전주', places: ['전주한옥마을', '경기전', '남부시장'], travelMinutes: 110, cost: 3000 },
  { title: '강릉 바다 멍', area: '강릉', places: ['안목해변', '경포해변', '강릉중앙시장'], travelMinutes: 120, cost: 0 },
]

export const REGIONS = [
  '서울', '인천', '경기', '강원', '대전', '세종', '충북', '충남', '광주',
  '전북', '전남', '부산', '대구', '울산', '경북', '경남', '제주',
]

// 이번에 고를 수 있는 출발 지역과 기준역. 여기에 없는 지역은 "준비 중"으로 보인다. (PRD R2, 5장)
export const STATIONS: Record<string, string> = {
  서울: '서울역',
  인천: '인천역',
  경기: '수원역',
}

// 10분 단위로 반올림한다. 5분보다 짧아도 "0분"이 되지 않게 한다. (PRD R12)
export function formatDuration(minutes: number) {
  const rounded = Math.max(10, Math.round(minutes / 10) * 10)
  if (rounded < 60) return `${rounded}분`
  const hours = Math.floor(rounded / 60)
  const rest = rounded % 60
  return rest === 0 ? `${hours}시간` : `${hours}시간 ${rest}분`
}

export function formatTravel(minutes: number, region: string) {
  return `편도 약 ${formatDuration(minutes)} (${STATIONS[region] ?? region} 출발, 대중교통)`
}

export function formatCost(cost: number) {
  if (cost === 0) return '0원 (교통비·식비 제외)'
  const withCommas = String(cost).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `약 ${withCommas}원 (교통비·식비 제외)`
}

export function mapSearchUrl(area: string, place: string) {
  return `https://map.naver.com/p/search/${encodeURIComponent(`${area} ${place}`)}`
}

export function shuffledCourseOrder() {
  const order = COURSES.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}
