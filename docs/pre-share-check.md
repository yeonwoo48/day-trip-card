# 공유 전 점검 기록

2026-12-30. PRD 9장의 "공유 전 점검" 8개를 확인한 기록이다.

## 결과

| 점검할 것 | 결과 | 확인한 방법 |
|---|---|---|
| R1~R29가 모두 참이다 | 통과 | 배포본을 자동으로 눌러 29개를 모두 확인 |
| 모든 조합에서 AI 카드가 나온다 | 통과 | 배포본에서 6개 조합을 1번씩 뽑아 모두 성공 |
| AI를 꺼도 끝까지 돌아간다 | 통과 | 오류, 연결 끊김, 15초 무응답을 흉내 내 결정 화면까지 확인 |
| 장소를 네이버 지도에서 확인했다 | 통과 | 연우가 장소 확인표로 확인함 (2026-12-30). 웹 조사 결과는 아래 |
| 화면 코드와 GitHub에 API 키가 없다 | 통과 | 배포된 파일과 모든 커밋을 검색 |
| 아이폰과 안드로이드에서 어긋나지 않는다 | 통과 | 아이폰 사파리와 같은 종류의 엔진(WebKit)으로 화면 크기 3가지를 확인. 안드로이드는 Chrome에서 화면 크기 3가지(Galaxy, Pixel 7, 320×568)를 흉내 내 뽑기부터 결정까지 확인했고 밀리거나 잘린 곳이 없음. 연우가 실제 아이폰과 안드로이드에서도 확인함 (2026-12-30) |
| 밈 문구를 다시 읽었다 | 통과 | 연우가 다시 읽고 모두 그대로 쓰기로 함 (2026-12-30) |
| 무료 조건을 다시 확인했다 | 일부 통과 | 아래 무료 조건 |

## 점검하며 고친 것

- "백남준아트센터에서 기흥호수공원까지"처럼 방문 순서와 반대인 이름이 나왔다. 장소를 먼저 고른 뒤 순서대로 이름을 짓게 했다.
- 이름이 21자까지 길어져 8~16자로 줄이게 했다.
- 고친 뒤 6번 뽑아 5번 성공했다(1번은 과부하 503). "~에서 ~까지" 이름은 모두 방문 순서와 맞았고, 가장 긴 이름은 17자였다.
- 배포한 뒤에도 오산에서 "수목원에서 고인돌공원까지"가 나와, 오산의 순서를 미술관 → 수목원 → 고인돌공원으로 뒤집었다. 거리는 약 3.1km로 같다.

## 무료 조건

- **Vercel Hobby:** 비상업 용도만 되고 함수 호출은 월 100만 번까지다. PRD와 같다. ([공식 문서](https://vercel.com/docs/plans/hobby))
- **Gemini:** 공식 문서에는 무료 한도 숫자가 없고 AI Studio에서만 볼 수 있다. 다른 사이트에는 `gemini-3.5-flash-lite`가 1분에 15번, 하루 500번이라고 나온다. **정확한 값은 연우가 AI Studio에서 확인한다.** (Q13)
- 한도를 넘어도 예비 코스가 나오므로 서비스는 멈추지 않는다.

## 장소 웹 조사 (2026-12-30, Claude)

네이버 지도 확인에 참고하려고 조사한 기록이다. 지도 확인은 연우가 따로 마쳤다.

**입장료:** 유료 9곳이 모두 목록의 값과 같다.

| 근거 | 장소 |
|---|---|
| 공식 사이트 | [서울대공원 동물원](https://grandpark.seoul.go.kr/conts/contsView/ko/S001001001001.do) 5,000원, [국립과천과학관](https://smart.sciencecenter.go.kr/gcsci/info/info_fee.php) 4,000원, [광명동굴](https://gm.go.kr/cv/gc/CVGC_14000.jsp) 10,000원, [세미원](https://www.semiwon.or.kr/content.htm?page_id=guide) 7,000원 |
| 문화체육관광부 전시 안내 | 국립현대미술관 과천 3,000원, 수원시립미술관 4,000원 |
| 여행 정보 사이트나 블로그 | 화성행궁 2,000원, 인천개항박물관 500원, 동구릉 1,000원. **지도에서 한 번 더 볼 것** |

**문 닫는 날**
- 장기 휴관이나 폐업 소식은 찾지 못했다.
- 월요일에 쉬는 곳이 많다. 세미원은 12~2월 월요일, 광명동굴은 1월 4, 11, 18, 25일에 쉰다. (공식 공지)
- 1월 1일에 쉬는 곳이 있다: 시흥오이도박물관, 인천개항박물관, 정약용유적지, 김중업건축박물관, 안양박물관. (여행 정보 사이트 등)
- 서울대공원 동물원은 열지만, 공작마을은 조류 인플루엔자 때문에 2027년 3월 31일까지 볼 수 없다고 한다. 스카이리프트도 운행이 끝났다.

**자료를 찾지 못했거나 따로 찾지 않은 곳:** 공원, 시장, 거리는 대부분 운영 소식이 없었다. 기흥호수공원, 장안문, 차이나타운, 신포국제시장, 일산호수공원, 정발산공원, 밤리단길, 두물머리, 양수리전통시장, 오산 고인돌공원, 구리전통시장, 장자호수공원, 안양예술공원, 물의정원, 오이도 빨강등대는 지도에서 확인한다.

## 장소 확인표

2026-12-30에 연우가 확인했다. 알려 준 다른 점은 없다.

장소 이름을 누르면 네이버 지도가 열린다. 문을 닫았거나 입장료가 다르면 마지막 칸에 적는다. 입장료는 어른 1명 기준이다.

| 시·군 | 장소 | 입장료 | 다른 점 |
|---|---|---|---|
| 과천 | [서울대공원 동물원](https://map.naver.com/p/search/%EA%B3%BC%EC%B2%9C%20%EC%84%9C%EC%9A%B8%EB%8C%80%EA%B3%B5%EC%9B%90%20%EB%8F%99%EB%AC%BC%EC%9B%90) | 5,000원 | |
| 과천 | [국립현대미술관 과천](https://map.naver.com/p/search/%EA%B3%BC%EC%B2%9C%20%EA%B5%AD%EB%A6%BD%ED%98%84%EB%8C%80%EB%AF%B8%EC%88%A0%EA%B4%80%20%EA%B3%BC%EC%B2%9C) | 3,000원 | |
| 과천 | [국립과천과학관](https://map.naver.com/p/search/%EA%B3%BC%EC%B2%9C%20%EA%B5%AD%EB%A6%BD%EA%B3%BC%EC%B2%9C%EA%B3%BC%ED%95%99%EA%B4%80) | 4,000원 | |
| 용인 | [기흥호수공원](https://map.naver.com/p/search/%EC%9A%A9%EC%9D%B8%20%EA%B8%B0%ED%9D%A5%ED%98%B8%EC%88%98%EA%B3%B5%EC%9B%90) | 무료 | |
| 용인 | [백남준아트센터](https://map.naver.com/p/search/%EC%9A%A9%EC%9D%B8%20%EB%B0%B1%EB%82%A8%EC%A4%80%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0) | 무료 | |
| 용인 | [경기도박물관](https://map.naver.com/p/search/%EC%9A%A9%EC%9D%B8%20%EA%B2%BD%EA%B8%B0%EB%8F%84%EB%B0%95%EB%AC%BC%EA%B4%80) | 무료 | |
| 광명 | [광명동굴](https://map.naver.com/p/search/%EA%B4%91%EB%AA%85%20%EA%B4%91%EB%AA%85%EB%8F%99%EA%B5%B4) | 10,000원 | |
| 광명 | [기형도문학관](https://map.naver.com/p/search/%EA%B4%91%EB%AA%85%20%EA%B8%B0%ED%98%95%EB%8F%84%EB%AC%B8%ED%95%99%EA%B4%80) | 무료 | |
| 광명 | [도덕산 출렁다리](https://map.naver.com/p/search/%EA%B4%91%EB%AA%85%20%EB%8F%84%EB%8D%95%EC%82%B0%20%EC%B6%9C%EB%A0%81%EB%8B%A4%EB%A6%AC) | 무료 | |
| 시흥 | [시흥오이도박물관](https://map.naver.com/p/search/%EC%8B%9C%ED%9D%A5%20%EC%8B%9C%ED%9D%A5%EC%98%A4%EC%9D%B4%EB%8F%84%EB%B0%95%EB%AC%BC%EA%B4%80) | 무료 | |
| 시흥 | [오이도 선사유적공원](https://map.naver.com/p/search/%EC%8B%9C%ED%9D%A5%20%EC%98%A4%EC%9D%B4%EB%8F%84%20%EC%84%A0%EC%82%AC%EC%9C%A0%EC%A0%81%EA%B3%B5%EC%9B%90) | 무료 | |
| 시흥 | [오이도 빨강등대](https://map.naver.com/p/search/%EC%8B%9C%ED%9D%A5%20%EC%98%A4%EC%9D%B4%EB%8F%84%20%EB%B9%A8%EA%B0%95%EB%93%B1%EB%8C%80) | 무료 | |
| 수원 | [화성행궁](https://map.naver.com/p/search/%EC%88%98%EC%9B%90%20%ED%99%94%EC%84%B1%ED%96%89%EA%B6%81) | 2,000원 | |
| 수원 | [수원시립미술관](https://map.naver.com/p/search/%EC%88%98%EC%9B%90%20%EC%88%98%EC%9B%90%EC%8B%9C%EB%A6%BD%EB%AF%B8%EC%88%A0%EA%B4%80) | 4,000원 | |
| 수원 | [장안문](https://map.naver.com/p/search/%EC%88%98%EC%9B%90%20%EC%9E%A5%EC%95%88%EB%AC%B8) | 무료 | |
| 인천 | [차이나타운](https://map.naver.com/p/search/%EC%9D%B8%EC%B2%9C%20%EC%B0%A8%EC%9D%B4%EB%82%98%ED%83%80%EC%9A%B4) | 무료 | |
| 인천 | [인천개항박물관](https://map.naver.com/p/search/%EC%9D%B8%EC%B2%9C%20%EC%9D%B8%EC%B2%9C%EA%B0%9C%ED%95%AD%EB%B0%95%EB%AC%BC%EA%B4%80) | 500원 | |
| 인천 | [신포국제시장](https://map.naver.com/p/search/%EC%9D%B8%EC%B2%9C%20%EC%8B%A0%ED%8F%AC%EA%B5%AD%EC%A0%9C%EC%8B%9C%EC%9E%A5) | 무료 | |
| 고양 | [일산호수공원](https://map.naver.com/p/search/%EA%B3%A0%EC%96%91%20%EC%9D%BC%EC%82%B0%ED%98%B8%EC%88%98%EA%B3%B5%EC%9B%90) | 무료 | |
| 고양 | [정발산공원](https://map.naver.com/p/search/%EA%B3%A0%EC%96%91%20%EC%A0%95%EB%B0%9C%EC%82%B0%EA%B3%B5%EC%9B%90) | 무료 | |
| 고양 | [밤리단길](https://map.naver.com/p/search/%EA%B3%A0%EC%96%91%20%EB%B0%A4%EB%A6%AC%EB%8B%A8%EA%B8%B8) | 무료 | |
| 양평 | [두물머리](https://map.naver.com/p/search/%EC%96%91%ED%8F%89%20%EB%91%90%EB%AC%BC%EB%A8%B8%EB%A6%AC) | 무료 | |
| 양평 | [세미원](https://map.naver.com/p/search/%EC%96%91%ED%8F%89%20%EC%84%B8%EB%AF%B8%EC%9B%90) | 7,000원 | |
| 양평 | [양수리전통시장](https://map.naver.com/p/search/%EC%96%91%ED%8F%89%20%EC%96%91%EC%88%98%EB%A6%AC%EC%A0%84%ED%86%B5%EC%8B%9C%EC%9E%A5) | 무료 | |
| 오산 | [오산시립미술관](https://map.naver.com/p/search/%EC%98%A4%EC%82%B0%20%EC%98%A4%EC%82%B0%EC%8B%9C%EB%A6%BD%EB%AF%B8%EC%88%A0%EA%B4%80) | 무료 | |
| 오산 | [물향기수목원](https://map.naver.com/p/search/%EC%98%A4%EC%82%B0%20%EB%AC%BC%ED%96%A5%EA%B8%B0%EC%88%98%EB%AA%A9%EC%9B%90) | 무료 | |
| 오산 | [오산 고인돌공원](https://map.naver.com/p/search/%EC%98%A4%EC%82%B0%20%EC%98%A4%EC%82%B0%20%EA%B3%A0%EC%9D%B8%EB%8F%8C%EA%B3%B5%EC%9B%90) | 무료 | |
| 구리 | [동구릉](https://map.naver.com/p/search/%EA%B5%AC%EB%A6%AC%20%EB%8F%99%EA%B5%AC%EB%A6%89) | 1,000원 | |
| 구리 | [구리전통시장](https://map.naver.com/p/search/%EA%B5%AC%EB%A6%AC%20%EA%B5%AC%EB%A6%AC%EC%A0%84%ED%86%B5%EC%8B%9C%EC%9E%A5) | 무료 | |
| 구리 | [장자호수공원](https://map.naver.com/p/search/%EA%B5%AC%EB%A6%AC%20%EC%9E%A5%EC%9E%90%ED%98%B8%EC%88%98%EA%B3%B5%EC%9B%90) | 무료 | |
| 안양 | [안양예술공원](https://map.naver.com/p/search/%EC%95%88%EC%96%91%20%EC%95%88%EC%96%91%EC%98%88%EC%88%A0%EA%B3%B5%EC%9B%90) | 무료 | |
| 안양 | [김중업건축박물관](https://map.naver.com/p/search/%EC%95%88%EC%96%91%20%EA%B9%80%EC%A4%91%EC%97%85%EA%B1%B4%EC%B6%95%EB%B0%95%EB%AC%BC%EA%B4%80) | 무료 | |
| 안양 | [안양박물관](https://map.naver.com/p/search/%EC%95%88%EC%96%91%20%EC%95%88%EC%96%91%EB%B0%95%EB%AC%BC%EA%B4%80) | 무료 | |
| 남양주 | [물의정원](https://map.naver.com/p/search/%EB%82%A8%EC%96%91%EC%A3%BC%20%EB%AC%BC%EC%9D%98%EC%A0%95%EC%9B%90) | 무료 | |
| 남양주 | [다산생태공원](https://map.naver.com/p/search/%EB%82%A8%EC%96%91%EC%A3%BC%20%EB%8B%A4%EC%82%B0%EC%83%9D%ED%83%9C%EA%B3%B5%EC%9B%90) | 무료 | |
| 남양주 | [정약용유적지](https://map.naver.com/p/search/%EB%82%A8%EC%96%91%EC%A3%BC%20%EC%A0%95%EC%95%BD%EC%9A%A9%EC%9C%A0%EC%A0%81%EC%A7%80) | 무료 | |

## 친구가 쓰는 모습 보기

설명하지 않고 링크만 준다. 저장소가 공개이므로 친구 이름은 적지 않는다.

1. 최근에 하루가 비었는데 어디 갈지 못 정한 적이 있어? 그때 어떻게 했어?
2. 몇 번째 카드에서 골랐어? 못 골랐다면 왜?
3. 오늘 정말 비어 있다면 이 카드를 보고 출발할 것 같아? 무엇이 걸려?

| 친구 | 휴대폰 | 감자 → 가자를 알아챘나 | 1번 답 | 2번 답 | 3번 답 |
|---|---|---|---|---|---|
| A | | | | | |
| B | | | | | |
| C | | | | | |
| D | | | | | |
| E | | | | | |
