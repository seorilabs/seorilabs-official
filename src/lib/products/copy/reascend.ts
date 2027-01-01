import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/reascend/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 공개 버전 1.3.2 기준이다. 개인정보 문서에는 연결 없이 플레이할 수 있다고 적혀 있지만 앱은 서버에 연결해야 진행된다.
 * 보상형 광고는 원격 설정으로 켜고 끄므로 늘 나온다고 쓰지 않는다. 스토어 화면은 두 언어 모두 영어 UI다.
 */
export const reascendLanding: AppLandingSet = {
	ko: {
		metaTitle: '리어센드: 방치형 탑 등반 RPG - 회귀로 강해지는 헌터',
		metaDescription:
			'1층으로 돌아갈 때마다 영구 강화가 쌓이는 방치형 탑 등반 RPG입니다. 회귀하면 무엇이 남는지, 성좌는 어떻게 고르는지, 오프라인 보상과 젬 구매는 어떤지 미리 확인하세요. 성인용입니다.',
		kicker: '1층으로 돌아갈수록 강해지는 방치형 RPG',
		title: '리어센드: 방치형 탑 등반 RPG',
		lead: '탑 꼭대기에서 진 헌터 루안은 기억을 지닌 채 1층에서 다시 시작합니다. 싸움은 저절로 이어지므로, 코인을 어디에 쓰고 언제 1층으로 돌아갈지가 플레이어의 몫입니다. 만 18세 이상을 위한 게임입니다.',
		quickFacts: [
			'무료, 선택해서 사는 젬 팩',
			'만 18세 이상 대상',
			'오프라인 보상 최대 4시간, 후반 8시간',
			'한국어와 영어',
			'회원가입 없음, 인터넷 연결 필요'
		],
		installCtaTitle: '1층에서 시작하기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 12세 이상, App Store 17+',
		sections: [
			{
				kind: 'prose',
				id: 'climb',
				title: '열 걸음마다 보스가 막아섭니다',
				paragraphs: [
					'탑 하나는 100스테이지이고, 스테이지마다 열 단계를 지납니다. 마지막 열째 단계에 보스가 있는데 시간 안에 쓰러뜨려야 합니다. 30스테이지까지는 30초, 70스테이지까지는 25초, 그 위로는 20초입니다.',
					'시간을 넘기면 그 스테이지의 첫 단계로 돌아가 다시 오릅니다. 같은 곳에서 거듭 지면 전의가 쌓여 피해와 생존력이 조금씩 오르므로, 켜 두기만 해도 막힌 보스를 넘는 때가 옵니다.'
				],
				media: [
					shot('03-boss', '왕관을 쓴 보스와 싸우는 탑 1의 6스테이지와 임무 목록, 화면 글자는 영어')
				]
			},
			{
				kind: 'feature-list',
				id: 'regression',
				title: '회귀하면 잃는 것과 남는 것',
				items: [
					{
						title: '처음으로 돌아가는 것',
						body: '올라온 층과 가진 코인, 코인으로 올린 힘과 민첩, 체력이 초기화됩니다.'
					},
					{
						title: '그대로 남는 것',
						body: '헌터 승급, 장비, 아바타, 동료, 보물, 지금까지 모은 기억은 사라지지 않습니다. 승급은 한 번에 공격력이 10배로 뛰므로 회귀 뒤의 등반이 눈에 띄게 빨라집니다.'
					},
					{
						title: '기억으로 사는 것',
						body: '회귀하면 등반 기록이 기억으로 바뀝니다. 기억 단련은 공격을, 기억 채굴은 코인을 한 단계에 3%씩 늘리고 기억 수면은 오프라인 보상을 5%씩 늘립니다.'
					},
					{
						title: '첫 회귀는 50스테이지 무렵',
						body: '최고 기록이 49스테이지에 닿으면 첫 기억을 받을 수 있습니다. 회귀 확인 창에 이번에 얻을 기억이 나오니, 53스테이지까지 올라 기억 2개로 강화 두 가지를 사는 것도 방법입니다.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'constellation',
				title: '이번 등반을 맡길 성좌',
				items: [
					{
						title: '제우스',
						body: '공격형 아바타가 20%, 보스에게 주는 피해가 10% 강해집니다. 제한 시간에 걸려 보스를 못 넘을 때 어울립니다.'
					},
					{
						title: '오딘',
						body: '지원형 아바타가 20%, 오프라인 보상이 15% 늘어납니다. 하루에 몇 번만 들어와 쌓인 코인을 받는 사람에게 맞습니다.'
					},
					{
						title: '라',
						body: '코인을 20% 더 얻고 일반 단계를 10% 빠르게 지나갑니다. 능력치를 처음부터 다시 올려야 하는 회귀 직후에 힘이 됩니다.'
					},
					{
						title: '고르는 때',
						body: '성좌는 회귀할 때 정하고 다음 회귀까지 바꿀 수 없습니다. 같은 신화에서 온 아바타를 장착하면 효과가 더 커집니다.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'collection',
				title: '장비와 아바타, 보물이 쌓이는 방식',
				items: [
					{
						title: '장비 16종',
						body: '무기, 방어구, 장신구가 다섯 종씩이고 유물이 하나입니다. 같은 장비를 또 얻으면 조각이 되어 별을 올리는 데 쓰입니다.'
					},
					{
						title: '아바타 여섯 명',
						body: '보스를 잡아 모은 영입권으로 부릅니다. 영입은 운에 맡기지 않습니다. 만날 수 있는 아바타 중 아직 없는 쪽이 먼저 오고, 다 모은 뒤에는 덜 키운 아바타의 조각이 들어옵니다.'
					},
					{
						title: '보물 네 종',
						body: '젬으로 소환하며 이쪽은 확률로 정해집니다. 얻는 순간부터 효과가 나고 따로 장착하지 않습니다. 중복 보물은 강화 재료인데, 강화가 실패해도 재료는 없어집니다.'
					}
				],
				media: [
					shot(
						'01-gear',
						'무기와 방어구를 장착한 장비 화면과 탑 1의 7스테이지 전투, 화면 글자는 영어'
					),
					shot('02-avatars', '공격형 아바타 세 칸과 영입 버튼이 있는 아바타 화면, 화면 글자는 영어')
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: '첫날에 챙기면 좋은 것',
				items: [
					{
						title: '첫 보스까지는 보고 끄세요',
						body: '오프라인 코인은 안내를 마치고 첫 보스를 쓰러뜨린 뒤부터 쌓입니다. 기본 한도가 4시간이라 자기 전에 한 번, 일어나서 한 번 들어오는 것으로는 밤사이가 다 채워지지 않습니다.'
					},
					{
						title: '8스테이지부터 소탕 세 번',
						body: '하루 세 번은 싸우지 않고 지나온 스테이지의 보상을 바로 받습니다. 장비와 승급석도 섞여 나오니 매일 쓰는 편이 이득입니다.'
					},
					{
						title: '승급석은 승급부터',
						body: '승급석은 재능과 각인에도 들어가지만, 10스테이지에서 열리는 첫 승급이 공격을 가장 크게 올립니다. 승급하고 남은 것을 재능에 돌리세요.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '젬, 확률, 광고, 계정',
				bullets: [
					'돈으로 사는 것은 젬 팩입니다. 젬은 임무와 출석으로도 모이며, 보물 소환과 보급 상자, 상점, 시즌 보상의 추가 줄에 씁니다.',
					'보물 소환과 보급 상자는 젬을 쓰는 확률형 기능입니다. 열기 전에 게임 안에서 항목별 확률을 볼 수 있습니다.',
					'스토어에는 광고 포함으로 표시되어 있습니다. 앱에 준비된 것은 오프라인 보상 두 배처럼 직접 고르는 보상형이며, 운영 설정이 꺼져 있을 때는 광고 버튼이 보이지 않습니다.',
					'게임을 시작하고 진행하려면 인터넷에 연결되어 있어야 합니다. 처음 실행하면 익명 계정이 저절로 만들어지고 진행이 기기와 서버에 저장됩니다. 앱을 지우고 다시 설치하면 새 계정이 생겨 이전 진행이 자동으로 돌아오지 않습니다.',
					'순위표에는 이름 대신 무작위 식별자와 최고 기록이 다른 이용자에게 보입니다.',
					'이용 분석은 동의해야 켜집니다. Android는 첫 화면에서 묻고, iOS는 꺼진 채 시작하며 두 곳 모두 설정에서 바꿉니다.'
				]
			}
		],
		faq: [
			{
				q: '앱을 닫아도 탑을 계속 오르나요?',
				a: '층은 그대로이고 코인이 쌓입니다. 켜 둘 때보다 낮은 비율로 최대 4시간, 170스테이지를 넘기면 최대 8시간까지 모입니다. 쌓인 코인은 다시 연결해 접속했을 때 받습니다.'
			},
			{
				q: '스토어 등급은 12세나 17세인데 왜 성인용인가요?',
				a: '스토어에 표시된 등급과 별개로 서리랩스는 이 게임을 만 18세 이상에게만 제공합니다. App Store 설명과 개인정보 처리방침에도 같은 기준이 적혀 있습니다.'
			},
			{
				q: '한국어 화면도 있나요?',
				a: '있습니다. 설정에서 한국어와 영어를 고릅니다. 이 페이지에 실린 그림은 스토어에 등록된 영어 화면입니다.'
			},
			{
				q: '돈을 쓰지 않아도 탑을 다 오를 수 있나요?',
				a: '탑은 처음부터 끝까지 무료로 열려 있습니다. 젬 팩은 소환과 상점을 더 자주 쓰고 싶을 때의 선택입니다.'
			},
			{
				q: '계정을 지우고 싶어요.',
				a: '앱 설정에 있는 계정 삭제 메뉴에서 바로 요청할 수 있습니다. 앱을 지우기 전에 지원 코드를 복사해 두면 나중에 이메일로도 요청할 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Reascend: Idle Tower RPG - Restart Stronger Each Time',
		metaDescription:
			'An idle tower RPG for adults where each return to floor one buys permanent power. See what you keep, how constellations work, and how gems are used.',
		kicker: 'An idle RPG about going back to floor one',
		title: 'Reascend: Idle Tower RPG',
		lead: 'Ruan, a hunter who lost at the top of the tower, wakes on the first floor with his memories intact. Combat runs by itself. What you decide is where the coins go and when to head back down. The game is for players aged 18 and over.',
		quickFacts: [
			'Free, optional gem packs',
			'For ages 18 and over',
			'Offline rewards up to 4 hours, 8 later on',
			'English and Korean',
			'No sign-up, internet required'
		],
		installCtaTitle: 'Start from floor one',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play Everyone 10+, App Store 17+',
		sections: [
			{
				kind: 'prose',
				id: 'climb',
				title: 'A boss on every tenth step',
				paragraphs: [
					'One tower has 100 stages, and each stage has ten steps. The tenth step is a boss with a time limit: 30 seconds through stage 30, 25 seconds through stage 70, and 20 seconds above that.',
					'Run out of time and you return to the first step of the same stage. Repeated losses in one place slowly raise your damage and survival, so a boss that stopped you can fall even if you simply leave the game running.'
				],
				media: [
					shot('03-boss', 'A crowned boss fight on tower 1, stage 6, above the quest board', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'regression',
				title: 'What a regression takes and what it leaves',
				items: [
					{
						title: 'Reset',
						body: 'Your floor, your coins, and the Strength, Agility, and Vitality you bought with those coins.'
					},
					{
						title: 'Kept',
						body: 'Promotions, gear, avatars, companions, treasures, and all the Memory you have gathered. Each promotion multiplies attack by ten, which makes the next climb noticeably faster.'
					},
					{
						title: 'Bought with Memory',
						body: 'A regression turns your climb into Memory. One upgrade adds 3% attack per level, another adds 3% coins, and a third adds 5% to offline rewards.'
					},
					{
						title: 'The first one comes near stage 50',
						body: 'Memory becomes available once your best stage reaches 49. The confirmation window shows how much you would gain. Waiting until stage 53 gives two Memory, enough for two different upgrades.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'constellation',
				title: 'Three constellations to climb under',
				items: [
					{
						title: 'Zeus',
						body: 'Attack avatars are 20% stronger and bosses take 10% more damage. A good fit when the boss timer is what stops you.'
					},
					{
						title: 'Odin',
						body: 'Support avatars are 20% stronger and offline rewards grow by 15%. Suits anyone who checks in a few times a day to collect coins.'
					},
					{
						title: 'Ra',
						body: 'You earn 20% more coins and pass normal steps 10% faster. Handy right after a regression, when stats have to be bought again.'
					},
					{
						title: 'When you choose',
						body: 'You pick one as you regress, and it stays until the next regression. Avatars from the same mythology gain an extra bonus.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'collection',
				title: 'How gear, avatars, and treasures add up',
				items: [
					{
						title: 'Sixteen pieces of gear',
						body: 'Five weapons, five armors, five accessories, and one relic. A repeat copy turns into shards that raise the star level.'
					},
					{
						title: 'Six avatars',
						body: 'Bosses drop the tickets that recruit them, and luck plays no part. An avatar you can meet but do not own always comes first. Once you have them all, tickets give shards for the least developed one.'
					},
					{
						title: 'Four treasures',
						body: 'These are summoned with gems, and the result is random. They work from the moment you get them, with nothing to equip. Duplicates are upgrade material, which is used up even when an upgrade fails.'
					}
				],
				media: [
					shot(
						'01-gear',
						'Gear screen with a weapon and armor equipped during stage 7 of tower 1',
						true
					),
					shot('02-avatars', 'Avatar screen with three attacker slots and the recruit button', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: 'Good habits for day one',
				items: [
					{
						title: 'Beat one boss before you close the app',
						body: 'Offline coins begin only after the tutorial and your first boss. The limit is four hours at first, so a full night of sleep will not fill more than that.'
					},
					{
						title: 'Use three sweeps from stage 8',
						body: 'Three times a day you can collect rewards from a stage you have passed without fighting it. Gear and Promotion Stones are mixed in, so it is worth doing daily.'
					},
					{
						title: 'Spend stones on promotion first',
						body: 'Talents and imprints also use Promotion Stones, but the first promotion, open from stage 10, raises attack the most. Put what remains into talents.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Gems, odds, ads, and accounts',
				bullets: [
					'Gem packs are the only thing sold for money. Quests and attendance also give gems, which pay for treasure summons, supply boxes, shop items, and the extra row of season rewards.',
					'Treasure summons and supply boxes use gems and have random results. The chance of each item is listed in the game before you open one.',
					'The store listing says the game contains ads. Those built into the app are rewarded ads you choose, such as doubling offline coins. When the ad setting is turned off on our side, the buttons are hidden.',
					'You need an internet connection to start and to keep playing. An anonymous account is made the first time you open the app, and progress is saved on the device and on a server. Reinstalling creates a new account and does not bring the old progress back on its own.',
					'Leaderboards show other players a random identifier and your best stage, not a name.',
					'Usage analytics need your consent. Android asks on the first screen and iOS starts with them off. Both can be changed in Settings.'
				]
			}
		],
		faq: [
			{
				q: 'Do I keep climbing while the app is closed?',
				a: 'You stay on the same floor and collect coins, at a lower rate than in active play. They build up for four hours at most, or eight once you pass stage 170. You collect them the next time you open the game online.'
			},
			{
				q: 'Why 18+ when the stores show a lower rating?',
				a: 'Whatever rating a store displays, Seori Labs offers Reascend only to adults aged 18 and over. The App Store description and the privacy policy say the same.'
			},
			{
				q: 'Can I switch the language?',
				a: 'Yes. The settings let you choose English or Korean, and the screen is rebuilt in that language.'
			},
			{
				q: 'Can I climb the whole tower for free?',
				a: 'Yes. No floor is locked behind a payment. Gem packs are for people who want more summons and shop purchases.'
			},
			{
				q: 'How do I delete my account?',
				a: 'Open Settings, then Account & Data, and request deletion there. If you plan to uninstall first, copy your support code so you can ask by email later.'
			}
		],
		support: landingSupport.en
	}
};
