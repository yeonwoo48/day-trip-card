import { describe, expect, test } from 'vitest'
import { formatCost, mapSearchUrl } from '@/lib/courses'

describe('formatCost', () => {
  test('0원에는 "약"을 붙이지 않는다', () => {
    expect(formatCost(0)).toBe('0원 (교통비·식비 제외)')
  })

  test('금액에 "약"과 쉼표를 붙인다', () => {
    expect(formatCost(2000)).toBe('약 2,000원 (교통비·식비 제외)')
  })
})

test('mapSearchUrl은 시·군과 장소 이름으로 네이버 지도를 검색한다', () => {
  expect(mapSearchUrl('수원', '화성행궁')).toBe(
    `https://map.naver.com/p/search/${encodeURIComponent('수원 화성행궁')}`,
  )
})
