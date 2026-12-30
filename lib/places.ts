import type { Mood } from './memes'

export type Place = {
  id: string
  name: string
  area: string // 시·군
  moods: Mood[] // move = 돌아다닐래, rest = 쉬다 올래
  regions: string[] // 이 장소를 보여 줄 출발 지역
  fee: number // 1인 입장료와 체험비
  checkedAt: string // 마지막으로 확인한 날 (YYYY-MM-DD)
}

const ALL = ['서울', '인천', '경기']
// 인천에서는 당일치기로 멀 수 있어 뺀다.
const NOT_INCHEON = ['서울', '경기']

// 입장료는 웹 자료에서 찾은 값이다. 공유하기 전에 네이버 지도에서 다시 확인한다. (PRD 9장)
// 자료와 확인할 점은 장소 후보 목록 시트에 있다.
// 같은 시·군의 장소는 돌기 좋은 순서로 적는다. 카드에도 이 순서로 나온다.
export const PLACES: Place[] = [
  { id: 'gwacheon-1', name: '서울대공원 동물원', area: '과천', moods: ['move'], regions: ALL, fee: 5000, checkedAt: '2026-12-30' },
  { id: 'gwacheon-3', name: '국립현대미술관 과천', area: '과천', moods: ['move'], regions: ALL, fee: 3000, checkedAt: '2026-12-30' },
  { id: 'gwacheon-2', name: '국립과천과학관', area: '과천', moods: ['move'], regions: ALL, fee: 4000, checkedAt: '2026-12-30' },
  { id: 'yongin-5', name: '기흥호수공원', area: '용인', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'yongin-2', name: '백남준아트센터', area: '용인', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'yongin-3', name: '경기도박물관', area: '용인', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'gwangmyeong-1', name: '광명동굴', area: '광명', moods: ['move'], regions: ALL, fee: 10000, checkedAt: '2026-12-30' },
  { id: 'gwangmyeong-2', name: '기형도문학관', area: '광명', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'gwangmyeong-3', name: '도덕산 출렁다리', area: '광명', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'siheung-1', name: '시흥오이도박물관', area: '시흥', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'siheung-2', name: '오이도 선사유적공원', area: '시흥', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'siheung-3', name: '오이도 빨강등대', area: '시흥', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'suwon-1', name: '화성행궁', area: '수원', moods: ['move'], regions: ALL, fee: 2000, checkedAt: '2026-12-30' },
  { id: 'suwon-2', name: '수원시립미술관', area: '수원', moods: ['move'], regions: ALL, fee: 4000, checkedAt: '2026-12-30' },
  { id: 'suwon-3', name: '장안문', area: '수원', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'incheon-1', name: '차이나타운', area: '인천', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'incheon-2', name: '인천개항박물관', area: '인천', moods: ['move'], regions: ALL, fee: 500, checkedAt: '2026-12-30' },
  { id: 'incheon-3', name: '신포국제시장', area: '인천', moods: ['move'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'goyang-1', name: '일산호수공원', area: '고양', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'goyang-2', name: '정발산공원', area: '고양', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'goyang-3', name: '밤리단길', area: '고양', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'yangpyeong-1', name: '두물머리', area: '양평', moods: ['rest'], regions: NOT_INCHEON, fee: 0, checkedAt: '2026-12-30' },
  { id: 'yangpyeong-2', name: '세미원', area: '양평', moods: ['rest'], regions: NOT_INCHEON, fee: 7000, checkedAt: '2026-12-30' },
  { id: 'yangpyeong-3', name: '양수리전통시장', area: '양평', moods: ['rest'], regions: NOT_INCHEON, fee: 0, checkedAt: '2026-12-30' },
  { id: 'osan-3', name: '오산 고인돌공원', area: '오산', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'osan-1', name: '물향기수목원', area: '오산', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'osan-2', name: '오산시립미술관', area: '오산', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'guri-1', name: '동구릉', area: '구리', moods: ['rest'], regions: ALL, fee: 1000, checkedAt: '2026-12-30' },
  { id: 'guri-3', name: '구리전통시장', area: '구리', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'guri-2', name: '장자호수공원', area: '구리', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'anyang-1', name: '안양예술공원', area: '안양', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'anyang-2', name: '김중업건축박물관', area: '안양', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'anyang-3', name: '안양박물관', area: '안양', moods: ['rest'], regions: ALL, fee: 0, checkedAt: '2026-12-30' },
  { id: 'namyangju-1', name: '물의정원', area: '남양주', moods: ['rest'], regions: NOT_INCHEON, fee: 0, checkedAt: '2026-12-30' },
  { id: 'namyangju-2', name: '다산생태공원', area: '남양주', moods: ['rest'], regions: NOT_INCHEON, fee: 0, checkedAt: '2026-12-30' },
  { id: 'namyangju-3', name: '정약용유적지', area: '남양주', moods: ['rest'], regions: NOT_INCHEON, fee: 0, checkedAt: '2026-12-30' },
]
