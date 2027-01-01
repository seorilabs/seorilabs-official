import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/moment-atlas/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const momentAtlasLanding: AppLandingSet = {
	ko: {
		metaTitle: '모먼트 아틀라스 - 역사 사건을 시간순으로 놓는 연표 퍼즐',
		metaDescription:
			'역사 사건 카드를 연표의 알맞은 틈에 끼워 넣는 퍼즐입니다. 매일 모두가 같은 여덟 장을 풀고, 주제별 열두 장 도전과 건축물 높이 비교도 할 수 있습니다. 가입이 필요 없습니다.',
		kicker: '사건을 배달하는 연표 퍼즐',
		title: '모먼트 아틀라스: 시대의 우체국',
		lead: '우표에 그려진 사건을 연표의 알맞은 틈에 배달하는 게임입니다. 정확한 연도를 몰라도 이미 놓인 사건보다 앞인지 뒤인지만 가려내면 됩니다. 틀린 카드도 제자리로 옮겨지고, 그 일이 언제 어떻게 일어났는지 짧은 설명이 따라옵니다.',
		quickFacts: [
			'무료, 광고 있음',
			'결제 없음',
			'매일 여덟 장',
			'카드 332장',
			'오프라인 플레이',
			'한국어 / English'
		],
		installCtaTitle: '오늘의 우편물 받기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '12세 이상',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: '틈을 고르면 연도가 밝혀집니다',
				paragraphs: [
					'사건 하나가 놓인 연표에서 시작합니다. 새 카드에는 제목과 주제만 적혀 있고 연도는 없습니다. 맨 앞, 사이, 맨 뒤 가운데 들어갈 틈을 누르면 연도가 나오고, 연표가 한 줄 늘어난 채로 다음 카드가 옵니다.',
					'목숨은 세 개입니다. 틀리면 하나를 잃지만 카드는 맞는 자리로 들어가 다음 문제의 기준이 됩니다. 카드가 늘수록 틈도 늘어나므로 같은 여덟 장이라도 뒤쪽 카드가 더 까다롭습니다.'
				],
				media: [
					shot('01-practice', '1610년과 1889년 사이에서 열기구 첫 비행의 자리를 고르는 한 장 연습'),
					shot(
						'02-daily',
						'목숨 두 개를 남기고 소설 《프랑켄슈타인》 카드의 자리를 찾는 오늘의 연표'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'narrowing',
				title: '연도를 모를 때 틈을 좁히는 법',
				items: [
					{
						title: '기준이 되는 해를 몇 개 정합니다',
						body: '금속활자로 찍은 《직지》는 1377년, 갈릴레이의 《별의 전령》은 1610년, 에펠탑 완공은 1889년입니다. 인쇄술, 망원경, 철로 세운 탑처럼 기술이 나온 순서로 끊어 두면 모르는 사건도 어느 칸인지 짐작할 수 있습니다.'
					},
					{
						title: '처음 세 장은 먼 시대부터 따져 봅니다',
						body: '오늘의 연표와 자유 도전에서 처음 받는 세 장은 대개 이미 놓인 사건과 300년 넘게 떨어져 있습니다. 네 번째부터는 놓인 사건 가운데 하나와 150년 안쪽으로 가까운 카드가 주로 나옵니다. 단서가 없을 때 이 순서를 떠올리면 틈을 줄일 수 있습니다.'
					},
					{
						title: '오늘의 연표에서는 촘촘한 함정이 없습니다',
						body: '오늘의 연표와 자유 도전에는 10년 안쪽으로 붙은 두 사건이 함께 나오지 않습니다. 이미 놓인 해와 거의 같다고 느껴지면 기억하는 연도부터 다시 확인하세요.'
					},
					{
						title: '콤보가 끊기지 않게 지킵니다',
						body: '이어서 맞힐 때마다 100점, 200점, 300점으로 늘고 틀리면 다시 100점부터입니다. 여덟 장을 모두 맞히면 3,600점이지만 네 번째에서 한 번 틀리면 1,600점입니다. 확실하지 않은 카드일수록 천천히 고르세요.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'modes',
				title: '연표 말고 높이도 비교합니다',
				items: [
					{
						title: '오늘의 연표',
						body: '날짜마다 모두가 같은 여덟 장을 받습니다. 이어진 15일 동안은 같은 사건이 되풀이되지 않습니다. 첫 결과만 기록에 남습니다.'
					},
					{
						title: '자유 도전',
						body: '주제를 섞어 열두 장을 놓습니다. 모두 맞히면 7,800점입니다.'
					},
					{
						title: '주제 우편함',
						body: '세계사, 예술과 책, 과학, 발명과 교통, 건축, 우주에서 하나를 고릅니다. 카드를 여덟 장 발견하면 열립니다. 여기서는 1년 차이 나는 사건이 함께 나오기도 해 더 어렵습니다.'
					},
					{
						title: '건축물 높이',
						body: '한 판에 건물 열두 채를 낮은 순서로 놓습니다. 93.6m인 플랫아이언 빌딩부터 828m인 부르즈 할리파까지 서른두 채 가운데서 나옵니다. 첨탑은 높이에 넣고 안테나는 뺍니다. 카드 열여섯 장을 발견하면 열립니다.'
					}
				],
				media: [
					shot('03-height', '541.3m 건물의 앞과 뒤 가운데 엘시티 랜드마크타워의 자리를 고르는 화면')
				]
			},
			{
				kind: 'prose',
				id: 'album',
				title: '틀린 사건은 도감에서 다시 봅니다',
				paragraphs: [
					'한 번 만난 카드는 맞혔든 틀렸든 우표 도감에 들어갑니다. 도감은 발견, 오답, 미발견으로 나뉘고 주제별로도 거를 수 있습니다. 판을 마친 뒤 오답 칸을 훑으면 어느 시대에 약한지 드러납니다. 판을 끝낼 때마다 맞힌 수에 하나를 더한 만큼 우표도 쌓입니다.',
					'카드를 열면 연도와 설명 아래에 출처 링크가 있습니다. 설명이 미심쩍거나 더 읽고 싶을 때 자료를 직접 확인할 수 있습니다. 잘못된 내용을 찾으면 도감에 적힌 카드 번호와 함께 메일로 알려 주세요.'
				],
				media: [
					shot(
						'04-album',
						'332장 가운데 42장을 모은 우표 도감에 사건의 연도와 건물 높이가 숫자 순서로 섞여 있는 화면'
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 기록 저장',
				bullets: [
					'인앱결제가 없고 모든 주제는 카드를 발견하는 것만으로 열립니다.',
					'카드를 놓는 동안에는 전면 광고가 끼어들지 않습니다. 결과를 보고 나갈 때 나올 수 있으며 게임을 처음 실행했을 때는 나오지 않고 하루 여덟 번을 넘지 않습니다.',
					'자유 도전과 주제, 높이 도전에서는 광고를 골라 보고 힌트, 카드 교체, 목숨 하나, 우표 두 배를 받을 수 있습니다. 한 판에 종류마다 한 번씩이며 오늘의 연표에는 없습니다.',
					'기록과 도감, 설정은 기기에만 저장합니다. 계정이 없고 플레이 기록을 서버로 보내지 않습니다. 앱을 삭제하면 도감도 함께 없어집니다.'
				]
			}
		],
		faq: [
			{
				q: '새 연표는 몇 시에 나오나요?',
				a: '세계 표준시 자정에 바뀝니다. 한국에서는 오전 9시입니다.'
			},
			{
				q: '어제를 놓쳤는데 연속 기록을 되살릴 수 있나요?',
				a: '달력에서 어제 문제를 풀 수는 있지만 연습으로 처리되어 연속 기록에는 들어가지 않습니다.'
			},
			{
				q: '힌트를 쓰면 답을 알려 주나요?',
				a: '답 대신 범위를 줍니다. 연도 카드는 150년 폭, 높이 카드는 100m 폭으로 좁혀 주고 어느 틈인지는 직접 골라야 합니다.'
			},
			{
				q: '결과를 공유하면 답이 보이나요?',
				a: '보이지 않습니다. 날짜와 맞고 틀린 순서, 맞힌 개수만 복사됩니다.'
			},
			{
				q: '글자가 작으면 어떻게 하나요?',
				a: '설정에서 큰 글씨를 켜세요. 움직임 효과와 음악, 효과음, 진동도 따로 끌 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Moment Atlas - put history in order, one card at a time',
		metaDescription:
			'Slot historical events into a growing timeline. Play the same eight daily cards as everyone else, try themed sets of twelve, or rank famous buildings by height.',
		kicker: 'A timeline puzzle by post',
		title: 'Moment Atlas: Timeline Puzzle',
		lead: 'Each stamp shows an event, and your job is to deliver it to the right gap in the timeline. You never need the exact year, only whether it came before or after the events already there. Miss one and it slides to its real place with a short note on what happened.',
		quickFacts: [
			'Free with ads',
			'No purchases',
			'Eight cards every day',
			'332 cards',
			'Plays offline',
			'English / Korean'
		],
		installCtaTitle: 'Collect today’s post',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone 10+',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: 'Choose a gap, then see the year',
				paragraphs: [
					'A run opens with one event on the timeline. The next card shows a title and a topic but no date. Tap a gap before, between, or after the events you can see. The year is revealed, the timeline grows by one, and another card arrives.',
					'You have three lives. A miss costs one, but the card still lands in its correct place and becomes a landmark for the next. Every card adds another gap, so the last few are harder than the first.'
				],
				media: [
					shot(
						'01-practice',
						'Practice card asking where the first balloon flight fits between 1610 and 1889',
						true
					),
					shot(
						'02-daily',
						'Daily timeline with two lives left and Frankenstein waiting to be placed',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'narrowing',
				title: 'Narrow it down without knowing the year',
				items: [
					{
						title: 'Keep a few anchor years',
						body: 'Jikji was printed with metal type in 1377, Galileo’s Starry Messenger came out in 1610, and the Eiffel Tower was finished in 1889. Think in steps such as printing, telescopes, and iron towers, and unfamiliar events start to fall between them.'
					},
					{
						title: 'Expect big jumps at first',
						body: 'In the daily timeline and free runs, the first three cards you place usually sit more than 300 years from anything on the board. From the fourth on, each card usually falls within 150 years of an event already there. Use that when a title gives you no clue.'
					},
					{
						title: 'Daily cards are never neighbors',
						body: 'The daily timeline and free runs never include two events within ten years of each other. If a card feels like the same moment as one on the board, recheck the year you have in mind.'
					},
					{
						title: 'Protect your combo',
						body: 'Correct cards in a row are worth 100, 200, 300, and so on, and a miss starts you at 100 again. Eight out of eight scores 3,600. Miss only the fourth and you get 1,600, so slow down when you are unsure.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'modes',
				title: 'Years, topics, and building heights',
				items: [
					{
						title: 'Daily timeline',
						body: 'Eight cards, the same for everyone on that date. No event repeats within any fifteen days in a row, and only your first result is recorded.'
					},
					{
						title: 'Free run',
						body: 'Twelve cards from mixed topics. A perfect run is worth 7,800 points.'
					},
					{
						title: 'Topic packs',
						body: 'World history, arts and letters, science, inventions, architecture, or spaceflight. They open once you have found eight cards. Events here can be a single year apart, which makes them tougher.'
					},
					{
						title: 'Building heights',
						body: 'Place twelve buildings from shortest to tallest. They come from a set of 32, from the 93.6 m Flatiron Building to the 828 m Burj Khalifa. Spires count and antennas do not. Opens at sixteen cards found.'
					}
				],
				media: [
					shot(
						'03-height',
						'Height run asking if Vincom Landmark 81 goes before or after a 527.7 m tower',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'album',
				title: 'Go back over the ones you missed',
				paragraphs: [
					'Every card you meet joins the stamp album, right or wrong. Sort it by found, missed, or unseen, and filter by topic. A look through the missed tab after a run soon shows which period you keep getting wrong. Each finished run also adds postage: one for finishing, plus one per correct card.',
					'Open a card for its year, a short note, and a link to the source, so you can check a claim or read on. If you spot an error, email us with the card ID printed in the album.'
				],
				media: [
					shot(
						'04-album',
						'Stamp album with 42 of 332 cards found, years and building heights sorted together by number',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads and saved progress',
				bullets: [
					'There are no in-app purchases, and every topic opens just by finding cards.',
					'Full-screen ads never cut into a run. One may appear as you leave the results, never during your first session and no more than eight times a day.',
					'In free, topic, and height runs you can choose an ad for a hint, a card swap, one more life, or double postage, each once per run. The daily timeline offers none of these.',
					'Results, album, and settings are saved only on your device. There is no account and your play history is not sent to us. Removing the app removes the album too.'
				]
			}
		],
		faq: [
			{
				q: 'When does a new daily timeline arrive?',
				a: 'At midnight UTC, which is the afternoon or evening before in the Americas and the morning in East Asia.'
			},
			{
				q: 'Can I rescue a streak after missing a day?',
				a: 'No. You can play the missed timeline from the archive, but it counts as practice and does not fill the gap.'
			},
			{
				q: 'Does a hint give away the answer?',
				a: 'It gives a range: 150 years wide for events, or 100 meters for buildings. You still pick the gap.'
			},
			{
				q: 'Will sharing my result spoil it for friends?',
				a: 'No. The postcard copies the date, your pattern of hits and misses, and how many you got right.'
			},
			{
				q: 'Can I make the text bigger?',
				a: 'Yes. Turn on Large text in settings. Motion, music, sound effects, and vibration each have their own switch.'
			}
		],
		support: landingSupport.en
	}
};
