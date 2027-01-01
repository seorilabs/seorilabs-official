import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/salt-compass/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const saltCompassLanding: AppLandingSet = {
	ko: {
		metaTitle: '소금과 나침반 - 바람과 항로를 읽는 항해 교역 모험 게임',
		metaDescription:
			'리스본에서 배 한 척으로 시작해 명성을 쌓아 먼 바다를 여는 항해 교역 게임입니다. 시세와 되풀이 항로의 규칙, 해전과 원정 함대, 처음 출항할 때의 요령을 정리했습니다.',
		kicker: '명성으로 바다를 넓히는 항해 교역',
		title: '소금과 나침반: 항해 교역 모험',
		lead: '작은 배의 선주가 되어 교역하고, 발견하고, 때로는 싸우며 갈 수 있는 바다를 넓히는 게임입니다. 정해진 마감이나 갚아야 할 빚 없이 시작하고, 쌓은 명성에 따라 다음 해역의 항해 허가가 나옵니다.',
		quickFacts: [
			'무료, 보상형 광고와 인앱 구매',
			'확률형 상품 없음',
			'발견물 200종, 배 18종',
			'오프라인 항해 가능',
			'한국어 / English'
		],
		installCtaTitle: '리스본에서 첫 닻을 올려 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '15세 이상',
		sections: [
			{
				kind: 'prose',
				id: 'permit',
				title: '명성 세 가지가 모여 다음 바다를 엽니다',
				paragraphs: [
					'교역으로 이익을 내면 교역 명성이, 새로운 것을 찾으면 모험 명성이, 해전에서 이기면 전투 명성이 오릅니다. 항해 허가는 세 명성을 더한 값으로 정해집니다. 장사만 해도 허가가 오르고, 싸움을 피해도 길이 막히지 않습니다.',
					'처음에는 서유럽 연안과 서지중해를 다닙니다. 안트베르펜이나 런던에서 시작했다면 북방해도 열려 있습니다. 첫 허가를 받으면 동지중해와 대서양 제도까지, 그다음은 북대서양과 서아프리카까지 나갈 수 있습니다. 카리브해와 희망봉, 인도양을 지나 마지막 허가에서 향료제도와 동아시아에 닿습니다.',
					'태평양과 남방 대륙이 있는 먼 바다는 허가로 열리지 않습니다. 몇몇 전설의 단서를 끝까지 따라가 해도를 손에 넣어야 갈 수 있습니다.'
				],
				media: [
					shot(
						'04-discovery',
						'거대 참치 떼를 발견해 모험 명성 35를 얻고 첫 허가까지 145가 남았다고 알려 주는 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'trade',
				title: '같은 항로만 오가면 이익이 줄어듭니다',
				items: [
					{
						title: '살 수 있는 것은 그 항구의 산물뿐',
						body: '항구는 자기 산물만 팔고, 사들이는 것은 가리지 않습니다. 산물은 기준 시세의 0.7배 안팎이고, 그 항구가 찾는 물건은 1.5배 안팎으로 쳐줍니다. 시장 아래쪽에 비싸게 사는 물건이 적혀 있습니다.'
					},
					{
						title: '값보다 먼저 볼 부피',
						body: '짐마다 차지하는 칸이 다릅니다. 포도주 한 짐은 5칸이고 소금 한 짐은 10칸입니다. 한 짐의 이익이 같다면 부피가 작은 쪽이 배 한 척에 더 많이 실립니다.'
					},
					{
						title: '한꺼번에 팔면 밀리는 시세',
						body: '많이 사고팔수록 시세가 최대 12%까지 불리하게 움직이고, 항해하는 동안 하루 5%포인트씩 돌아옵니다. 같은 분류의 다른 물건도 절반만큼 함께 움직입니다.'
					},
					{
						title: '되풀이한 항로의 이익 감소',
						body: '같은 두 항구를 되풀이해 오가면 한 번마다 이익이 12%씩 깎여 40%까지 내려갑니다. 실제 시간으로 하루가 지나면 두 번치가 회복되니, 항로 두세 개를 번갈아 쓰는 편이 낫습니다.'
					},
					{
						title: '항구 투자',
						body: '금화 300을 투자할 때마다 항구가 조금씩 발전합니다. 시세의 출렁임이 줄고 재고가 늘며, 발전도 30에서는 조선소가 한 단계 올라갑니다.'
					}
				],
				media: [
					shot(
						'01-market',
						'리스본 시장에서 건어물을 팔고 포도주와 소금, 올리브유를 살 수 있는 화면. 항구가 비싸게 사는 물건은 후추, 비단, 곡물이다'
					)
				]
			},
			{
				kind: 'prose',
				id: 'voyage',
				title: '안전, 빠름, 탐험 중 한 길을 고릅니다',
				paragraphs: [
					'목적지를 누르면 항로 세 개와 예상 일수, 위험, 보급량이 나옵니다. 안전은 위험한 해역을 돌아가고, 빠름은 바람을 타며, 탐험은 아직 발견하지 못한 것이 많은 바다를 지납니다. 바람은 계절마다 방향이 바뀝니다. 아라비아해는 여름에 남서풍, 겨울에 북동풍이 불어 같은 항로도 철에 따라 걸리는 날이 달라집니다.',
					'물과 식량은 출항할 때 예상 일수보다 넉넉하게 자동으로 실립니다. 그래도 사건으로 항해가 길어지면 모자랄 수 있습니다. 물이 떨어지면 날마다 선원의 5%를 잃고, 식량이 떨어지면 사기가 내려갑니다.',
					'선체가 0이 되면 화물 절반을 잃고 가까운 항구로 떠밀려 갑니다. 배를 통째로 잃지는 않으니, 수리하고 다시 나갈 수 있습니다.'
				],
				media: [
					shot(
						'02-routes',
						'리스본에서 카디스까지 안전, 빠름, 탐험 세 항로의 일수와 위험을 비교하는 화면'
					),
					shot(
						'03-voyage',
						'이베리아 연안을 따라가는 배와 북쪽 바람, 남은 물과 식량을 보여 주는 지도'
					)
				]
			},
			{
				kind: 'prose',
				id: 'battle',
				title: '해전은 길어야 2분입니다',
				paragraphs: [
					'해전은 실시간으로 흐르고 원거리, 중거리, 접현 가운데 거리를 고르며 싸웁니다. 대포는 10초마다 장전됩니다. 장전 고리가 금색으로 바뀌었을 때 누르면 명중률이 15%포인트 오르고, 누르지 않아도 알아서 쏩니다.',
					'배를 빼앗으려면 상대 선체를 절반 아래로 깎은 뒤 접현 거리를 5초 동안 지켜야 합니다. 이때 나포한 배에 나눠 태울 선원과 빈 정박 자리가 있어야 함대에 넣을 수 있습니다. 상대보다 빠른 배라면 도주를 눌러 15초를 버티는 방법도 있습니다.'
				],
				media: [
					shot('05-battle', '해적의 발링거와 맞서 중거리를 고르고 장전 고리를 기다리는 해전 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'first-voyage',
				title: '처음 출항할 때 알아 둘 것',
				items: [
					{
						title: '서약에 따라 다른 출발점',
						body: '탐험가는 리스본에서 카라벨로, 상인은 안트베르펜에서 코그로, 사략은 런던에서 발링거로 시작합니다. 고른 길의 명성을 10% 더 받을 뿐 다른 활동이 막히지 않으니 마음에 드는 항구를 골라도 됩니다.'
					},
					{
						title: '첫 짐은 카디스로',
						body: '배에는 값을 치르지 않은 건어물이 실려 있고, 첫 안내가 그 물건을 찾는 카디스까지 데려갑니다. 그대로 팔면 첫 항해부터 이익을 봅니다.'
					},
					{
						title: '금화가 바닥났을 때',
						body: '보급비가 모자라고 팔 화물도 없으면 항구가 이자 없이 외상으로 내줍니다. 보급비가 없어 배를 띄우지 못하는 일은 생기지 않습니다.'
					},
					{
						title: '두 번째 배가 생기면 원정',
						body: '끝까지 가 본 항로에는 남는 배를 원정으로 보낼 수 있습니다. 실제 시간으로 4시간에서 12시간이 걸리고 직접 항해한 이익의 60%를 가져옵니다. 대신 사건과 명성은 없습니다.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 결제, 기록 보관',
				bullets: [
					'광고는 버튼을 직접 눌렀을 때만 나오는 보상형 광고입니다. 원정에서 돌아왔을 때와 건조, 원정의 남은 시간을 줄일 때 고를 수 있고, 전면 광고는 없습니다.',
					'인앱 구매로는 항해 인장, 건조와 원정 시간을 25% 줄이는 선주 특허장, 정박 자리 두 칸, 돛과 초상 액자 같은 꾸미기를 팝니다.',
					'인장은 원정 함대를 바로 불러들이거나 건조를 바로 끝낼 때 씁니다. 금화와 무작위 상품은 팔지 않으며 허가, 전설, 발견은 결제로 건너뛸 수 없습니다.',
					'항해 기록은 기기에 저장하고, 로그인 없이 자동으로 만든 가명 계정의 클라우드에도 사본을 둡니다. 설정의 모든 데이터 삭제로 두 곳을 함께 지울 수 있습니다.',
					'항해와 거래 같은 이용 통계와 오류 보고를 보냅니다. 설정에서 사용 통계 보내기를 끄면 멈춥니다.'
				]
			}
		],
		faq: [
			{
				q: '인터넷이 없어도 항해할 수 있나요?',
				a: '네. 연결이 없으면 기기의 기록만으로 진행합니다. 다시 연결되면 클라우드 사본을 갱신하고, 다른 기기의 기록이 더 최근이면 어느 쪽을 이어 할지 물어봅니다.'
			},
			{
				q: '해전에서 지면 배를 잃나요?',
				a: '아니요. 화물의 30%와 선원의 10%를 잃고 가까운 항구로 돌아갑니다. 배는 수리해서 다시 쓸 수 있습니다.'
			},
			{
				q: '다른 항구의 시세는 어떻게 아나요?',
				a: '직접 들른 항구의 시세를 며칠 전 값인지와 함께 기억해 보여 줍니다. 오래된 값일수록 지금과 다를 수 있으니 날짜를 같이 보세요.'
			},
			{
				q: '배를 만드는 데 오래 걸리나요?',
				a: '작은 배는 바로 나오고 큰 배는 실제 시간이 필요합니다. 카라크는 1시간, 갈레온은 4시간이며 가장 긴 배가 12시간입니다. 기다리는 동안에도 가진 배로 항해할 수 있습니다.'
			},
			{
				q: '후추 전쟁과는 무엇이 다른가요?',
				a: '후추 전쟁은 빚과 마감이 있는 판을 하나씩 깨는 턴제 게임입니다. 소금과 나침반은 판이 끝나지 않고, 발견과 허가로 한 세계를 계속 넓혀 갑니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Salt & Compass - Age-of-Sail Trading and Exploration Game',
		metaDescription:
			'Start with one ship and earn fame to open farther seas. How prices, repeat routes, battles and expeditions work, plus tips for a first voyage.',
		kicker: 'A trading voyage that widens with your fame',
		title: 'Salt & Compass: Sailing Trade',
		lead: 'You own a small ship, and the sea you are allowed to sail grows with your name. There is no deadline and no starting debt. Trade, discoveries and battles all build fame, and fame earns the permit for the next region.',
		quickFacts: [
			'Free, with rewarded ads and in-app purchases',
			'No random paid items',
			'200 discoveries and 18 ship classes',
			'Playable offline',
			'English / 한국어'
		],
		installCtaTitle: 'Raise your first anchor in Lisbon',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone 10+',
		sections: [
			{
				kind: 'prose',
				id: 'permit',
				title: 'Three kinds of fame open the next sea',
				paragraphs: [
					'Profit earns trade fame, new finds earn adventure fame, and won battles earn battle fame. Your sailing permit depends on the three added together, so a captain who only trades still moves up, and avoiding fights never closes a door.',
					'You begin in the home waters of western Europe and the western Mediterranean, plus the northern seas if you start in Antwerp or London. The first permit adds the eastern Mediterranean and the Atlantic isles. The North Atlantic and West Africa follow, then the Caribbean and the southern capes, then the Indian Ocean, and finally the Spice Islands and East Asia.',
					'The far waters of the Pacific and the southern continent ignore permits. You reach them by following certain legends to the end and winning a chart.'
				],
				media: [
					shot(
						'04-discovery',
						'A discovery card for a giant tuna school, worth 35 adventure fame, with 145 fame left to the first permit',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'trade',
				title: 'Running one route forever pays less and less',
				items: [
					{
						title: 'Ports sell only what they make',
						body: 'A port sells its own produce but will buy anything. Produce costs about 0.7 times the base price, and goods the port wants fetch about 1.5 times. The bottom of the market screen lists what it pays well for.'
					},
					{
						title: 'Check the bulk first',
						body: 'Each load takes a different number of hold spaces: five for wine, ten for salt. When two goods earn the same per load, the smaller one fills your ship with more profit.'
					},
					{
						title: 'Big deals push the price',
						body: 'Large trades move the price against you by up to 12%, and it recovers five points per day at sea. Goods in the same category move half as far.'
					},
					{
						title: 'The repeat penalty',
						body: 'Going back and forth between the same two ports cuts profit by 12% each time, down to 40%. Two trips are forgiven per real day, so rotate between two or three routes.'
					},
					{
						title: 'Investing in a port',
						body: 'Every 300 gold you invest develops a port a little. Prices swing less, stock grows, and the shipyard gains a level at development 30.'
					}
				],
				media: [
					shot(
						'01-market',
						'The Lisbon market, selling dried fish and buying wine, salt and olive oil, with pepper, silk and grain listed as well paid',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'voyage',
				title: 'Pick one of three routes',
				paragraphs: [
					'Tap a destination and you get a safe, a fast and an exploratory route, each with its days, danger and supplies. The safe one goes around trouble, the fast one rides the wind, and the exploratory one crosses water where more is still undiscovered. Winds turn with the seasons: the Arabian Sea blows from the southwest in summer and the northeast in winter, so the same trip takes a different number of days.',
					'Water and food are loaded automatically with a margin. An event can still stretch the trip past it. Without water you lose 5% of the crew each day, and without food morale drops.',
					'If the hull reaches zero, you drift to a nearby port and lose half the cargo. You keep the ship, so you can repair it and leave again.'
				],
				media: [
					shot(
						'02-routes',
						'Safe, fast and exploratory routes from Lisbon to Cadiz compared by days and danger',
						true
					),
					shot(
						'03-voyage',
						'A ship following the Iberian coast on the map, with the wind arrow and remaining water and food',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'battle',
				title: 'A sea battle lasts two minutes at most',
				paragraphs: [
					'Battles run in real time at three distances: far, middle and boarding. Cannons reload every ten seconds. Press when the reload ring turns gold and your hit chance rises by 15 points. Leave it alone and the crew fires anyway.',
					'To capture a ship, bring its hull under half, then hold boarding distance for five seconds. You also need spare crew to sail the prize and a free berth to keep it. A faster ship has another choice: start fleeing and hold out for 15 seconds.'
				],
				media: [
					shot(
						'05-battle',
						'A duel with a pirate barca, medium range selected, while the reload ring fills',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-voyage',
				title: 'Before your first departure',
				items: [
					{
						title: 'Your oath sets the starting point',
						body: 'Explorers leave Lisbon in a caravel, merchants leave Antwerp in a cog, and privateers leave London in a balinger. The oath adds 10% to one kind of fame and blocks nothing, so choose the port you like.'
					},
					{
						title: 'Take the first cargo to Cadiz',
						body: 'The dried fish already in your hold cost you nothing, and the opening guide leads you to Cadiz, a port that wants it. Sell it there and the first trip ends in profit.'
					},
					{
						title: 'When the gold runs out',
						body: 'If you cannot pay for supplies and have nothing to sell, the port lends the difference without interest. You are never stuck in harbor for lack of supply money.'
					},
					{
						title: 'A second ship means expeditions',
						body: 'A spare ship can repeat any route you have finished yourself. It takes 4 to 12 real hours and returns 60% of what you would have earned, without events or fame.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, purchases and your records',
				bullets: [
					'Ads are rewarded videos that play only after you press a button: when an expedition returns, or to shorten the time left on a build or an expedition. There are no full-screen ads between voyages.',
					'The shop sells sailing seals, an owner’s charter that cuts build and expedition time by 25%, two extra berths, and cosmetics such as a crimson sail and a portrait frame.',
					'Seals call an expedition home at once or finish a build. Gold and random items are not for sale, and permits, legends and discoveries cannot be bought.',
					'Your voyage is saved on the device, with a cloud copy under a pseudonymous account created without a login. Delete all data in Settings clears both.',
					'The game sends usage statistics and error reports about sailing and trading. Turn off Send usage statistics in Settings to stop them.'
				]
			}
		],
		faq: [
			{
				q: 'Can I sail without a connection?',
				a: 'Yes. Offline, the game runs on the save on your device. Once you reconnect it updates the cloud copy, and if another device has a newer save it asks which one to continue.'
			},
			{
				q: 'Do I lose my ship when I lose a battle?',
				a: 'No. You lose 30% of the cargo and 10% of the crew and return to a nearby port, where the ship can be repaired.'
			},
			{
				q: 'How do I know prices in other ports?',
				a: 'The game remembers the prices of ports you have visited and how many days old they are. The older the entry, the more it may have moved.'
			},
			{
				q: 'How long does a new ship take?',
				a: 'Small ships are ready at once and larger ones take real time: a carrack one hour, a galleon four, and the longest build twelve. You can keep sailing while you wait.'
			},
			{
				q: 'How is this different from Pepper Wars?',
				a: 'Pepper Wars is turn-based and played in separate voyages, each with a debt and a deadline. Salt & Compass is one continuing world that you widen through discovery and permits.'
			}
		],
		support: landingSupport.en
	}
};
