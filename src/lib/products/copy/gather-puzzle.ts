import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/gather-puzzle/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 규칙과 수치는 1.0.2의 godot/data와 game/core에서 옮겼다.
 * 스토어 등록 화면은 한국어판도 영어로 찍혀 있다. 서로 다른 장면은 세 장뿐이다.
 */
export const gatherPuzzleLanding: AppLandingSet = {
	ko: {
		metaTitle: 'Gather Puzzle - 숲 친구를 한 무리로 잇는 이동 퍼즐',
		metaDescription:
			'옆 칸끼리 자리를 바꿔 같은 친구를 한 덩어리로 잇는 퍼즐입니다. 화면 위 숫자를 읽는 법, 별 3개 기준, 참여권이 줄어드는 때, 1,000판 동안 만나는 친구 30종을 안내합니다.',
		kicker: '옮길수록 가까워지는 숲 친구들',
		title: 'Gather Puzzle',
		lead: '씨앗과 물방울, 꽃 같은 숲 친구들이 판 위에 섞여 있습니다. 이웃한 둘의 자리를 바꿔 가며 같은 친구끼리 모두 이어지게 만들면 한 판이 끝납니다. 조각이 사라지거나 새로 떨어지지 않아서 처음 보이는 배치만으로 끝까지 계획할 수 있습니다.',
		quickFacts: [
			'무료, 인앱결제 없음',
			'판 사이 전면광고',
			'1,000판, 시간제한 없음',
			'기기에만 저장',
			'한국어 / English'
		],
		installCtaTitle: '첫 친구들을 모아 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'read-the-board',
				title: '위쪽 숫자가 1이 되면 됩니다',
				paragraphs: [
					'판 위에는 친구마다 숫자가 하나씩 붙어 있습니다. 그 친구가 지금 몇 무리로 흩어져 있는지를 뜻하며, 한 무리로 이어지면 숫자 대신 체크 표시가 나옵니다. 모든 친구에 체크가 뜨면 성공입니다. 위아래와 양옆만 이어진 것으로 치고 대각선은 세지 않습니다.',
					'조각을 끌어 옆 칸에 놓으면 둘이 자리를 바꿉니다. 같은 친구끼리는 바꿀 수 없습니다. 한 친구를 다 모았더라도 다른 친구를 옮기다 보면 다시 끊어질 수 있으니, 가장자리에 먼저 자리 잡을 친구를 정해 두면 길을 비켜 주기 쉽습니다.'
				],
				media: [
					shot(
						'01-board',
						'205번째 판. 6칸 × 6칸에 네 종류의 친구가 섞여 있고 이동이 19번 남았다는 영어 표시가 보인다'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'moves-and-stars',
				title: '이동 횟수와 별을 아끼는 법',
				items: [
					{
						title: '별 3개의 기준',
						body: '지도에서 판을 고르면 별 셋을 받는 이동 횟수가 먼저 나옵니다. 그보다 조금 더 쓰면 둘, 제한 안에만 들어오면 하나입니다. 205번째 판은 14번 안에 풀면 별 셋이고 19번까지 움직일 수 있습니다.'
					},
					{
						title: '되돌리기는 공짜가 아닙니다',
						body: '배치는 돌아오지만 쓴 이동은 돌아오지 않습니다. 눈으로 두세 수를 먼저 그려 보고 옮기는 편이 낫습니다.'
					},
					{
						title: '힌트는 몇 번이든',
						body: '다음에 바꿀 두 칸을 테두리로 알려 주고 따로 드는 값이 없습니다. 이미 많이 움직여서 남은 횟수로는 안내할 길이 모자라면 그 사실도 말해 줍니다.'
					},
					{
						title: '다섯 번 더 움직이기',
						body: '이동을 다 쓰면 한 판에 한 번, 이슬 9개로 이동 다섯 번을 더할 수 있습니다. 이렇게 깬 판의 별은 하나입니다.'
					}
				],
				media: [
					shot(
						'02-complete',
						'205번째 판을 별 셋으로 끝내고 꽃잎 10개를 받은 화면. 9장 25판 가운데 5판을 마쳤다는 영어 표시가 있다'
					)
				]
			},
			{
				kind: 'prose',
				id: 'how-it-grows',
				title: '판이 커지는 순서',
				paragraphs: [
					'첫 판은 2칸 × 3칸에 두 종류뿐이라 한 번만 바꿔도 끝납니다. 네 번째 판에서 세 종류가 되고, 102번째 판부터 5칸 × 5칸이 나옵니다. 201번째 판에는 네 번째 친구인 꽃이, 601번째 판에는 다섯 번째 친구인 달팽이가 들어옵니다. 가장 큰 판은 6칸 × 6칸입니다.',
					'25판이 한 장이고 모두 40장입니다. 네 장마다 얕은 숲, 갈대 물가, 안개 골짜기처럼 지도의 이름이 바뀝니다.'
				]
			},
			{
				kind: 'feature-list',
				id: 'forest',
				title: '퍼즐 밖의 작은 숲',
				items: [
					{
						title: '친구 도감 30종',
						body: '정해진 수만큼 판을 깨면 새 친구가 찾아옵니다. 3판째에 씨앗, 30판째에 버섯, 225판째에 개구리를 만나고 마지막 친구는 1,000판째에 옵니다. 친구마다 성격과 좋아하는 것이 적혀 있습니다.'
					},
					{
						title: '꽃잎으로 꾸미기',
						body: '처음 깬 판마다 꽃잎 10개, 그날 처음 새 판을 깨면 20개, 한 장을 마치면 100개를 더 받습니다. 배경, 바닥, 식물 등 여섯 자리에 놓을 장식이 18가지 있습니다.'
					},
					{
						title: '이슬',
						body: '날마다 처음 새 판을 깰 때와 한 장을 마칠 때 받습니다. 이동을 늘리거나 이슬 5개를 참여권 하나로 바꾸는 데 씁니다.'
					}
				],
				media: [
					shot(
						'03-little-forest',
						'풀밭에 곤충 친구들과 꽃이 모인 작은 숲. 도감 14 / 30, 진행 204 / 1000이 영어 화면으로 보인다'
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '전면광고와 참여권, 저장',
				bullets: [
					'내려받기와 모든 판이 무료입니다. 꽃잎이나 이슬, 참여권을 돈으로 팔지 않습니다.',
					'전면광고는 새 판을 깨고 보상을 받은 뒤 다음으로 넘어갈 때만 나올 수 있습니다. 처음 켠 플레이에서는 나오지 않고, 12판을 깨고 10분 넘게 즐긴 뒤 다시 돌아왔을 때부터 시작됩니다. 사이를 3분 이상 두고 하루 여덟 번까지입니다.',
					'광고가 준비되지 않으면 기다리지 않고 바로 다음 판으로 갑니다. 광고를 보고 보상을 받는 버튼은 없습니다.',
					'참여권은 다섯 장까지 모이고 30분에 한 장씩 찹니다. 깬 판에는 쓰지 않고, 이동을 다 써서 포기하거나 움직인 뒤 다시 시작할 때 한 장이 듭니다. 처음 12판과 누적 10분 동안은 줄지 않습니다.',
					'진행과 도감, 장식은 이 휴대전화에만 저장되고 Android 백업에도 들어가지 않습니다. 플레이 통계 역시 실행 중인 앱 안에만 잠시 남으며 우리 서버로 보내지 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '판 중간에 나가면 참여권이 줄어드나요?',
				a: '그냥 나가면 줄지 않습니다. 움직인 배치까지 저장되므로 나중에 이어서 풀면 됩니다. 다시 시작이나 도전 끝내기를 고를 때만 한 장이 듭니다.'
			},
			{
				q: '휴대전화를 바꾸면 기록을 옮길 수 있나요?',
				a: '옮길 수 없습니다. 계정과 서버 저장이 없어서 앱을 지우거나 저장공간을 비우면 저희도 되살려 드리지 못합니다.'
			},
			{
				q: 'Google Play의 개발자 이름이 Seolee Apps인데 맞는 앱인가요?',
				a: '맞습니다. Seolee Apps 계정으로 배포하고 Seori Labs가 운영합니다. 지금은 Android에서만 받을 수 있습니다.'
			},
			{
				q: '아이가 해도 되나요?',
				a: '스토어 콘텐츠 등급은 전체이용가이지만, 이 앱은 13세 이상을 대상으로 만들었습니다. 광고는 등급 제한을 걸어 요청합니다.'
			},
			{
				q: '이 페이지의 화면이 영어인데 한국어로 할 수 있나요?',
				a: '네. 기기 언어를 따르며 설정에서 한국어와 영어를 직접 고를 수도 있습니다. 큰 글자와 모션 줄이기도 같은 곳에 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Gather Puzzle - swap neighbours to unite forest friends',
		metaDescription:
			'Swap neighbouring pieces until every kind of forest friend forms one group. How to read the board, earn three stars, and keep tickets over 1,000 stages.',
		kicker: 'Forest friends, one swap apart',
		title: 'Gather Puzzle',
		lead: 'Seeds, droplets, and blossoms are mixed up on a board. Swap neighbours until each kind is joined in a single group and the stage is done. Pieces never vanish or drop in from above, so everything you need to plan is visible from the first move.',
		quickFacts: [
			'Free, no in-app purchases',
			'Full-screen ads between stages',
			'1,000 stages, no timer',
			'Saved on your device only',
			'English / 한국어'
		],
		installCtaTitle: 'Gather your first friends',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'read-the-board',
				title: 'Get every number down to one group',
				paragraphs: [
					'Above the board, each friend has a number. It tells you how many separate groups that friend is split into, and it turns into a check mark once they are all joined. Check every friend and you have won. Only up, down, left, and right count as touching.',
					'Drag a piece onto its neighbour and the two trade places. Two of the same kind cannot be swapped. A group you have finished can break again while you move others through it, so decide early which friend will settle along the edge and stay out of the way.'
				],
				media: [
					shot(
						'01-board',
						'Stage 205: four kinds of friend mixed on a 6 by 6 board with 19 moves left',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'moves-and-stars',
				title: 'Spending moves, earning stars',
				items: [
					{
						title: 'The three-star target',
						body: 'Pick a stage on the map and it shows how many moves earn three stars. Go slightly over for two, or just finish within the limit for one. On stage 205, the target is 14 and the limit is 19.'
					},
					{
						title: 'Undo is not free',
						body: 'It puts the pieces back but does not return the move you spent. Picture two or three swaps ahead before you touch anything.'
					},
					{
						title: 'Hints cost nothing',
						body: 'One outlines the next two pieces to swap, and you can ask as often as you like. If the route it knows is longer than the moves you have left, it says so.'
					},
					{
						title: 'Five more moves',
						body: 'Out of moves? Once per attempt, 9 Dew buys five extra. A stage finished that way is worth one star.'
					}
				],
				media: [
					shot(
						'02-complete',
						'Stage 205 complete with three stars and 10 petals, at 5 of 25 stages in chapter 9',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'how-it-grows',
				title: 'How the boards grow',
				paragraphs: [
					'Stage 1 is a 2 by 3 board with two kinds of friend, solved in a single swap. A third kind joins on stage 4, and 5 by 5 boards arrive at stage 102. Blossom becomes the fourth kind at stage 201 and Snail the fifth at stage 601. The largest boards are 6 by 6.',
					'Every 25 stages make a chapter, and there are 40 chapters. The map takes a new name every four chapters, from The Shallows to Reedwater, Misty Hollow, and beyond.'
				]
			},
			{
				kind: 'feature-list',
				id: 'forest',
				title: 'The little forest outside the puzzles',
				items: [
					{
						title: '30 friends to meet',
						body: 'New friends arrive as your cleared stages add up: Seed at 3, Mushroom at 30, Frog at 225, and the last one at 1,000. Each has a personality and a favourite thing.'
					},
					{
						title: 'Petals for decorating',
						body: 'A first clear gives 10 petals, the first new stage of the day adds 20, and finishing a chapter adds 100. There are 18 decorations for six spots, including the background, the ground, and the plants.'
					},
					{
						title: 'Dew',
						body: 'You get it for the first new stage each day and for finishing chapters. Use it for extra moves, or trade 5 Dew for one ticket.'
					}
				],
				media: [
					shot(
						'03-little-forest',
						'Little forest meadow with insect friends and a flower, showing 14 of 30 friends and 204 of 1,000 stages',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Full-screen ads, tickets, and saves',
				bullets: [
					'The download and every stage are free. Petals, Dew, and tickets are not for sale.',
					'A full-screen ad can appear only after you clear a new stage, collect the reward, and move on. Ads start from your second session, once you have cleared 12 stages and played for ten minutes. They stay at least three minutes apart, with no more than eight a day.',
					'If no ad is ready, the next stage opens without a wait. There are no watch-for-a-reward buttons.',
					'You can hold five tickets, and one returns every 30 minutes. Clearing a stage costs nothing. Giving up when you run out of moves, or restarting after you have moved, costs one. Your first 12 stages and first ten minutes of play are exempt.',
					'Progress, friends, and decorations stay on this phone and are left out of Android backup. Play stats live in the app’s memory while it runs and are never sent to us.'
				]
			}
		],
		faq: [
			{
				q: 'Do I lose a ticket if I leave in the middle of a stage?',
				a: 'Not if you simply leave. The board is saved as you left it, ready to continue. A ticket goes only when you choose to restart or end the attempt.'
			},
			{
				q: 'Can I move my progress to a new phone?',
				a: 'No. There is no account or server copy, so once the app or its storage is cleared, we cannot bring your progress back either.'
			},
			{
				q: 'Google Play lists the developer as Seolee Apps. Is this the right app?',
				a: 'Yes. It is published from the Seolee Apps account and run by Seori Labs. For now it is available on Android only.'
			},
			{
				q: 'Is it meant for children?',
				a: 'The store rates its content for everyone, but the app is intended for players aged 13 and over. Ads are requested with a content rating limit.'
			},
			{
				q: 'Can I change the language or text size?',
				a: 'Yes. It follows your device language, and Settings lets you pick English or Korean yourself. Larger text and less motion are there as well.'
			}
		],
		support: landingSupport.en
	}
};
