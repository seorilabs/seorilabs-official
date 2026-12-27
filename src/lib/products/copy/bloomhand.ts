import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/bloomhand/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 1170
});

/**
 * 문구 기준
 *
 * - 친구 상자는 확률형 아이템이고, 상자 친구는 연습을 뺀 판의 점수에 영향을 준다.
 *   이 두 가지와 확률 공개 주소를 줄이지 않는다.
 * - 화면은 App Store 등록 화면이다.
 */
export const bloomhandLanding: AppLandingSet = {
	defaultLocale: 'en',
	ko: {
		metaTitle: '블룸핸드 - 카드 족보로 꽃을 피우는 정원 로그라이크',
		metaDescription:
			'씨앗 카드로 포커 족보를 만들어 하루 목표를 채우는 한 손 카드 로그라이크입니다. 정원 친구 60종의 순서로 점수를 키우고 열흘을 버팁니다. 전면 광고는 없습니다.',
		kicker: '열흘 동안 가꾸는 카드 정원',
		title: '블룸핸드: 정원 카드 로그라이크',
		lead: '포커 족보를 알면 바로 시작할 수 있는 정원 카드 게임입니다. 하루에 주어진 물 여덟 방울을 아껴 카드를 바꾸고 점수를 내며, 갈수록 높아지는 목표를 열흘 동안 넘깁니다.',
		quickFacts: [
			'무료, 선택형 광고와 구매',
			'한 판 열흘',
			'확률형 상품 포함',
			'실제 돈을 거는 요소 없음'
		],
		video: {
			youtubeId: '-MKDD26G_fw',
			sectionTitle: '실제 플레이 화면',
			title: '블룸핸드: 정원 카드 로그라이크 – 포커 족보로 꽃을 피우는 플레이 영상',
			description:
				'카드 조합으로 꽃을 피우고, 시장에서 정원 친구를 데려오고, 날씨를 넘기는 과정을 실제 게임 화면으로 보여 줍니다.',
			uploadedOn: '2026-12-27',
			seconds: 26
		},
		installCtaTitle: '첫 꽃을 피워 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 전체이용가, App Store 12+',
		sections: [
			{
				kind: 'prose',
				id: 'turn',
				title: '물 여덟 방울로 하루를 꾸립니다',
				paragraphs: [
					'카드 조합으로 점수를 얻으면 물 두 방울, 카드를 바꾸면 한 방울이 듭니다. 지금 있는 패로 점수를 낼지, 한 방울을 써서 더 좋은 족보를 노릴지가 매번 고민거리입니다.',
					'카드를 고르는 순간 이번에 얻을 점수가 화면에 나옵니다. 계산은 게임이 하고, 선택은 직접 합니다. 목표를 채우고 남긴 물은 코인으로 바뀝니다.'
				],
				media: [
					shot('01-preview', '고른 카드로 얻을 점수 259점과 하루 목표 530점이 함께 보이는 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'friends',
				title: '친구를 놓는 순서가 전략입니다',
				items: [
					{
						title: '왼쪽부터 차례로',
						body: '화단에 앉힌 정원 친구는 왼쪽부터 능력을 씁니다. 점수를 더하는 친구와 배수를 올리는 친구의 자리를 바꾸면 같은 카드로도 결과가 달라집니다.'
					},
					{
						title: '장날 시장',
						body: '하루가 끝나면 코인으로 새 친구와 도구를 삽니다. 자리가 꽉 찼다면 누구를 내보낼지 정해야 합니다.'
					},
					{
						title: '3일, 6일, 9일의 날씨',
						body: '날씨마다 벌칙과 선물이 짝을 이룹니다. 서리가 내리면 초롱꽃 카드 점수가 사라지는 대신 하루 끝에 코인을 더 받습니다.'
					},
					{
						title: '도감과 정원',
						body: '화단에 들인 정원 친구가 늘수록 첫 화면의 정원이 자랍니다. 친구는 모두 60종입니다.'
					}
				],
				media: [
					shot('02-market', '도롱뇽과 반딧불이, 도구를 코인으로 사는 시장 화면'),
					shot('03-weather', '초롱꽃 카드 점수가 0이 되고 코인을 더 받는 서리 날씨 안내'),
					shot('04-collection', '만난 정원 친구가 하나씩 채워지는 도감 화면')
				]
			},
			{
				kind: 'prose',
				id: 'after',
				title: '열흘을 이긴 다음',
				paragraphs: [
					'한 번 이기면 무한 모드가 열립니다. 날마다 커지는 목표를 어디까지 넘길 수 있는지 시험하고 자기 최고 기록을 고쳐 갑니다. 다른 사람과 겨루는 순위표는 없습니다.',
					'열흘 판에는 난이도 다섯 단계와 시작 카드 여섯 종이 있어, 익숙해지면 조건을 바꿔 다시 도전할 수 있습니다.'
				],
				media: [shot('05-garden', '모은 친구가 모인 정원과 꽃 축제, 무한 모드 버튼이 있는 첫 화면')]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고, 결제, 확률형 상품',
				bullets: [
					'게임은 무료입니다. 판이 끝나면 카드와 정원 외형을 꾸미는 데 쓰는 씨앗을 받습니다. 광고는 이 씨앗을 두 배로 받거나 목표에 조금 모자랄 때 물을 더 받으려고 직접 고를 때만 나오며, 전면 광고는 없습니다.',
					'친구 상자는 무엇이 나올지 정해지지 않은 확률형 상품입니다. 상자 친구 20종과 강화는 연습을 뺀 모든 판에 나와 점수에 영향을 줄 수 있습니다.',
					'상자의 확률은 게임 안 상자 화면과 이 페이지 아래의 "확률 정보"에서 구매 전에 볼 수 있습니다.',
					'외형 상품과 후원 상품은 점수에 영향을 주지 않습니다. "광고 없는 정원"을 사면 씨앗 두 배와 열흘 판마다 한 번 받을 수 있는 물을 광고 없이 받습니다. 물을 더 받으면 점수를 더 낼 수 있습니다.',
					'진행 중인 판과 도감, 업적은 기기에만 저장합니다. Google이나 Apple 계정을 연결하면 새 기기에서 산 상자와 상자 친구를 되찾을 수 있습니다.'
				]
			}
		],
		faq: [
			{
				q: '포커를 몰라도 할 수 있나요?',
				a: '할 수 있습니다. 게임 안에서 카드 조합 목록을 볼 수 있고, 연습과 열흘 판에서는 추천 버튼이 지금 패에서 낼 만한 조합을 골라 줍니다.'
			},
			{
				q: '도박 게임인가요?',
				a: '아닙니다. 카드 족보만 빌려 왔고, 실제 돈을 걸거나 따는 기능이 없습니다.'
			},
			{
				q: '결제하지 않아도 끝까지 갈 수 있나요?',
				a: '네. 열흘 판과 무한 모드, 정원 친구 60종은 결제 없이 즐길 수 있습니다. 친구 상자에서 나오는 20종은 여기에 더해지는 별도 친구입니다.'
			},
			{
				q: '앱을 지웠다가 다시 깔면 어떻게 되나요?',
				a: '도감과 업적, 진행 중인 판은 기기에만 있어 사라집니다. 계정을 연결해 두었다면 구매한 상자와 상자 친구는 되찾을 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Bloomhand - a garden roguelike played with poker hands',
		metaDescription:
			'Build poker hands from seed cards to reach a daily goal in this one-handed roguelike. Line up 60 garden friends to grow your score and last ten days. No forced ads.',
		kicker: 'A ten-day card garden',
		title: 'Bloomhand: Poker Roguelike',
		lead: 'If you know a pair from a flush, you can start right away. Spend eight drops of water a day on swapping cards and scoring hands, and clear a rising goal for ten days.',
		quickFacts: [
			'Free, ads and purchases optional',
			'Ten days per run',
			'Contains random items',
			'No real-money play'
		],
		video: {
			youtubeId: 'fzommge0FvY',
			sectionTitle: 'See it in play',
			title: 'Bloomhand: Poker Roguelike – Garden Card Game Gameplay',
			description:
				'Bloom flowers with card combos, invite garden friends from the market and clear the weather, all recorded from the actual game.',
			uploadedOn: '2026-12-27',
			seconds: 26
		},
		installCtaTitle: 'Grow your first flower',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone on Google Play, 12+ on the App Store',
		sections: [
			{
				kind: 'prose',
				id: 'turn',
				title: 'Eight drops of water make a day',
				paragraphs: [
					'Scoring a hand costs two drops and swapping cards costs one. Each turn asks the same question: take the points you have, or spend a drop chasing a better hand?',
					'The score appears as soon as you select cards, so the game does the math and you make the call. Water left after you reach the goal becomes coins.'
				],
				media: [
					shot(
						'01-preview',
						'Selected cards worth 259 points shown next to a daily goal of 530',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'friends',
				title: 'The order of your friends is the plan',
				items: [
					{
						title: 'Left to right',
						body: 'Garden friends in your bed act from the left. Swap one that adds points with one that raises the multiplier and the same cards score differently.'
					},
					{
						title: 'Market day',
						body: 'Spend coins on new friends and tools after each day. When the bed is full, someone has to go.'
					},
					{
						title: 'Weather on days 3, 6, and 9',
						body: 'Each kind pairs a penalty with a gift. Frost wipes out points from Bell cards but pays extra coins at the end of the day.'
					},
					{
						title: 'Garden Book',
						body: 'The garden on the first screen fills in as more of the 60 friends join your bed.'
					}
				],
				media: [
					shot('02-market', 'Market with a salamander, a firefly, and tools for sale', true),
					shot('03-weather', 'Frost notice: Bell card points become 0 and coins increase', true),
					shot('04-collection', 'Garden Book with a few of the 60 friends revealed', true)
				]
			},
			{
				kind: 'prose',
				id: 'after',
				title: 'After the tenth day',
				paragraphs: [
					'Your first win opens Endless, where goals keep rising until you fall short and your own best run is the only thing to beat. There is no public leaderboard.',
					'The ten-day run has five difficulty steps and six starting pouches, so you can change the conditions once it feels familiar.'
				],
				media: [
					shot(
						'05-garden',
						'First screen with the growing garden, Flower Festival, and Endless',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, purchases, and random items',
				bullets: [
					'The game is free. Each run earns seeds to spend on how your cards and garden look. Ads play only when you choose one, either to double those seeds or to get extra water when you fall just short of a goal. There are no full-screen ads between turns.',
					'Friend Boxes are random items. The 20 box friends and their upgrades appear in every mode except practice and can affect your score.',
					'Before you buy, you can see the odds on the box screen in the game and under "Odds Disclosure" at the bottom of this page.',
					'Cosmetics and supporter items do not affect scores. The ad-free garden gives you double seeds and extra water once per ten-day run without watching an ad, and extra water can mean extra points.',
					'Runs, collection, and achievements are saved only on your device. Linking a Google or Apple account lets you recover purchased boxes and box friends on a new device.'
				]
			}
		],
		faq: [
			{
				q: 'Do I need to know poker?',
				a: 'No. A list of card combos is one tap away, and in practice and ten-day runs the Suggest button picks a playable combo from your hand.'
			},
			{
				q: 'Is this gambling?',
				a: 'No. It borrows poker hands for scoring, and you cannot bet or win real money.'
			},
			{
				q: 'Can I finish it without paying?',
				a: 'Yes. The ten-day run, Endless, and all 60 garden friends are playable without a purchase. The 20 friends from boxes are extra.'
			},
			{
				q: 'What happens if I reinstall?',
				a: 'Your collection, achievements, and current run are stored on the device and will be gone. Purchased boxes and box friends come back if you linked an account beforehand.'
			}
		],
		support: landingSupport.en
	}
};
