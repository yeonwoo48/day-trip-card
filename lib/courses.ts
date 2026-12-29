export type Course = {
  id: number
  name: string
  places: [string, string, string]
  minutes: number
  cost: number
}

export const COURSES: Course[] = [
  { id: 1, name: '수원 성곽길 한 바퀴', places: ['화성행궁', '방화수류정', '행궁동 골목'], minutes: 60, cost: 2000 },
  { id: 2, name: '인천 개항장 산책', places: ['차이나타운', '자유공원', '신포국제시장'], minutes: 70, cost: 0 },
  { id: 3, name: '전주 한옥 골목', places: ['전주한옥마을', '경기전', '남부시장'], minutes: 110, cost: 3000 },
  { id: 4, name: '강릉 바다 멍', places: ['안목해변', '경포해변', '강릉중앙시장'], minutes: 120, cost: 0 },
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

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes}분`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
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

export function shuffledCourseOrder() {
  const order = COURSES.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}
