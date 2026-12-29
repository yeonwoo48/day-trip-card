import { describe, expect, test } from 'vitest'
import { COURSES, formatCost, formatTravel, shuffledCourseOrder } from '@/lib/courses'

describe('formatCost', () => {
  test('0원에는 "약"을 붙이지 않는다', () => {
    expect(formatCost(0)).toBe('0원 (교통비·식비 제외)')
  })

  test('금액에 "약"과 쉼표를 붙인다', () => {
    expect(formatCost(2000)).toBe('약 2,000원 (교통비·식비 제외)')
  })
})

test('formatTravel은 출발 지역의 기준역을 보여 준다', () => {
  expect(formatTravel(60, '경기')).toBe('편도 약 1시간 (수원역 출발, 대중교통)')
})

test('shuffledCourseOrder는 모든 코스를 한 번씩만 담는다', () => {
  const order = shuffledCourseOrder()
  expect([...order].sort((a, b) => a - b)).toEqual(COURSES.map((_, i) => i))
})
