import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/monster-party/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/** 공개 버전 0.1.2의 게임 데이터 기준이다. 전투 중 조작이 없는 게임이라 내려가기 전에 정하는 순서와 작전을 축으로 쓴다. */
export const monsterPartyLanding: AppLandingSet = {
	ko: {
		metaTitle: '몬스터 파티 - 세 마리로 내려가는 자동 전투 던전 RPG',
		metaDescription:
			'몬스터 셋의 순서와 작전을 정해 두면 알아서 싸우는 자동 전투 던전 RPG입니다. 젖은 적에게 번개를 잇는 연계부터 막힌 보스를 넘는 방법까지 정리했습니다. 결제 없이 오프라인으로 즐깁니다.',
		kicker: '순서와 작전으로 푸는 자동 전투',
		title: '몬스터 파티: 자동 전투 던전',
		lead: '전투가 시작되면 만질 수 있는 것은 배속과 일시정지뿐입니다. 그래서 승부는 내려가기 전에 갈립니다. 어떤 몬스터 셋을 어떤 순서로 세우고 무슨 작전을 맡길지 정한 다음, 결과를 보고 다시 짭니다.',
		quickFacts: [
			'무료, 인앱 결제 없음',
			'몬스터 16종 중 3마리 편성',
			'네 지역 120층, 그 뒤로 무한',
			'오프라인 플레이',
			'한국어와 영어',
			'Android 전용'
		],
		installCtaTitle: '첫 파티 꾸리기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Google Play 전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'order',
				title: '1번 자리부터 차례로 움직입니다',
				paragraphs: [
					'같은 세 마리라도 자리에 따라 결과가 달라집니다. 물을 뿌리는 듀링이 적을 적셔 두면 번개를 쓰는 글린트모스의 공격이 두 배로 들어갑니다. 글린트모스가 앞에 서면 적이 아직 말라 있어 이 효과를 놓치므로, 듀링을 앞 번호에 두어야 합니다.',
					'보호막도 공격이 됩니다. 반격 기술은 지금 두른 보호막만큼 피해를 더하고 그 보호막을 써 버립니다. 먼저 보호막을 쌓아 줄 페블백 같은 몬스터가 앞자리에 있으면 반격이 훨씬 세집니다.'
				],
				media: [
					shot('02-party', '신더윙, 쿼츠조, 타이드위스프의 자리와 작전, 장비를 정하는 편성 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'tactics',
				title: '한 마리마다 맡기는 작전',
				items: [
					{
						title: '돌격',
						body: '기술을 아끼지 않고 가장 약한 적부터 처리합니다. 적의 수를 빨리 줄여 들어오는 피해를 낮추고 싶을 때 씁니다.'
					},
					{
						title: '수호',
						body: '예고된 피해를 막는 일을 먼저 합니다. 체력이 60% 아래로 떨어진 동료를 치유하고, 보호막을 두르거나 적을 약하게 만듭니다.'
					},
					{
						title: '연계',
						body: '번개를 아꼈다가 젖은 적에게 쓰고, 보호막을 만든 다음 반격합니다. 짝이 되는 몬스터가 함께 있어야 제 몫을 합니다.'
					},
					{
						title: '화면 위쪽의 숫자',
						body: '적이 누구를 얼마나 때릴지 미리 나옵니다. 한 마리에게 피해가 몰린다면 그 몬스터의 장비를 바꾸거나 수호를 맡길 차례입니다.'
					}
				],
				media: [shot('01-floor', '수정 광산 48층에서 적 셋이 줄 피해가 화면 위에 표시된 전투')]
			},
			{
				kind: 'feature-list',
				id: 'dungeon',
				title: '120층까지 가는 길',
				items: [
					{
						title: '지역마다 30층, 보스는 10층마다',
						body: '이끼 동굴, 수정 광산, 잠긴 유적, 잉걸불 심층 순서로 내려갑니다. 체크포인트는 보스를 이겨야 그 아래층으로 옮겨지고, 지면 마지막 체크포인트에서 다시 출발합니다.'
					},
					{
						title: '정해진 층에서 만나는 동료',
						body: '3층의 글린트모스를 시작으로 8층 셸혼, 15층 루미슈룸이 기다립니다. 20층, 60층, 90층, 110층의 보스는 쓰러뜨리면 몬스터 한 마리가 합류합니다.'
					},
					{
						title: '상인은 다음 지역 장비를 먼저 팝니다',
						body: '23층 상인에게서 원래 31층부터 살 수 있는 수정 핵과 조각 칼날을 조금 비싸게 살 수 있습니다. 상인과 보물은 그 층을 처음 지날 때만 나옵니다.'
					}
				],
				media: [
					shot('03-boss', '잠긴 유적 90층에서 체력 1579인 보스 심연 뱀장어와 싸우는 장면'),
					shot('06-camp', '체크포인트 48층과 파티 레벨, 가진 골드가 보이는 야영지'),
					shot('05-codex', '동료 16종 중 12종을 모은 몬스터 도감')
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: '보스에서 막혔을 때 바꿔 볼 것',
				items: [
					{
						title: '세 번째 라운드를 버티게 짜세요',
						body: '적은 세 라운드마다 두 배로 셉니다. 여기서 한 마리씩 쓰러진다면 공격을 늘리기보다 보호막이나 약화를 쓰는 몬스터를 넣는 편이 빠릅니다.'
					},
					{
						title: '30라운드를 넘기면 집니다',
						body: '수비만 두껍게 하면 시간이 모자랍니다. 체력은 남는데 진다면 공격 작전을 한 마리 늘리거나 무기 쪽 장비를 강화하세요.'
					},
					{
						title: '70층, 100층, 120층 보스는 보호막을 깹니다',
						body: '잠긴 문지기와 용암 사냥개 왕, 잉걸불 군주는 보호막을 부숩니다. 보호막 반격으로 올라온 파티라면 이 세 보스 앞에서는 치유나 번개 연계로 바꿔 보세요.'
					},
					{
						title: '골드는 새 지역 장비로',
						body: '장비는 몬스터 한 마리에 하나이고 10단계까지 강화합니다. 강화할 때마다 기본값의 20%가 더해지므로, 깊은 지역의 장비일수록 한 단계에 오르는 폭이 큽니다. 다만 강화 비용은 그보다 더 가파르게 비싸집니다.'
					}
				],
				media: [shot('04-gear', '이끼 부적과 동굴 송곳니의 강화 단계와 비용이 나온 장비 화면')]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고가 나오는 두 가지 경우',
				bullets: [
					'골라서 보는 광고가 있습니다. 자리를 비운 동안 쌓인 골드를 두 배로 받거나, 진 층을 회복해 바로 다시 싸울 때입니다. 다시 싸우기는 하루 다섯 번까지입니다.',
					'보스를 이기고 야영지로 돌아갈 때 전면 광고가 나올 수 있습니다. 게임을 처음 켠 접속에는 나오지 않고, 한 번 접속에 두 번, 하루에 여섯 번을 넘지 않습니다.',
					'배너는 없고, 결제 기능 자체가 들어 있지 않습니다.',
					'진행은 이 기기에만 저장합니다. 계정과 서버가 없어서 앱을 지우면 기록도 지워집니다.',
					'이용 통계를 모으는 도구를 넣지 않았습니다. 광고를 보여 주는 과정에서 처리하는 정보는 아래 개인정보 처리방침에 적었습니다. 처리방침에서 정한 이용 대상은 만 13세 이상입니다.'
				]
			}
		],
		faq: [
			{
				q: '새로 얻은 몬스터를 처음부터 키워야 하나요?',
				a: '아니요. 레벨은 모든 몬스터가 함께 씁니다. 늦게 합류한 몬스터도 바로 파티에 넣어 시험할 수 있습니다.'
			},
			{
				q: '앱을 닫아 두면 무엇이 쌓이나요?',
				a: '골드만 쌓입니다. 5분 이상 비웠을 때부터 세고 최대 8시간까지이며, 깊은 층까지 가 본 사람일수록 시간당 골드가 많습니다.'
			},
			{
				q: '지나온 층을 되풀이하면 강해지나요?',
				a: '골드를 3분의 1만 받고 경험치는 없습니다. 오래 반복하기보다 장비와 작전을 바꿔 새 층에 도전하는 쪽이 낫습니다.'
			},
			{
				q: '120층을 깨면 어떻게 되나요?',
				a: '네 지역이 다시 이어지면서 적이 점점 강해집니다. 어디까지 내려갔는지가 최고 기록으로 남습니다.'
			},
			{
				q: '전투가 느리면 어떻게 하나요?',
				a: '처음부터 2배속으로 맞춰져 있습니다. 적의 예고를 천천히 보고 싶으면 1배속으로 낮추거나 일시정지하세요.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Monster Party: Auto Battle RPG - Three Monsters, 120 Floors',
		metaDescription:
			'Set the order and tactics of three monsters, then watch them fight down 120 dungeon floors. Learn the combos and boss fixes. Offline, no purchases.',
		kicker: 'Auto battles won before they start',
		title: 'Monster Party: Auto Battle RPG',
		lead: 'Once a fight begins, all you can touch is the speed button and pause. The real decisions come before you go down: which three monsters to bring, what order they stand in, and which tactic each one follows. Then you watch, learn, and rebuild.',
		quickFacts: [
			'Free, no in-app purchases',
			'Pick 3 of 16 monsters',
			'120 floors in four zones, then endless',
			'Plays offline',
			'English and Korean',
			'Android only'
		],
		installCtaTitle: 'Build your first party',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Google Play Everyone 10+',
		sections: [
			{
				kind: 'prose',
				id: 'order',
				title: 'Slot one always moves first',
				paragraphs: [
					'The same three monsters can win or lose depending on where they stand. Dewling soaks an enemy, and a spark from Glintmoth then deals double damage to it. Put Glintmoth ahead and the target is still dry, so Dewling belongs in the earlier slot.',
					'Shields can hit back too. A counter skill adds your current shield to its damage and uses that shield up. With someone like Pebbleback building shields in an earlier slot, the counter lands much harder.'
				],
				media: [
					shot(
						'02-party',
						'Party screen with slots, tactics, and gear for Cinderwing, Quartzjaw, and Tidewisp',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'tactics',
				title: 'A tactic for each monster',
				items: [
					{
						title: 'Charge',
						body: 'Uses skills freely and finishes the weakest enemy first. Choose it to thin out the other side quickly and take fewer hits.'
					},
					{
						title: 'Guard',
						body: 'Deals with announced damage before anything else. It heals allies below 60% health, puts up shields, and weakens attackers.'
					},
					{
						title: 'Combo',
						body: 'Saves sparks for soaked enemies and raises a shield before countering. It needs the right partner in the party to pay off.'
					},
					{
						title: 'The numbers along the top',
						body: 'They show who will be hit and for how much. If one monster is taking most of it, change its gear or switch someone to Guard.'
					}
				],
				media: [
					shot(
						'01-floor',
						'Floor 48 of the Crystal Mine with incoming damage from three enemies shown on top',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'dungeon',
				title: 'The way down to floor 120',
				items: [
					{
						title: '30 floors per zone, a boss every 10',
						body: 'You pass through the Moss Cave, Crystal Mine, Sunken Ruins, and Ember Depths. The checkpoint moves only when a boss falls, and a loss sends you back to the latest one.'
					},
					{
						title: 'Allies waiting on set floors',
						body: 'Glintmoth is on floor 3, Shellhorn on 8, and Lumishroom on 15. Beating the bosses on floors 20, 60, 90, and 110 brings another monster each time.'
					},
					{
						title: 'Merchants sell ahead',
						body: 'On floor 23 you can buy the Crystal Core and Shard Blade, which normally open at floor 31, for a higher price. Merchants and treasure appear only the first time you pass.'
					}
				],
				media: [
					shot(
						'03-boss',
						'The Abyss Eel, a boss with 1,579 health, on floor 90 of the Sunken Ruins',
						true
					),
					shot('06-camp', 'Camp screen with the floor 48 checkpoint, party level, and gold', true),
					shot('05-codex', 'Monster codex with 12 of 16 friends collected', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: 'What to change when a boss stops you',
				items: [
					{
						title: 'Build for the third round',
						body: 'Enemies hit twice as hard every third round. If that is when you lose monsters, one that shields or weakens will help sooner than more attack.'
					},
					{
						title: 'Thirty rounds is the limit',
						body: 'A battle that runs past it counts as a loss. If you still have health left at that point, set one more monster to Charge or upgrade an attack item.'
					},
					{
						title: 'Bosses on floors 70, 100, and 120 break shields',
						body: 'The Drowned Warden, the Lava Alpha, and the Ember Sovereign shatter them. If shield counters carried you this far, switch to healing or the soak and spark pair for those three fights.'
					},
					{
						title: 'Move your gold to newer gear',
						body: 'Each monster wears one item, and items go up to level ten. Every level adds 20% of the base value, so gear from a deeper zone gains more per level, though each level also costs more.'
					}
				],
				media: [
					shot(
						'04-gear',
						'Gear screen with upgrade levels and costs for the Moss Charm and Cave Fang',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Two kinds of ads',
				bullets: [
					'Some ads are optional. They double the gold that piled up while you were away, or heal the party to retry a lost floor at once, up to five times a day.',
					'A full-screen ad may play as you return to camp after beating a boss. Your first session has none, and the limit is two per session and six per day.',
					'There are no banners, and the app has no purchase feature at all.',
					'Progress is kept on this device only. With no account and no server, removing the app removes your record.',
					'No analytics tool is included. The privacy policy below covers the data handled when ads are shown. It also sets the intended audience at ages 13 and over.'
				]
			}
		],
		faq: [
			{
				q: 'Do new monsters need to be raised from scratch?',
				a: 'No. All monsters share one level, so a late arrival is ready to try in your party right away.'
			},
			{
				q: 'What builds up while the app is closed?',
				a: 'Only gold. Counting starts after five minutes away and stops at eight hours, and the rate rises with the deepest floor you have reached.'
			},
			{
				q: 'Is it worth repeating old floors?',
				a: 'They pay a third of the gold and no experience. Changing gear and tactics to reach a new floor is the better use of time.'
			},
			{
				q: 'What comes after floor 120?',
				a: 'The four zones repeat with stronger enemies for as long as you can go, and your deepest floor is recorded.'
			},
			{
				q: 'Can I slow the battle down?',
				a: 'Yes. Battles start at 2x speed. Switch to 1x or pause when you want to read what the enemies are about to do.'
			}
		],
		support: landingSupport.en
	}
};
