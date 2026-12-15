# 공식 홈에서 기업도감으로 연결

firmdex-site-link v1, 2026-12-15. 기준 커밋은 c8e1f18bd6b081ed3fe6ff64348239e30ece09c5다. 카드 문구와 공개 승인을 기다리고 있다.

## 진입 경로와 사전 확인

홈에서 웹 서비스를 찾는 사람이 서울 아파트 차트와 기업도감 중 하나를 선택한다. 두 번째 카드 제목을 누르면 [기업도감](https://firmdex.seorilabs.com/) 홈이 열린다. 데스크톱에서는 두 카드를 나란히, 모바일에서는 서울 아파트 차트 아래에 기업도감을 배치한다.

2026년 12월 15일 기업도감의 ‘오늘의 발견’에서 (주)용산아산공장을 선택하거나 같은 [사업장 주소](https://firmdex.seorilabs.com/company/?id=009525d7de838f80dadf92bd)를 직접 열었다. Chromium과 WebKit 1440px에서 Google 태그 관리자 허용과 차단을 조합한 여덟 경우 모두 상세 자료를 받았다. 데이터 요청에 503 응답을 한 번 모의했을 때 두 브라우저에서 같은 오류 문구가 나왔고 다시 시도하면 상세가 열렸다. 최초 오류의 원인은 확인되지 않았다.

## 카드 문구 초안

**기업도감**

전국 사업장의 국민연금 가입자 규모와 추정 평균 연봉을 업종과 지역별로 찾아봅니다. 국민연금공단과 금융감독원이 공개한 자료를 정리합니다.

배지는 ‘웹사이트’와 ‘공공데이터’를 사용한다.

**Firmdex**

Explore Korean workplaces by size, industry, region, and estimated average salary, compiled from public pension and corporate disclosure data.

배지는 ‘Website’와 ‘Korean only’를 사용한다.

## 구현 범위와 검증

기존 `HomePage.svelte`의 `section#web`과 카드 스타일을 사용한다. `src/lib/content.ts`의 두 언어별 `web.sites`에만 추가한다. 앱 원장, 앱 수, 출시 채널, 광고 설정과 기업도감 코드는 변경하지 않는다. 별도 데이터 요청이나 저장은 없다.

1. L1 개발 환경에서 `npm run check`와 `npm run build`의 후속 검사까지 통과한다.
2. 한국어와 영어 홈을 Chromium 1440px와 WebKit 390px에서 열어 두 제목, 설명, 배지, 링크 순서와 목적지, 키보드 초점, 줄바꿈과 가로 넘침, 스크립트 오류를 확인한다. 기존 링크는 https://apt.seorilabs.com/ 이다.
3. 문구와 공개 승인 후에만 자동 배포되는 main에 병합한다. 병합 커밋의 검수 근거를 중앙 검증기로 확인하고 development-evidence 릴리스에 올린다. 공개 홈과 /en/에서 두 링크를 다시 확인한다. 문제가 있으면 카드 추가만 되돌린다.
