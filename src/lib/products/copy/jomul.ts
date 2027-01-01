import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/jomul/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 아동 대상 게임이다. 광고와 개인정보 문구는 jomulPrivacyContent.ts와 어긋나지 않게 고친다.
 * 조합과 힌트 수치는 1.6.1의 data/elements.json과 packages/product-core에서 옮겼다.
 */
export const jomulLanding: AppLandingSet = {
	ko: {
		metaTitle: '조물조물: 만물 합치기 퍼즐 - 원소 220종 조합 게임',
		metaDescription:
			'물, 불, 흙, 바람, 씨앗을 겹쳐 220가지를 만드는 합치기 퍼즐입니다. 첫 챕터를 여는 조합 순서, 막혔을 때 보는 법, 힌트가 모이는 규칙과 보호자가 확인할 내용을 담았습니다.',
		kicker: '겹치면 새로 생기는 클레이 세상',
		title: '조물조물: 만물 합치기 퍼즐',
		lead: '원소 두 개를 겹쳐 새로운 것을 만드는 퍼즐입니다. 틀려도 벌칙이 없고 시간을 재지 않아서, 글을 막 읽기 시작한 아이도 이것저것 겹쳐 보며 놀 수 있습니다.',
		quickFacts: [
			'무료, 인앱결제 없음',
			'전면광고와 힌트용 보상 광고',
			'원소 220종, 조합법 800가지',
			'기본 퍼즐은 오프라인 가능',
			'한국어 / English / 日本語'
		],
		installCtaTitle: '물과 불부터 겹쳐 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'first-steps',
				title: '첫 챕터를 여는 길',
				paragraphs: [
					'처음 가진 것은 물, 불, 흙, 바람, 씨앗 다섯 가지입니다. 물에 불을 겹치면 김이 나고, 김에 바람을 겹치면 구름, 구름에 물을 겹치면 비가 됩니다. 한 번 찾은 원소는 아래 목록에 계속 남아 몇 번이든 꺼내 쓸 수 있습니다.',
					'첫 챕터의 목표는 비, 해, 나무입니다. 구름에 바람을 겹쳐 하늘을 만들고 거기에 불을 더하면 해가 나옵니다. 씨앗에 물을 주면 새싹, 새싹을 흙에 심으면 뿌리, 뿌리에 다시 흙을 더하면 나무입니다. 이 셋을 찾으면 다음 챕터인 산과 물로 가는 길이 열립니다.'
				],
				media: [
					shot(
						'01-first-things',
						'물, 불, 흙, 바람, 씨앗이 놓인 첫 보드와 물과 불을 겹쳐 보라는 안내'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: '더 만들 것이 안 보일 때',
				items: [
					{
						title: '같은 것끼리 겹치기',
						body: '똑같은 원소 두 개도 재료가 됩니다. 물 둘은 웅덩이, 흙 둘은 언덕, 나무 둘은 숲입니다. 이런 조합이 모두 27가지 있습니다.'
					},
					{
						title: '다른 길로 다시 만들기',
						body: '만들 수 있는 원소마다 조합법이 세 가지 이상입니다. 해는 하늘과 불로도 만들고 여름과 하늘로도 만듭니다. 이미 아는 원소라도 새 재료로 만들면 도감의 조합법이 늘어납니다.'
					},
					{
						title: '길게 눌러 보기',
						body: '아래쪽 목록의 원소를 길게 누르면 설명과 지금까지 찾은 조합법이 나옵니다. 한 번 해 봤는데 안 된 짝을 다시 겹치면 이미 해 본 조합이라고 알려 줍니다.'
					},
					{
						title: '힌트 쓰기',
						body: '힌트 하나는 지금 가진 원소로 만들 수 있는 조합 하나를 그대로 보여 줍니다. 보여 준 조합은 성공할 때까지 힌트 화면에서 다시 볼 수 있습니다.'
					}
				],
				media: [
					shot(
						'02-new-discovery',
						'비와 해를 합쳐 무지개를 찾은 카드. 아래에 무지개가 뜬 섬과 설명이 보인다'
					)
				]
			},
			{
				kind: 'prose',
				id: 'island',
				title: '찾은 것이 섬에 나타납니다',
				paragraphs: [
					'빈 섬에서 시작해 나무, 해, 풍차, 천문대처럼 정해진 36가지를 찾을 때마다 그 모습이 섬에 생깁니다. 어떤 순서로 찾아도 마지막 풍경은 같습니다. 첫 화면에서 섬을 크게 열면 새로 생긴 곳을 눌러 설명을 읽을 수 있습니다.',
					'챕터의 길을 여는 것과 챕터를 완성하는 것은 다릅니다. 길은 목표 세 가지만 찾으면 열리고, 완성하려면 그 챕터 원소의 80%와 조합법의 절반을 모아야 합니다. 여섯 챕터를 먼저 둘러본 뒤 돌아와 채워도 됩니다.'
				],
				media: [
					shot('03-island-180', '원소 220종 중 180종을 찾은 섬. 나무와 집, 풍차, 토끼가 있다'),
					shot('05-island-complete', '220종을 모두 찾은 섬. 천문대와 열기구, 여우가 더해졌다')
				]
			},
			{
				kind: 'feature-list',
				id: 'daily-and-stories',
				title: '오늘의 문제와 숨은 이야기',
				items: [
					{
						title: '하루 한 문제',
						body: '첫 챕터의 목표를 하나라도 찾으면 시작됩니다. 원소 찾기, 수수께끼, 정해진 횟수 안에 만들기가 날마다 번갈아 나옵니다.'
					},
					{
						title: '따로 쓰는 도전 보드',
						body: '횟수가 정해진 문제는 재료 세 개만 놓인 별도 보드에서 풉니다. 두 번이나 세 번 만에 목표를 만들어야 하며, 몇 번이고 다시 해도 됩니다.'
					},
					{
						title: '이야기 20편',
						body: '새 원소가 생기지 않는 짝에서도 가끔 짧은 이야기가 나옵니다. 물과 달을 겹치면 "물에 뜬 달"이 도감에 남습니다.'
					}
				],
				media: [
					shot(
						'04-story-collection',
						'원소 180종과 조합법 556가지를 모은 도감에서 숨은 이야기 네 편을 읽는 화면'
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '보호자가 확인할 광고와 개인정보',
				bullets: [
					'돈을 내고 사는 상품이 없습니다. 배너와 앱을 켤 때 나오는 광고도 없습니다.',
					'전면광고는 새로 찾은 조합 카드를 닫은 뒤에만 나올 수 있습니다. 처음 5분 동안은 나오지 않고, 그 뒤에도 몇 분 이상 간격을 두며 하루 여섯 번을 넘지 않습니다.',
					'보상 광고는 힌트를 다 썼을 때만 고를 수 있습니다. 한 편에 힌트 세 개, 하루 다섯 편까지입니다.',
					'모든 광고는 아동 대상으로 설정하고 전체 이용가(G) 등급의 비맞춤 광고만 요청합니다.',
					'아이의 이름이나 생일, 사진, 정확한 위치를 묻지 않습니다. 찾은 원소와 조합법은 기기에 저장하고, 인터넷에 연결되면 무작위 식별자로 백업하며 게임 이용 기록을 Google Analytics로 보냅니다.'
				]
			}
		],
		faq: [
			{
				q: '광고를 안 보면 힌트를 못 받나요?',
				a: '받을 수 있습니다. 두 개로 시작해 새 원소 10개를 찾을 때마다 하나, 다음 챕터의 길을 열 때마다 하나가 더 생깁니다. 하나도 없으면 다음 날 하나가 채워지며, 가질 수 있는 수는 세 개까지입니다.'
			},
			{
				q: '아이가 실수로 기록을 지우거나 외부 페이지를 열지 않을까요?',
				a: '진행 지우기와 개인정보 안내, 외부 링크를 누르면 곱셈 문제가 먼저 나옵니다. 세 번 틀리면 창이 닫힙니다.'
			},
			{
				q: '글자를 잘 못 읽어도 할 수 있나요?',
				a: '원소마다 클레이 그림이 있어 그림만 보고도 겹칠 수 있습니다. 설정에서 글자를 키우거나 원소 이름을 켜고 끌 수 있습니다.'
			},
			{
				q: '인터넷이 없어도 되나요?',
				a: '원소 조합과 도감, 오늘의 문제는 기기 안의 자료로 움직입니다. 광고를 보고 힌트를 받거나 진행을 백업하려면 인터넷이 필요합니다.'
			},
			{
				q: '앱을 지우면 서버에 백업된 기록도 없어지나요?',
				a: '앱을 지우는 것만으로는 없어지지 않습니다. 지우기 전에 설정의 진행 지우기를 쓰거나 cs@seorilabs.com으로 삭제를 요청하세요.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Little Wonders: Merge Puzzle - combine 220 clay elements',
		metaDescription:
			'Combine water, fire, soil, wind, and a seed into 220 clay elements. See the path through chapter one, how hints add up, and what parents should know.',
		kicker: 'Put two things together and see',
		title: 'Little Wonders: Merge Puzzle',
		lead: 'Drop one element on another and something new may appear. There is no timer and no penalty for a wrong guess, so a child who is just starting to read can play by trying things out.',
		quickFacts: [
			'Free, no in-app purchases',
			'Full-screen ads and optional ads for hints',
			'220 elements, 800 recipes',
			'Main puzzle works offline',
			'English / 한국어 / 日本語'
		],
		installCtaTitle: 'Start with water and fire',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'first-steps',
				title: 'A path through the first chapter',
				paragraphs: [
					'You begin with Water, Fire, Soil, Wind, and a Seed. Water and Fire make Steam, Steam and Wind make a Cloud, and a Cloud with more Water brings Rain. Anything you have found stays in the list below the board, so you can use it as often as you like.',
					'The chapter asks for Rain, the Sun, and a Tree. Add Wind to a Cloud for the Sky, then Fire to the Sky for the Sun. Water the Seed to get a Sprout, plant the Sprout in Soil for Roots, and give the Roots more Soil to grow a Tree. Find all three and the path to Mountains & Water opens.'
				],
				media: [
					shot(
						'01-first-things',
						'First board with Water, Fire, Soil, Wind, and Seed, and a prompt to drag Water onto Fire',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: 'When nothing seems to fit',
				items: [
					{
						title: 'Try two of the same',
						body: 'Identical elements can combine. Two Waters make a Puddle, two Soils a Hill, and two Trees a Forest. There are 27 pairs like this.'
					},
					{
						title: 'Make it another way',
						body: 'Everything you can make has at least three recipes. The Sun comes from Sky and Fire, and also from Sky and Summer. Making something you already know from new ingredients still adds a recipe to your collection.'
					},
					{
						title: 'Press and hold',
						body: 'Hold an element in the list at the bottom to read about it and see the recipes found so far. If you repeat a pair that did not work, the game tells you that you have tried it.'
					},
					{
						title: 'Use a hint',
						body: 'One hint names a full recipe you can make with what you have. It stays listed on the hint screen until you make it.'
					}
				],
				media: [
					shot(
						'02-new-discovery',
						'Discovery card for Rain plus Sun making a Rainbow, with the island underneath',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'island',
				title: 'Discoveries show up on the island',
				paragraphs: [
					'The island starts bare. Thirty-six of the elements, such as the Tree, the Sun, the Windmill, and the Observatory, each add themselves to it when you find them. The order does not matter, and everyone ends up with the same view. Open the large island from the home screen and tap a new spot to read about it.',
					'Opening a path and completing a chapter are separate goals. Three discoveries open the next path, while completing a chapter takes 80% of its elements and half of its recipes. You can tour all six chapters first and come back to fill the gaps.'
				],
				media: [
					shot(
						'03-island-180',
						'Island with 180 of 220 elements found, including trees, a house, a windmill, and a rabbit',
						true
					),
					shot(
						'05-island-complete',
						'Finished island with all 220 elements, now with an observatory, a balloon, and a fox',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'daily-and-stories',
				title: 'A puzzle a day and 20 small stories',
				items: [
					{
						title: 'Daily challenge',
						body: 'It starts once you have found any one of the first chapter goals. Finding an element, solving a riddle, and making something in a set number of moves take turns.'
					},
					{
						title: 'A board of its own',
						body: 'The move-limited puzzles give you three ingredients on a separate board and two or three moves to reach the goal. Retry as often as you like.'
					},
					{
						title: 'Hidden stories',
						body: 'Some pairs make no element but tell a short story instead. Put Water and the Moon together and "Moon on the Pond" is added to your collection.'
					}
				],
				media: [
					shot(
						'04-story-collection',
						'Collection with 180 elements and 556 recipes, open at four of the hidden stories',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads and privacy, for parents',
				bullets: [
					'There is nothing to buy. There are no banners and no ad when the app opens.',
					'A full-screen ad can appear only after your child closes the card for a new recipe. None appear in the first five minutes of play, later ones are spaced minutes apart, and there are never more than six in a day.',
					'An ad for hints can be chosen only when the hints have run out. Each one gives three hints, up to five ads a day.',
					'Every ad request is marked as child-directed, limited to G-rated content, and not personalised.',
					'We never ask for a child’s name, birthday, photos, or precise location. Discoveries are saved on the device. When it is online, progress is backed up under a random identifier and gameplay events go to Google Analytics.'
				]
			}
		],
		faq: [
			{
				q: 'Can my child get hints without watching ads?',
				a: 'Yes. The game starts with two, adds one for every ten new elements and one for each path opened, and tops up to one the next day if none are left. Three is the most you can hold.'
			},
			{
				q: 'Could my child erase everything or open a website by accident?',
				a: 'Resetting progress, privacy information, and outside links all sit behind a multiplication question. Three wrong answers close it.'
			},
			{
				q: 'Does my child need to read?',
				a: 'Every element has its own clay picture, so combining works by sight. Settings can enlarge the text and show or hide element names.'
			},
			{
				q: 'What needs an internet connection?',
				a: 'Watching an ad for hints and backing up progress. Combining, the collection, and the daily challenge all run from what is on the device.'
			},
			{
				q: 'Does deleting the app delete the online backup?',
				a: 'No. Use Reset progress in Settings before you uninstall, or write to cs@seorilabs.com and ask for it to be deleted.'
			}
		],
		support: landingSupport.en
	}
};
