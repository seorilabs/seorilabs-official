import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/plant-and-grow/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 1600,
	height: 900
});

export const plantAndGrowLanding: AppLandingSet = {
	ko: {
		metaTitle: '심고, 키워라! - 물 주고 한 번에 수확하는 작물 키우기 게임',
		metaDescription:
			'가로 화면에서 8초 동안 물을 주고 낫을 한 번 휘두르는 작물 키우기 게임입니다. 수확력 계산법, 판마다 오르는 토양 40단계, 강화 순서와 기록 정원 규칙을 정리했습니다.',
		kicker: '8초 물 주기, 낫질 한 번',
		title: '심고, 키워라!',
		lead: '햇살이 남아 있는 동안 봉오리에 물을 주고, 그렇게 모은 힘으로 낫을 딱 한 번 휘두릅니다. 낫은 새싹 무부터 차례로 베어 나가다가 힘이 떨어진 작물에서 멈춥니다. 어디서 멈췄는지 보고 강화를 골라 다음 판에 더 멀리 갑니다.',
		quickFacts: [
			'유료, 가격은 스토어에서 확인',
			'가로 화면',
			'첫 판의 햇살은 8초',
			'광고와 인앱결제 없음',
			'인터넷 없이 플레이',
			'한국어 포함 5개 언어'
		],
		installCtaTitle: '창틀 화분에 물 주러 가기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 전체이용가, App Store 4+',
		sections: [
			{
				kind: 'feature-list',
				id: 'one-round',
				title: '한 판은 이렇게 흘러갑니다',
				items: [
					{
						title: '1. 물을 줍니다',
						body: '밭에 손가락을 대면 물뿌리개가 따라오고 물은 저절로 나옵니다. 봉오리가 피면 생명력이 쌓입니다. 처음에는 봉오리가 한 번에 네 송이 나오고, 강화하면 열네 송이까지 늘어납니다.'
					},
					{
						title: '2. 토양이 오릅니다',
						body: '모은 생명력에 따라 창틀 화분흙에서 뒷마당 텃밭, 계곡 비옥토로 토양이 바뀝니다. 토양 배수는 그 판의 수확력에 곱해집니다.'
					},
					{
						title: '3. 낫을 휘두릅니다',
						body: '햇살이 끝나면 생명력에 토양 배수와 수확 강화를 곱한 값이 수확력이 됩니다. 낫질 장면은 화면을 눌러 빠르게 넘길 수 있습니다.'
					},
					{
						title: '4. 골드로 강화합니다',
						body: '수확에 쓴 힘의 절반이 골드가 되고, 골드 강화를 올리면 더 늘어납니다. 강화는 지워지지 않고 다음 판에 그대로 쓰입니다.'
					}
				],
				media: [
					shot(
						'01-watering',
						'밭에 핀 봉오리에 물을 주는 화면, 위쪽에 햇살 20.2초와 계곡 비옥토 배수 3.76'
					)
				]
			},
			{
				kind: 'prose',
				id: 'harvest-math',
				title: '낫은 매번 새싹 무부터 다시 벱니다',
				paragraphs: [
					'지난 판에 수박까지 베었더라도 이번 판의 낫은 첫 작물부터 시작합니다. 작물마다 버티는 힘이 정해져 있어서 새싹 무는 10, 아삭 당근은 24, 황금 감자는 58, 루비 딸기는 141, 햇살 토마토는 340을 씁니다.',
					'수확력이 100이라면 무와 당근, 감자에 92를 쓰고 남은 8로 딸기를 조금 베다가 멈춥니다. 이때 기본 골드는 쓴 힘의 절반인 50입니다. 딸기까지 베려면 모두 233이 필요하니, 다음 목표까지 힘이 얼마나 모자라는지 바로 알 수 있습니다.',
					'작물은 모두 60종입니다. 10번째는 거탑 해바라기, 20번째는 구름 뚫는 콩나무, 30번째는 높이 12,742 km의 지구 관통 세계수이고 그 뒤로는 우주 작물이 이어집니다.'
				],
				media: [
					shot('03-world-tree', '지구를 뚫고 자란 세계수를 낫으로 베는 30번째 작물 수확 장면'),
					shot('04-pillars', '성운 사이로 솟은 우주대나무를 수확하는 50번째 작물 장면')
				]
			},
			{
				kind: 'prose',
				id: 'soil',
				title: '토양은 판이 시작될 때마다 1단계로 돌아갑니다',
				paragraphs: [
					'토양은 40단계이고 판마다 창틀 화분흙에서 새로 출발합니다. 생명력 32를 모으면 2단계가 되어 배수가 1.16이 되고, 1,044를 모으면 8단계 계곡 비옥토에서 3.76, 3,330을 모으면 10단계 강변 삼각주에서 4.98이 됩니다.',
					'생명력이 늘면 배수도 함께 오르므로 물 주기가 조금만 나아져도 수확력은 그보다 크게 뜁니다. 햇살이 몇 초 남지 않았을 때 다음 토양이 가깝다면 큰 봉오리 하나에 매달리기보다 금방 필 작은 봉오리를 고르는 편이 낫습니다.'
				]
			},
			{
				kind: 'feature-list',
				id: 'upgrades',
				title: '강화 148개를 고르는 기준',
				items: [
					{
						title: '계절과 재배',
						body: '계절은 햇살을 늘리고 물 주는 간격을 줄입니다. 재배는 물줄기의 세기와 치명타를 키웁니다. 햇살은 가장 많이 올려도 30초까지입니다.'
					},
					{
						title: '봉오리',
						body: '봉오리의 수와 등급을 올립니다. 등급은 열둘이고, 생명력을 네 배로 주는 황금 봉오리와 주변까지 터지는 봉오리도 여기서 나옵니다.'
					},
					{
						title: '수확과 골드',
						body: '수확은 같은 생명력으로 더 멀리 베게 하고, 골드는 같은 거리를 베어도 더 벌게 합니다. 희귀 변이가 나올 확률을 높이는 강화와 유물을 여는 강화도 골드 쪽에 있습니다.'
					},
					{
						title: '스킬',
						body: '햇살 장판, 정령 꿀벌 떼, 소나기 번개비, 분신 물뿌리개, 거대 이슬 낙하, 유성 비료 낙하, 태양 소용돌이까지 일곱 가지입니다. 물을 주는 동안 저절로 발동하고 저마다 진화가 하나씩 있습니다.'
					}
				],
				media: [
					shot(
						'02-upgrades',
						'지금 살 수 있는 강화 17개와 영양 농축액의 강화 전후 수치를 보여 주는 강화 트리'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-rounds',
				title: '첫 몇 판에서 알아 두면 좋은 것',
				items: [
					{
						title: '봉오리 아래쪽을 짚으세요',
						body: '물은 손가락보다 위에 떨어집니다. 봉오리를 직접 누르면 손에 가려 빗나가기 쉽습니다. 손을 떼도 마지막 자리에 물이 계속 나옵니다.'
					},
					{
						title: '작은 온실은 0골드입니다',
						body: '강화 트리에서 작은 온실을 먼저 사야 다른 강화가 열립니다. 그다음 긴 봄날은 10골드부터이고 단계마다 햇살이 0.8초 늘어납니다.'
					},
					{
						title: '빈 땅도 헛수고는 아닙니다',
						body: '봉오리가 없는 곳에 물을 줘도 맞혔을 때의 55%만큼 기본 생명력을 얻습니다. 다음 봉오리가 나올 자리로 미리 옮겨 가도 됩니다.'
					},
					{
						title: '변이는 두 번째 수확부터 나옵니다',
						body: '왕관 쓴 당근 같은 희귀 변이 12종은 원래 작물을 한 번 이상 수확한 뒤에만 나타납니다. 유물은 고대 유물 감정을 산 뒤 변이를 벨 때 25% 확률로 나오고, 실패할 때마다 10%포인트씩 올라 최대 90%가 됩니다.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'record-garden',
				title: '기록 정원에서는 강화가 통하지 않습니다',
				paragraphs: [
					'마지막 작물인 관측 가능한 우주 세계수를 수확하면 도감에 기록 정원이 열립니다. 10번째부터 60번째까지 열 번째마다 놓인 작물 여섯 가지가 목표입니다. 본편에서 산 강화와 유물은 쓰지 않고, 봉오리 배치도 도전마다 똑같아서 물을 주는 순서와 손놀림만으로 겨룹니다.',
					'10번, 30번, 50번 작물은 목표까지 걸린 시간을 재고 20번, 40번, 60번 작물은 수확하고 남은 힘을 잽니다. 본편과 달리 빈 땅에 준 물은 점수가 되지 않습니다. 기록은 남지만 본편의 골드나 강화는 바뀌지 않습니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '가격, 저장, 개인정보',
				bullets: [
					'한 번 사서 끝까지 하는 유료 게임입니다. 가격은 스토어에서 확인해 주세요.',
					'광고를 넣지 않았고, 골드를 현금으로 파는 상점도 없습니다.',
					'회원가입 없이 시작하며 인터넷 연결이 필요하지 않습니다.',
					'골드, 강화, 도감은 사용하는 기기의 저장 파일에 남습니다. 기기를 바꾸면 이어서 할 수 없습니다.',
					'플레이 기록을 밖으로 보내는 통계 기능이 없습니다.'
				]
			}
		],
		faq: [
			{
				q: '접속하지 않아도 골드가 쌓이나요?',
				a: '쌓이지 않습니다. 골드는 직접 물을 주고 수확한 판에서만 얻습니다. 대신 한 판이 짧고, 사 둔 강화를 지우고 다시 시작하는 단계도 없습니다.'
			},
			{
				q: '강화가 너무 많은데 무엇부터 살까요?',
				a: '처음에는 지금 가능 목록만 보아도 충분합니다. 가진 골드로 살 수 있는 것부터 보여 주고, 사기 전과 후의 수치를 나란히 적어 둡니다. 다음에 열릴 스킬을 미리 보고 싶으면 계통별로 바꾸세요.'
			},
			{
				q: '휴대폰을 세로로 들고 할 수 있나요?',
				a: '아니요, 가로 화면으로만 진행합니다. 밭이 넓게 펼쳐지고 봉오리가 좌우로 흩어져 나오기 때문에 두 손으로 눕혀 잡는 자세가 편합니다.'
			},
			{
				q: '화면 흔들림을 끌 수 있나요?',
				a: '설정에서 화면 흔들림과 강한 효과를 끌 수 있습니다. 음악과 효과음의 크기도 따로 조절합니다.'
			},
			{
				q: '우주 먹보 슬라임과 비슷한 게임인가요?',
				a: '숫자가 우주까지 커지는 점은 닮았습니다. 그러나 슬라임은 쉬지 않고 먹으며 크는 게임이고, 이 게임은 짧은 물 주기와 수확을 되풀이합니다. 처음으로 되돌리는 분열도 없습니다.'
			},
			{
				q: '게임에서 쓸 수 있는 언어는 무엇인가요?',
				a: '한국어, 영어, 일본어, 중국어 간체와 번체입니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Plant & Grow! - water for 8 seconds, harvest in one swing',
		metaDescription:
			'A landscape farming game of short watering rounds and one big harvest swing. Learn how power is counted, how 40 soil tiers stack up, and what to upgrade first.',
		kicker: 'Water fast, swing once',
		title: 'Plant & Grow!',
		lead: 'Water the buds while the sunlight lasts, then spend everything you gathered on a single swing of the sickle. It cuts from a baby radish upward and stops at whichever crop is too tough. Spend the gold, pick an upgrade, and see how much farther the next swing goes.',
		quickFacts: [
			'Paid game, price on the store page',
			'Landscape screen',
			'First rounds last 8 seconds',
			'No ads, no in-app purchases',
			'Plays without internet',
			'English and 4 more languages'
		],
		installCtaTitle: 'Start with the windowsill',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone on Google Play, 4+ on the App Store',
		sections: [
			{
				kind: 'feature-list',
				id: 'one-round',
				title: 'How one round goes',
				items: [
					{
						title: '1. Water the buds',
						body: 'Touch the field and the watering can follows your finger, pouring by itself. Each bloom adds vitality. Four buds are out at once in the beginning, and upgrades take that up to fourteen.'
					},
					{
						title: '2. The soil improves',
						body: 'Vitality turns Windowbox Loam into Backyard Soil, Valley Terraces, and beyond. Each soil carries a multiplier that applies to this round.'
					},
					{
						title: '3. Swing the sickle',
						body: 'When the sunlight runs out, vitality times soil times your harvest upgrades becomes harvest power. Tap to speed the cutting scene along.'
					},
					{
						title: '4. Spend the gold',
						body: 'Half of the power you used comes back as gold, before any gold upgrades. What you buy is permanent and carries into the next round.'
					}
				],
				media: [
					shot(
						'01-watering',
						'Watering buds in the field with 20.2 seconds of season left and a 3.76 soil multiplier',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'harvest-math',
				title: 'Every swing starts again at the radish',
				paragraphs: [
					'Reaching a watermelon last time does not give you a head start. The sickle always begins with crop number one, and each crop takes a fixed amount of power: 10 for the Baby Radish, 24 for the Crisp Carrot, 58 for the Golden Potato, 141 for the Ruby Strawberry, and 340 for the Sun Tomato.',
					'With 100 power you clear the radish, carrot, and potato for 92, then nick the strawberry with the last 8. Base gold is half of what you spent, so 50. Clearing the strawberry takes 233 in total, which tells you exactly how far short you were.',
					'There are 60 crops. Number 10 is the Tower Sunflower, number 20 is the Sky-Piercer Beanstalk, and number 30 is the Earth-Core World Tree at 12,742 km. Everything after that grows in space.'
				],
				media: [
					shot(
						'05-baby-radish',
						'A 12 cm Baby Radish being cut as the first crop of the harvest',
						true
					),
					shot(
						'03-world-tree',
						'The sickle cutting a world tree that runs straight through the Earth',
						true
					),
					shot('04-pillars', 'Crop number 50, a giant bamboo rising between nebula clouds', true)
				]
			},
			{
				kind: 'prose',
				id: 'soil',
				title: 'Soil goes back to tier 1 each round',
				paragraphs: [
					'All 40 soil tiers are climbed from the bottom every time. Gather 32 vitality for tier 2 and a 1.16 multiplier, 1,044 for Valley Terraces at 3.76, and 3,330 for River Delta at 4.98.',
					'Because more vitality also means a better multiplier, a small gain in watering turns into a larger gain in power. If the next tier is close and only a few seconds are left, go for small buds that open quickly and leave the big one alone.'
				]
			},
			{
				kind: 'feature-list',
				id: 'upgrades',
				title: 'Choosing among 148 upgrades',
				items: [
					{
						title: 'Season and Growing',
						body: 'Season adds sunlight and makes the can pour more often. Growing makes each splash stronger and adds critical hits. Sunlight tops out at 30 seconds.'
					},
					{
						title: 'Buds',
						body: 'More buds and higher grades, twelve in all. Golden buds worth four times the vitality and buds that burst over their neighbors also come from this branch.'
					},
					{
						title: 'Harvest and Gold',
						body: 'Harvest sends the same vitality farther. Gold pays you more for the same distance, and it also holds the upgrade that unlocks Heirlooms.'
					},
					{
						title: 'Skills',
						body: 'Sunbeam Patch, Spirit Pollinators, Cloudburst Chain, Spirit Sprinkler, Giant Dewdrop, Comet Fertilizer, and Solar Singularity. They go off on their own while you water, and each has one evolution.'
					}
				],
				media: [
					shot(
						'02-upgrades',
						'The upgrade tree with 17 affordable upgrades and before and after numbers for one of them',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-rounds',
				title: 'Good to know in your first rounds',
				items: [
					{
						title: 'Touch below the bud',
						body: 'Water lands above your finger so that your hand does not hide it. Press right on a bud and you will probably overshoot. Lift your finger and the can keeps pouring where you left it.'
					},
					{
						title: 'The Greenhouse is free',
						body: 'Nothing else opens until you take The Greenhouse for 0 gold. Longer Spring comes right after it. It starts at 10 gold and adds 0.8 seconds of sunlight per level.'
					},
					{
						title: 'Bare soil still counts',
						body: 'Watering an empty spot gives 55% of the basic vitality of a hit, so you can drift toward the place where the next bud will appear.'
					},
					{
						title: 'Mutations need a first harvest',
						body: 'The 12 rare mutations, such as the Crowned Carrot, only show up after you have harvested the ordinary crop once. Buy Heirloom Appraisal and each mutation you cut has a 25% chance to drop a permanent relic, rising 10 points per miss up to 90%.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'record-garden',
				title: 'The Record Garden ignores your upgrades',
				paragraphs: [
					'Harvest the last crop, the Observable Universe Yggdrasil, and the Record Garden opens in the codex. Its six goals are crops 10, 20, 30, 40, 50, and 60. Your upgrades and relics are switched off and the buds appear in the same pattern on every attempt, so only your route and your aim matter.',
					'Crops 10, 30, and 50 are timed. Crops 20, 40, and 60 measure the power left after the cut. Unlike the main game, watering bare soil scores nothing here. Your best result is kept, and your main garden stays as it was.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Price, saving, and your data',
				bullets: [
					'You pay once for the whole game. Check the store page for the price.',
					'There are no ads and no shop that sells gold for real money.',
					'It starts without a sign-up and does not need a connection.',
					'Gold, upgrades, and the codex live in a save file on your device and do not follow you to a new one.',
					'No play statistics are collected or sent.'
				]
			}
		],
		faq: [
			{
				q: 'Do I earn gold while I am away?',
				a: 'No. Gold comes only from rounds you water and harvest yourself. Rounds are short, though, and nothing ever resets the upgrades you own.'
			},
			{
				q: 'The upgrade tree is huge. Where do I start?',
				a: 'Stay on the Available list at first. It puts what your gold can buy at the top, with the numbers before and after. Switch to Branches when you want to see which skill is coming next.'
			},
			{
				q: 'Can I play in portrait?',
				a: 'No, the game runs in landscape only. Buds pop up all across a wide field, so holding the phone sideways with both hands works best.'
			},
			{
				q: 'Can I turn off the screen shake?',
				a: 'Yes. Settings has a switch for screen shake and intense effects, plus separate volume sliders for music and sound effects.'
			},
			{
				q: 'Is it similar to Cosmic Slime?',
				a: 'Both end at the scale of the universe. Cosmic Slime is one long meal that runs even without you, while this is a loop of quick watering and one harvest, with no restart that wipes your progress.'
			},
			{
				q: 'What languages can I play in?',
				a: 'English, Korean, Japanese, and both Simplified and Traditional Chinese.'
			}
		],
		support: landingSupport.en
	}
};
