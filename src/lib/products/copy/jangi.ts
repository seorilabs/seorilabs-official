import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/jangi/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 432,
	height: 768
});

export const jangiLanding: AppLandingSet = {
	ko: {
		metaTitle: '한 수 장기 - 광고 없는 AI 장기, 두는 법부터 기보 재생까지',
		metaDescription:
			'컴퓨터와 두는 장기 앱입니다. 기물을 누르면 갈 수 있는 곳이 표시되고, 네 단계 난이도와 횟수 제한 없는 힌트, 무르기와 기보 재생이 있습니다. 광고와 결제가 없고 인터넷 없이 둡니다.',
		kicker: '광고 없이 혼자 두는 장기',
		title: '한 수 장기',
		lead: '원목 장기판에서 컴퓨터와 일대일로 두는 장기입니다. 기물을 누르면 지금 갈 수 있는 자리가 점으로 찍히므로 마와 상의 길을 아직 외우지 못했어도 대국을 시작할 수 있습니다.',
		quickFacts: ['무료', '광고와 결제 없음', '오프라인 대국', 'AI 네 단계', '한국어 / English'],
		installCtaTitle: '장기판 펼치기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'feature-list',
				id: 'pieces',
				title: '기물마다 가는 길',
				items: [
					{
						title: '차',
						body: '가로나 세로로 막힐 때까지 갑니다. 궁 안에서는 그려진 대각선을 따라서도 움직입니다.'
					},
					{
						title: '포',
						body: '다른 기물 하나를 반드시 뛰어넘어야 합니다. 포는 포를 넘지 못하고 잡지도 못합니다.'
					},
					{
						title: '마',
						body: '곧게 한 칸 간 뒤 대각선으로 한 칸 더 갑니다. 처음 지나는 자리에 기물이 있으면 그쪽으로는 못 갑니다.'
					},
					{
						title: '상',
						body: '곧게 한 칸, 이어서 같은 방향 대각선으로 두 칸을 갑니다. 지나는 두 자리가 모두 비어야 합니다.'
					},
					{
						title: '졸과 병',
						body: '앞이나 옆으로 한 칸씩만 가고 물러나지 못합니다. 상대 궁에 들어가면 앞쪽 대각선 길도 쓸 수 있습니다.'
					},
					{
						title: '궁과 사',
						body: '궁 밖으로 나가지 않고 선을 따라 한 칸씩 움직입니다. 대각선은 네 귀와 한가운데에서만 이어집니다.'
					}
				],
				media: [
					shot(
						'02-learn',
						'장기판 가운데 놓인 마가 갈 수 있는 여덟 자리와 설명이 있는 장기 배우기 화면'
					)
				]
			},
			{
				kind: 'prose',
				id: 'formation',
				title: '두기 전에 차림부터 고릅니다',
				paragraphs: [
					'새 대국에서는 난이도, 내 진영, 그리고 양쪽의 마와 상을 놓는 순서를 정합니다. 차림은 마상마상, 상마상마, 마상상마, 상마마상 네 가지이고 내 쪽에서 볼 때 왼쪽부터 읽습니다. 초가 먼저 두며, 진영과 차림 모두 무작위로 맡길 수도 있습니다.',
					'무엇을 고를지 모르겠다면 상의 자리를 보세요. 바깥쪽에 놓인 상은 첫 수부터 나갈 수 있지만, 안쪽에 놓인 상은 도착할 두 자리에 내 졸이 서 있습니다. 바깥쪽 길은 포에도 막혀 있으니 가운데 졸을 먼저 비켜 줘야 합니다.'
				],
				media: [shot('01-setup', 'AI 난이도와 내 진영, 초와 한의 차림을 고르는 새 대국 화면')]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: '처음 두면 여기서 막힙니다',
				items: [
					{
						title: '포가 꼼짝하지 않습니다',
						body: '첫 차례에는 넘을 기물이 없어 포 두 개가 모두 움직이지 못합니다. 마를 포와 같은 가로줄로 올리면 그 마가 다리가 되어 다음 수부터 포가 가운데로 넘어갈 수 있습니다.'
					},
					{
						title: '마가 갈 자리가 줄었습니다',
						body: '도착할 자리보다 마 바로 옆 네 자리를 먼저 보세요. 한쪽에 기물이 붙어 있으면 그 방향의 두 자리가 한꺼번에 사라집니다.'
					},
					{
						title: '장군을 받았습니다',
						body: '궁을 피하거나, 장군을 부른 기물을 잡거나, 사이를 막습니다. 포가 부른 장군이라면 다리 노릇을 하는 내 기물을 치우는 것도 방법입니다.'
					},
					{
						title: '졸을 밀었다가 후회합니다',
						body: '졸은 돌아올 수 없으니 앞으로 내기 전에 옆 졸과 나란히 세워 서로 지키게 해 보세요. 한쪽이 잡혀도 바로 되잡을 수 있습니다.'
					}
				],
				media: [shot('03-match', '초의 마를 골라 포 양옆의 두 자리에 이동 점이 표시된 대국 화면')]
			},
			{
				kind: 'prose',
				id: 'levels',
				title: '난이도와 힌트',
				paragraphs: [
					'입문 컴퓨터는 잡을 기물이 보이면 열 번에 일곱 번쯤 잡고, 나머지는 아무 수나 둡니다. 정해진 시간 안에서 기본은 최대 두 수, 도전은 최대 세 수, 숙련은 최대 네 수 앞까지 살핍니다. 가장 오래 생각하는 숙련도 한 수에 1초 남짓이면 답합니다.',
					'힌트는 횟수 제한이 없고 도전 단계와 같은 깊이로 계산합니다. 무르기를 누르면 컴퓨터의 응수까지 되돌아가 다시 내 차례가 됩니다. 끝난 판에서는 무를 수 없으므로 마지막 장면은 기보로 살펴보세요.'
				]
			},
			{
				kind: 'prose',
				id: 'ending',
				title: '승패는 외통수와 기권으로만 정합니다',
				paragraphs: [
					'장군을 받았는데 어떤 수로도 벗어날 수 없으면 외통수로 집니다. 같은 수를 되풀이하거나, 양쪽이 이어서 쉬거나, 두 궁이 마주 보는 빅장이 되어도 이 앱에서는 판이 끝나지 않습니다. 대회 규정과 다른 부분이니 공식 대국을 준비한다면 따로 확인해야 합니다.',
					'더 보기에는 차 13점, 포 7점, 마 5점, 상 3점, 사 3점, 졸과 병 2점으로 셈한 남은 기물 점수가 나옵니다. 형세를 가늠하는 참고값일 뿐 승패에는 들어가지 않습니다. 둘 만한 수가 없고 장군도 아니라면 한 수 쉴 수 있습니다.'
				],
				media: [shot('04-checkmate', '한 진영이 외통수에 빠졌다고 알리는 안내가 판 위에 뜬 화면')]
			},
			{
				kind: 'prose',
				id: 'records',
				title: '둔 판은 기보로 남습니다',
				paragraphs: [
					'기보 재생에서는 처음, 이전, 다음, 끝 버튼으로 수순을 한 수씩 넘깁니다. 대국 중에도 열어 볼 수 있어 어느 수에서 기물을 잃었는지 바로 짚어 볼 수 있습니다. 두던 판을 두고 새 대국을 시작하면 앞 판은 ‘중단한 대국’으로 남습니다.'
				],
				media: [shot('05-replay', '중단한 대국을 처음 장면부터 넘겨 보는 기보 재생 화면')]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '요금과 기록 보관',
				bullets: [
					'광고도 앱 내 구매도 없습니다. 네 단계 난이도와 힌트, 무르기를 처음부터 끝까지 무료로 씁니다.',
					'계정을 만들지 않으며, 이용 분석 도구나 오류 수집 도구도 넣지 않았습니다.',
					'두던 판과 기보, 전적은 휴대폰 안에만 자동 저장합니다. 앱을 지우면 없어지고 새 휴대폰으로 옮겨지지도 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '초와 한 중에 어느 쪽이 먼저 두나요?',
				a: '초가 먼저 둡니다. 새 대국에서 한을 고르면 컴퓨터가 초를 잡고 첫 수를 둡니다.'
			},
			{
				q: '빅장으로 비길 수 있나요?',
				a: '비김으로 처리하지 않습니다. 두 궁이 마주 보더라도 그대로 이어서 둡니다.'
			},
			{
				q: '사람끼리 둘 수 있나요?',
				a: '아니요. 컴퓨터와 두는 대국만 있고 온라인 대국이나 2인 대국은 없습니다.'
			},
			{
				q: '글자가 작게 보이는데 키울 수 있나요?',
				a: '설정에서 큰 글자를 켜세요. 같은 화면에서 소리와 움직임 줄이기, 언어도 바꿉니다.'
			},
			{
				q: '아이폰에서도 할 수 있나요?',
				a: '지금은 Google Play에서 Android판만 받을 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Janggi: One Move - Korean chess offline, with no ads',
		metaDescription:
			'Learn and play Janggi, also called Korean chess, against four computer levels. Tap a piece to see its moves, use unlimited hints, and replay games. No ads.',
		kicker: 'Korean chess, one player, no ads',
		title: 'Janggi: One Move',
		lead: 'Janggi is a Korean relative of chess, played on the lines of a 9 by 10 board. Tap a piece and every point it can reach is marked, so you can start a game against the computer before you have memorised how everything moves.',
		quickFacts: [
			'Free',
			'No ads or purchases',
			'Plays offline',
			'Four computer levels',
			'English / Korean'
		],
		installCtaTitle: 'Set up the board',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'feature-list',
				id: 'pieces',
				title: 'How each piece moves',
				items: [
					{
						title: 'Chariot 車',
						body: 'Slides any distance in a straight line, like a rook. Inside a palace it can also follow the printed diagonals.'
					},
					{
						title: 'Cannon 包',
						body: 'Moves in a straight line but must jump exactly one piece on the way. It can neither jump nor capture another cannon.'
					},
					{
						title: 'Horse 馬',
						body: 'One point straight, then one diagonally outward. If the first point is occupied, that route is closed.'
					},
					{
						title: 'Elephant 象',
						body: 'One point straight, then two diagonally in the same direction. Both points along the way must be empty.'
					},
					{
						title: 'Soldier 卒 or 兵',
						body: 'One point forward or sideways, never back. Inside the enemy palace it may also step forward along a diagonal.'
					},
					{
						title: 'General 楚 or 漢, and guards 士',
						body: 'They stay inside the palace and move one point along its lines. Diagonals run only through the corners and the center.'
					}
				],
				media: [
					shot(
						'02-learn',
						'Learn Janggi lesson showing the eight points a horse can reach from mid-board',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'formation',
				title: 'Choose a formation before the first move',
				paragraphs: [
					'A new game asks for the computer level, your side, and the order of horses and elephants for both players. There are four orders, read from left to right as each side sees the board. Cho, lettered in green, always moves first. You can also leave the side and formation to chance.',
					'Not sure which to pick? Look at the elephants. One placed on the outside can leave on your first turn. One placed on the inside is aimed at two points held by your own soldiers, and your cannon also blocks the outer route, so your middle soldier has to step aside first.'
				],
				media: [
					shot(
						'01-setup',
						'New game panel with computer level, side, and a formation for Cho and Han',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'when-stuck',
				title: 'Where beginners get stuck',
				items: [
					{
						title: 'The cannons will not move',
						body: 'On the first turn neither cannon has anything to jump. Bring a horse up onto the same row and it becomes a bridge, which lets a cannon hop toward the center on a later turn.'
					},
					{
						title: 'The horse has lost half its moves',
						body: 'Check the four points touching the horse before you look at where it lands. A piece on any one of them closes two destinations at once.'
					},
					{
						title: 'You are in check',
						body: 'Move the general, capture the attacker, or block the line. Against a cannon there is a fourth way out: move your own piece that it is jumping over.'
					},
					{
						title: 'You regret pushing a soldier',
						body: 'Soldiers cannot retreat, so line one up beside its neighbor before advancing. If either is captured, the other can take back.'
					}
				],
				media: [
					shot(
						'03-match',
						'A game with a Cho horse selected and two dots beside the cannon showing its moves',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'levels',
				title: 'Computer levels and hints',
				paragraphs: [
					'The first level captures something about seven times in ten when it can, and otherwise plays at random. Within a short time limit, the next three look up to two, three, and four turns ahead. Even the strongest answers in a little over a second.',
					'Hints are unlimited and search as deep as the third level. Undo takes back the computer’s reply along with your own move. It is switched off once a game is over, so use the replay to study the final moves.'
				]
			},
			{
				kind: 'prose',
				id: 'ending',
				title: 'Only checkmate or resignation ends a game',
				paragraphs: [
					'You lose when you are in check and no move gets you out. Repeated moves, passes by both players, and generals facing each other do not end the game here. Tournament rules treat those cases differently, so look them up before you enter an event.',
					'The More menu counts remaining pieces: chariot 13, cannon 7, horse 5, elephant 3, guard 3, soldier 2. It is a rough gauge and never decides the result. Unlike in chess, you may pass your turn as long as you are not in check.'
				],
				media: [
					shot(
						'04-checkmate',
						'A Checkmate banner over the board saying Han cannot escape check',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'records',
				title: 'Step back through every game',
				paragraphs: [
					'The replay screen has First, Previous, Next, and Last buttons. You can open it in the middle of a game to find the move that cost you a piece. If you start over without finishing, the old game stays in the list as unfinished.'
				],
				media: [shot('05-replay', 'Replay of an unfinished game, standing at move 0 of 2', true)]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Cost and where records live',
				bullets: [
					'No ads and no in-app purchases. Every level, hint, and undo is free from start to finish.',
					'There is no account, and the app contains no analytics or crash-reporting tools.',
					'Your current game, records, and win count are saved only on the phone. They disappear when the app is removed and do not transfer to a new phone.'
				]
			}
		],
		faq: [
			{
				q: 'How is Janggi different from chess?',
				a: 'Pieces sit on the intersections, generals stay inside a marked palace, and cannons must jump to move. You can also pass, so running out of good moves is not a disaster.'
			},
			{
				q: 'Is it the same as Chinese chess?',
				a: 'They are related, but this app uses Janggi rules. There is no river, elephants cross the whole board, and the two players choose where horses and elephants start.'
			},
			{
				q: 'Do I need to read Chinese characters?',
				a: 'Recognising the seven piece types is enough, and the list above shows them. Until then, tap a piece and follow the marked points.'
			},
			{
				q: 'Can two people play?',
				a: 'No. Every game is against the computer, with no online or shared-device mode.'
			},
			{
				q: 'Is there an iPhone version?',
				a: 'Not at the moment. It is available for Android on Google Play.'
			}
		],
		support: landingSupport.en
	}
};
