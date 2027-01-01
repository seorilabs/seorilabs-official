import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/four-alike/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const fourAlikeLanding: AppLandingSet = {
	ko: {
		metaTitle: '끼리끼리 - 공통점으로 카드 네 장을 묶는 연상 퍼즐 게임',
		metaDescription:
			'그림 카드 열여섯 장에서 공통점이 있는 네 장씩을 찾아 묶는 퍼즐입니다. 스테이지 600개와 모두가 같은 판을 푸는 일일 도전이 있고, 가입 없이 오프라인으로 할 수 있습니다.',
		kicker: '넷씩 묶는 그림 카드 퍼즐',
		title: '끼리끼리: 연상 카드 퍼즐',
		lead: '고양이와 해골, 거미줄과 사탕은 무엇으로 묶일까요? 흩어진 그림 카드에서 숨은 범주를 떠올려 네 장씩 묶는 퍼즐입니다. 카드 일부가 더미 속에 뒤집혀 있어서, 무엇을 묶을지와 함께 어떤 카드를 먼저 치울지도 정해야 합니다.',
		quickFacts: [
			'무료, 광고 있음',
			'결제 없음',
			'스테이지 600개',
			'하루 한 판 일일 도전',
			'오프라인 플레이',
			'한국어 / English'
		],
		installCtaTitle: '첫 네 장 묶어 보기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: '열여섯 장을 네 묶음으로 나눕니다',
				paragraphs: [
					'앞면이 보이는 카드 가운데 네 장을 고르고 묶기를 누릅니다. 맞으면 네 장이 판에서 빠지고 범주 이름이 나타나며, 묶음 네 개를 모두 찾으면 스테이지가 끝납니다.',
					'카드는 열 네 개에 겹쳐 쌓인 것과 아래쪽 예비 카드로 나뉩니다. 열에서는 맨 앞 카드만 쓸 수 있고, 그 카드를 묶거나 임시 칸으로 옮기면 바로 뒤 카드가 열립니다. 예비 카드는 처음부터 모두 앞면이라 범주를 짐작하는 첫 단서가 됩니다.'
				],
				media: [
					shot(
						'01-select',
						'검은 고양이, 해골, 거미줄, 사탕 네 장을 골라 묶기 버튼이 켜진 30스테이지'
					),
					shot('02-reveal', '네 장을 묶은 뒤 핼러윈이라는 범주 이름이 판 위에 나타난 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: '막혔을 때 살펴볼 순서',
				items: [
					{
						title: '네 장이 다 보이는 묶음부터',
						body: '임시 칸을 쓰지 않고 끝낼 수 있는 묶음을 먼저 처리하세요. 열에서 카드가 빠지면서 뒤 카드까지 공짜로 열립니다.'
					},
					{
						title: '후보가 다섯 장이면 미룹니다',
						body: '바나나와 레몬은 과일이면서 노란 물건이기도 합니다. 한 범주에 다섯 장이 어울려 보이면 그중 한 장은 다른 묶음의 것이니, 헷갈리지 않는 묶음을 먼저 빼고 돌아옵니다.'
					},
					{
						title: '쓰임새 말고 생김새도 봅니다',
						body: '범주에는 색깔 일곱 가지와 ‘구멍이 있는 것’, ‘목이 긴 동물’ 같은 모양도 있습니다. 용도로 묶이지 않는 카드가 남으면 색과 모양을 비교해 보세요.'
					},
					{
						title: '임시 칸 하나는 비워 둡니다',
						body: '임시 칸으로 간 카드는 묶일 때까지 열로 돌아가지 못합니다. 두 칸을 다 채우기 전에, 지금 여는 카드가 어느 묶음에 필요한지 말할 수 있어야 합니다.'
					},
					{
						title: '‘한 장만 달라요’가 떴을 때',
						body: '고른 네 장 가운데 세 장은 맞았습니다. 가장 자신 없는 한 장만 바꿔 보세요. 이미 틀린 조합을 그대로 다시 내면 실수로 세지 않습니다.'
					}
				],
				media: [shot('03-slot', '거미줄 카드를 임시 칸으로 옮겨 뒤에 있던 반창고 카드를 연 화면')]
			},
			{
				kind: 'prose',
				id: 'difficulty',
				title: '스테이지가 어려워지는 방식',
				paragraphs: [
					'난이도는 쉬움, 보통, 도전, 어려움, 고수 다섯 단계입니다. 처음 다섯 스테이지는 네 장만 가려져 있고, 도전부터는 여덟 장이 가려집니다. 61스테이지부터 어려움이 섞이며 고수는 70스테이지에서 처음 만납니다.',
					'다른 범주에도 어울려 보이는 카드가 어려움에서는 한 장까지, 고수에서는 두 장까지 섞일 수 있습니다. 그래도 모든 판은 처음 주어지는 임시 칸 두 개로 풀 수 있는지 확인한 것입니다. 남은 카드를 어떻게 옮겨도 풀 수 없게 되면 ‘이대로는 풀 수 없어요’라고 알려 주므로 되돌리거나 다시 시작하면 됩니다.',
					'한 번도 틀리지 않으면 별 세 개, 한두 번 틀리면 두 개, 세 번 틀리면 한 개입니다. 네 번째 실수에서 판이 끝나고 남은 묶음의 답이 공개됩니다.'
				]
			},
			{
				kind: 'prose',
				id: 'daily',
				title: '일일 도전은 모두 같은 조건',
				paragraphs: [
					'하루에 한 판, 같은 날짜에는 누구나 같은 카드를 받습니다. 힌트와 되돌리기, 칸 추가, 이어하기를 쓸 수 없어 순전히 카드만 보고 풉니다. 평일은 도전, 주말은 어려움 난이도입니다.',
					'어제 본 범주를 오늘 그대로 쓰기는 어렵습니다. 한 번 나온 범주는 적어도 3주 동안 일일 도전에 다시 나오지 않습니다. 이번 달에 놓친 날은 달력에서 풀 수 있지만, 연속 기록은 그날 안에 풀었을 때만 이어집니다.'
				],
				media: [shot('04-daily', '2026년 12월 달력에 9일 연속 기록이 표시된 일일 도전 화면')]
			},
			{
				kind: 'prose',
				id: 'album',
				title: '도감과 꾸미기',
				paragraphs: [
					'범주 158가지와 그림 카드 800장이 도감에 등록됩니다. 범주를 처음 맞힐 때마다 코인을 받고, 열 가지를 채울 때마다 조금 더 받습니다.',
					'코인은 힌트, 되돌리기, 칸 추가를 사거나 카드 뒷면과 배경을 여는 데 씁니다. 판을 푸는 데 꼭 필요한 것은 아니므로, 도움 기능을 아껴 쓰는 사람은 꾸미는 데 더 빨리 쓸 수 있습니다.'
				],
				media: [shot('05-home', '복숭앗빛 배경과 줄무늬 카드 뒷면으로 꾸민 30스테이지 시작 화면')]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고, 코인, 저장',
				bullets: [
					'인앱 구매가 없으며 코인은 놀면서 모읍니다. 코인을 파는 상품도 없습니다.',
					'전면 광고는 스테이지를 깬 뒤에만 가끔 나옵니다. 카드를 고르는 중간이나 일일 도전에서는 나오지 않습니다.',
					'광고를 끝까지 보면 힌트 같은 도움 기능을 채우거나, 실수 두 번을 지우고 판당 한 번 이어 하거나, 받은 코인을 두 배로 늘릴 수 있습니다. 누르지 않으면 재생되지 않습니다.',
					'스테이지와 코인, 도감은 기기 안에만 저장되고 계정이 없습니다. 앱을 지우면 처음부터 시작합니다.',
					'게임 개선용 익명 통계를 Google Analytics로 보내며, 설정에서 끌 수 있습니다.'
				]
			}
		],
		faq: [
			{
				q: '임시 칸이 꽉 찼는데 아무것도 못 묶겠어요.',
				a: '되돌리기로 마지막 이동을 취소하거나 칸 추가로 임시 칸을 세 개로 늘리세요. 칸 추가는 한 판에 한 번입니다. 둘 다 없다면 같은 판을 다시 시작하는 편이 빠릅니다.'
			},
			{
				q: '힌트는 정확히 무엇을 알려 주나요?',
				a: '열린 카드 가운데 같은 범주인 두 장을 강조합니다. 그런 두 장이 없을 때는 다음에 카드를 옮길 열을 가리킵니다.'
			},
			{
				q: '600스테이지를 다 깨면 끝인가요?',
				a: '이어서 할 수 있습니다. 601스테이지부터는 같은 규칙으로 기기에서 새 판을 만듭니다.'
			},
			{
				q: '일일 도전 날짜는 언제 바뀌나요?',
				a: '기기에 설정된 현지 날짜를 따르므로 사는 곳의 자정에 새 판으로 바뀝니다.'
			},
			{
				q: '비행기에서도 할 수 있나요?',
				a: '할 수 있습니다. 연결이 없으면 광고를 보고 받는 보상만 쓸 수 없습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Four Alike - group four picture cards by what they share',
		metaDescription:
			'Find what four picture cards have in common and clear the table. A category puzzle with 600 stages, one shared daily board, and offline play with no account.',
		kicker: 'A picture card puzzle in groups of four',
		title: 'Four Alike: Card Group Puzzle',
		lead: 'A black cat, a skull, a spider web, and a piece of candy. What ties them together? Spot the hidden category and group the cards in fours. Some lie face down in stacks, so you also have to decide which card to clear out of the way first.',
		quickFacts: [
			'Free with ads',
			'No purchases',
			'600 stages',
			'One daily board',
			'Plays offline',
			'English / Korean'
		],
		installCtaTitle: 'Find your first four',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: 'Sixteen cards, four groups',
				paragraphs: [
					'Pick four face-up cards and press Group. If you are right, they leave the table and the category name appears. Find all four groups to finish the stage.',
					'The cards sit in four columns plus a reserve row at the bottom. Only the front card of a column can be used. Group it, or move it to a holding slot, and the card behind it turns over. Reserve cards are face up from the start, which makes them the best place to look for a first clue.'
				],
				media: [
					shot(
						'01-select',
						'Stage 30 with Black Cat, Skull, Spider Web, and Candy selected and the Group button lit',
						true
					),
					shot(
						'02-reveal',
						'The category name Halloween appearing above the table after a correct group',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: 'A way out when nothing matches',
				items: [
					{
						title: 'Take the group you can see in full',
						body: 'If all four cards are already open, clear them first. It costs no holding slot and may turn over new cards for free.'
					},
					{
						title: 'Five candidates means wait',
						body: 'A banana and a lemon are fruits, and they are also yellow. When five cards seem to fit, one belongs elsewhere. Clear a group you are sure of and come back.'
					},
					{
						title: 'Look at looks, not just uses',
						body: 'Seven categories are colors, and others are shapes such as Has a Hole or Long-Necked Animals. If the leftovers share no purpose, compare how they look.'
					},
					{
						title: 'Keep one slot empty',
						body: 'A card in a holding slot cannot go back to its column. Before you fill the second slot, be able to say which group the next card is for.'
					},
					{
						title: 'When it says One away',
						body: 'Three of your four were right, so swap the one you trust least. Sending the exact same wrong four again does not count as another mistake.'
					}
				],
				media: [
					shot(
						'03-slot',
						'Spider Web moved to a holding slot, which opens the Adhesive Bandage behind it',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'difficulty',
				title: 'How the stages get harder',
				paragraphs: [
					'There are five ratings: Easy, Normal, Tricky, Hard, and Expert. The first five stages hide only four cards, while Tricky and above hide eight. Hard boards join the mix after stage 60, and the first Expert is stage 70.',
					'A Hard board may hold one card that also seems to fit another group, and an Expert board up to two. Every board has still been checked to be solvable with the two slots you start with. If your moves leave no way through, the game tells you, so you can undo or start over.',
					'No mistakes earns three stars, one or two mistakes earns two, and three earns one. A fourth mistake ends the board and shows the groups you had left.'
				]
			},
			{
				kind: 'prose',
				id: 'daily',
				title: 'A daily board on equal terms',
				paragraphs: [
					'Everyone gets the same cards on the same date. Hints, undo, the extra slot, and continues are all switched off, so it is just you and the cards. Weekdays are Tricky and weekends are Hard.',
					'Yesterday’s answer will not help much today, because a category stays out of the daily board for at least three weeks after it appears. You can still play days you missed this month from the calendar, but only same-day wins extend your streak.'
				],
				media: [
					shot('04-daily', 'Daily Challenge calendar for December 2026 with a 9-day streak', true)
				]
			},
			{
				kind: 'prose',
				id: 'album',
				title: 'Album and decorations',
				paragraphs: [
					'The album has room for 158 categories and 800 picture cards. You earn coins the first time you solve a category, with a little extra for every ten.',
					'Coins buy hints, undos, and extra slots, or open new card backs and backgrounds. None of it is required to solve a board, so if you rarely ask for help you can spend more on how the table looks.'
				],
				media: [
					shot(
						'05-home',
						'Stage 30 start screen with a peach background and striped card backs',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, coins, and saving',
				bullets: [
					'There are no in-app purchases. Coins come from playing and are not for sale.',
					'Full-screen ads show up now and then after you clear a stage. They do not interrupt a board, and the daily challenge has none.',
					'You can choose to watch an ad to refill a booster, to clear two mistakes and continue once per board, or to double the coins you just won. Nothing plays unless you tap it.',
					'Stages, coins, and the album are stored only on your device. There is no account, and removing the app starts you over.',
					'The game sends anonymous statistics through Google Analytics to guide improvements. You can turn this off in settings.'
				]
			}
		],
		faq: [
			{
				q: 'My holding slots are full and nothing matches. What now?',
				a: 'Undo your last move, or use the extra slot to get a third space, once per board. If you have neither, restarting the same board is usually quicker.'
			},
			{
				q: 'What does a hint show?',
				a: 'It highlights two open cards from the same category. If no such pair is open, it points to the column you should move next.'
			},
			{
				q: 'What happens after stage 600?',
				a: 'You keep going. From stage 601 the game builds new boards on your device using the same rules.'
			},
			{
				q: 'When does the daily board change?',
				a: 'At midnight where you are. It follows the local date on your device.'
			},
			{
				q: 'Can I play on a plane?',
				a: 'Yes. The only thing missing offline is the rewards you get for watching an ad.'
			}
		],
		support: landingSupport.en
	}
};
