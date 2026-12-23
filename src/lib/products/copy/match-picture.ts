import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/match-picture/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 문구 기준
 *
 * - Android 1.1.1과 iOS 1.1.10은 같은 규칙의 게임이다. 정원, 코인, 상점, 미션은 1.1.0에서
 *   없앴으므로 예전 스토어 설명에 남아 있어도 쓰지 않는다.
 * - 화면은 App Store 등록 화면이다.
 */
export const matchPictureLanding: AppLandingSet = {
	ko: {
		metaTitle: '같은 그림 찾기 - 카드 두 장에서 짝을 찾는 순발력 게임',
		metaDescription:
			'그림이 8개씩 있는 카드 두 장에서 공통 그림 하나를 찾습니다. 열 번을 얼마나 빨리 맞히는지 겨룹니다. 한 판이 짧고 규칙이 하나뿐인 무료 게임입니다.',
		kicker: '열 번 맞히는 시간 기록 게임',
		title: '같은 그림 찾기',
		lead: '위아래 카드에는 그림이 8개씩 있고, 양쪽에 모두 있는 그림은 언제나 하나입니다. 아래 카드에서 그 그림을 누르면 다음 카드로 넘어갑니다. 열 번을 가장 빨리 끝내는 것이 목표입니다.',
		quickFacts: ['무료, 전면 광고', '한 판에 열 문제', '레벨과 상점 없음', '한국어 / English'],
		installCtaTitle: '첫 기록을 재 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'rule',
				title: '반드시 하나는 겹칩니다',
				paragraphs: [
					'그림은 모두 57가지입니다. 카드마다 그중 8개가 담기는데, 어떤 두 장을 골라도 겹치는 그림이 정확히 하나가 되도록 짜여 있습니다. 못 찾겠다 싶어도 답은 늘 화면 안에 있습니다.',
					'같은 그림이라도 카드마다 크기와 방향이 다릅니다. 모양을 하나씩 대조하기보다 색이나 윤곽으로 훑는 편이 빠를 때가 많습니다.'
				],
				media: [
					shot(
						'01-round',
						'위아래 카드에 그림이 8개씩 놓여 있고 남은 카드 수와 시간이 보이는 게임 화면'
					),
					shot('02-guide', '카드에 그림이 8개씩 있다고 알려 주는 첫 안내 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'pace',
				title: '기록을 줄이는 재미',
				items: [
					{
						title: '틀리면 1.5초 멈춤',
						body: '잘못 누르면 잠깐 동안 다음 입력을 받지 않습니다. 아무 그림이나 연달아 누르는 것보다 확인하고 누르는 쪽이 빠릅니다.'
					},
					{
						title: '10초가 지나면 힌트',
						body: '한 문제에서 10초를 넘기면 정답 그림이 살짝 흔들립니다. 막혀서 판을 포기할 일은 없습니다.'
					},
					{
						title: '구간별 막대',
						body: '초시계는 첫 정답을 맞힌 뒤부터 갑니다. 결과 화면에서 그 뒤 아홉 구간에 걸린 시간을 막대로 비교하면 어디서 막혔는지 바로 보입니다.'
					}
				],
				media: [
					shot('03-result', '완료 시간 19초와 구간별 막대, 최고 기록 갱신 표시가 있는 결과 화면')
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 기록 저장',
				bullets: [
					'게임은 무료이고 사야 하는 아이템이 없습니다.',
					'결과 화면에서 다시하기를 누를 때 전면 광고가 나올 수 있습니다. 문제를 푸는 동안에는 나오지 않습니다.',
					'최고 기록과 설정은 기기에 저장합니다. 순위표는 Android에서는 Google Play 게임즈, iPhone에서는 Game Center를 씁니다.',
					'iPhone 버전의 데이터 처리는 전용 처리방침에, Android 버전은 서리랩스 공통 처리방침에 적어 두었습니다.'
				]
			}
		],
		faq: [
			{
				q: '두 카드에 같은 그림이 없는 경우도 있나요?',
				a: '없습니다. 모든 카드 조합에서 겹치는 그림이 하나가 되도록 만들어, 언제나 답이 하나 있습니다.'
			},
			{
				q: '난이도나 스테이지가 있나요?',
				a: '없습니다. 누구나 같은 규칙으로 열 문제를 풀고 시간만 겨룹니다. 어제의 나와 비교하기 좋은 방식입니다.'
			},
			{
				q: '예전에 있던 정원과 코인은 어디로 갔나요?',
				a: '2026년 가을 업데이트에서 정원, 코인, 상점과 미션을 없애고 처음의 단순한 게임으로 돌아갔습니다.'
			},
			{
				q: '아이폰에서는 이름이 다른가요?',
				a: 'App Store에는 "같은 그림 찾아보기"로 올라가 있습니다. 규칙은 Android 버전과 같습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Match Picture - spot the one symbol two cards share',
		metaDescription:
			'Two cards, eight pictures each, and exactly one in common. Find it ten times as fast as you can. A free reaction game with one rule and very short rounds.',
		kicker: 'Ten matches against the clock',
		title: 'Match Picture',
		lead: 'There are eight pictures on the top card and eight on the bottom one, and exactly one appears on both. Tap it on the bottom card to move on. Finish ten as fast as you can.',
		quickFacts: [
			'Free with full-screen ads',
			'Ten matches per game',
			'No levels or shop',
			'English / Korean'
		],
		installCtaTitle: 'Set your first time',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'rule',
				title: 'There is always exactly one match',
				paragraphs: [
					'The deck uses 57 pictures. Each card holds eight of them, arranged so that any two cards have one picture in common. When you feel stuck, the answer is still on the screen.',
					'The same picture can be turned or sized differently on each card. Scanning for a color or an outline is often quicker than comparing shapes one by one.'
				],
				media: [
					shot(
						'01-round',
						'A round with eight pictures on each of two cards, cards left, and the timer',
						true
					),
					shot('02-guide', 'First-run guide explaining that each card shows eight pictures', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'pace',
				title: 'Shaving off seconds',
				items: [
					{
						title: 'A wrong tap costs 1.5 seconds',
						body: 'The game ignores taps for a moment after a miss, so looking first beats tapping everything.'
					},
					{
						title: 'A nudge after ten seconds',
						body: 'Spend more than ten seconds on one pair and the right picture gives a small shake. You never have to abandon a game.'
					},
					{
						title: 'Nine splits at a glance',
						body: 'The clock starts after your first match. Nine bars on the result screen show the time between matches from there, so you can see where you got stuck.'
					}
				],
				media: [
					shot(
						'03-result',
						'Result screen with a 19-second finish, nine split bars, and a new best label',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads and saved records',
				bullets: [
					'The game is free and there are no items to buy.',
					'A full-screen ad may appear when you press Retry on the result screen. Ads never interrupt a round.',
					'Your best time and settings are saved on your device. Leaderboards use Google Play Games on Android and Game Center on iPhone.',
					'The iPhone version has its own privacy policy. The Android version is covered by the general Seori Labs policy.'
				]
			}
		],
		faq: [
			{
				q: 'Can two cards have nothing in common?',
				a: 'No. The deck is built so every pair of cards shares one picture, and only one.'
			},
			{
				q: 'Are there levels or difficulty settings?',
				a: 'No. Everyone solves ten pairs under the same rule, which makes your own earlier time the thing to beat.'
			},
			{
				q: 'What happened to the garden and coins?',
				a: 'An update in fall 2026 removed the garden, coins, shop, and missions and went back to the original simple game.'
			},
			{
				q: 'Is it called something else on iPhone?',
				a: 'Yes, the App Store lists it as "Match Symbols". The rules are the same as on Android.'
			}
		],
		support: landingSupport.en
	}
};
