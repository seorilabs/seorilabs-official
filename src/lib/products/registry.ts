import type { Product } from '$lib/products/types';

/**
 * 서리랩스 제품 단일 원장.
 *
 * 홈 제품 섹션, /apps/ 및 /games/ 목록, /apps/{slug}/ 랜딩, /legal/ 인덱스, sitemap이
 * 모두 이 배열에서 파생된다. 새 앱은 여기에 항목을 추가하면 된다.
 *
 * name과 tagline은 실제 스토어 등록 문구를 따른다. 임의로 고쳐 쓰면 심사 문구와
 * 어긋난다. legal[].path는 스토어 콘솔에 등록된 URL이므로 절대 바꾸지 않는다.
 */
export const products: Product[] = [
	{
		slug: 'lizard-tycoon',
		searchAliases: ['안녕, 도마뱀: 나만의 픽셀 펫 키우기', 'Hello, Lizards: Pixel Pet Care'],
		order: 1,
		status: 'live',
		category: 'game',
		hasLanding: true,
		releasedOn: '2026-08-06',
		updatedOn: '2026-12-30',
		name: {
			ko: '도마뱀 테라리움',
			en: 'Lizard Terrarium'
		},
		tagline: {
			ko: '도마뱀 식구를 돌보고 교배하며 모프와 무늬를 모으는 픽셀 육성 게임',
			en: 'Care, breed, and collect a growing lizard family in a cozy pixel terrarium.'
		},
		description: {
			ko: '먹이를 주고 온도를 맞추고 교감하며 도마뱀을 키우는 픽셀 육성 게임. 교배와 유전으로 모프와 무늬를 모아 도감을 채웁니다. 광고는 원할 때만 보는 보상형, 오프라인 돌봄 가능, 전체이용가.',
			en: 'Feed, warm, clean, and bond with lizards in your own pixel terrarium. Breed for morphs and patterns and fill out the collection. Optional rewarded ads only, offline care, rated 3+.'
		},
		badges: {
			ko: ['게임', '선택형 보상 광고'],
			en: ['Game', 'Optional rewarded ads']
		},
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.lizardtycoon' },
			{ kind: 'app-store', appId: '6786516830' },
			{ kind: 'apps-in-toss', searchName: '내 도마뱀 키우기' }
		],
		media: {
			icon: '/products/lizard-tycoon/icon-256.webp',
			ogImage: {
				ko: '/og/lizard-tycoon-1200x630.png',
				en: '/og/lizard-tycoon-en-1200x630.png'
			}
		},
		video: {
			orientation: 'landscape',
			youtube: {
				ko: {
					id: 'T0r1MXzekvs',
					details: {
						title: '안녕, 도마뱀: 나만의 픽셀 펫 키우기 | 게임 플레이',
						description:
							'작은 온실에서 도마뱀을 돌보고, 사육장을 꾸미고, 알에서 태어난 새 식구를 맞이하는 픽셀 육성 게임입니다.',
						uploadedOn: '2026-12-27',
						seconds: 28
					}
				},
				en: {
					id: 'Y8ES_qScs88',
					details: {
						title: 'Hello, Lizards: Pixel Pet Care | Gameplay',
						description:
							'Care for pixel lizards in a tiny greenhouse, decorate their home, and welcome new hatchlings to the family.',
						uploadedOn: '2026-12-27',
						seconds: 28
					}
				}
			}
		},
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/lizard-tycoon/privacy/', en: '/en/apps/lizard-tycoon/privacy/' },
				updated: '2026-09-30'
			},
			{
				kind: 'terms',
				path: { ko: '/apps/lizard-tycoon/terms/', en: '/en/apps/lizard-tycoon/terms/' },
				updated: '2026-09-30'
			}
		]
	},
	{
		slug: 'babycare',
		order: 2,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-10-17',
		name: {
			ko: '함께봄: 수유, 기저귀, 아기돌봄 기록 어플',
			en: 'BabyNest: Shared Baby Care Log'
		},
		tagline: {
			ko: '수유·수면·체온·복약을 여러 양육자가 실시간으로 함께 기록하는 공동 돌봄 앱',
			en: 'Log feeding, sleep, temperature, and medication together with every caregiver.'
		},
		badges: { ko: ['생활 앱'], en: ['App'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.babycare' },
			{ kind: 'app-store', appId: '6792193162' },
			{ kind: 'apps-in-toss', searchName: '함께봄: 아기돌봄 기록' }
		],
		media: { icon: '/products/babycare/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/babycare/privacy/', en: '/en/apps/babycare/privacy/' },
				updated: '2026-08-10'
			},
			{
				kind: 'account-deletion',
				path: {
					ko: '/apps/babycare/account-deletion/',
					en: '/en/apps/babycare/account-deletion/'
				},
				updated: '2026-08-09'
			}
		]
	},
	{
		slug: 'ungeul',
		order: 3,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-10-17',
		name: {
			ko: '운글: 사주 몰라도 읽히는 풀이',
			en: 'Ungeul'
		},
		tagline: {
			ko: '생년월일과 태어난 시간을 넣으면 명식·오행·십성·대운을 읽기 쉬운 말로 풀어드립니다',
			en: 'Saju readings explained in plain words. Korean only.'
		},
		badges: { ko: ['생활 앱'], en: ['App'] },
		channels: [
			{ kind: 'web', url: 'https://ungeul.com/' },
			{ kind: 'google-play', packageName: 'com.seorilabs.ungeul' },
			{ kind: 'apps-in-toss', searchName: '운글' }
		],
		media: { icon: '/products/ungeul/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/ungeul/privacy/', en: '/en/apps/ungeul/privacy/' },
				updated: '2026-09-07'
			},
			{
				kind: 'terms',
				path: { ko: '/apps/ungeul/terms/', en: '/en/apps/ungeul/terms/' },
				updated: '2026-08-28'
			}
		]
	},
	{
		slug: 'happy-farm',
		order: 4,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-10-17',
		name: { ko: '행복 농장 타이쿤', en: 'Happy Farm Tycoon' },
		tagline: {
			ko: '작물을 심고 수확하며 농장을 확장하는 방치형 농장 게임',
			en: 'Plant, harvest, research, and expand your idle farm.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.happyfarm' },
			{ kind: 'app-store', appId: '6775451733' },
			{ kind: 'apps-in-toss', searchName: '행복한 농장 타이쿤' }
		],
		media: { icon: '/products/happy-farm/icon-256.webp' },
		legal: []
	},
	{
		slug: 'spiritgate-defenders',
		searchAliases: ['혼문: 픽셀 디펜스 RPG', 'Spiritgate: Pixel Defense RPG'],
		order: 5,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-09-11',
		name: { ko: '영혼의 문 디펜스', en: 'Spiritgate Defenders' },
		tagline: {
			ko: '몰려오는 요괴에 맞서 마지막 산문을 지키는 영웅 성장 웨이브 디펜스 RPG',
			en: 'Grow a hero build and defend the last gate through 23 relentless waves.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.spiritgatedefenders' },
			{ kind: 'app-store', appId: '6792205995' }
		],
		media: { icon: '/products/spiritgate-defenders/icon-256.webp' },
		legal: []
	},
	{
		slug: 'crossword-puzzle',
		order: 6,
		status: 'live',
		category: 'game',
		hasLanding: true,
		updatedOn: '2026-12-23',
		name: { ko: '가로세로 낱말 퍼즐', en: 'Daily Word Play' },
		tagline: {
			ko: '글자 타일로 푸는 가로세로 퍼즐. 한국어와 영어로 하루 다섯 판씩.',
			en: 'Crosswords with letter tiles. Five daily puzzles each in English and Korean.'
		},
		description: {
			ko: '글자 타일을 골라 푸는 십자말풀이. 한국어와 쉬운 영어 퍼즐이 날마다 다섯 판씩 나옵니다.',
			en: 'Crosswords you solve by tapping letter tiles, with five new puzzles a day in easy English and five in Korean.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.crosswordpuzzle' },
			{ kind: 'app-store', appId: '6777292094' },
			{ kind: 'apps-in-toss', searchName: '가로세로 낱말' }
		],
		media: { icon: '/products/crossword-puzzle/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/crossword-puzzle/privacy/', en: '/en/apps/crossword-puzzle/privacy/' },
				updated: '2026-10-27'
			},
			{
				kind: 'account-deletion',
				path: { ko: '/apps/crossword-puzzle/privacy/', en: '/en/apps/crossword-puzzle/privacy/' },
				updated: '2026-10-27',
				legacyAnchor: { path: '/apps/crossword-puzzle/privacy/', id: 'account-deletion' }
			}
		]
	},
	{
		slug: 'jomul',
		searchAliases: ['조물조물 만물 합치기', 'Little Wonders: Merge & Make'],
		order: 7,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-12-25',
		name: { ko: '조물조물: 만물 합치기 퍼즐', en: 'Little Wonders: Merge Puzzle' },
		tagline: {
			ko: '밀가루에 물을 더하면 반죽이 돼요. 여기에 불을 더하면? 800가지 조합으로 섬을 채워 보세요.',
			en: 'Mix flour and water to make dough. What comes next? Try 800 combinations.'
		},
		badges: { ko: ['게임', '아동 대상'], en: ['Game', 'For kids'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.jomul' },
			{ kind: 'app-store', appId: '6801187599' },
			{ kind: 'apps-in-toss', searchName: '조물조물 만들기' }
		],
		media: { icon: '/products/jomul/icon-256.webp' },
		video: {
			orientation: 'portrait',
			youtube: {
				ko: { id: 'p7hBLsUHWGY' },
				en: { id: 'L7Om2hhl2wI' }
			}
		},
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/jomul/privacy/', en: '/en/apps/jomul/privacy/' },
				updated: '2026-09-06'
			},
			{
				kind: 'account-deletion',
				path: { ko: '/apps/jomul/privacy/', en: '/en/apps/jomul/privacy/' },
				updated: '2026-09-06',
				legacyAnchor: { path: '/apps/jomul/privacy/', id: 'delete-data' }
			}
		]
	},
	{
		slug: 'foam-party',
		order: 8,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-10-17',
		name: { ko: '버블 버블 거품 세차', en: 'Bubble Bubble Foam Party' },
		tagline: {
			ko: '물, 비누, 스펀지와 바람으로 자동차를 씻는 캐주얼 세차 게임',
			en: 'Wash messy cars with water, soap, air, and sponge tools in quick casual levels.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.foamparty' },
			{ kind: 'app-store', appId: '6779624201' },
			{ kind: 'apps-in-toss', searchName: '버블 버블 거품 세차' }
		],
		media: { icon: '/products/foam-party/icon-256.webp' },
		legal: []
	},
	{
		slug: 'lucid-chess',
		order: 9,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-10-24',
		name: { ko: '루시드 체스', en: 'Lucid Chess' },
		tagline: {
			ko: '루시드 렌즈로 후보 수를 보며 AI와 두는 체스',
			en: 'Play chess against AI with Lucid Lens move hints.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.lucidchess' },
			{ kind: 'app-store', appId: '1041884410' },
			{ kind: 'apps-in-toss', searchName: '루시드 체스' }
		],
		media: { icon: '/products/lucid-chess/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/lucid-chess/privacy/', en: '/en/apps/lucid-chess/privacy/' },
				updated: '2026-10-24'
			}
		]
	},
	{
		slug: 'lucid-reversi',
		order: 10,
		status: 'live',
		category: 'game',
		hasLanding: true,
		updatedOn: '2026-12-23',
		name: { ko: '루시드 리버시', en: 'Lucid Reversi' },
		tagline: {
			ko: '선명한 보드와 큼직한 흑백 돌로 다음 수가 잘 보이는, AI와 한 판 붙는 모바일 리버시',
			en: 'A mobile reversi game for quick matches against AI, with a clear board and instant move feedback.'
		},
		description: {
			ko: '네 단계 AI와 두거나 한 기기로 둘이 두는 리버시. 세 가지 보드 크기와 역 규칙, 퍼즐을 오프라인으로 즐깁니다.',
			en: 'Reversi against four AI levels or a friend on the same phone, with three board sizes, anti-reversi, and puzzles. Plays offline.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		// 네이티브 식별자는 구 네임스페이스(com.etlegame.reversi)를 유지한다.
		channels: [
			{ kind: 'google-play', packageName: 'com.etlegame.reversi' },
			{ kind: 'app-store', appId: '994468960' },
			{ kind: 'apps-in-toss', searchName: '루시드 리버시' }
		],
		media: { icon: '/products/lucid-reversi/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/lucid-reversi/privacy/', en: '/en/apps/lucid-reversi/privacy/' },
				updated: '2026-09-22'
			}
		]
	},
	{
		slug: 'lord-ledger',
		order: 11,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-09-25',
		updatedOn: '2026-09-25',
		name: { ko: '삼국지 풍운록', en: 'Lord Ledger' },
		tagline: {
			ko: '46개 도시와 226명의 장수로 천하를 경영하는 정통 가로형 역사 전략 게임',
			en: 'Rule 46 cities and 226 officers in a landscape Three Kingdoms strategy game.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.lordledger' },
			{ kind: 'app-store', appId: '6804420009' }
		],
		media: { icon: '/products/lord-ledger/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/lord-ledger/privacy/', en: '/en/apps/lord-ledger/privacy/' },
				updated: '2026-09-09'
			},
			{
				kind: 'account-deletion',
				path: { ko: '/apps/lord-ledger/privacy/', en: '/en/apps/lord-ledger/privacy/' },
				updated: '2026-09-09',
				legacyAnchor: { path: '/apps/lord-ledger/privacy/', id: 'account-deletion' }
			}
		]
	},
	{
		slug: 'lucid-reels',
		searchAliases: ['Slot Machine Collection'],
		order: 12,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-10-17',
		name: { ko: 'Lucid Reels: Open Odds', en: 'Lucid Reels: Open Odds' },
		tagline: {
			ko: '스핀 전 공개 확률을 비교하고 리스크를 고르는 소셜 슬롯',
			en: 'Compare open odds and choose a risk profile before you spin'
		},
		// Google Play 프로덕션은 한국 스토어프런트를 제외하고 배포 중이다.
		// iOS(appId 6795099819)는 공개가 확인되면 채널을 추가한다.
		badges: { ko: ['게임', '한국 미제공'], en: ['Game', 'Not available in Korea'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.slotmachine', country: 'us' }],
		media: { icon: '/products/lucid-reels/icon-256.webp' },
		legal: []
	},
	{
		slug: 'match-picture',
		order: 13,
		status: 'live',
		category: 'game',
		hasLanding: true,
		updatedOn: '2026-12-23',
		// Google Play 등록명이다. App Store에는 '같은 그림 찾아보기 / Match Symbols'로 등록돼 있다.
		name: { ko: '같은 그림 찾기', en: 'Match Picture' },
		tagline: {
			ko: '두 카드에서 똑같은 그림 하나를 가장 빨리 찾는 스피드 퍼즐!',
			en: 'Spot the one matching picture between two cards — beat the clock!'
		},
		description: {
			ko: '그림이 8개씩 있는 카드 두 장에서 공통 그림 하나를 찾아 열 번을 가장 빨리 끝내는 순발력 게임입니다.',
			en: 'Find the one picture two cards share and finish ten matches as fast as you can.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		// 네이티브 스토어 식별자는 기존 출시 앱의 네임스페이스를 유지한다.
		channels: [
			{ kind: 'google-play', packageName: 'com.github.magicsih.MatchPictureUnity' },
			{ kind: 'app-store', appId: '1528539634' },
			{ kind: 'apps-in-toss', searchName: '같은 그림 찾기' }
		],
		media: { icon: '/products/match-picture/icon-256.webp' },
		legal: [],
		scopedDocs: [
			{
				label: { ko: '개인정보 처리방침 (iOS)', en: 'Privacy Policy (iOS)' },
				path: { ko: '/apps/match-picture/privacy/', en: '/en/apps/match-picture/privacy/' },
				updated: '2026-12-06'
			}
		]
	},
	{
		slug: 'baby-feeding-logger',
		order: 14,
		status: 'live',
		category: 'app',
		hasLanding: true,
		updatedOn: '2026-12-23',
		name: { ko: '수유로그', en: 'Baby Feeding Logger' },
		// 기록은 기기에만 저장하지만 광고와 통계 도구가 있어 "모든 데이터"라고 쓰지 않는다.
		tagline: {
			ko: '수유, 유축, 기저귀, 수면을 큰 버튼으로 기록하세요. 육아 기록은 휴대폰에 저장됩니다.',
			en: 'Log feeding, pumping, diapers, and sleep with large buttons. Baby records stay on your phone.'
		},
		description: {
			ko: '모유수유, 젖병, 유축, 이유식, 기저귀, 수면을 큰 버튼으로 남기는 수유 기록 앱. 가입 없이 쓰고 육아 기록은 휴대폰에 저장합니다. 배너 광고가 있습니다.',
			en: 'Log breastfeeding, bottles, pumping, solids, diapers, and sleep with large buttons. No sign-up, and baby records stay on your phone. Includes banner ads.'
		},
		badges: { ko: ['생활 앱'], en: ['App'] },
		// Google Play 패키지는 com.github.magicsih.babycareapp, App Store 번들 ID는 com.github.magicsih.BabyCareApp이다.
		channels: [
			{ kind: 'google-play', packageName: 'com.github.magicsih.babycareapp' },
			{ kind: 'app-store', appId: '1494547124' }
		],
		media: { icon: '/products/baby-feeding-logger/icon-256.webp' },
		legal: []
	},

	{
		slug: 'merge-armada',
		order: 99,
		status: 'live',
		category: 'game',
		hasLanding: true,
		updatedOn: '2026-10-17',
		name: { ko: '머지 함대: 합치고 싸워라', en: 'Merge Fleet: Build & Battle' },
		tagline: {
			ko: '함선과 포를 합쳐 강화하고, 배치로 자동 해전의 승부를 바꾸세요.',
			en: 'Merge ships and cannons. Plan your formation and win automatic naval battles.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.mergearmada' },
			{ kind: 'app-store', appId: '6812823076' }
		],
		media: { icon: '/products/merge-armada/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/merge-armada/privacy/', en: '/en/apps/merge-armada/privacy/' },
				updated: '2026-09-24'
			}
		]
	},
	{
		slug: 'reascend',
		order: 100,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-10-01',
		updatedOn: '2026-10-17',
		name: { ko: '리어센드', en: 'Reascend' },
		tagline: {
			ko: '방치형 탑 등반 RPG. 회귀할 때마다 한 헌터의 이야기가 한 장씩 쌓인다.',
			en: 'Idle tower RPG. Every regression is a new chapter of one hunter\u2019s climb.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.reascend' },
			{ kind: 'app-store', appId: '6805464556' }
		],
		media: { icon: '/products/reascend/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/reascend/privacy/', en: '/en/apps/reascend/privacy/' },
				updated: '2026-10-16'
			},
			{
				kind: 'account-deletion',
				path: {
					ko: '/apps/reascend/account-deletion/',
					en: '/en/apps/reascend/account-deletion/'
				},
				updated: '2026-09-23'
			}
		]
	},
	{
		slug: 'bloomhand',
		order: 105,
		status: 'live',
		category: 'game',
		hasLanding: true,
		releasedOn: '2026-10-09',
		updatedOn: '2026-12-27',
		name: { ko: '블룸핸드: 정원 카드 로그라이크', en: 'Bloomhand' },
		tagline: {
			ko: '카드로 꽃을 피우는 한 손 정원 로그라이크. 10분이면 한 철',
			en: 'Bloom poker hands into a garden — a one-handed 10-minute roguelike'
		},
		description: {
			ko: '포커 족보로 꽃을 피우는 한 손 카드 로그라이크. 정원 친구 60종의 순서로 점수를 키워 열흘을 버팁니다. 확률형 상품을 포함합니다.',
			en: 'A one-handed roguelike where poker hands bloom into flowers. Order 60 garden friends to grow your score over ten days. Contains random items.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.bloomhand' },
			{ kind: 'app-store', appId: '6815652277' }
		],
		media: { icon: '/products/bloomhand/icon-256.webp' },
		video: {
			orientation: 'portrait',
			youtube: {
				ko: {
					id: '-MKDD26G_fw',
					details: {
						title: '블룸핸드: 정원 카드 로그라이크 – 포커 족보로 꽃을 피우는 플레이 영상',
						description:
							'카드 조합으로 꽃을 피우고, 시장에서 정원 친구를 데려오고, 날씨를 넘기는 과정을 실제 게임 화면으로 보여 줍니다.',
						uploadedOn: '2026-12-27',
						seconds: 26
					}
				},
				en: {
					id: 'fzommge0FvY',
					details: {
						title: 'Bloomhand: Poker Roguelike – Garden Card Game Gameplay',
						description:
							'Bloom flowers with card combos, invite garden friends from the market and clear the weather, all recorded from the actual game.',
						uploadedOn: '2026-12-27',
						seconds: 26
					}
				}
			}
		},
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/bloomhand/privacy/', en: '/en/apps/bloomhand/privacy/' },
				updated: '2026-10-14'
			},
			{
				kind: 'odds',
				path: { ko: '/apps/bloomhand/odds/', en: '/en/apps/bloomhand/odds/' },
				updated: '2026-10-01'
			},
			{
				kind: 'account-deletion',
				path: { ko: '/apps/bloomhand/privacy/', en: '/en/apps/bloomhand/privacy/' },
				updated: '2026-10-14',
				legacyAnchor: { path: '/apps/bloomhand/privacy/', id: 'account-deletion' }
			}
		]
	},
	{
		slug: 'salt-compass',
		order: 104,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-11-10',
		name: { ko: '소금과 나침반: 항해 교역 모험', en: 'Salt & Compass: Sailing Trade' },
		tagline: {
			ko: '가챠 없는 항해 교역 모험. 바람을 읽고 항로를 골라 교역하며 손그림 세계지도를 채우세요',
			en: 'A no-gacha age-of-sail trading adventure. Read the wind and fill the world map.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.saltcompass' },
			{ kind: 'app-store', appId: '6815764362' }
		],
		media: { icon: '/products/salt-compass/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/salt-compass/privacy/', en: '/en/apps/salt-compass/privacy/' },
				updated: '2026-09-25'
			},
			{
				kind: 'account-deletion',
				path: { ko: '/apps/salt-compass/privacy/', en: '/en/apps/salt-compass/privacy/' },
				updated: '2026-09-25',
				legacyAnchor: { path: '/apps/salt-compass/privacy/', id: 'account-deletion' }
			}
		]
	},
	{
		slug: 'matgo',
		order: 102,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-09-28',
		updatedOn: '2026-10-17',
		name: { ko: '달빛 맞고', en: 'Moonlight Matgo' },
		tagline: {
			ko: '현금성 보상 없이 AI와 즐기는 큰 글자 오프라인 2인 맞고',
			en: 'A clear, offline two-player Matgo card game against AI.'
		},
		badges: { ko: ['게임', '한국 미제공'], en: ['Game', 'Not available in Korea'] },
		// 두 마켓 모두 한국에서는 미제공이며 미국 공개 스토어에서 확인했다.
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.matgo', country: 'us' },
			{ kind: 'app-store', appId: '6795536910', country: 'us' }
		],
		media: { icon: '/products/matgo/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/matgo/privacy/', en: '/en/apps/matgo/privacy/' },
				updated: '2026-09-09'
			}
		]
	},
	{
		slug: 'cycle-pair',
		order: 103,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-11-10',
		name: { ko: '사이클 페어 : 내 기분, 주기, 컨디션을 알려요', en: 'Cycle Pair' },
		tagline: {
			ko: '내 몸과 마음을 기록하고, 원하는 만큼만 파트너와 나눠요',
			en: 'Track your mood and cycle. Share only what you choose.'
		},
		badges: { ko: ['생활 앱'], en: ['App'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.cyclepair' },
			{ kind: 'app-store', appId: '6792393652' }
		],
		media: { icon: '/products/cycle-pair/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/cycle-pair/privacy/', en: '/en/apps/cycle-pair/privacy/' },
				updated: '2026-08-09'
			},
			{
				kind: 'account-deletion',
				path: {
					ko: '/apps/cycle-pair/account-deletion/',
					en: '/en/apps/cycle-pair/account-deletion/'
				},
				updated: '2026-08-09'
			}
		]
	},
	{
		slug: 'alley-market-match',
		order: 106,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-10-17',
		name: { ko: '마켓팝: 매치3 퍼즐', en: 'Market Pop: Match-3 Puzzle' },
		tagline: {
			ko: '재료를 맞춰 주문을 완성하고, 콤보로 골목상점을 되살리세요',
			en: 'Match ingredients, fill orders, and bring the market back to life.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.alleymarketmatch' },
			{ kind: 'app-store', appId: '6815288695' },
			{ kind: 'apps-in-toss', searchName: '골목상점 매치' }
		],
		media: { icon: '/products/alley-market-match/icon-256.webp' },
		legal: []
	},
	{
		slug: 'vernhald',
		order: 107,
		status: 'live',
		category: 'game',
		hasLanding: true,
		updatedOn: '2026-12-23',
		name: { ko: '베른할드 연대기', en: 'Vernhald Chronicles' },
		tagline: {
			ko: '장난감 말을 합쳐 도전·무한모드와 정기 리그를 즐기는 오토체스',
			en: 'Merge toy pieces for 20-round challenges, endless runs and a scheduled league.'
		},
		description: {
			ko: '말을 사고 합쳐 20라운드를 버티는 싱글 오토체스. 도전과 무한모드는 오프라인으로, 정기 리그는 온라인으로 즐깁니다.',
			en: 'Single-player auto chess: buy, merge, and place pieces to survive 20 rounds. Challenge and Endless play offline, with an online scheduled league.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.vernhald' },
			{ kind: 'app-store', appId: '6820105088' }
		],
		media: { icon: '/products/vernhald/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/vernhald/privacy/', en: '/en/apps/vernhald/privacy/' },
				updated: '2026-10-06'
			},
			{
				kind: 'account-deletion',
				path: { ko: '/apps/vernhald/account-deletion/', en: '/en/apps/vernhald/account-deletion/' },
				updated: '2026-10-06'
			}
		]
	},
	{
		slug: 'gather-puzzle',
		order: 108,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-11-21',
		name: { ko: 'Gather Puzzle', en: 'Gather Puzzle' },
		tagline: {
			ko: '흩어진 숲 친구들을 한 무리로 모으고 나만의 작은 숲을 꾸며요.',
			en: 'Bring forest friends together and decorate your own little woodland.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.gatherpuzzle' }],
		media: { icon: '/products/gather-puzzle/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/gather-puzzle/privacy/', en: '/en/apps/gather-puzzle/privacy/' },
				updated: '2026-11-11'
			}
		]
	},
	{
		slug: 'slot-defense',
		order: 110,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-01',
		updatedOn: '2026-12-16',
		name: { ko: '타이탄스트라이드: 코어 디펜스', en: 'Titanstride: Core Defense' },
		tagline: {
			ko: '릴을 돌려 영웅을 모으고, 배치와 합성으로 몰려오는 기계를 막아 도시를 지키세요.',
			en: 'Spin for heroes, merge your squad and hold the line against the machines.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.slotdefense' }],
		media: { icon: '/products/slot-defense/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/slot-defense/privacy/', en: '/en/apps/slot-defense/privacy/' },
				updated: '2026-11-16'
			}
		]
	},
	{
		slug: 'titanstride',
		order: 109,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-11-25',
		updatedOn: '2026-12-16',
		name: { ko: 'Titanstride', en: 'Titanstride' },
		tagline: {
			ko: '게이트를 골라 부대를 키우세요. 120단계 캠페인과 무기 12종, 무한 방어에 도전합니다.',
			en: 'Lead your squad through gates. Unlock 12 weapons across a 120-stage campaign.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.titanstride.android' }],
		media: { icon: '/products/titanstride/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/titanstride/privacy/', en: '/en/apps/titanstride/privacy/' },
				updated: '2026-11-11'
			}
		]
	},
	{
		slug: 'my-little-parasite',
		order: 112,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-11-21',
		name: {
			ko: 'My Little Parasite',
			en: 'My Little Parasite'
		},
		tagline: {
			ko: '화면 틈에 찾아온 작은 픽셀 친구와 교감하고, 떠난 뒤에도 다시 만나세요.',
			en: 'Meet a pixel companion, share little moments, and welcome it back.'
		},
		badges: {
			ko: ['게임'],
			en: ['Game']
		},
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.mylittleparasite' }],
		media: { icon: '/products/my-little-parasite/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: {
					ko: '/apps/my-little-parasite/privacy/',
					en: '/en/apps/my-little-parasite/privacy/'
				},
				updated: '2026-11-13'
			},
			{
				kind: 'account-deletion',
				path: {
					ko: '/apps/my-little-parasite/account-deletion/',
					en: '/en/apps/my-little-parasite/account-deletion/'
				},
				updated: '2026-11-13'
			}
		]
	},
	{
		slug: 'malang',
		searchAliases: ['Malang: Squishy ASMR Toys'],
		order: 113,
		status: 'live',
		category: 'game',
		hasLanding: true,
		releasedOn: '2026-11-21',
		updatedOn: '2026-12-30',
		name: { ko: '말랑: 말랑이 ASMR', en: 'Squish Nook: ASMR Toys' },
		tagline: { ko: '꾹 누르고 쭉 늘리는 손맛 장난감', en: 'Squeeze, stretch and pop' },
		description: {
			ko: '말랑이 장난감 24종을 누르고 늘리고 튕기는 ASMR 게임. 광고와 회원가입이 없고 오프라인에서도 됩니다.',
			en: 'Press, stretch, and flick 24 squishy toys with their own sounds. No ads, no sign-up, and it works offline.'
		},
		badges: { ko: ['게임', '광고 없음'], en: ['Game', 'No ads'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.malang' },
			{ kind: 'app-store', appId: '6835785376' }
		],
		media: { icon: '/products/malang/icon-256.webp' },
		video: {
			orientation: 'portrait',
			youtube: {
				ko: {
					id: '9-c-492Fk-U',
					details: {
						title: '말랑 | 와그작, 뽁뽁, 쭈욱! 매일 바뀌는 ASMR 장난감',
						description:
							'왁스볼은 와그작 깨고, 팝잇은 뽁뽁 누르고, 슬라임은 쭈욱 늘려 보세요. 말랑은 손맛과 소리를 즐기는 ASMR 장난감 게임이에요.',
						uploadedOn: '2026-12-28',
						seconds: 29
					}
				},
				en: {
					id: 'fY8fTwHLApk',
					details: {
						title: 'Squish Nook | Crack, pop and stretch ASMR toys',
						description:
							'Crack a wax ball, pop every bubble and stretch the slime. Squish Nook is a calm toy box of ASMR squishies with satisfying sounds.',
						uploadedOn: '2026-12-28',
						seconds: 29
					}
				}
			}
		},
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/malang/privacy/', en: '/en/apps/malang/privacy/' },
				updated: '2026-11-17'
			}
		]
	},
	{
		slug: 'spiritgate-riftfall',
		order: 114,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-11-21',
		updatedOn: '2026-11-21',
		name: { ko: 'Spiritgate: Riftfall', en: 'Spiritgate: Riftfall' },
		tagline: {
			ko: '밤의 관문에서 살아남고 무기를 진화시키세요. 혼문 봉인의 위험은 직접 선택합니다.',
			en: 'Survive the night, evolve your weapons and choose the risk of sealing the rift.'
		},
		badges: { ko: ['게임', '광고 없음'], en: ['Game', 'No ads'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.spiritgateriftfall' },
			{ kind: 'app-store', appId: '6833014468' }
		],
		media: { icon: '/products/spiritgate-riftfall/icon-256.webp' },
		legal: []
	},
	{
		slug: 'today-challenger',
		order: 115,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-11-13',
		updatedOn: '2026-11-21',
		name: { ko: '오늘도 도전자', en: 'Today Challenger' },
		tagline: {
			ko: '자동 격투를 지켜보고, 6개 핵심 능력을 무료로 다시 배분해 라이벌에 도전하세요.',
			en: 'Watch automatic fights, reshape 6 core stats, and challenge comic rivals.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.todaychallenger' },
			{ kind: 'app-store', appId: '6821745875' }
		],
		media: { icon: '/products/today-challenger/icon-256.webp' },
		legal: []
	},
	{
		slug: 'jangi',
		order: 116,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-11-21',
		name: { ko: '한 수 장기', en: 'Janggi: One Move' },
		tagline: {
			ko: '원목 장기판에서 AI와 한 수씩. 이동 안내, 힌트, 무르기와 기보 재생을 제공해요.',
			en: 'Learn Janggi one move at a time, with offline computer play and game replays.'
		},
		badges: { ko: ['게임', '광고 없음'], en: ['Game', 'No ads'] },
		channels: [{ kind: 'google-play', packageName: 'com.seoleeapps.jangi' }],
		media: { icon: '/products/jangi/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/jangi/privacy/', en: '/en/apps/jangi/privacy/' },
				updated: '2026-11-14'
			}
		],
		scopedDocs: [
			{
				label: { ko: '개인정보 처리방침 (앱인토스)', en: 'Privacy Policy (AppsInToss)' },
				path: {
					ko: '/apps/jangi/apps-in-toss/privacy/',
					en: '/en/apps/jangi/apps-in-toss/privacy/'
				},
				updated: '2026-11-15'
			}
		]
	},
	{
		slug: 'monster-party',
		order: 117,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-11-21',
		name: { ko: '몬스터 파티: 자동 전투 던전', en: 'Monster Party: Auto Battle RPG' },
		tagline: {
			ko: '인앱 결제 없음. 몬스터 파티를 꾸려 끝없는 던전을 자동 전투로 내려가는 수집 RPG',
			en: 'No in-app purchases. Build a monster party and auto-battle down endless floors'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seoleeapps.monsterparty' }],
		media: { icon: '/products/monster-party/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/monster-party/privacy/', en: '/en/apps/monster-party/privacy/' },
				updated: '2026-10-28'
			}
		]
	},
	{
		slug: 'keeum',
		order: 118,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-11-21',
		// Google Play는 한국어 등록명만 제공한다.
		name: { ko: '내 새끼 대학 보내기', en: 'Keeum' },
		tagline: {
			ko: '아이의 속도를 살피며, 대학 입시까지 함께 자라는 그림책 육성 게임',
			en: 'A picture book nurturing game that grows alongside your child all the way to college entrance exams while monitoring their pace'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.keeum' }],
		media: { icon: '/products/keeum/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/keeum/privacy/', en: '/en/apps/keeum/privacy/' },
				updated: '2026-10-21'
			}
		]
	},
	{
		slug: 'memorize-all',
		order: 119,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-11-21',
		name: { ko: 'Memorize All', en: 'Memorize All' },
		tagline: {
			ko: '짧은 퀴즈와 플래시카드로 배우고, 다시 기억하며 지식 도감을 채워요.',
			en: 'Learn with quick quizzes and flashcards, then review and grow your collection.'
		},
		badges: { ko: ['학습 앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.memorizeall' }],
		media: { icon: '/products/memorize-all/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/memorize-all/privacy/', en: '/en/apps/memorize-all/privacy/' },
				updated: '2026-10-20'
			}
		],
		scopedDocs: [
			{
				label: { ko: '도움과 문의', en: 'Support' },
				path: { ko: '/apps/memorize-all/support/', en: '/en/apps/memorize-all/support/' },
				updated: '2026-10-20'
			}
		]
	},
	{
		slug: 'paper-craft-print',
		order: 120,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-11-21',
		name: { ko: 'Paper Craft Print', en: 'Paper Craft Print' },
		tagline: {
			ko: '사진과 문구로 꾸미는 6종 종이 도안. A4와 Letter PDF로 저장하세요.',
			en: 'Personalize 6 paper crafts with photos and notes. Export A4 and Letter PDFs.'
		},
		badges: { ko: ['생활 앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seoleeapps.papercraftprint' }],
		media: { icon: '/products/paper-craft-print/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/paper-craft-print/privacy/', en: '/en/apps/paper-craft-print/privacy/' },
				updated: '2026-10-21'
			}
		]
	},
	{
		slug: 'royal-academy',
		order: 121,
		status: 'live',
		category: 'game',
		hasLanding: false,
		updatedOn: '2026-11-21',
		// Google Play는 한국어 등록명만 제공한다.
		name: { ko: '왕립 아카데미: 수련생 육성', en: 'Royal Academy: Raising Trainees' },
		tagline: {
			ko: '수련생과 배우고 일하고 숲을 탐험하며, 익숙해지면 자동 진행으로 키우는 픽셀 육성 게임',
			en: 'A pixel raising game where you study, work, and explore the forest with a trainee, then grow through auto-progress.'
		},
		badges: { ko: ['게임', '광고 없음'], en: ['Game', 'No ads'] },
		channels: [{ kind: 'google-play', packageName: 'com.seoleeapps.princesstycoon' }],
		media: { icon: '/products/royal-academy/icon-256.webp' },
		legal: []
	},
	{
		slug: 'four-alike',
		order: 122,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-11-22',
		updatedOn: '2026-11-22',
		name: { ko: '끼리끼리: 연상 카드 퍼즐', en: 'Four Alike: Card Group Puzzle' },
		tagline: {
			ko: '숨은 공통점으로 카드 네 장을 묶어 보세요. 뒤집힌 카드를 열어 판을 비우는 퍼즐',
			en: 'Find four cards that belong together. Flip hidden cards and clear the table.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.seoleeapps.fouralike' },
			{ kind: 'app-store', appId: '6837877091' }
		],
		media: { icon: '/products/four-alike/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/four-alike/privacy/', en: '/en/apps/four-alike/privacy/' },
				updated: '2026-11-21'
			}
		]
	},
	{
		slug: 'dial-in-brew',
		order: 123,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: 'Dial-In Brew', en: 'Dial-In Brew' },
		tagline: {
			ko: '핸드드립 두 잔을 비교하고 마음에 드는 레시피를 저장하세요.',
			en: 'Compare two pour-over brews and save the recipe you prefer.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.dialinbrew' }],
		media: { icon: '/products/dial-in-brew/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/dial-in-brew/privacy/', en: '/en/apps/dial-in-brew/privacy/' },
				updated: '2026-12-02'
			}
		]
	},
	{
		slug: 'odomark',
		order: 124,
		status: 'live',
		category: 'app',
		hasLanding: true,
		updatedOn: '2026-12-23',
		name: { ko: '오도마크: 차량 정비·주유 기록', en: 'Odomark: Car Maintenance Log' },
		tagline: {
			ko: '다음 정비 시기를 알려 드려요. 주유와 비용을 오프라인으로 기록하고, 계정은 필요 없어요.',
			en: 'Know when service is due. Log fuel and costs offline, no account needed.'
		},
		description: {
			ko: '거리와 기간 중 먼저 오는 정비를 알려 주는 차계부. 주유와 비용을 계정 없이 휴대폰에 기록합니다. Android 전용입니다.',
			en: 'A car log that counts down to the next service by distance or time. Fuel and costs stay on your phone with no account. Android only.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.odomark' }],
		media: { icon: '/products/odomark/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/odomark/privacy/', en: '/en/apps/odomark/privacy/' },
				updated: '2026-12-03'
			}
		]
	},
	{
		slug: 'animal-sound-12',
		order: 125,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: '12가지 동물의 소리', en: 'Animal Sounds 12' },
		tagline: {
			ko: '12종의 동물 소리를 듣고, 세 문제로 구성된 소리 퀴즈를 풀어 보세요.',
			en: 'Hear 12 real animal sounds and try a three-question listening quiz.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [
			{ kind: 'google-play', packageName: 'com.github.magicsih.animalsoundapp' },
			{ kind: 'app-store', appId: '1496566589' }
		],
		media: { icon: '/products/animal-sound-12/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/animal-sound-12/privacy/', en: '/en/apps/animal-sound-12/privacy/' },
				updated: '2026-11-22'
			}
		]
	},
	{
		slug: 'meniere-support',
		order: 126,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: '메니에르 기록', en: 'Meniere Journal' },
		tagline: {
			ko: '증상·생활 기록, 진료 질문과 의료진과 정한 운동을 한곳에서',
			en: 'Symptom and habit journal, appointment questions and clinician-agreed exercises'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seoleeapps.menieresupport' }],
		media: { icon: '/products/meniere-support/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/meniere-support/privacy/', en: '/en/apps/meniere-support/privacy/' },
				updated: '2026-11-26'
			}
		]
	},
	{
		slug: 'moment-atlas',
		order: 127,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-11-22',
		updatedOn: '2026-12-16',
		name: { ko: '모먼트 아틀라스: 시대의 우체국', en: 'Moment Atlas: Timeline Puzzle' },
		tagline: {
			ko: '역사 속 사건을 시간순으로 배달하고, 매일 새 연표를 완성해 우표를 모으세요.',
			en: 'Sort history into a timeline, play a daily puzzle and collect event stamps.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seoleeapps.momentatlas' }],
		media: { icon: '/products/moment-atlas/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/moment-atlas/privacy/', en: '/en/apps/moment-atlas/privacy/' },
				updated: '2026-11-22'
			}
		]
	},
	{
		slug: 'cutlist-offcut',
		order: 128,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: '컷리스트 & 자투리', en: 'CutList & Offcut: Cut Planner' },
		tagline: {
			ko: '판재 재단을 계획하고 치수를 비교해 보관 중인 자투리를 다시 쓰세요.',
			en: 'Plan straight sheet cuts, compare sizes and reuse plywood offcuts.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.cutlistoffcut' }],
		media: { icon: '/products/cutlist-offcut/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/cutlist-offcut/privacy/', en: '/en/apps/cutlist-offcut/privacy/' },
				updated: '2026-12-03'
			}
		]
	},
	{
		slug: 'fretrelay',
		order: 129,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: 'FretRelay: 기타 지판 청음', en: 'FretRelay: Guitar Ear Trainer' },
		tagline: {
			ko: '짧은 멜로디를 듣고, 기타 지판의 두 구역에서 같은 음을 찾아보세요.',
			en: 'Hear a melody and play it in two positions on a virtual guitar fretboard.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.fretrelay' }],
		media: { icon: '/products/fretrelay/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/fretrelay/privacy/', en: '/en/apps/fretrelay/privacy/' },
				updated: '2026-12-04'
			}
		]
	},
	{
		slug: 'limitpack',
		order: 130,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: 'LimitPack: 제출용 사진 PDF', en: 'LimitPack: Photo to PDF' },
		tagline: {
			ko: '사진을 서류별 PDF로 묶고 파일마다 제출 용량 제한을 맞추세요.',
			en: 'Make separate PDFs from photos, each under its own upload limit.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.limitpack' }],
		media: { icon: '/products/limitpack/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/limitpack/privacy/', en: '/en/apps/limitpack/privacy/' },
				updated: '2026-12-04'
			}
		]
	},
	{
		slug: 'stitch-plan',
		order: 131,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: '스티치 플랜: 뜨개 게이지', en: 'Stitch Plan: Knitting Gauge' },
		tagline: {
			ko: '뜨개 시험편으로 완성 치수를 비교하고 필요한 코 수와 단수를 저장하세요.',
			en: 'Compare knitting sizes using your swatches and plan how many rows to knit.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.stitchplan' }],
		media: { icon: '/products/stitch-plan/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/stitch-plan/privacy/', en: '/en/apps/stitch-plan/privacy/' },
				updated: '2026-12-08'
			}
		]
	},
	{
		slug: 'we-moor',
		order: 132,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-11-25',
		updatedOn: '2026-12-16',
		name: { ko: '위 무어', en: 'We Moor' },
		tagline: {
			ko: '작업장을 짓고 배로 교역하며, 스물네 이웃과 항구 마을을 가꾸세요.',
			en: 'Rebuild a harbor, trade by sea, and make room for your neighbors.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.wemoor.android' }],
		media: { icon: '/products/we-moor/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/we-moor/privacy/', en: '/en/apps/we-moor/privacy/' },
				updated: '2026-11-25'
			}
		]
	},
	{
		slug: 'spoollog',
		order: 133,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: '스풀로그: 3D 필라멘트 재고·원가', en: 'SpoolLog: 3D Filament & Cost' },
		tagline: {
			ko: '계정 없는 오프라인 3D 필라멘트 스풀 재고, 저울 공스풀 보정 및 출력 원가 계산기.',
			en: 'Offline 3D filament spool tracker, scale tare tool & print cost calculator.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.spoollog' }],
		media: { icon: '/products/spoollog/icon-256.webp' },
		legal: []
	},
	{
		slug: 'stargap',
		order: 134,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-03',
		updatedOn: '2026-12-16',
		name: { ko: '스타갭: 별자리 논리 퍼즐', en: 'Stargap: Star Battle Puzzle' },
		tagline: {
			ko: '계정·구독 없는 완전 오프라인 데일리 Star Battle·Two Not Touch 논리 퍼즐.',
			en: 'Offline daily Star Battle & Two Not Touch logic puzzles with smart logic hints.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.stargap' }],
		media: { icon: '/products/stargap/icon-256.webp' },
		legal: []
	},
	{
		slug: 'tankdelta',
		order: 135,
		status: 'live',
		category: 'app',
		hasLanding: false,
		updatedOn: '2026-12-16',
		name: { ko: 'TankDelta: 어항 환수', en: 'TankDelta: Aquarium Changes' },
		tagline: {
			ko: '어항 환수 후 질산염 예상값과 실측값을 같은 화면에서 비교하세요.',
			en: 'Compare expected and measured nitrate after aquarium water changes.'
		},
		badges: { ko: ['앱'], en: ['App'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.tankdelta' }],
		media: { icon: '/products/tankdelta/icon-256.webp' },
		legal: []
	},
	{
		slug: 'pepper-wars',
		order: 136,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-27',
		updatedOn: '2026-12-30',
		name: { ko: '후추 전쟁: 항해 무역 게임', en: 'Pepper Wars: Sea Trading Game' },
		tagline: {
			ko: '싸게 사서 멀리 항해하고 비싸게 파세요. 턴제 해전이 있는 항해 무역 게임.',
			en: 'Buy low, sail far, sell high. A turn-based sea trading game with naval battles.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		paid: true,
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.pepperwars' }],
		media: { icon: '/products/pepper-wars/icon-256.webp' },
		video: {
			orientation: 'landscape',
			youtube: {
				ko: { id: 'Ty6L6bVWs08' },
				en: { id: 'wCed5ozna7o' }
			}
		},
		legal: []
	},
	{
		slug: 'cosmic-slime',
		order: 137,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-23',
		updatedOn: '2026-12-30',
		name: { ko: '우주 먹보 슬라임', en: 'Cosmic Slime' },
		tagline: {
			ko: '먼지 뭉치부터 우주까지 먹어 치우는 슬라임 키우기. 한 번 구매, 광고 없음.',
			en: 'Feed one hungry slime until it swallows the universe. Buy once, no ads.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		paid: true,
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.cosmicslime' },
			{ kind: 'app-store', appId: '6850949835' }
		],
		media: { icon: '/products/cosmic-slime/icon-256.webp' },
		video: {
			orientation: 'landscape',
			youtube: {
				ko: { id: 'SemZgqgFWB4' },
				en: { id: 'SXdF9eFmQSM' }
			}
		},
		legal: []
	},
	{
		slug: 'dungeon-broker',
		order: 138,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-23',
		updatedOn: '2026-12-30',
		name: { ko: '던전 암상인', en: 'Dungeon Broker' },
		tagline: {
			ko: '폭락에 사서 폭등에 팔고, 성기사단을 따돌려 30일 안에 1만 골드를 갚으세요.',
			en: 'Buy low, sell high, dodge the paladins and repay 10,000 gold in 30 days.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		paid: true,
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.dungeonbroker' }],
		media: { icon: '/products/dungeon-broker/icon-256.webp' },
		video: {
			orientation: 'landscape',
			youtube: {
				ko: { id: 'zJyMF6yd7RI' },
				en: { id: 'EC1GHUp43rw' }
			}
		},
		legal: []
	},
	{
		slug: 'plant-and-grow',
		order: 139,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-15',
		updatedOn: '2026-12-30',
		name: { ko: '심고, 키워라!', en: 'Plant & Grow!' },
		tagline: {
			ko: '작은 화분에서 우주까지, 봉오리에 물을 주고 60종의 작물을 수확하세요.',
			en: 'Water buds, harvest 60 crops and grow from a windowsill into the cosmos.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		paid: true,
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.plantandgrow' },
			{ kind: 'app-store', appId: '6846743471' }
		],
		media: { icon: '/products/plant-and-grow/icon-256.webp' },
		video: {
			orientation: 'landscape',
			youtube: {
				ko: { id: 'iHiZj8gC570' },
				en: { id: 'nb9qAgRcolw' }
			}
		},
		legal: []
	},
	{
		slug: 'infect-everything',
		order: 140,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-14',
		updatedOn: '2026-12-30',
		name: { ko: '모든 것을 감염시켜라', en: 'Infect Everything' },
		tagline: {
			ko: 'DNA를 모아 바이러스를 진화시키고 배양 접시에서 우주 끝까지 정복하세요.',
			en: 'Collect DNA, evolve your virus and conquer the universe in short runs.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		paid: true,
		channels: [
			{ kind: 'google-play', packageName: 'com.seorilabs.infecteverything' },
			{ kind: 'app-store', appId: '6846707021' }
		],
		media: { icon: '/products/infect-everything/icon-256.webp' },
		video: {
			orientation: 'portrait',
			youtube: {
				ko: { id: '15bljlFVe5c' },
				en: { id: 'oNBfdi9ZUMQ' }
			}
		},
		legal: []
	},
	{
		slug: 'bakehand',
		order: 141,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-13',
		updatedOn: '2026-12-30',
		name: { ko: '베이크핸드: 디저트 카드 게임', en: 'Bakehand: Dessert Card Game' },
		tagline: {
			ko: '한 손으로 즐기는 디저트 카드 로그라이크. 동물 파티시에 60명과 맛 콤보를 구워요.',
			en: 'A one-handed dessert card roguelike. Bake flavor combos with 60 animal chefs.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		paid: true,
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.bakehandgame' }],
		media: { icon: '/products/bakehand/icon-256.webp' },
		video: {
			orientation: 'portrait',
			youtube: {
				ko: { id: 'M263sK-S05k' },
				en: { id: 'eSzHm__7fUo' }
			}
		},
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/bakehand/privacy/', en: '/en/apps/bakehand/privacy/' },
				updated: '2026-11-14'
			}
		]
	},
	{
		slug: 'betta-raising',
		order: 142,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-13',
		updatedOn: '2026-12-30',
		name: { ko: '베타 아틀리에', en: 'Betta Atelier' },
		tagline: {
			ko: '다채로운 베타를 돌보고 번식시키며 나만의 수조를 꾸며 보세요.',
			en: 'Care for colorful bettas, discover new varieties, and decorate your aquarium.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [
			// 스토어에 등록된 패키지 이름이 seroilabs다.
			{ kind: 'google-play', packageName: 'com.seroilabs.betta' }
		],
		media: { icon: '/products/betta-raising/icon-256.webp' },
		video: {
			orientation: 'portrait',
			youtube: {
				ko: { id: 'SIHx1Jq7x1I' },
				en: { id: 'aecDOl4s_xo' }
			}
		},
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/betta-raising/privacy/', en: '/en/apps/betta-raising/privacy/' },
				updated: '2026-12-20'
			}
		]
	},
	{
		slug: 'toybox-dispatch',
		order: 143,
		status: 'live',
		category: 'game',
		hasLanding: false,
		releasedOn: '2026-12-10',
		updatedOn: '2026-12-30',
		name: { ko: '장난감 포장소', en: 'Toybox Dispatch' },
		tagline: {
			ko: '선반을 밀어 주문 순서대로 장난감을 포장하는 오프라인 퍼즐 20판.',
			en: 'Slide the trays and pack the toys in order in 20 offline puzzles.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [{ kind: 'google-play', packageName: 'com.seorilabs.toyboxdispatch' }],
		media: { icon: '/products/toybox-dispatch/icon-256.webp' },
		legal: [
			{
				kind: 'privacy',
				path: { ko: '/apps/toybox-dispatch/privacy/', en: '/en/apps/toybox-dispatch/privacy/' },
				updated: '2026-12-09'
			}
		]
	},
	{
		slug: 'crest-and-morph',
		order: 144,
		status: 'upcoming',
		category: 'game',
		hasLanding: false,
		updatedOn: '2027-01-01',
		name: { ko: '크레스티드 모프 숍: 도마뱀 키우기', en: 'Crest & Morph: Gecko Shop' },
		tagline: {
			ko: '무늬를 살펴 게코를 들이고, 교배로 새끼를 키우며 129종 모프를 모으는 도마뱀 가게 경영 게임.',
			en: 'Run a cozy gecko shop: check markings, breed crested geckos, collect 129 morphs.'
		},
		badges: { ko: ['게임'], en: ['Game'] },
		channels: [],
		media: { icon: '/products/crest-and-morph/icon-256.webp' },
		legal: []
	}
];
