import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/lucid-reversi/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 화면은 2026-12-23에 저장소 최신 코드를 720x1280으로 실행해 찍었다.
 * 스토어의 한국어 화면은 오른쪽이 잘려 있어 쓰지 않는다.
 */
export const lucidReversiLanding: AppLandingSet = {
	ko: {
		metaTitle: '루시드 리버시 - AI와 두는 오프라인 리버시(오델로) 게임',
		metaDescription:
			'입문부터 어려움까지 네 단계 AI와 두거나 한 기기로 둘이 두는 리버시입니다. 6×6, 8×8, 10×10 보드와 역 규칙, 퍼즐 3개를 담았고 가입 없이 오프라인으로 둘 수 있습니다.',
		kicker: '혼자서도 둘이서도 두는 보드게임',
		title: '루시드 리버시',
		lead: '상대 돌을 내 돌 사이에 끼워 뒤집는 리버시(오델로)입니다. 놓을 수 있는 자리를 동그라미로 표시해 주므로 규칙을 처음 배우는 날에도 한 판을 끝까지 둘 수 있습니다.',
		quickFacts: ['무료, 대국 뒤 광고', 'AI 네 단계', '오프라인 대국', '한국어 / English / 日本語'],
		installCtaTitle: '한 판 두러 가기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: '규칙은 짧고 판세는 자주 뒤집힙니다',
				paragraphs: [
					'가운데에 흑과 백 돌을 두 개씩 놓고 시작합니다. 내 돌로 상대 돌을 양쪽에서 감싸면 그 사이가 모두 내 색이 됩니다. 뒤집을 돌이 없는 자리에는 둘 수 없고, 둘 곳이 없으면 차례를 넘깁니다.',
					'한 수에 많이 뒤집는다고 유리한 것은 아닙니다. 네 귀퉁이(코너)에 놓은 돌은 다시 뒤집히지 않으므로, 상대에게 귀퉁이를 내주지 않으면서 상대가 둘 자리를 줄이는 쪽이 나중에 힘을 얻습니다.'
				],
				media: [
					shot('01-match', '8×8 보드에서 놓을 수 있는 자리 세 곳이 동그라미로 표시된 대국 화면'),
					shot('04-sakura', '분홍 돌과 자줏빛 보드로 바꾼 벚꽃 테마 대국 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'modes',
				title: '상대와 판을 고르는 방법',
				items: [
					{
						title: '네 단계 AI',
						body: '입문, 쉬움, 보통, 어려움 가운데 고릅니다. 흑과 백 중 어느 쪽을 잡을지도 정합니다.'
					},
					{
						title: '한 기기로 둘이',
						body: '휴대폰을 번갈아 만지며 둡니다. 연결이나 초대가 필요 없어 마주 앉은 자리에서 바로 시작합니다.'
					},
					{
						title: '세 가지 보드',
						body: '6×6은 금방 끝나고 10×10은 길게 이어집니다. 기본은 8×8입니다.'
					},
					{
						title: '역 규칙',
						body: '끝났을 때 돌이 적은 쪽이 이깁니다. 늘 두던 좋은 수가 나쁜 수로 바뀝니다.'
					},
					{
						title: '퍼즐 세 개',
						body: '정해진 국면에서 귀퉁이를 차지하거나 마지막 여덟 칸을 읽어 역전하는 문제입니다.'
					}
				],
				media: [
					shot('03-puzzles', '코너를 잡아라, 마지막 역전, 백의 마무리 세 퍼즐을 고르는 화면'),
					shot('02-settings', '상대, 규칙, 난이도, 보드 크기와 글자 크기를 바꾸는 설정 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'comfort',
				title: '눈과 손에 맞추기',
				items: [
					{
						title: '무르기와 힌트',
						body: '잘못 둔 수를 되돌리고, 막힐 때는 다음에 둘 만한 자리를 봅니다.'
					},
					{
						title: '보기 설정',
						body: '글자를 115%나 130%로 키우고, 고대비 색상과 움직임 줄이기를 켤 수 있습니다.'
					},
					{
						title: '테마',
						body: '보드 다섯 가지와 돌 네 가지를 따로 골라 섞습니다. 모두 처음부터 열려 있습니다.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고, 결제, 저장',
				bullets: [
					'결제 기능이 없습니다. 난이도, 보드, 테마, 퍼즐을 모두 무료로 씁니다.',
					'대국이 끝났을 때 전면 광고가 나올 수 있습니다. 한 판에 많아야 한 번이고, 두는 도중에는 나오지 않습니다.',
					'두던 판과 설정은 기기에 자동으로 저장됩니다. 앱을 지우면 함께 사라집니다.',
					'이용 통계와 광고 처리에 관한 내용은 아래 개인정보 처리방침에 있습니다.'
				]
			}
		],
		faq: [
			{
				q: '리버시와 오델로는 다른 게임인가요?',
				a: '돌을 감싸 뒤집는 같은 계열의 게임입니다. 이 앱의 기본 대국은 8×8 보드 가운데에 돌 네 개를 엇갈려 놓고 시작합니다.'
			},
			{
				q: '비행기 모드에서도 둘 수 있나요?',
				a: '내려받은 앱에서는 AI 대국, 둘이 두기, 퍼즐 모두 인터넷 없이 됩니다. 토스 앱에서 할 때는 연결이 필요합니다. 연결이 없으면 광고도 나오지 않습니다.'
			},
			{
				q: '다른 사람과 온라인으로 둘 수 있나요?',
				a: '온라인 대전은 없습니다. 사람과 두려면 한 기기를 번갈아 쓰는 2인 대국을 고르세요.'
			},
			{
				q: '두다가 앱을 닫으면 판이 사라지나요?',
				a: '사라지지 않습니다. 진행 중인 판이 저장되어 다음에 열었을 때 이어서 둡니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Lucid Reversi - offline Reversi against AI or a friend',
		metaDescription:
			'Play Reversi against four AI levels or share one phone with a friend. 6×6, 8×8, and 10×10 boards, anti-reversi rules, and three puzzles. No account, works offline.',
		kicker: 'A board game for one or two',
		title: 'Lucid Reversi',
		lead: 'Trap a line of enemy discs between two of yours and they all turn to your color. Legal squares are ringed on the board, so you can finish a full game on the day you learn the rules.',
		quickFacts: [
			'Free with ads after games',
			'Four AI levels',
			'Plays offline',
			'English / Korean / Japanese'
		],
		installCtaTitle: 'Play a game',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'rules',
				title: 'Short rules, frequent comebacks',
				paragraphs: [
					'Two black and two white discs start in the center. Enclose enemy discs from both ends and everything between flips. A move must flip something, and if you have no such move, your turn passes.',
					'Flipping the most discs is not always the best move. Corners can never be flipped back, so keeping your opponent away from them and leaving few legal moves tends to pay off later.'
				],
				media: [
					shot(
						'01-match',
						'A game on the 8×8 board with three legal squares marked by rings',
						true
					),
					shot('04-sakura', 'The Sakura theme with pink discs on a plum board', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'modes',
				title: 'Choose an opponent and a board',
				items: [
					{
						title: 'Four AI levels',
						body: 'Pick Beginner, Easy, Medium, or Hard, then decide whether you play Black or White.'
					},
					{
						title: 'Two players, one phone',
						body: 'Pass the phone back and forth. There are no invites and no connection to set up.'
					},
					{
						title: 'Three sizes',
						body: '6×6 is over quickly and 10×10 takes its time. The default is 8×8.'
					},
					{
						title: 'Anti-reversi',
						body: 'The player with fewer discs at the end wins, which turns your usual good moves into bad ones.'
					},
					{
						title: 'Three puzzles',
						body: 'Start from a set position and take a corner, or read the last eight squares to come from behind.'
					}
				],
				media: [
					shot(
						'03-puzzles',
						'Puzzle list with Take the Corner, Final Comeback, and White Finish',
						true
					),
					shot(
						'02-settings',
						'Settings for opponent, rules, level, board size, and text size',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'comfort',
				title: 'Make it comfortable',
				items: [
					{
						title: 'Undo and hint',
						body: 'Take back a slip, or ask for a suggested square when you are out of ideas.'
					},
					{
						title: 'Display options',
						body: 'Raise the text to 115% or 130%, and turn on high contrast or reduced motion.'
					},
					{
						title: 'Themes',
						body: 'Mix five boards with four disc styles. All of them are open from the start.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, purchases, and saves',
				bullets: [
					'There are no purchases. Every level, board, theme, and puzzle is free.',
					'A full-screen ad may appear when a game ends, once per game at most, and never while you are playing.',
					'The current game and your settings are saved on the device automatically. Removing the app removes them.',
					'The privacy policy below explains analytics and advertising data.'
				]
			}
		],
		faq: [
			{
				q: 'Is Reversi the same as Othello?',
				a: 'They belong to the same family of flipping games. The standard game here uses an 8×8 board and starts with four discs placed crosswise in the middle.'
			},
			{
				q: 'Can I play in airplane mode?',
				a: 'Yes, in the installed app. AI games, two-player games, and puzzles all run without a connection. Ads do not load offline.'
			},
			{
				q: 'Is there online multiplayer?',
				a: 'No. To play another person, choose the two-player mode and share one device.'
			},
			{
				q: 'Do I lose my game if I close the app?',
				a: 'No. The position is saved and waiting the next time you open it.'
			}
		],
		support: landingSupport.en
	}
};
