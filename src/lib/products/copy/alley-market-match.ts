import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/alley-market-match/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 규칙과 수치는 Google Play 공개 버전 1.1.4의 godot/data와 scripts/core에서 옮겼다.
 * App Store 1.1.9도 스테이지와 코인 데이터가 같다. 화면은 스토어 등록 화면이다.
 */
export const alleyMarketMatchLanding: AppLandingSet = {
	ko: {
		metaTitle: '마켓팝: 매치3 퍼즐 - 주문서를 채우는 골목시장 퍼즐',
		metaDescription:
			'재료를 세 개 이상 맞춰 주문서를 채우는 매치3 퍼즐입니다. 특수 타일을 만들고 합치는 법, 상자와 끈이 풀리는 조건, 손님을 놓치지 않는 요령을 스테이지 50개 기준으로 정리했습니다.',
		kicker: '주문서를 들고 골목을 되살리는 퍼즐',
		title: '마켓팝: 매치3 퍼즐',
		lead: '쌀과 생선, 사과를 줄 맞춰 모아 가게에 들어온 주문을 채우는 매치3 퍼즐입니다. 시간제한은 없고 이동 횟수만 정해져 있어서, 한 번 옮기기 전에 충분히 살펴볼 수 있습니다.',
		quickFacts: [
			'무료, 인앱결제 없음',
			'광고는 보상을 고를 때만',
			'스테이지 50개, 챕터 9개',
			'시간제한 없음',
			'한국어 / English'
		],
		installCtaTitle: '첫 주문을 받아 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'orders',
				title: '한 판은 주문서 한 장입니다',
				paragraphs: [
					'첫 스테이지의 주문은 쌀 12개이고 이동은 15번입니다. 옆 칸과 자리를 바꿔 같은 재료를 세 개 이상 이으면 사라지면서 주문 수량이 줄어듭니다. 맞춰지지 않는 방향으로는 움직이지 않으니 헛되이 횟수를 쓸 일은 없습니다. 5초 동안 가만히 있으면 맞출 수 있는 자리를 알려 줍니다.',
					'별은 남긴 이동으로 정해집니다. 처음 받은 이동의 35% 이상을 남기면 셋, 15% 이상이면 둘입니다. 15번짜리 첫 판이라면 6번을 남겨야 별 셋이 됩니다. 이기고 남은 이동은 한 줄을 지우는 특수 타일로 바뀌어 차례로 터집니다.'
				],
				media: [
					shot(
						'01-first-order',
						'이동 12번과 쌀 6개가 남은 첫 스테이지. 아래에 심볼을 드래그해 주문을 완성하라는 안내가 있다'
					),
					shot('02-order-complete', '주문 완료 화면에서 별 셋과 20코인을 받은 모습')
				]
			},
			{
				kind: 'feature-list',
				id: 'specials',
				title: '특수 타일을 만들고 합치는 법',
				items: [
					{
						title: '네 개를 한 줄로',
						body: '라인 타일이 생깁니다. 터지면 가로나 세로 한 줄이 통째로 사라집니다.'
					},
					{
						title: 'L자나 T자로',
						body: '폭탄이 생겨 주변 3칸 × 3칸을 지웁니다. 구석에 몰린 상자를 치울 때 쓰기 좋습니다.'
					},
					{
						title: '다섯 개를 한 줄로',
						body: '바구니가 생깁니다. 터뜨리면 바구니를 만들 때 맞춘 재료가 판에서 모두 사라지므로, 주문에 많이 남은 재료로 다섯 개를 이어 두면 좋습니다.'
					},
					{
						title: '특수 타일끼리',
						body: '라인 둘은 십자로, 라인과 폭탄은 세 줄씩, 폭탄 둘은 5칸 × 5칸을 지웁니다. 바구니 둘을 합치면 판 전체가 비워집니다. 이때는 같은 재료가 아니어도 바꿀 수 있습니다.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'chapters',
				title: '뒤로 가면 달라지는 조건',
				items: [
					{
						title: '6번 스테이지, 나무 상자',
						body: '상자는 바로 옆 칸에서 재료가 사라질 때 부서집니다. 21번부터 섞여 나오는 쇠띠 상자는 두 번 맞혀야 합니다.'
					},
					{
						title: '11번 스테이지, 빵',
						body: '여섯 번째 재료인 빵이 섞여 나오고 13번에서 처음 주문에 들어갑니다. 13번부터는 가운데나 모서리에 빈칸이 뚫린 판도 있어 이어 맞추기가 까다로워집니다.'
					},
					{
						title: '12번 스테이지, 끈',
						body: '끈에 묶인 재료는 그 재료를 직접 맞춰야 풀립니다. 처음 맞출 때는 끈만 풀리고 재료는 주문에 들어가지 않습니다.'
					},
					{
						title: '31번 스테이지, 기다리는 손님',
						body: '북적이는 시장과 점심 러시 챕터에서는 손님이 세 명씩 줄을 섭니다. 아래에서 따로 설명합니다.'
					}
				],
				media: [
					shot('03-shop-map', '첫 가게 챕터를 10 / 10으로 마치고 진열대 수리 챕터가 열린 상점 지도')
				]
			},
			{
				kind: 'prose',
				id: 'customers',
				title: '손님이 줄을 서는 스테이지',
				paragraphs: [
					'손님마다 원하는 재료와 인내심이 적혀 있고, 이동할 때마다 세 명의 인내심이 모두 1씩 줄어듭니다. 인내심이 5번에서 8번뿐이라 큰 연쇄만 기다리다가는 놓치기 쉽습니다. 숫자가 가장 작은 손님의 재료부터 맞추고, 여유가 있을 때 특수 타일을 준비하세요.',
					'같은 재료를 원하는 손님이 둘이면 앞에 선 손님부터 받습니다. 스테이지마다 두 명이나 세 명까지는 놓쳐도 괜찮지만, 별 셋을 받으려면 한 명도 그냥 보내지 않아야 합니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 코인, 하트',
				bullets: [
					'광고는 세 군데에서 버튼을 눌렀을 때만 나옵니다. 진 판에서 이동 5번 더 받기, 이긴 판의 코인을 한 번 더 받기, 하트 하나 채우기입니다. 저절로 뜨는 전면광고와 배너는 없습니다.',
					'현금으로 파는 상품은 없습니다. 코인은 별을 새로 딸 때, 챕터를 마칠 때, 출석할 때 받아서 시작 부스터와 망치, 이어 하기에 씁니다.',
					'스테이지에 지면 하트가 하나 줄고 30분마다 하나씩, 다섯 개까지 찹니다. 이긴 판은 하트를 쓰지 않습니다.',
					'깬 스테이지와 별, 코인, 하트는 이 기기의 저장 파일에 들어갑니다. 회원 가입이 없어서 앱을 지우면 처음부터 다시 시작합니다.',
					'스테이지별 승패와 아이템 사용을 Google Analytics로 모아 어려운 판을 고치는 데 씁니다. 보상 광고는 개인 맞춤이 아닌 광고를 요청하고, 본 뒤 서버에서 확인한 다음 보상을 줍니다.'
				]
			}
		],
		faq: [
			{
				q: '같은 판에서 계속 지면 어떻게 하나요?',
				a: '세 번 연달아 지면 다음 도전에 폭탄 하나가 공짜로 놓입니다. 그래도 어렵다면 처음에 세 개를 주는 망치로 마지막 한두 칸을 직접 없애 보세요. 망치도 이동 한 번을 쓰니 이동이 남아 있을 때 써야 합니다.'
			},
			{
				q: '깬 스테이지를 반복하면 코인이 모이나요?',
				a: '별을 더 땄을 때만 그 차이만큼 줍니다. 별 하나는 5코인, 둘은 12코인, 셋은 20코인이라 처음부터 여유 있게 깨는 편이 이득입니다.'
			},
			{
				q: '더 맞출 곳이 없으면 지나요?',
				a: '게임이 판을 다시 섞어 줍니다. 드물게 섞어도 길이 나오지 않으면 그 스테이지를 다시 시작하라고 알려 줍니다.'
			},
			{
				q: '색이 비슷해 보이는데 도움 되는 설정이 있나요?',
				a: '일시정지 메뉴에서 색 구분 모드를 켤 수 있습니다. 소리와 진동, 언어도 같은 곳에서 바꿉니다.'
			},
			{
				q: '화면 속 이름이 "골목상점 매치"인데 다른 게임인가요?',
				a: '같은 게임입니다. 마켓팝으로 이름을 바꾸기 전에 쓰던 제목이 Google Play판과 이 페이지의 화면에 남아 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Market Pop: Match-3 Puzzle - fill orders move by move',
		metaDescription:
			'Match ingredients to fill market orders in 50 stages. How to build and combine special tiles, break crates and locks, and serve customers before they leave.',
		kicker: 'Fill the orders, reopen the alley',
		title: 'Market Pop: Match-3 Puzzle',
		lead: 'Line up rice, fish, and apples to fill the orders coming into a small market. You have a set number of moves and no clock, so you can study the board for as long as you like before each swap.',
		quickFacts: [
			'Free, no in-app purchases',
			'Ads only when you pick a reward',
			'50 stages in 9 chapters',
			'No timer',
			'English / 한국어'
		],
		installCtaTitle: 'Take your first order',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'orders',
				title: 'Each stage is one order slip',
				paragraphs: [
					'The first order is 12 rice in 15 moves. Swap two neighbours so that three or more of the same ingredient line up, and they clear and count toward the order. Swaps that match nothing are refused, so you never waste a move by accident. Wait five seconds and the board points out a match.',
					'Stars depend on the moves you have left. Keep 35% of them for three stars or 15% for two; on that first stage, three stars means finishing with 6 to spare. After a win, leftover moves turn into line tiles and go off one after another.'
				],
				media: [
					shot(
						'01-first-order',
						'Stage 1 with 12 moves and 6 rice left, and a prompt to drag symbols to fill the order',
						true
					),
					shot('02-order-complete', 'Order complete screen with three stars and 20 coins', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'specials',
				title: 'Building and combining special tiles',
				items: [
					{
						title: 'Four in a row',
						body: 'Makes a line tile that wipes out a whole row or column.'
					},
					{
						title: 'An L or a T',
						body: 'Makes a bomb that clears a 3 by 3 block, handy for crates packed into a corner.'
					},
					{
						title: 'Five in a row',
						body: 'Makes a basket of that ingredient. Swap it with any neighbour to collect every one of its own kind on the board, so build it from whichever your order needs most.'
					},
					{
						title: 'Two specials together',
						body: 'Two lines clear a cross, a line and a bomb clear three rows or columns, and two bombs clear 5 by 5. Two baskets empty the board. These swaps work even when nothing matches.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'chapters',
				title: 'What changes as you move down the alley',
				items: [
					{
						title: 'Stage 6: crates',
						body: 'A crate breaks when something clears right beside it. From stage 21, some have metal bands and take two hits.'
					},
					{
						title: 'Stage 11: bread',
						body: 'A sixth ingredient joins the mix, and stage 13 is the first to order it. Boards with gaps in the middle or corners also start at 13, which makes long lines harder to set up.'
					},
					{
						title: 'Stage 12: locks',
						body: 'A tied-up ingredient has to be part of a match itself. That first match only removes the tie, and the ingredient does not count toward your order yet.'
					},
					{
						title: 'Stage 31: a queue',
						body: 'In the Market Rush and Lunch Rush chapters, customers line up three at a time. The next section covers them.'
					}
				],
				media: [
					shot(
						'03-shop-map',
						'Shop map with First Shop finished at 10 / 10 and Display Repair now open',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'customers',
				title: 'Serving a line of customers',
				paragraphs: [
					'Every customer shows an ingredient and a patience number, and each move you make takes one point from all three. They start with only 5 to 8, so waiting for one huge chain usually costs you someone. Serve the lowest number first and set up special tiles when you have room to breathe.',
					'If two people want the same thing, the one in front is served first. You can lose two or three customers depending on the stage and still win, but three stars means nobody walks away.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, coins, and hearts',
				bullets: [
					'Ads play in three places, each behind a button: five more moves after a loss, a second helping of coins after a win, and one heart. Nothing pops up by itself and there are no banners.',
					'Nothing is sold for real money. Coins come from new stars, finished chapters, and daily check-ins, and they pay for starting boosters, hammers, and extra moves.',
					'Losing a stage costs one heart. Hearts return at one every 30 minutes, up to five, and winning costs none.',
					'Cleared stages, stars, coins, and hearts go into a save file on this device. There is no account, so removing the app means starting again from stage 1.',
					'Google Analytics tells us which stages are won or lost and which items are used, so we can fix the ones that are too hard. Reward ads are requested without personalisation, and a server confirms each view before the reward is paid.'
				]
			}
		],
		faq: [
			{
				q: 'What if I keep losing the same stage?',
				a: 'After three losses in a row, your next try starts with a free bomb on the board. You also begin the game with three hammers for clearing a stubborn tile. Each swing uses up a move, so keep one in hand.'
			},
			{
				q: 'Can I farm coins by replaying stages?',
				a: 'No. A replay pays only the difference when you earn more stars. One star is worth 5 coins, two are worth 12, and three are worth 20.'
			},
			{
				q: 'Do I lose if no matches are left?',
				a: 'No, the board is shuffled for you. In the rare case that a shuffle cannot open a move, the game asks you to restart the stage.'
			},
			{
				q: 'Some ingredients look alike to me. Is there a setting for that?',
				a: 'Turn on Colorblind mode in the pause menu. Sound, haptics, and language are there too.'
			},
			{
				q: 'Why does a screen say Alley Market Match?',
				a: 'It is the same game. That was its name before it became Market Pop, and the Google Play version and the pictures on this page still show it.'
			}
		],
		support: landingSupport.en
	}
};
