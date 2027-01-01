import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/toybox-dispatch/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/** 공개판 1.1.1은 40판이다. 스토어 문구와 스토어 화면은 20판이던 1.0.0 기준이라 화면은 저장소의 40판 등록 화면을 쓴다. */
export const toyboxDispatchLanding: AppLandingSet = {
	ko: {
		metaTitle: '장난감 포장소 - 선반을 밀어 주문대로 담는 순서 퍼즐',
		metaDescription:
			'선반 세 줄과 임시 칸 두 개로 장난감을 주문 순서대로 포장하는 퍼즐입니다. 40판의 난이도 흐름, 7판 풀이 예시, 막혔을 때 확인할 것과 광고 힌트 조건을 정리했습니다.',
		kicker: '머그, 별, 공을 순서대로',
		title: '장난감 포장소',
		lead: '주문서에는 머그, 별, 공이 정해진 순서로 적혀 있습니다. 선반을 한 번 밀면 맨 오른쪽 장난감 하나가 나오고, 지금 차례가 아니면 임시 칸으로 들어갑니다. 임시 칸이 두 개뿐이라 무엇을 먼저 꺼낼지 미리 읽어야 합니다.',
		quickFacts: [
			'무료, 인앱결제 없음',
			'퍼즐 40판',
			'시간 제한 없음',
			'5판부터 선택형 광고 힌트',
			'퍼즐은 오프라인 가능',
			'한국어 / English'
		],
		installCtaTitle: '1판부터 포장해 보기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: '규칙은 선반 세 줄과 임시 칸 두 개가 전부입니다',
				paragraphs: [
					'선반은 세 줄이고 한 줄에 장난감이 최대 세 개 놓입니다. 초록 손잡이를 오른쪽으로 밀면 맨 오른쪽 장난감이 하나 나옵니다. 맨 앞 주문과 같으면 바로 상자에 담기고, 다르면 임시 칸에 들어가 기다립니다.',
					'임시 칸에 있는 장난감은 차례가 오면 저절로 포장됩니다. 꺼내는 데 따로 손을 쓰지 않아도 됩니다. 주문을 끝까지 채우면 그 판의 스탬프를 받고 다음 판이 열립니다.'
				],
				media: [
					shot('01-home', '장난감이 놓인 선반 세 줄과 첫 포장 시작 버튼이 있는 첫 화면'),
					shot('03-packed', '1판을 마치고 40개 가운데 첫 스탬프를 받은 포장 완료 창')
				]
			},
			{
				kind: 'prose',
				id: 'level-seven',
				title: '7판으로 보는 생각하는 법',
				paragraphs: [
					'화면은 7판을 세 번 민 상태입니다. 별 두 개가 임시 칸을 모두 차지했고 지금 주문은 공, 그다음 주문은 머그 두 개입니다. 공은 첫째 줄과 셋째 줄에 하나씩 있어서 어느 쪽을 밀어도 이번 주문은 채워집니다.',
					'첫째 줄 공을 꺼내면 머그 하나를 담은 뒤에 막힙니다. 남은 머그가 셋째 줄 공 뒤에 있는데 그 공을 놓아둘 임시 칸이 없기 때문입니다. 셋째 줄 공을 꺼내면 뒤에 있던 머그가 나와 주문 두 개를 이어서 채우고, 별과 공까지 순서대로 끝납니다.',
					'같은 장난감이 두 줄에 있다면 그 뒤에 무엇이 숨어 있는지 먼저 보세요. 7판부터는 이런 선택이 자주 나옵니다.'
				],
				media: [
					shot('02-level-7', '7판 화면, 임시 칸에 별 두 개가 있고 다음 주문은 공과 머그 두 개')
				]
			},
			{
				kind: 'feature-list',
				id: 'forty-levels',
				title: '40판은 이런 순서로 어려워집니다',
				items: [
					{
						title: '1판에서 3판',
						body: '장난감은 세 개에서 다섯 개이고, 임시 칸을 쓰지 않아도 풀 수 있습니다. 주문과 선반을 짝짓는 법만 익히면 됩니다.'
					},
					{
						title: '4판에서 12판',
						body: '임시 칸을 적어도 하나는 써야 합니다. 처음으로 칸이 필요한 순간이 오면 게임이 쓰는 법을 알려 줍니다.'
					},
					{
						title: '13판에서 24판',
						body: '두 칸을 모두 써야 풀리는 판이 이어집니다. 첫수를 잘못 고르면 그때부터 풀 수 없게 되는 판도 섞여 있습니다.'
					},
					{
						title: '25판에서 40판',
						body: '25판은 한 칸으로도 풀리는 쉬어 가는 판이고, 그 뒤로는 다시 두 칸이 모두 필요합니다. 장난감은 한 판에 많아야 아홉 개입니다.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: '막혔을 때 확인할 것',
				items: [
					{
						title: '임시 칸을 비울 주문이 언제 오나요',
						body: '넣으려는 장난감의 주문이 한참 뒤라면 그 칸은 오래 막힙니다. 곧 차례가 올 장난감을 넣는 쪽이 안전합니다.'
					},
					{
						title: '되돌리기는 몇 번이든 됩니다',
						body: '되돌리기는 판을 시작한 순간까지 거슬러 올라갈 수 있고 횟수 제한이 없습니다. 막힌 자리에서 두세 수 앞으로 돌아가 다른 줄을 밀어 보세요.'
					},
					{
						title: '마지막 주문부터 거꾸로 보기',
						body: '주문서의 끝에 오는 장난감이 선반 맨 안쪽에 있다면 그 줄은 나중에 밀어도 됩니다. 급하게 비울 줄과 남겨 둘 줄이 나뉩니다.'
					},
					{
						title: '다른 판으로 옮기기 전에',
						body: '앱을 닫았다 열면 풀던 자리에서 이어집니다. 그러나 단계 목록에서 다른 판을 열면 풀던 판의 이동 기록이 지워집니다.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고 힌트와 개인정보',
				bullets: [
					'게임은 무료이며 인앱결제가 없습니다.',
					'광고는 힌트를 받겠다고 직접 고를 때만 나옵니다. 4판을 마친 뒤 5판부터 쓸 수 있고, 한 편을 끝까지 보면 다음에 밀 선반 하나를 알려 줍니다.',
					'힌트 광고는 앱을 한 번 켰을 때 두 번, 하루에 네 번까지이며 3분 간격을 둡니다. 광고를 보지 않아도 모든 판을 풀 수 있습니다.',
					'광고를 제공하는 Google의 SDK가 IP 주소, 기기와 광고 식별자 등을 처리할 수 있습니다. 지역에 따라 설정에서 광고 개인정보 선택을 바꿀 수 있습니다.',
					'회원가입이 없고 스탬프와 풀던 퍼즐은 기기에만 저장합니다. 퍼즐 기록을 게임 서버로 보내지 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '비행기 안에서도 할 수 있나요?',
				a: '네, 모든 퍼즐은 연결 없이 풀립니다. 광고 힌트만 인터넷이 필요합니다.'
			},
			{
				q: '힌트를 눌렀는데 되돌리라는 말만 나옵니다.',
				a: '지금 배치로는 더 풀 수 없다는 뜻입니다. 이때는 광고를 보여 주지 않으니, 몇 수 되돌리거나 판을 다시 시작한 뒤 힌트를 눌러 보세요.'
			},
			{
				q: '앞의 판을 건너뛸 수 있나요?',
				a: '건너뛸 수는 없고 한 판을 끝내야 다음 판이 열립니다. 이미 마친 판은 단계 목록에서 언제든 다시 풀 수 있습니다.'
			},
			{
				q: '스토어 화면에는 20판이라고 나오는데 몇 판인가요?',
				a: '40판입니다. 스토어의 20판이라는 글과 사진은 처음 공개했을 때의 것입니다.'
			},
			{
				q: 'iPhone에서도 받을 수 있나요?',
				a: '지금은 Google Play에서만 받을 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Toybox Dispatch - a sliding tray puzzle about packing order',
		metaDescription:
			'Pack mugs, stars, and balls in order with three trays and two holding slots. See how the 40 levels build up, a worked example from level 7, and how hints work.',
		kicker: 'Mug, star, ball, in that order',
		title: 'Toybox Dispatch',
		lead: "The order slip lists mugs, stars, and balls in a fixed sequence. Slide a tray and its rightmost toy comes out. If it is not that toy's turn, it goes to a holding slot, and there are only two of those. The puzzle is working out which toy to let go of first.",
		quickFacts: [
			'Free, no in-app purchases',
			'40 puzzles',
			'No timer',
			'Optional ad hints from level 5',
			'Puzzles work offline',
			'English / 한국어'
		],
		installCtaTitle: 'Pack the first box',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: 'Three trays, two slots, and that is the rulebook',
				paragraphs: [
					'Each of the three trays holds up to three toys. Pull the green handle to the right and the toy at the right end drops out. If it matches the first order, it goes straight into the box. If it does not, it waits in a holding slot.',
					'A waiting toy packs itself the moment its turn comes, so you never have to take it out by hand. Fill every order to earn the stamp for that level and open the next one.'
				],
				media: [
					shot(
						'01-home',
						'The home screen with three trays of toys and a Start packing button',
						true
					),
					shot('03-packed', 'The Packed! window after level 1 with the first of 40 stamps', true)
				]
			},
			{
				kind: 'prose',
				id: 'level-seven',
				title: 'Thinking it through: level 7',
				paragraphs: [
					'The picture shows level 7 after three slides. Two stars fill both holding slots, the current order is a ball, and two mugs come after it. There is a ball at the end of the top tray and another at the end of the bottom tray. Either one fills the order.',
					'Take the top ball and you pack one more mug before everything jams. The other mug sits behind the bottom ball, and there is no free slot to put that ball in. Take the bottom ball instead and the mug behind it comes free. Both mug orders go through, and the stars and the last ball follow.',
					'So when the same toy is at the end of two trays, look at what is behind each one. From level 7 on, you will face that choice often.'
				],
				media: [
					shot(
						'02-level-7',
						'Level 7 with two stars in the holding slots and orders for a ball and two mugs',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'forty-levels',
				title: 'How the 40 levels build up',
				items: [
					{
						title: 'Levels 1 to 3',
						body: 'Three to five toys, and no need for the holding slots. You only learn to match a tray to an order.'
					},
					{
						title: 'Levels 4 to 12',
						body: 'At least one slot is needed from here. The game explains the slots the first time you cannot do without one.'
					},
					{
						title: 'Levels 13 to 24',
						body: 'Every level needs both slots. In some of them the wrong first slide already makes the board unsolvable.'
					},
					{
						title: 'Levels 25 to 40',
						body: 'Level 25 is a breather that one slot can solve. After that you need both again. No level has more than nine toys.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: 'What to check when you are stuck',
				items: [
					{
						title: 'When will that slot be free again?',
						body: 'A toy whose order is far down the slip will block its slot for a long time. Park the one that is due soon.'
					},
					{
						title: 'Undo as often as you like',
						body: 'Undo goes all the way back to the start of the level and has no limit. Step back two or three slides from the jam and try another tray.'
					},
					{
						title: 'Read the slip from the end',
						body: 'If the last order is the toy deepest in a tray, that tray can wait. This separates the trays you must empty from the ones you can leave.'
					},
					{
						title: 'Before you switch levels',
						body: 'Closing the app keeps your place. Opening a different level from the list does not, and the moves in the current one are lost.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Hint ads and your data',
				bullets: [
					'The game is free and sells nothing inside the app.',
					'An ad plays only when you ask for a hint. Hints open at level 5, after you finish level 4, and watching one ad to the end points out the next tray to slide.',
					'Hint ads are limited to two each time you open the app and four a day, at least three minutes apart. Every level can be solved without them.',
					"Google's ad SDK may process data such as your IP address and device and advertising identifiers. Depending on your region, you can change your ad privacy choices in Settings.",
					'There is no account. Stamps and the puzzle in progress are saved on the device and are not sent to a game server.'
				]
			}
		],
		faq: [
			{
				q: 'Can I play on a plane?',
				a: 'Yes. Every puzzle works without a connection. Only the ad hints need the internet.'
			},
			{
				q: 'I tapped Hint and it told me to undo. Why?',
				a: 'The board can no longer be solved from where you are, so the game does not play an ad. Undo a few slides or restart, then ask again.'
			},
			{
				q: 'Can I skip a level?',
				a: 'No, each level opens the next. Any level you have finished can be replayed from the list.'
			},
			{
				q: 'The store page says 20 puzzles. How many are there?',
				a: 'There are 40. The text and pictures on the store page still show the 20 puzzles of the first release.'
			},
			{
				q: 'Is there an iPhone version?',
				a: 'Not at the moment. For now it can be installed only from Google Play on Android.'
			}
		],
		support: landingSupport.en
	}
};
