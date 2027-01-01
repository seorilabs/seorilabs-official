import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/lord-ledger/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 1280,
	height: 720
});

/** 규칙 수치는 공개 버전 1.4.0의 core/ 코드와 data/ 파일에서 읽었다. 처리방침은 게임 전용 문서를 따른다. */
export const lordLedgerLanding: AppLandingSet = {
	ko: {
		metaTitle: '삼국지 풍운록 - 월 단위로 경영하는 삼국지 전략 게임',
		metaDescription:
			'46개 도시와 장수 226명을 한 달 단위로 움직이는 가로 화면 삼국지 전략 게임입니다. 내정과 외교, 공성전, 일기토를 거쳐 통일에 도전합니다. 전체 무료이며 광고는 고를 때만 봅니다.',
		kicker: '가로 화면 턴제 삼국지 전략',
		title: '삼국지 풍운록',
		lead: '군주 한 사람을 골라 한 달에 한 번씩 나라를 움직입니다. 장수는 한 달에 한 가지 일만 할 수 있어서, 밭을 일굴지 병사를 모을지 사절을 보낼지 매달 다시 정해야 합니다.',
		quickFacts: [
			'전체 무료, 앱 내 구매 없음',
			'선택형 보상 광고만',
			'시나리오 다섯 개',
			'수동 저장 슬롯 세 개',
			'18세 이상 성인 대상',
			'한국어 / English'
		],
		installCtaTitle: '군주를 골라 시작하기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 15세 이상, App Store 12+',
		sections: [
			{
				kind: 'prose',
				id: 'scenario',
				title: '어느 해에서 시작할까요',
				paragraphs: [
					'189년, 194년, 201년, 208년, 220년 가운데 시작할 때를 고릅니다. 189년에는 세력이 20개로 가장 많고 주인 없는 도시도 21곳이라 작은 세력도 넓힐 땅이 있습니다. 220년에는 다섯 세력만 남아 처음부터 큰 나라끼리 맞섭니다.',
					'직접 만든 신군주로 시작할 수도 있습니다. 여섯 능력치에 합계 450점까지 나누고 빈 도시 한 곳을 근거지로 정합니다. 208년 시나리오에는 빈 도시가 없어서 신군주를 세울 수 없습니다.'
				],
				media: [
					shot(
						'05-scenarios',
						'189년 동탁의 횡포와 194년 군웅할거가 세력 수와 함께 나온 시나리오 선택 화면'
					),
					shot(
						'06-choose-lord',
						'난이도 단추 아래에 동탁, 원소, 조조 등 군주 카드가 놓인 선택 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-year',
				title: '첫해를 넘기는 살림 요령',
				items: [
					{
						title: '금은 1월과 7월에 들어옵니다',
						body: '세금은 한 해에 두 번뿐인데 급료는 매달 나갑니다. 개발은 50금, 기술과 시혜는 100금, 성벽 보수는 150금이 드니 다음 세금 달까지 쓸 몫을 남겨 두세요.'
					},
					{
						title: '군량은 7월과 9월에 거둡니다',
						body: '9월 추수는 7월 수확의 40%입니다. 쌀값은 매달 바뀌고 수확기에 싸집니다. 상인에게 되팔 때는 시세의 85%만 쳐주므로 사고팔기를 되풀이해서는 남지 않습니다.'
					},
					{
						title: '잘하는 일을 맡기세요',
						body: '장수의 특기는 일곱 가지입니다. 농정이 있으면 내정 성과가 2 더 오르고, 인덕은 등용 성공률을 10% 높이며, 공성은 성벽에 주는 피해를 30% 늘립니다.'
					},
					{
						title: '도시가 늘면 위임 지침을 정하세요',
						body: '군주가 없는 도시는 처음부터 위임되어, 쉬고 있는 장수들이 매달 알아서 일합니다. 내정, 군사, 인재, 균형 가운데 지침을 고르고, 직접 명령하고 싶은 도시는 위임을 푸세요. 군주가 머무는 도시는 직접 다스립니다.'
					}
				],
				media: [
					shot('01-realm-map', '189년 1월 겨울, 조조 세력이 도시 하나로 시작하는 천하도'),
					shot(
						'02-city-orders',
						'진류의 금과 군량, 내정과 군사, 인사, 외교, 계략, 상인 명령이 모인 도시 창'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'battle',
				title: '성을 치기 전에 확인할 것',
				items: [
					{
						title: '서른 날 안에 끝내야 합니다',
						body: '30일이 지나도 성을 빼앗지 못하면 공격군이 물러납니다. 병사는 날마다 군량을 먹고, 군량이 떨어지면 사기가 하루에 15씩 무너집니다.'
					},
					{
						title: '화계는 땅과 하늘을 봅니다',
						body: '언덕과 숲, 산에서는 불을 지를 수 있지만 평지와 강가에서는 안 됩니다. 수전이라면 어디서든 쓸 수 있습니다. 비가 오면 아예 쓸 수 없고, 강풍이 부는 날에는 피해가 1.6배로 커집니다. 비는 6월부터 8월 사이에 잦습니다.'
					},
					{
						title: '이웃 도시에서 원군이 옵니다',
						body: '지키는 쪽은 맞닿은 도시 세 곳까지 도움을 받을 수 있고, 원군은 3일에서 7일 뒤에 닿습니다. 주변에 적의 대군이 있으면 그곳의 병력부터 살피세요.'
					},
					{
						title: '성벽은 기계로 부숩니다',
						body: '정란과 투석은 날마다 성벽을 크게 깎습니다. 만들려면 도시의 기술이 정란은 65, 투석은 80 이상이어야 합니다.'
					}
				],
				media: [
					shot('03-siege', '낙양 성벽을 사이에 두고 조조군과 동탁군의 기병이 맞선 공성전 첫날')
				]
			},
			{
				kind: 'prose',
				id: 'duel',
				title: '일기토는 방어로 준비합니다',
				paragraphs: [
					'필살은 방어를 두 번 해야 쓸 수 있습니다. 방어하는 동안에는 받는 피해가 35%로 줄어듭니다. 무력이 같을 때 필살이 통할 확률은 절반이고, 빗나가면 다음 합을 통째로 쉬면서 더 아프게 맞습니다. 상대가 비틀거릴 때까지 아껴 두는 편이 안전합니다.',
					'체력이 4분의 1 아래로 내려가면 도주를 시도할 수 있고, 실패하면 한 대를 맞습니다. 열 합 안에 승부가 나지 않으면 무승부입니다. 이기면 우리 사기가 12 오르고 적의 사기는 20 떨어지니, 병력이 밀리는 전투를 뒤집을 때 쓸 만합니다.'
				],
				media: [shot('04-duel', '노을 진 들판에서 하후돈과 여포가 말을 타고 마주한 일기토 첫 합')]
			},
			{
				kind: 'prose',
				id: 'diplomacy',
				title: '약속과 후계도 나라의 힘입니다',
				paragraphs: [
					'화친은 12개월, 불가침은 24개월 동안 이어지고 그동안은 그 나라로 출진할 수 없습니다. 먼저 깨면 의리를 중히 여기는 우리 장수들의 충성이 떨어집니다. 군사를 임명해 두면 일을 맡기기 전에 성공할 확률을 어림해 줍니다.',
					'군주가 죽어도 이야기는 끝나지 않습니다. 남은 장수 가운데 후계자를 고르면 계속 이어지지만 신하들의 충성이 흔들립니다. 모든 도시를 차지하면 이기고, 세력이 완전히 사라지면 집니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고 보상과 계정 안내',
				bullets: [
					'모든 시나리오와 기능이 무료입니다. 결제 상품과 배너, 강제로 나오는 전면 광고가 없습니다.',
					'첫 내정을 마친 뒤 원할 때 보상형 광고를 보면 우리 도시 한 곳에 금 300이 들어옵니다.',
					'보상은 게임 속 석 달에 한 번, 하루에 세 번까지입니다. 하루는 세계 표준시로 계산하며 시청을 서버에서 확인해야 지급됩니다.',
					'캠페인은 기기에만 저장됩니다. 매달 자동으로 저장되고 수동 슬롯 세 개를 따로 쓸 수 있습니다. 기기를 바꾸면 옮겨 오지 못합니다.',
					'회원 가입은 없지만 광고 보상을 확인하려고 게스트 계정이 자동으로 만들어집니다. 설정에서 이 계정의 삭제를 요청할 수 있습니다.',
					'이용 통계는 허용했을 때만 보내며 설정에서 끌 수 있습니다. 거절해도 게임 내용과 보상 조건은 같습니다. 이 게임의 이용 대상은 18세 이상 성인입니다.'
				]
			}
		],
		faq: [
			{
				q: '삼국지 게임이 처음인데 어떤 군주가 좋은가요?',
				a: '난이도를 쉬움으로 두고 도시가 여러 곳인 군주를 고르면 여유가 있습니다. 쉬움에서는 세금과 수확이 10% 늘고 다른 세력이 덜 쳐들어옵니다.'
			},
			{
				q: '전투를 매번 직접 지휘해야 하나요?',
				a: '아닙니다. 전투 화면의 위임을 누르면 남은 날을 맡길 수 있습니다. 적장이 일기토를 걸어 오거나 전황이 크게 불리해지면 위임이 풀리고 직접 정해야 합니다.'
			},
			{
				q: '광고를 보지 않으면 불리한가요?',
				a: '금 300은 개발 명령 여섯 번 값입니다. 도시가 하나일 때는 도움이 되지만 나라가 커질수록 비중이 작아지며, 보지 않아도 막히는 기능은 없습니다.'
			},
			{
				q: '뛰어난 장수는 어떻게 얻나요?',
				a: '수색으로 숨은 인재를 찾거나 전투에서 사로잡은 적장을 등용합니다. 인연이 있는 장수가 우리 편에 있으면 설득하기 쉽습니다.'
			},
			{
				q: '영어로 바꾸면 장수 이름도 바뀌나요?',
				a: '장수와 도시 이름까지 영어로 나옵니다. 설정의 언어에서 언제든 되돌릴 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Lord Ledger - turn-based Three Kingdoms strategy',
		metaDescription:
			'Run 46 cities and 226 officers month by month in a landscape Three Kingdoms strategy game with sieges, duels and diplomacy. Free in full, with optional ads.',
		kicker: 'Turn-based Three Kingdoms strategy',
		title: 'Lord Ledger',
		lead: 'Pick a lord and run the realm one month at a time. An officer can carry out a single order each month, so farming, drafting troops and sending envoys all compete for the same few people.',
		quickFacts: [
			'Free in full, no purchases',
			'Optional rewarded ads only',
			'Five scenarios',
			'Three manual save slots',
			'Intended for adults 18+',
			'한국어 / English'
		],
		installCtaTitle: 'Choose your lord',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone 10+ on Google Play, 12+ on the App Store',
		sections: [
			{
				kind: 'prose',
				id: 'scenario',
				title: 'Which year should you start in?',
				paragraphs: [
					'The scenarios begin in 189, 194, 201, 208 and 220. The first has the most rivals, 20 factions, but also 21 unclaimed cities, so even a minor lord has room to grow. By 220 only five factions remain, and large realms face each other from the first month.',
					'You can also create a lord. Spread up to 450 points over six stats and choose an unclaimed city as your base. The 208 scenario has no unclaimed cities, so a custom lord cannot start there.'
				],
				media: [
					shot(
						'05-scenarios',
						'Scenario list with the years 189 and 194 and the number of factions in each',
						true
					),
					shot(
						'06-choose-lord',
						'Lord selection with difficulty buttons above cards for Dong Zhuo, Yuan Shao and Cao Cao',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-year',
				title: 'Surviving the first year',
				items: [
					{
						title: 'Gold arrives in January and July',
						body: 'Taxes come twice a year while wages leave every month. Development costs 50 gold, technology and relief 100 each, and wall repairs 150, so keep enough to reach the next tax month.'
					},
					{
						title: 'Food comes in July and September',
						body: 'The September harvest brings in 40% of the July one. Rice prices move monthly and fall at harvest. Merchants buy at 85% of the going rate, which rules out easy trading profits.'
					},
					{
						title: 'Match the order to the officer',
						body: 'There are seven specialties. Husbandry adds 2 to domestic results, Benevolence raises recruitment odds by 10%, and Siegecraft deals 30% more damage to walls.'
					},
					{
						title: 'Set a policy for each extra city',
						body: 'Cities without your lord are delegated from the start, and idle officers there work on their own each month. Set a domestic, military, talent or balanced policy, or end delegation to give the orders yourself. You still manage the city where your lord resides.'
					}
				],
				media: [
					shot(
						'01-realm-map',
						'Campaign map in January 189 with Cao Cao holding a single city',
						true
					),
					shot(
						'02-city-orders',
						'City panel for Chenliu with gold, supplies and six groups of orders',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'battle',
				title: 'Before you march on a city',
				items: [
					{
						title: 'You have thirty days',
						body: 'If the city still stands on day 30, the attackers go home. Troops eat every day, and once supplies run out morale falls by 15 a day.'
					},
					{
						title: 'Fire depends on ground and weather',
						body: 'It works in hills, forests, mountains and naval battles, but not on plains or riverbanks. Rain rules it out completely, while strong wind makes it 1.6 times as destructive. Expect the most rain from June to August.'
					},
					{
						title: 'Neighbors send help',
						body: 'Up to three adjacent cities can reinforce the defender, arriving after three to seven days. If a large army sits next door, deal with it first.'
					},
					{
						title: 'Bring engines for the walls',
						body: 'Siege towers and catapults wear the wall down every day of the siege. A city needs 65 technology to build the first and 80 for the second.'
					}
				],
				media: [
					shot(
						'03-siege',
						'First day of the siege of Luoyang, with cavalry on both sides of the city wall',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'duel',
				title: 'Win duels by guarding first',
				paragraphs: [
					'The Finisher needs two guards to charge, and guarding cuts incoming damage to 35%. Between equally strong officers it lands half the time. A miss costs you the whole next round and makes the reply hurt more, so save it for an opponent who is already staggered.',
					'Below a quarter of your health you may try to flee, and a failed attempt costs you a hit. After ten rounds the duel is a draw. Winning lifts your morale by 12 and takes 20 from the enemy, which can turn a battle you are losing on numbers.'
				],
				media: [
					shot(
						'04-duel',
						'Round 1 of a duel between Xiahou Dun and Lu Bu on horseback at sunset',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'diplomacy',
				title: 'Promises and heirs matter too',
				paragraphs: [
					'A truce holds for 12 months and a non-aggression pact for 24, and you cannot march on that faction in the meantime. Break one early and your more honorable officers lose loyalty. Appoint an advisor and you will see an estimate of the odds before you commit to an order.',
					'A lord’s death is not the end. You name an heir from the remaining officers and play on, although loyalty suffers. Hold every city to win. Lose your whole faction and the campaign is over.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ad rewards, accounts and saves',
				bullets: [
					'Every scenario and feature is free. There are no purchases, banners or forced full-screen ads.',
					'After your first domestic order, you may watch a rewarded ad to add 300 gold to one of your cities.',
					'The reward is available once every three campaign months and up to three times a day, counted in UTC. A server confirms the view before the gold arrives.',
					'Campaigns are stored on the device only, with an autosave every month and three manual slots. They do not transfer to a new phone.',
					'You never register, but the game creates a guest account to verify ad rewards. Settings includes a request to delete it.',
					'Usage statistics are sent only if you allow them, and Settings can turn them off. Refusing changes neither the game nor the rewards. Lord Ledger is intended for adults aged 18 and over.'
				]
			}
		],
		faq: [
			{
				q: 'I am new to this period. Who should I play?',
				a: 'Choose Easy and a lord with several cities. Easy adds 10% to your taxes and harvests, and rival factions invade less often.'
			},
			{
				q: 'Do I have to command every battle?',
				a: 'No. Delegate on the battle screen hands over the remaining days. Control returns to you if an enemy officer issues a duel challenge or the battle turns badly against you.'
			},
			{
				q: 'Am I at a disadvantage without ads?',
				a: 'Not for long. The 300 gold pays for six development orders, which helps with one city and matters less as you expand. No feature is locked behind it.'
			},
			{
				q: 'How do I find strong officers?',
				a: 'Search your cities for hidden talent or recruit generals you capture. Someone with a bond to one of your officers is easier to persuade.'
			},
			{
				q: 'Are officer and city names in English?',
				a: 'Yes. The game follows your device language, and you can switch between English and Korean in Settings.'
			}
		],
		support: landingSupport.en
	}
};
