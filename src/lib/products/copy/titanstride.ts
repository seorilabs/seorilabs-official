import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/titanstride/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 360,
	height: 640
});

/** 공개 버전 0.1.2 기준이다. 스토어 화면이 두 언어 모두 영어 UI라 한국어 대체 글에 밝힌다. 디펜스인 코어 디펜스와 구분되도록 게이트와 분대를 축으로 쓴다. */
export const titanstrideLanding: AppLandingSet = {
	ko: {
		metaTitle: 'Titanstride - 게이트로 병사를 불리는 120단계 군단 슈팅',
		metaDescription:
			'분대를 좌우로 끌어 숫자 게이트를 고르고 몰려오는 기계를 쏘는 3D 슈팅입니다. 120단계 캠페인과 무한 방어를 오프라인으로 플레이하며, 결제는 없고 광고는 부활할 때 고르는 하나뿐입니다.',
		kicker: '다섯 명으로 출발하는 게이트 슈팅',
		title: 'Titanstride',
		lead: '병사 다섯 명을 이끌고 길을 따라가며 숫자가 적힌 게이트를 지납니다. 어느 칸을 지나느냐에 따라 분대가 불어나기도, 반으로 줄기도 합니다. 사격은 저절로 되므로 손가락은 좌우로 끄는 데만 씁니다.',
		quickFacts: [
			'무료, 인앱 결제 없음',
			'캠페인 120단계, 한 단계 최대 2분',
			'무기 12종과 영웅 12명',
			'오프라인 플레이',
			'한국어와 영어',
			'Android 전용'
		],
		installCtaTitle: '첫 게이트 지나가기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Google Play 12세 이상',
		sections: [
			{
				kind: 'feature-list',
				id: 'gates',
				title: '게이트와 상자를 읽는 법',
				items: [
					{
						title: '빨간 게이트도 쏘면 바뀝니다',
						body: '캠페인의 더하기와 빼기 게이트는 총을 맞을수록 숫자가 커집니다. 빼기 게이트를 계속 쏘면 0이 되고, 그 뒤로는 병사를 더해 주는 게이트로 변합니다.'
					},
					{
						title: '곱하기는 늦게, 나누기는 피해서',
						body: '곱하기와 나누기 칸은 쏴도 그대로입니다. 곱하기는 지나는 순간의 병사 수에 곱해지므로, 앞에서 더하기를 챙긴 다음 지나야 차이가 큽니다.'
					},
					{
						title: '무기는 전투마다 새로 올립니다',
						body: '출발할 때는 늘 권총입니다. 무기 게이트를 지나거나 무기 상자를 부수면, 지금까지 연 무기 중 최신 세 가지 안에서 한 단계씩 강해집니다.'
					},
					{
						title: '상자는 부딪히기 전에 부수세요',
						body: '상자에서는 병사, 무기, 공습, 드론, 보호막이 나옵니다. 다 부수지 못하고 들이받으면 병사를 최대 20명까지 잃습니다.'
					}
				],
				media: [
					shot('02-gates', '병사 5명이 +13과 −5 게이트로 다가가는 1단계 전투, 화면 글자는 영어')
				]
			},
			{
				kind: 'prose',
				id: 'campaign',
				title: '꺼져 가는 동력핵을 살리러 가는 길',
				paragraphs: [
					'걸어 다니는 도시의 동력핵이 꺼지기 시작하자 케스트렐과 리벳, 루멘은 신호가 오는 곳을 찾아 나섭니다. 이야기는 녹슨 수평선, 초록 도관의 목소리, 유리 공장의 기억, 폭풍 위의 도시로 이어지고 지역마다 30단계가 있습니다.',
					'모든 단계는 보스전으로 끝납니다. 보스는 여덟 종류이며 서 있던 자리를 내리치거나, 부채꼴로 탄을 뿌리거나, 작은 기계 30기를 부릅니다. 공격 1.2초 전에 예고가 뜨므로 그때 옆으로 비키면 됩니다.'
				],
				media: [
					shot('01-campaign', '120단계 중 첫 지역 Rust Horizon의 단계 목록, 화면 글자는 영어')
				]
			},
			{
				kind: 'feature-list',
				id: 'growth',
				title: '전투가 끝나면 키우는 것들',
				items: [
					{
						title: '무기 12종',
						body: '소총은 6단계, 기관총은 9단계, 미니건은 11단계에서 열립니다. 이어서 여럿을 꿰뚫는 레이저 카빈, 전기가 옮겨 가는 테슬라 소총이 나오고 마지막 타이탄 캐논은 120단계에 있습니다.'
					},
					{
						title: '앞장서는 영웅',
						body: '캠페인을 열 단계 깰 때마다 영웅이 한 명 늘어납니다. 앞장선 영웅은 15초마다 폭발, 보호막, 치유, 공격 강화, 장갑 가운데 자기 기술을 씁니다.'
					},
					{
						title: '고철로 하는 강화',
						body: '단계를 깨고 받은 고철로 영웅과 장비의 레벨을 올립니다. 화력과 내구가 오르고, 영웅 레벨을 세 번 올릴 때마다 출발 병사도 한 명 늘어납니다.'
					}
				],
				media: [
					shot(
						'03-weapons',
						'타이탄 캐논의 위력과 무기별 해금 단계를 적은 무기 목록, 화면 글자는 영어'
					)
				]
			},
			{
				kind: 'prose',
				id: 'defense',
				title: '무한 거점 방어는 지킬 것이 하나 더 있습니다',
				paragraphs: [
					'병사 20명으로 시작하고, 뒤에는 내구 200인 도시의 동력핵이 있습니다. 캠페인에서는 적을 피해 보내도 괜찮지만 여기서는 지나간 적이 모두 동력핵을 깎습니다. 분대가 전멸하거나 동력핵이 부서지면 끝납니다.',
					'이 모드의 게이트 숫자는 쏴도 변하지 않으니 적을 먼저 쏘세요. 세 웨이브마다 무기 게이트가, 열 웨이브마다 보스가 나옵니다. 끝낸 웨이브 하나에 방어 고철 15개를 받아 이 모드에서만 통하는 방어 훈련에 씁니다.'
				],
				media: [
					shot(
						'04-defense',
						'병사 20명과 동력핵 200으로 시작한 무한 방어 1웨이브, 화면 글자는 영어'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: '자꾸 지는 단계가 있다면',
				items: [
					{
						title: '깬 단계를 다시 도세요',
						body: '이미 깬 단계에서도 고철이 나오고, 뒤쪽 단계일수록 많이 줍니다. 에너지나 입장 비용이 없어 몇 번이든 다시 해도 됩니다.'
					},
					{
						title: '병사가 자주 줄면 치유 영웅',
						body: '루멘, 아이리스, 모스는 남은 병사의 10%만큼 병사를 되살립니다. 부딪혀서 잃는 일이 잦다면 리벳이나 스풀의 보호막이 더 맞습니다.'
					},
					{
						title: '거대 적은 붙기 전에',
						body: '거대한 기계는 분대 앞에 달라붙어 병사를 계속 깎습니다. 멀리 있을 때 정면에 맞춰 서서 먼저 쓰러뜨리고, 둘이 오면 하나씩 끝내세요.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'core-defense',
				title: '타이탄스트라이드: 코어 디펜스와 헷갈린다면',
				paragraphs: [
					'이름에 디펜스가 붙은 쪽은 릴을 돌려 영웅을 부르고 정해진 칸에 세워 길을 막는 타워 디펜스입니다. 이쪽은 병사 무리를 직접 몰고 달리는 슈팅입니다.',
					'리벳과 케스트렐 같은 영웅, 사막과 숲과 공장과 폭풍으로 이어지는 배경은 두 게임이 같습니다. 진행은 각각 저장되므로 어느 쪽부터 해도 됩니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고 하나, 결제 없음',
				bullets: [
					'광고는 무한 방어에서 분대가 전멸했을 때만 고를 수 있습니다. 끝까지 보면 그 판을 한 번 이어서 합니다. 동력핵이 부서져 끝난 판에는 제안하지 않습니다.',
					'캠페인에는 광고가 없고, 게임 전체에 결제 상품이 없습니다.',
					'계정 없이 이 기기에 저장합니다. 전투 도중 나가도 거점에서 이어 할 수 있지만, 앱을 지우거나 데이터를 초기화하면 기록이 사라집니다.',
					'사용 통계는 꺼진 채로 시작합니다. 설정에서 켠 경우에만 세션과 전투 결과를 보냅니다. 만 13세 이상이 즐기도록 만든 게임입니다.'
				]
			}
		],
		faq: [
			{
				q: '한국어로 할 수 있나요?',
				a: '네. 설정에서 한국어와 영어를 바꿉니다. 이 페이지의 화면은 스토어에 올라간 영어 화면입니다.'
			},
			{
				q: '캠페인에서 키운 영웅이 무한 방어에도 쓰이나요?',
				a: '영웅과 장비 강화는 두 모드에 모두 적용됩니다. 거꾸로 방어 훈련과 방어 고철은 무한 방어 안에서만 쓰여 캠페인을 쉽게 만들지 않습니다.'
			},
			{
				q: '단계에서 지면 잃는 것이 있나요?',
				a: '없습니다. 입장에 드는 재화가 없고, 모아 둔 고철과 강화도 그대로입니다.'
			},
			{
				q: '글자가 작거나 움직임이 많아 불편하면요?',
				a: '설정에서 글자를 125%로 키우고 동작을 줄일 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Titanstride - Gate Runner Shooter with 120 Stages',
		metaDescription:
			'Drag a squad through number gates and shoot down machine hordes. 120 campaign stages plus endless defense, playable offline with no purchases.',
		kicker: 'A gate shooter that starts with five soldiers',
		title: 'Titanstride',
		lead: 'Lead five soldiers up a road lined with numbered gates. The side you take can swell the squad or cut it in half. Firing is automatic, so your thumb only has to drag left and right.',
		quickFacts: [
			'Free, no in-app purchases',
			'120 stages, two minutes at most each',
			'12 weapons and 12 heroes',
			'Plays offline',
			'English and Korean',
			'Android only'
		],
		installCtaTitle: 'Run your first gate',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Google Play Everyone 10+',
		sections: [
			{
				kind: 'feature-list',
				id: 'gates',
				title: 'Reading gates and crates',
				items: [
					{
						title: 'Red gates change when shot',
						body: 'In the campaign, plus and minus gates count upward as bullets hit them. Keep firing at a minus gate and it reaches zero, then starts adding soldiers instead.'
					},
					{
						title: 'Multiply late, avoid dividing',
						body: 'Shooting does nothing to multiply and divide gates. A multiplier works on the squad you have at that moment, so collect the plus gates in front of it first.'
					},
					{
						title: 'Weapons climb again each battle',
						body: 'You always set out with a pistol. Weapon gates and weapon crates move you up a step at a time through the three newest guns you have unlocked.'
					},
					{
						title: 'Break crates before you reach them',
						body: 'Crates hold soldiers, weapons, airstrikes, drones, or shields. Run into one that is still standing and you can lose up to 20 soldiers.'
					}
				],
				media: [
					shot('02-gates', 'Five soldiers approaching a +13 gate and a −5 gate on stage 001', true)
				]
			},
			{
				kind: 'prose',
				id: 'campaign',
				title: 'A walk to save a fading core',
				paragraphs: [
					'The core of a walking city is going dark, and Kestrel, Rivet, and Lumen set out to find the signal behind it. Their story runs through Rust Horizon, A Voice in the Green, Memories in Glass, and The City Above the Storm, with 30 stages in each.',
					'Every stage ends with a boss. There are eight kinds, and they slam the spot where you stood, spray a fan of shots, or call in 30 small machines. A warning appears 1.2 seconds ahead, which is your cue to slide aside.'
				],
				media: [
					shot(
						'01-campaign',
						'Campaign list for the Rust Horizon region with 120 stages to clear',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'growth',
				title: 'What you build between battles',
				items: [
					{
						title: 'Twelve weapons',
						body: 'The rifle opens at stage 6, the machine gun at 9, and the minigun at 11. Later come the piercing laser carbine and the tesla rifle, whose shots jump between targets. The Titan cannon waits at stage 120.'
					},
					{
						title: 'A hero in front',
						body: 'Clearing ten campaign stages adds a hero. The one leading your squad uses a skill every 15 seconds: a blast, a shield, healing, an attack boost, or armor.'
					},
					{
						title: 'Upgrades from scrap',
						body: 'Cleared stages pay scrap for hero and equipment levels. Both raise firepower and toughness, and every third hero level also adds a soldier to your starting squad.'
					}
				],
				media: [
					shot(
						'03-weapons',
						'Weapon list with Titan cannon stats and the unlock stage of each gun',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'defense',
				title: 'Endless defense gives you something to guard',
				paragraphs: [
					'You begin with 20 soldiers and a city core with 200 durability behind you. In the campaign you may let enemies run past. Here each one that gets through damages the core, and the run ends when the squad or the core is gone.',
					'Gate numbers are fixed in this mode, so aim at enemies. A weapon gate comes every third wave and a boss every tenth. Each finished wave pays 15 salvage for defense training, which counts only in this mode.'
				],
				media: [
					shot('04-defense', 'Wave 1 of endless defense with a squad of 20 and a full core', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: 'If a stage keeps beating you',
				items: [
					{
						title: 'Replay stages you have cleared',
						body: 'They still pay scrap, and later ones pay more. There is no energy or entry fee, so repeat them as often as you like.'
					},
					{
						title: 'Pick a healer when numbers drop',
						body: 'Lumen, Iris, and Moss bring back soldiers equal to 10% of the squad. If you lose most of them to collisions, the shields of Rivet or Spool fit better.'
					},
					{
						title: 'Stop giants early',
						body: 'A giant that reaches you clings to the front of the squad and keeps taking soldiers. Line up with it while it is far away, and handle pairs one at a time.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'core-defense',
				title: 'Titanstride or Titanstride: Core Defense?',
				paragraphs: [
					'Core Defense is a tower defense game. You spin reels to recruit heroes and place them on fixed cells to block the road. Titanstride is a shooter in which you steer a whole crowd yourself.',
					'They share heroes such as Rivet and Kestrel, and the same path from desert to forest, foundry, and storm. Each app saves separately, so the order does not matter.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'One optional ad, no purchases',
				bullets: [
					'The only ad is offered in endless defense when your squad is wiped out. Watching it to the end revives that run once. It is not offered when the core is what broke.',
					'The campaign has no ads at all, and nothing in the game is for sale.',
					'Progress is saved on this device without an account. You can leave mid-battle and resume from the workshop, but uninstalling or clearing data erases it.',
					'Usage statistics start switched off. Session and battle results are sent only if you turn them on in Settings. Titanstride is designed for ages 13 and up.'
				]
			}
		],
		faq: [
			{
				q: 'Which languages does it support?',
				a: 'English and Korean. You can switch between them at any time in Settings.'
			},
			{
				q: 'Do campaign upgrades help in endless defense?',
				a: 'Yes, hero and equipment levels count in both modes. Defense training and salvage go the other way only: they stay in endless defense and never make the campaign easier.'
			},
			{
				q: 'What do I lose when a stage goes wrong?',
				a: 'Nothing. Entering costs no currency, and your scrap and upgrades stay as they were.'
			},
			{
				q: 'Can I make text larger or calm the motion?',
				a: 'Yes. Settings has a 125% text size and a reduced motion switch.'
			}
		],
		support: landingSupport.en
	}
};
