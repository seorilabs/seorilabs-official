import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/stargap/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/** 스토어의 한국어 화면도 영어 UI로 찍혀 있어 한국어 본문에 그 사실을 적는다. */
export const stargapLanding: AppLandingSet = {
	ko: {
		metaTitle: '스타갭 - 별을 닿지 않게 놓는 스타 배틀 논리 퍼즐',
		metaDescription:
			'가로줄, 세로줄, 구역마다 정해진 수의 별을 서로 닿지 않게 놓는 논리 퍼즐입니다. 요일마다 크기가 달라지는 오늘의 퍼즐과 네 단계 무제한 연습이 있고, 힌트는 이유까지 알려 줍니다.',
		kicker: '하루 한 판 별 놓기 퍼즐',
		title: '스타갭: 별자리 논리 퍼즐',
		lead: '가로줄과 세로줄, 굵은 선으로 나뉜 구역마다 정해진 수의 별을 놓되 별끼리는 대각선으로도 닿지 않게 하는 퍼즐입니다. 판마다 정답이 하나뿐이고, 막히면 다음 칸이 왜 비어야 하는지를 글로 설명하는 힌트를 볼 수 있습니다.',
		quickFacts: [
			'무료, 배너와 광고 있음',
			'결제 없음',
			'매일 새 퍼즐',
			'오프라인 플레이',
			'한국어와 영어 등 15개 언어'
		],
		installCtaTitle: '오늘의 판 풀어 보기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: '규칙은 세 줄이면 됩니다',
				paragraphs: [
					'가로줄과 세로줄마다 별을 한 개씩 놓습니다. 굵은 선으로 묶인 구역에도 한 개씩 들어갑니다. 별 둘레의 여덟 칸에는 다른 별이 올 수 없습니다. 난도가 높은 판은 세 곳 모두 별이 두 개씩이라 9×9 판이라면 모두 열여덟 개를 놓습니다.',
					'칸을 누를 때마다 ×, 별, 빈칸 순서로 바뀝니다. ×는 별이 올 수 없는 칸에 적는 메모입니다. 이 퍼즐은 별을 찾는 일보다 ×를 늘리는 일이 먼저이고, 손가락으로 죽 그으면 여러 칸에 한꺼번에 적힙니다.',
					'이 페이지의 화면은 앱 언어를 영어로 두고 찍은 것입니다. 앱은 한국어로 바꿔 쓸 수 있습니다.'
				],
				media: [shot('01-daily', '영어로 표시된 9×9 오늘의 퍼즐에 별 여섯 개와 × 표시가 놓인 화면')]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: '막히면 이 순서로 살펴보세요',
				items: [
					{
						title: '1. 다 채운 줄과 구역 지우기',
						body: '필요한 별을 모두 놓은 줄이나 구역이 있으면 남은 칸은 전부 ×입니다. 자동 × 표시를 켜 두면 별 둘레와 함께 앱이 대신 적어 줍니다.'
					},
					{
						title: '2. 남은 칸과 남은 별 세기',
						body: '빈칸 수가 더 놓아야 할 별 수와 같아진 줄이나 구역을 찾으세요. 그 칸은 모두 별입니다.'
					},
					{
						title: '3. 한 줄에 몰린 구역 찾기',
						body: '별이 하나씩인 판에서 어떤 구역의 빈칸이 모두 같은 줄에 있다면, 그 줄의 별은 그 구역에서 나옵니다. 같은 줄에 있는 다른 구역 칸은 ×로 바꿉니다.'
					},
					{
						title: '4. 반대로도 보기',
						body: '어떤 줄의 빈칸이 모두 한 구역 안에 있으면, 그 구역에서 줄 밖에 있는 칸을 지울 수 있습니다. 별이 둘씩인 판에서는 줄과 구역에 남은 별 수가 같을 때 쓸 수 있습니다.'
					},
					{
						title: '5. 어느 쪽이든 닿는 칸 지우기',
						body: '별이 들어갈 후보가 나란한 두 칸뿐이라면 둘 모두와 맞닿은 칸은 비어야 합니다. 아래 힌트 화면에서는 넷째 줄의 두 후보 때문에 바로 밑 두 칸이 ×가 됩니다.'
					},
					{
						title: '6. 네 칸 묶음으로 나누기',
						body: '가로 두 칸, 세로 두 칸으로 붙은 네 칸에는 별이 많아야 하나입니다. 별이 둘씩인 판에서 좁은 구역을 이렇게 나누면 후보가 빨리 줄어듭니다.'
					}
				],
				media: [
					shot('02-hint', '두 후보 칸과 맞닿은 아래 두 칸에 ×를 적으라고 설명하는 영어 힌트 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'week',
				title: '월요일은 작게, 주말은 크게',
				items: [
					{
						title: '월, 화, 수',
						body: '6×6, 7×7, 8×8 순서로 커지고 별은 하나씩입니다. 처음이라면 월요일 판이 가장 짧습니다.'
					},
					{
						title: '목, 금',
						body: '8×8과 9×9에 별이 둘씩 들어갑니다. 수요일과 같은 8×8이라도 목요일 판은 풀이가 꽤 달라집니다.'
					},
					{
						title: '토, 일',
						body: '10×10에 별 스무 개를 놓습니다. 오늘의 퍼즐 가운데 가장 큰 판입니다.'
					},
					{
						title: '날짜와 상관없는 연습',
						body: '쉬움 6×6, 보통 8×8, 어려움 8×8, 전문가 10×10을 원하는 만큼 만듭니다. 어려움과 전문가가 별 두 개짜리입니다.'
					}
				],
				media: [
					shot('03-practice', '쉬움부터 전문가까지 네 단계와 판 크기를 고르는 영어 연습 화면')
				]
			},
			{
				kind: 'prose',
				id: 'hints',
				title: '힌트와 보조 기능',
				paragraphs: [
					'힌트는 먼저 잘못 놓은 별이 있는지 확인하고, 없으면 지금 쓸 수 있는 가장 쉬운 추론 하나를 골라 근거가 되는 칸과 지울 칸을 함께 표시합니다. 설명만 읽고 직접 적어도 되고 단계 적용을 눌러도 됩니다. 쉬운 추론으로 나아갈 수 없는 장면에서는 별이 들어갈 칸을 바로 알려 줍니다.',
					'규칙을 어긴 별은 바로 강조됩니다. 스스로 실수를 찾고 싶다면 이 표시와 자동 ×를 설정에서 끄세요. 시간이 신경 쓰이면 타이머도 숨길 수 있습니다.'
				]
			},
			{
				kind: 'prose',
				id: 'archive',
				title: '놓친 날과 기록',
				paragraphs: [
					'오늘을 포함한 최근 7일의 퍼즐은 그냥 열립니다. 그보다 오래된 날짜는 광고를 한 번 보면 그 날짜가 계속 열려 있습니다. 지난 판을 나중에 풀어도 그날 칸이 채워져 연속 기록에 들어갑니다.',
					'기록 화면에서는 완료한 판 수와 힌트 없이 푼 비율, 난이도별 평균 시간을 봅니다. 백업은 JSON 글자로 내보내고, 새 휴대폰에서는 그 내용을 붙여 넣어 되살립니다.'
				],
				media: [
					shot(
						'04-archive',
						'어두운 테마에서 연속 기록과 2026년 12월 달력을 보여 주는 영어 기록 화면'
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고가 나오는 자리와 저장',
				bullets: [
					'결제와 구독이 없습니다. 모든 난이도와 테마가 열려 있습니다.',
					'화면 맨 아래에는 푸는 동안에도 배너가 있습니다. 전면 광고는 퍼즐을 끝내고 다음으로 넘어갈 때 나올 수 있고, 앱을 잠시 떠났다가 돌아올 때 광고가 뜨기도 합니다.',
					'힌트는 하루 한 번 무료이고 그다음부터는 광고를 보고 엽니다. 7일이 지난 퍼즐과 어제 끊긴 연속 기록도 광고로 되살릴 수 있습니다.',
					'풀이 기록은 휴대폰에 저장하며 계정이 없습니다. 앱을 지우거나 휴대폰을 바꾸기 전에 백업을 내보내 두세요.',
					'별도의 이용 분석 도구는 넣지 않았습니다. 광고는 Google AdMob이 제공합니다.'
				]
			}
		],
		faq: [
			{
				q: '찍어서 풀어야 하는 판도 있나요?',
				a: '정답이 둘 이상인 판은 나오지 않습니다. 다만 큰 판에는 몇 수 앞을 가정해 봐야 풀리는 장면이 있을 수 있고, 그럴 때는 되돌리기로 200단계까지 물러날 수 있습니다.'
			},
			{
				q: '친구와 같은 퍼즐을 푸나요?',
				a: '같은 날짜라면 오늘의 퍼즐은 모두 같습니다. 결과를 공유해도 별의 위치는 들어가지 않아 답이 드러나지 않습니다.'
			},
			{
				q: '초기화를 눌렀는데 지워지지 않아요.',
				a: '실수로 지우는 일을 막으려고 두 번 누르게 되어 있습니다. ‘한 번 더’로 바뀐 버튼을 다시 누르세요.'
			},
			{
				q: '인터넷이 없어도 오늘의 퍼즐이 나오나요?',
				a: '나옵니다. 퍼즐이 앱 안에 들어 있고 연습 판도 기기에서 만듭니다. 광고를 보고 여는 기능에만 연결이 필요합니다.'
			},
			{
				q: '아이폰용도 있나요?',
				a: '아직 없습니다. Google Play에서 Android용을 받을 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Stargap - daily Star Battle logic puzzles, playable offline',
		metaDescription:
			'Place stars so every row, column, and region has the right number and none touch. A daily grid that grows through the week, plus hints that explain the logic.',
		kicker: 'One star grid a day',
		title: 'Stargap: Star Battle Puzzle',
		lead: 'Fill every row, column, and outlined region with the right number of stars, and never let two stars touch, even at a corner. Each grid has exactly one answer. When you stall, a hint tells you in words why the next cell has to be empty.',
		quickFacts: [
			'Free with a banner and other ads',
			'No purchases',
			'New puzzle every day',
			'Plays offline',
			'15 languages, including English and Korean'
		],
		installCtaTitle: 'Solve today’s grid',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: 'Three rules and no arithmetic',
				paragraphs: [
					'Put one star in each row and one in each column. Each region inside a thick outline also gets one. The eight cells around a star must stay empty. Harder grids ask for two stars in all three places, so a 9×9 grid holds eighteen.',
					'Tapping a cell cycles through ×, star, and blank. An × is your note that no star can go there. Most of the solving is adding those marks, and you can drag a finger across several cells to fill them in one stroke.'
				],
				media: [
					shot(
						'01-daily',
						'A 9×9 two-star daily puzzle with six stars placed and cells crossed out',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: 'Stuck? Check these in order',
				items: [
					{
						title: '1. Cross out finished lines',
						body: 'Once a row, column, or region has all its stars, every other cell in it is an ×. Leave auto-× on and the app does this, along with the ring around each star.'
					},
					{
						title: '2. Count cells against stars',
						body: 'Look for a line or region where the open cells equal the stars still missing. All of them are stars.'
					},
					{
						title: '3. Find a region squeezed into one line',
						body: 'On a one-star grid, if a region’s open cells all sit in the same row, that row’s star must come from there. Cross out the rest of the row.'
					},
					{
						title: '4. Then flip the idea',
						body: 'If a row’s open cells all sit inside one region, cross out that region’s cells outside the row. On two-star grids this works when the row and the region are missing the same number.'
					},
					{
						title: '5. Cross out what both options touch',
						body: 'When a star has only two side-by-side candidates, any cell touching both is empty. In the hint shown here, two candidates in row four rule out the two cells right below them.'
					},
					{
						title: '6. Carve areas into 2×2 blocks',
						body: 'A 2×2 block can never hold more than one star. Splitting a tight region this way on a two-star grid cuts down the options quickly.'
					}
				],
				media: [
					shot(
						'02-hint',
						'Logic hint called Shared exclusion zone marking two cells below a pair of candidates',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'week',
				title: 'Small on Monday, big by the weekend',
				items: [
					{
						title: 'Monday to Wednesday',
						body: 'One-star grids growing from 6×6 to 7×7 to 8×8. Monday is the shortest place to start.'
					},
					{
						title: 'Thursday and Friday',
						body: 'Two stars per line on 8×8, then 9×9. Thursday is the same size as Wednesday and plays very differently.'
					},
					{
						title: 'Saturday and Sunday',
						body: 'Twenty stars on a 10×10 grid, the largest of the daily puzzles.'
					},
					{
						title: 'Practice on any day',
						body: 'Generate as many as you like: Easy 6×6, Medium 8×8, Hard 8×8, or Expert 10×10. Hard and Expert use two stars.'
					}
				],
				media: [
					shot(
						'03-practice',
						'Practice menu listing Easy, Medium, Hard, and Expert with grid sizes',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'hints',
				title: 'Hints and assists',
				paragraphs: [
					'A hint first checks for a misplaced star. If there is none, it picks the simplest deduction available and marks both the cells that prove it and the cells it clears. Read it and make the marks yourself, or tap Apply Step. Where no simple deduction is left, it points straight to a cell that holds a star.',
					'Stars that break a rule light up at once. If you would rather catch your own slips, turn that off in settings together with auto-×. The timer can be hidden too.'
				]
			},
			{
				kind: 'prose',
				id: 'archive',
				title: 'Missed days and records',
				paragraphs: [
					'The last seven days, including today, are open to everyone. An older date opens for good after one ad. Solving a past grid later still fills in that day, and it counts toward your streak.',
					'The archive also shows how many grids you have solved, how often you needed no hint, and your average time at each level. You can export a JSON backup and paste it into the app on a new phone.'
				],
				media: [
					shot(
						'04-archive',
						'Dark theme archive with streak figures and a December 2026 calendar',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Where ads appear, and how progress is kept',
				bullets: [
					'There is nothing to buy and no subscription. All levels and themes are open.',
					'A banner stays at the bottom of the screen, including while you solve. A full-screen ad may come up after a finished puzzle, and one may also show when you return to the app after a break.',
					'One hint a day is free, and further hints open with an ad. Ads also unlock puzzles older than seven days and repair a streak that broke yesterday.',
					'Your records are kept on your phone, with no account. Export a backup before you remove the app or change phones.',
					'The app has no separate analytics tool. Ads are served by Google AdMob.'
				]
			}
		],
		faq: [
			{
				q: 'Will I ever have to guess?',
				a: 'No grid has more than one answer. Large ones may still ask you to test an idea a few steps ahead, and undo goes back up to 200 steps if it fails.'
			},
			{
				q: 'Do my friends get the same puzzle?',
				a: 'Yes, the daily grid is the same for everyone on a given date. Shared results leave out star positions, so nothing is spoiled.'
			},
			{
				q: 'Why does Reset need two taps?',
				a: 'To stop you from wiping a grid by accident. Tap once, then tap the button again when its label changes.'
			},
			{
				q: 'Does the daily puzzle need a connection?',
				a: 'No. The puzzles are inside the app and practice grids are made on your phone. Only the features opened by an ad need the internet.'
			},
			{
				q: 'Is it on iPhone?',
				a: 'Not yet. You can get the Android version on Google Play.'
			}
		],
		support: landingSupport.en
	}
};
