import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/crossword-puzzle/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: en ? 1170 : 1169
});

/**
 * 한국어 화면은 2026-12-23에 저장소 최신 코드를 실행해 찍었다. 스토어의 한국어 풀이 화면에는
 * 영어 퍼즐이 들어 있어 쓰지 않는다. 영어 화면은 App Store 등록 화면이다.
 */
export const crosswordPuzzleLanding: AppLandingSet = {
	ko: {
		metaTitle: '가로세로 낱말 퍼즐 - 매일 다섯 판, 글자 타일 십자말풀이',
		metaDescription:
			'단서를 읽고 글자 타일을 눌러 푸는 십자말풀이입니다. 한국어와 쉬운 영어 퍼즐이 날마다 다섯 판씩 나오고, 자유 풀기로 새 퍼즐을 계속 풉니다. 내려받은 앱은 오프라인에서도 됩니다.',
		kicker: '하루 다섯 판 십자말풀이',
		title: '가로세로 낱말 퍼즐',
		lead: '자판을 두드리는 대신 아래에 놓인 글자 타일을 골라 칸을 채우는 십자말풀이입니다. 한국어 퍼즐 다섯 판이 한국 시간 자정마다 새로 열리고, 설정에서 영어 퍼즐로 바꿀 수도 있습니다.',
		quickFacts: ['무료, 전면 광고', '날마다 새 퍼즐 다섯 판', '자판 입력 없음', '한국어 / English'],
		installCtaTitle: '오늘의 퍼즐 풀기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'how',
				title: '단서 하나, 타일 몇 개',
				paragraphs: [
					'칸을 고르면 단서와 글자 수가 나오고, 아래에 후보 글자가 깔립니다. 답이 떠오르면 글자를 차례로 누릅니다. 먼저 푼 낱말의 글자가 교차하는 칸에 남아 다음 낱말의 실마리가 됩니다.',
					'틀린 글자가 섞이면 맞은 글자는 그대로 두고 틀린 칸만 비워 줍니다. 처음부터 다시 쓰지 않아도 됩니다.'
				],
				media: [
					shot('01-home', '오늘 다섯 판의 진행과 퍼즐 풀기 버튼이 있는 첫 화면'),
					shot(
						'02-play',
						'열두 낱말을 채운 보드와 "긁히거나 할퀴어 생긴 작은 상처" 단서, 글자 타일이 보이는 풀이 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'daily',
				title: '날마다 이어지는 방식',
				items: [
					{
						title: '풀던 판이 먼저',
						body: '시작 버튼을 누르면 끝내지 못한 판을 먼저 엽니다. 어디까지 했는지 찾을 필요가 없습니다.'
					},
					{
						title: '언제든 자유 풀기',
						body: '자유 풀기는 새 퍼즐이 계속 이어지는 방식입니다. 첫 화면에서 바로 시작할 수 있고, 오늘 다섯 판을 마친 뒤에도 이어집니다. 최근 30일의 판은 날짜를 골라 엽니다.'
					},
					{
						title: '한국어와 영어',
						body: '영어 퍼즐은 쉬운 미국식 영어로 만들었고, 휴대폰의 현지 날짜에 맞춰 바뀝니다. 두 언어의 기록은 따로 남습니다.'
					},
					{
						title: '풀이 뒤 확인',
						body: '완성한 낱말을 다시 훑어보고, 걸린 시간과 최고 기록을 봅니다.'
					}
				],
				media: [
					shot(
						'03-result',
						'열아홉 낱말을 모두 맞힌 뒤 풀이 시간과 최고 기록을 보여 주는 완성 화면'
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 기록 저장',
				bullets: [
					'모든 퍼즐이 무료이고, 힌트를 팔거나 광고를 봐야 열리는 판은 없습니다.',
					'푸는 시간이 모두 합쳐 90초를 넘긴 뒤 판을 완성하면 결과 화면에서 전면 광고가 나올 수 있습니다. 준비된 광고가 없으면 기다리지 않고 넘어갑니다.',
					'풀이와 완료 기록은 언어별로 기기에 저장합니다. 다른 기기와 맞춰지지 않고, 앱을 지우면 사라질 수 있습니다.',
					'이용 통계는 설정의 "사용 통계"에서 끌 수 있습니다.'
				]
			}
		],
		faq: [
			{
				q: '새 퍼즐은 몇 시에 나오나요?',
				a: '한국어 퍼즐은 한국 시간 자정에 다섯 판이 열립니다. 영어 퍼즐은 휴대폰에 설정된 지역의 날짜가 바뀔 때 열립니다.'
			},
			{
				q: '하루를 건너뛰면 그날 퍼즐은 못 푸나요?',
				a: '최근 30일의 판은 날짜를 골라 풀 수 있고, 원래 날짜의 기록으로 저장됩니다.'
			},
			{
				q: '막히면 힌트를 볼 수 있나요?',
				a: '글자를 대신 채워 주는 힌트는 없습니다. 교차하는 다른 낱말을 먼저 풀면 글자가 드러나고, 후보 타일도 답을 좁혀 줍니다.'
			},
			{
				q: '지하철처럼 연결이 끊기는 곳에서도 되나요?',
				a: '내려받은 앱은 인터넷 없이도 새 퍼즐을 시작하고 풀던 판을 이어 갑니다. 토스 앱에서 할 때는 처음 열 때 연결이 필요합니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Daily Word Play - five easy crosswords a day with letter tiles',
		metaDescription:
			'Read a clue and tap letter tiles to fill the grid. Five new crosswords a day in easy American English, plus five in Korean. Free play adds more anytime, even offline.',
		kicker: 'Five small crosswords a day',
		title: 'Daily Word Play',
		lead: 'A crossword without a keyboard. Each clue comes with a handful of letter tiles, and you tap them into place. Five new English puzzles arrive with each new day on your phone, and you can switch to Korean puzzles in Settings.',
		quickFacts: [
			'Free with full-screen ads',
			'Five new puzzles daily',
			'No typing',
			'English / Korean'
		],
		installCtaTitle: "Try today's puzzle",
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'how',
				title: 'One clue and a few tiles',
				paragraphs: [
					'Select a word to see its clue and length, with candidate letters underneath. Tap them in order. Letters from words you already solved stay in the crossing squares and point to the next answer.',
					'If a word has a mistake, the right letters stay put and only the wrong squares are cleared, so you never retype the whole thing.'
				],
				media: [
					shot('01-home', "First screen with today's five puzzles and a play button", true),
					shot(
						'02-play',
						'A grid with ILL, ULTRA, and OWN filled in, the clue "In or at this place", and letter tiles',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'daily',
				title: 'How the days connect',
				items: [
					{
						title: 'Unfinished puzzles come first',
						body: 'The play button reopens whatever you left halfway, so you do not have to hunt for it.'
					},
					{
						title: 'Free play anytime',
						body: "Free play keeps bringing new puzzles. Start it from the first screen, or carry on with it after today's five. Pick a date to open any daily puzzle from the last 30 days."
					},
					{
						title: 'English and Korean',
						body: 'English puzzles follow the local date on your phone and use easy American English. Korean puzzles change at midnight in Korea. Each language keeps its own record.'
					},
					{
						title: 'Review afterwards',
						body: 'Look over the words you completed along with your time.'
					}
				],
				media: [
					shot(
						'03-result',
						'Completed puzzle with all thirteen words and buttons for records and sharing',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads and saved progress',
				bullets: [
					'Every puzzle is free. Hints are not sold, and no puzzle is locked behind an ad.',
					'After 90 seconds of total solving time, a full-screen ad may appear when you finish a puzzle. When none is ready, the game moves straight on.',
					'Progress is saved on the device for each language. It does not sync to other devices and may be lost if you delete the app.',
					'You can turn off usage statistics in Settings.'
				]
			}
		],
		faq: [
			{
				q: 'When do new puzzles arrive?',
				a: 'English puzzles open when the date changes where you are. Korean puzzles open at midnight, Korea time.'
			},
			{
				q: 'Can I play a day I missed?',
				a: 'Yes, for the last 30 days. Pick the date, and the result is saved under that day.'
			},
			{
				q: 'Are there hints?',
				a: 'No button fills in letters for you. Solving a crossing word reveals letters, and the tile choices narrow things down.'
			},
			{
				q: 'Does it work on a plane?',
				a: 'Yes. The installed app can start new puzzles and resume saved ones without a connection.'
			}
		],
		support: landingSupport.en
	}
};
