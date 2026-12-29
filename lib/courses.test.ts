import { describe, expect, test } from 'vitest'
import { COURSES, formatCost, formatDuration, formatTravel, mapSearchUrl, shuffledCourseOrder } from '@/lib/courses'

describe('formatCost', () => {
  test('0원에는 "약"을 붙이지 않는다', () => {
    expect(formatCost(0)).toBe('0원 (교통비·식비 제외)')
  })

  test('금액에 "약"과 쉼표를 붙인다', () => {
    expect(formatCost(2000)).toBe('약 2,000원 (교통비·식비 제외)')
  })
})

test.each([
  [75, '1시간 20분'],
  [74, '1시간 10분'],
  [57, '1시간'],
  [115, '2시간'],
  [42, '40분'],
  [3, '10분'],
])('formatDuration은 %i분을 10분 단위로 반올림해 "%s"으로 적는다', (minutes, expected) => {
  expect(formatDuration(minutes)).toBe(expected)
})

test('mapSearchUrl은 시·군과 장소 이름으로 네이버 지도를 검색한다', () => {
  expect(mapSearchUrl('수원', '화성행궁')).toBe(
    `https://map.naver.com/p/search/${encodeURIComponent('수원 화성행궁')}`,
  )
})

test('formatTravel은 출발 지역의 기준역을 보여 준다', () => {
  expect(formatTravel(60, '경기')).toBe('편도 약 1시간 (수원역 출발, 대중교통)')
})

test('shuffledCourseOrder는 모든 코스를 한 번씩만 담는다', () => {
  const order = shuffledCourseOrder()
  expect([...order].sort((a, b) => a - b)).toEqual(COURSES.map((_, i) => i))
})
