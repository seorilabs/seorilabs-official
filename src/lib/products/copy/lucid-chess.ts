import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/lucid-chess/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const lucidChessLanding: AppLandingSet = {
	ko: {
		metaTitle: '루시드 체스 - 다섯 단계 AI와 두고 복기하는 무료 체스 게임',
		metaDescription:
			'규칙만 아는 초보부터 둘 수 있는 AI 체스입니다. 상대는 다섯 단계이고, 대국이 끝나면 수마다 평가를 보며 복기합니다. 매일 전술 퍼즐 한 문제와 엔드게임 연습도 있습니다.',
		kicker: '두고 나서 되짚는 체스',
		title: '루시드 체스: AI 대국과 복기',
		lead: 'AI와 한 판을 두고, 끝나면 형세가 기운 수를 찾아 다시 놓아 보는 체스입니다. 첫 상대 마야는 둘 수 있는 수 가운데 아무거나 고르기 때문에 기물 움직임만 익힌 날에도 체크메이트를 노려 볼 수 있습니다.',
		quickFacts: [
			'무료, 대국 전후 광고',
			'AI 상대 다섯 명',
			'결제 없음',
			'오프라인 대국',
			'한국어 / English / 日本語 / Español / Português'
		],
		installCtaTitle: '마야와 첫 판 두기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'feature-list',
				id: 'rivals',
				title: '상대 다섯 명, 읽는 깊이가 다릅니다',
				items: [
					{
						title: '마야, 입문',
						body: '규칙에 맞는 수를 무작위로 둡니다. 유리한 판을 끝까지 몰아 체크메이트로 마치는 연습에 맞습니다.'
					},
					{
						title: '레오, 초보',
						body: '기본으로 한 수만 내다보고, 점수가 낮은 후보도 자주 섞어 둡니다. 상대가 그냥 내준 기물을 알아채는 연습이 됩니다.'
					},
					{
						title: '소피아, 중수',
						body: '두 수를 읽고 실수 폭이 레오보다 작습니다. 기물을 한 번 공짜로 내주면 되찾기가 어려워집니다.'
					},
					{
						title: '켄지, 고수',
						body: '세 수를 읽습니다. 공격을 시작하기 전에 내 킹이 안전한지부터 살펴야 합니다.'
					},
					{
						title: '아리아, 선수',
						body: '네 수를 읽고 그중 평가가 가장 높은 수를 고릅니다. 한 수를 계산하는 시간은 길어야 1.2초로 묶여 있습니다.'
					}
				],
				media: [
					shot(
						'01-lobby',
						'입문 상대 마야의 소개 카드와 오늘의 퍼즐, 대국 시작 버튼이 있는 첫 화면'
					),
					shot('02-match', '고수 난이도 대국에서 오프닝 이름과 기보, 남은 시간이 보이는 체스판')
				]
			},
			{
				kind: 'prose',
				id: 'aids',
				title: '도움 기능은 필요할 때 켭니다',
				paragraphs: [
					'힌트는 대국마다 세 번 쓸 수 있고, 파란 화살표로 둘 만한 수를 가리킵니다. 하루 한 번 출석하면 힌트가 하나씩 쌓여 기본 세 번을 다 쓴 뒤에 이어서 씁니다. 힌트는 두 수 앞까지 읽은 결과라서 고수나 선수를 상대할 때는 정답으로 믿기보다 후보 하나로 보는 편이 좋습니다.',
					'루시드 렌즈, 블런더 경고, 평가 바, 기물 안전 표시는 처음에 꺼져 있습니다. 렌즈를 켜고 기물을 고르면 갈 수 있는 칸이 좋은 수, 안정, 위험으로 나뉘어 표시됩니다. 블런더 경고는 큰 손해가 나는 수나 이기던 판을 스테일메이트로 만드는 수를 두려 할 때 한 번 더 묻습니다.',
					'처음 배우는 동안에는 기물 안전 표시와 블런더 경고만 켜 두기를 권합니다. 어디로 갈지는 직접 정하면서, 잡히는 자리에 기물을 놓는 실수만 줄일 수 있습니다.'
				]
			},
			{
				kind: 'feature-list',
				id: 'sticking-points',
				title: '초보가 자주 막히는 다섯 장면',
				items: [
					{
						title: '다 이긴 판이 무승부로 끝났을 때',
						body: '상대가 체크를 받지 않았는데 어떤 기물로도 둘 수 있는 수가 없으면 스테일메이트입니다. 퀸으로 몰 때는 체크를 하지 않는 수마다 상대 킹이 갈 칸이 남는지 확인하세요.'
					},
					{
						title: '맨 뒷줄에서 갑자기 졌을 때',
						body: '캐슬링한 킹 앞의 폰 세 개가 그대로면 룩이나 퀸이 뒷줄로 들어올 때 달아날 칸이 없습니다. 급한 일이 없을 때 h폰이나 g폰을 한 칸 올려 숨구멍을 만듭니다.'
					},
					{
						title: '바꿔도 되는지 모르겠을 때',
						body: '흔히 폰을 1로 놓고 나이트와 비숍은 3, 룩은 5, 퀸은 9로 셉니다. 그 칸을 공격하는 기물과 지키는 기물 수를 센 다음, 주고받는 값을 더해 비교합니다.'
					},
					{
						title: '첫 열 수를 정하지 못할 때',
						body: '가운데 폰을 밀고 나이트와 비숍을 꺼낸 뒤 일찍 캐슬링합니다. 같은 기물을 두 번 움직이거나 퀸부터 내보내는 일은 까닭이 있을 때로 미룹니다.'
					},
					{
						title: '캐슬링이 되지 않을 때',
						body: '킹이나 그쪽 룩이 한 번이라도 움직였거나, 둘 사이에 기물이 있거나, 킹이 체크를 받는 중이면 할 수 없습니다. 킹이 지나는 칸과 도착하는 칸이 공격받고 있어도 막힙니다.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'review',
				title: '복기는 가장 크게 잃은 한 수부터',
				paragraphs: [
					'대국이 끝나면 내가 둔 수를 평가 손실에 따라 최선, 좋은 수, 부정확, 실수, 블런더로 나눕니다. 정확도와 함께 오프닝, 미들게임, 엔드게임 등급도 따로 나오므로 어느 구간에서 무너졌는지 먼저 좁힐 수 있습니다.',
					'모든 수를 훑을 필요는 없습니다. 블런더로 표시된 수를 하나 골라 바로 앞 장면으로 간 다음 ‘여기서 둬보기’를 누르면 양쪽 기물을 직접 움직이며 다른 길을 시험할 수 있습니다. 최근 스무 판까지 저장되고, 기보는 다른 체스 프로그램에서도 읽는 PGN 형식으로 내보냅니다.'
				],
				media: [
					shot(
						'03-review',
						'47수 가운데 23번째 수를 최선으로 평가하고 정확도 72%를 보여 주는 복기 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'practice',
				title: '대국 말고 할 수 있는 연습',
				items: [
					{
						title: '오늘의 퍼즐',
						body: '하루 한 문제씩 서른한 문제가 돌아가며 나옵니다. 한 수와 두 수 메이트, 포크, 핀, 스큐어, 디스커버드 어택, 백랭크가 들어 있고 틀리면 그 자리에서 다시 둡니다.'
					},
					{
						title: '엔드게임 연습',
						body: '킹과 퀸, 킹과 룩, 킹과 룩 두 개, 킹과 폰으로 홀로 남은 킹을 상대합니다. 백을 잡고 시간 제한 없이 마무리만 되풀이합니다.'
					},
					{
						title: '규칙 배우기',
						body: '폰의 움직임에서 시작해 캐슬링, 앙파상, 승진, 무승부 조건까지 열두 단계로 나뉘어 있습니다.'
					},
					{
						title: '둘이 번갈아 두기',
						body: '한 기기를 주고받으며 사람과 둡니다. 시계는 없음, 3분에 수마다 2초, 5분, 10분 가운데 고릅니다.'
					}
				],
				media: [
					shot('04-puzzle', '백 킹이 체크를 받은 상태에서 기물을 얻는 수를 찾는 오늘의 전술 퍼즐')
				]
			},
			{
				kind: 'prose',
				id: 'collection',
				title: '점수는 쓰지 않고 쌓입니다',
				paragraphs: [
					'승리는 기본 40점이고 강한 상대일수록 더 받습니다. 정확도가 80% 이상이면 10점, 90% 이상이면 20점이 붙습니다. 오늘의 퍼즐은 80점이라 바쁜 날에는 퍼즐만 풀어도 진도가 나갑니다.',
					'모은 점수가 정해진 선을 넘으면 보드와 기물이 차례로 열리며, 열어도 점수는 줄지 않습니다. 첫 목표인 테라코타 스튜디오 보드는 120점입니다. 처음부터 있는 것을 합쳐 보드 여섯 가지와 기물 네 가지를 쓸 수 있습니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 저장 방식',
				bullets: [
					'앱 내 구매가 없어 상대, 퍼즐, 보드와 기물을 돈을 내고 여는 곳이 없습니다.',
					'전면 광고는 대국이 끝난 뒤나 새 대국으로 넘어갈 때 나올 수 있습니다. 그때 띄우지 못한 광고가 앱을 다시 열 때 나오기도 합니다. 배너는 없습니다.',
					'대국 기록, 퍼즐 진행, 출석과 점수는 기기에 저장합니다. 앱 데이터를 지우거나 앱을 삭제하면 잃을 수 있으니 남기고 싶은 기보는 미리 내보내세요.',
					'회원가입은 없습니다. Android판은 사용 통계와 오류 진단을 보내고, iOS판은 게임 설정에서 ‘사용 통계와 진단 보내기’를 직접 켰을 때만 보냅니다.'
				]
			}
		],
		faq: [
			{
				q: '체스를 한 번도 둬 본 적이 없는데 어디서 시작하나요?',
				a: '규칙 배우기 열두 단계를 먼저 훑고 마야와 두세요. 마야에게 세 번 이어서 이기면 레오로 올라가 보라는 안내가 나옵니다.'
			},
			{
				q: '힌트대로 뒀는데 왜 지나요?',
				a: '힌트가 읽는 깊이는 두 수입니다. 켄지는 세 수, 아리아는 네 수를 읽으므로 힌트가 놓친 반격을 찾아낼 수 있습니다.'
			},
			{
				q: '방금 둔 수를 물릴 수 있나요?',
				a: '되돌리기를 누르면 AI의 응수까지 함께 취소되어 다시 내 차례가 됩니다. 시계를 켠 대국에서는 남은 시간도 함께 돌아갑니다.'
			},
			{
				q: '인터넷이 끊겨도 둘 수 있나요?',
				a: 'AI 대국과 복기, 퍼즐은 기기 안에서 계산하므로 연결 없이 됩니다.'
			},
			{
				q: '온라인으로 다른 사람과 겨룰 수 있나요?',
				a: '아니요. 사람과 두는 방법은 한 기기를 번갈아 쓰는 2인 대국뿐입니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Lucid Chess - play five AI levels and review your games',
		metaDescription:
			'Play chess against five AI rivals, starting with one that moves at random. Review each move after the game, solve a daily tactic, and drill basic endgames.',
		kicker: 'Play a game, then find the turning point',
		title: 'Lucid Chess: AI & Move Hints',
		lead: 'Play the computer, then go back to the move where the game slipped and try something else. Your first rival, Maya, picks any legal move at random, so you can aim for checkmate on the day you learn how the pieces move.',
		quickFacts: [
			'Free with ads around games',
			'Five AI rivals',
			'No purchases',
			'Games work offline',
			'English / Korean / Japanese / Spanish / Portuguese'
		],
		installCtaTitle: 'Play your first game with Maya',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'feature-list',
				id: 'rivals',
				title: 'Five rivals who look further and further ahead',
				items: [
					{
						title: 'Maya, Relax',
						body: 'Every turn is a random legal move. Use these games to practise turning a winning position into an actual checkmate.'
					},
					{
						title: 'Leo, Beginner',
						body: 'Searches one move deep and often settles for a weaker option. Good practice for noticing pieces left unprotected.'
					},
					{
						title: 'Sofia, Intermediate',
						body: 'Reads two moves deep and slips less than Leo. Give away a piece here and winning it back is hard.'
					},
					{
						title: 'Kenji, Advanced',
						body: 'Reads three moves deep. Check that your own king is safe before you launch an attack.'
					},
					{
						title: 'Aria, Expert',
						body: 'Reads four moves deep and always takes the top-rated line. Thinking time is capped at 1.2 seconds a move.'
					}
				],
				media: [
					shot(
						'01-lobby',
						'Home screen with Maya’s rival card, the daily puzzle, and the Play Match button',
						true
					),
					shot(
						'02-match',
						'An Advanced game showing the opening name, recent moves, and both clocks',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'aids',
				title: 'Turn help on only when you want it',
				paragraphs: [
					'You get three hints per game, each drawn as a blue arrow. Checking in once a day saves one extra hint, which is used after those three. A hint looks two moves deep, so against Kenji or Aria treat it as one candidate and not as the answer.',
					'Lucid Lens, the blunder alert, the evaluation bar, and piece safety all start switched off. With the lens on, selecting a piece sorts its squares into good, solid, and risky. The blunder alert asks again before a costly move, or before you stalemate a game you are winning.',
					'While you are learning, try just piece safety and the blunder alert. You still choose the plan yourself, and you stop losing pieces to simple oversights.'
				]
			},
			{
				kind: 'feature-list',
				id: 'sticking-points',
				title: 'Five moments that trip up new players',
				items: [
					{
						title: 'A won game ends in a draw',
						body: 'If your opponent is not in check but has no legal move with any piece, it is stalemate. When you chase with a queen, make sure every quiet move leaves that king a square.'
					},
					{
						title: 'Sudden mate on the back rank',
						body: 'With three unmoved pawns in front of a castled king, a rook or queen landing on the last rank leaves no way out. Push the h-pawn or g-pawn one square when you have a spare turn.'
					},
					{
						title: 'You cannot tell if a trade is good',
						body: 'The usual count is pawn 1, knight and bishop 3, rook 5, queen 9. Count attackers and defenders of the square, then add up what each side would give and get.'
					},
					{
						title: 'You have no idea how to open',
						body: 'Push a center pawn, bring out knights and bishops, and castle early. Save second moves with the same piece, and queen trips, for when there is a reason.'
					},
					{
						title: 'Castling is refused',
						body: 'It is off the table if the king or that rook has moved, a piece stands between them, or the king is in check. It also fails if the king would cross or land on an attacked square.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'review',
				title: 'Review the costliest move first',
				paragraphs: [
					'After a game, each of your moves is labelled best, good, inaccuracy, mistake, or blunder according to how much it cost. You also see an accuracy figure and separate grades for the opening, middlegame, and endgame, which narrows down where things went wrong.',
					'There is no need to study everything. Pick one blunder, step back to the position before it, and tap Explore here to move both sides and test another idea. The last twenty games are kept, and you can export any of them as PGN, a format other chess programs read.'
				],
				media: [
					shot(
						'03-review',
						'Review screen on move 23 of 47, rated best, with 72% accuracy for the game',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'practice',
				title: 'Practice between games',
				items: [
					{
						title: 'Daily puzzle',
						body: 'One position a day from a rotating set of 31: mates in one and two, forks, pins, skewers, discovered attacks, and back-rank ideas. A wrong move simply lets you try again.'
					},
					{
						title: 'Endgame drills',
						body: 'Play White with king and queen, king and rook, king and two rooks, or king and pawn against a lone king. There is no clock, just the finish, as often as you like.'
					},
					{
						title: 'Learn the rules',
						body: 'Twelve short steps run from pawn moves to castling, en passant, promotion, and the ways a game can be drawn.'
					},
					{
						title: 'Two players, one device',
						body: 'Hand the phone back and forth. Play without a clock, or choose 3 minutes plus 2 seconds a move, 5 minutes, or 10 minutes.'
					}
				],
				media: [
					shot(
						'04-puzzle',
						'Daily tactic where White, in check, must find the move that wins material',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'collection',
				title: 'Points add up and are never spent',
				paragraphs: [
					'A win is worth 40 points, plus more against stronger rivals. Accuracy of 80% adds 10 and 90% adds 20. The daily puzzle alone is worth 80, so a quiet day with one puzzle still moves you along.',
					'Boards and piece sets open as your total passes each mark, and opening one does not lower the total. The first goal, the Terracotta Studio board, needs 120. Counting the ones you start with, there are six boards and four piece sets.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads and saved games',
				bullets: [
					'There are no in-app purchases. No rival, puzzle, board, or piece set is sold.',
					'A full-screen ad may appear after a game or on the way into a new one. One that could not be shown then may appear when you next open the app. There are no banners.',
					'Games, puzzle progress, check-ins, and points are stored on your device. Clearing the data or removing the app can erase them, so export any game you want to keep.',
					'There is no sign-up. The Android version sends usage statistics and crash reports. The iOS version sends them only if you switch that option on in the game settings.'
				]
			}
		],
		faq: [
			{
				q: 'I have never played chess. Where do I begin?',
				a: 'Go through the twelve rule lessons, then play Maya. After three wins in a row the game suggests moving up to Leo.'
			},
			{
				q: 'Why did I lose after following the hints?',
				a: 'Hints read two moves deep. Kenji reads three and Aria four, so they can find a reply the hint never saw.'
			},
			{
				q: 'Can I take back a move?',
				a: 'Yes. Undo cancels your move together with the computer’s reply, and the clock goes back with it in timed games.'
			},
			{
				q: 'Does it work without a connection?',
				a: 'Yes. The computer’s moves, game review, and puzzles are all worked out on your device.'
			},
			{
				q: 'Can I play strangers online?',
				a: 'No. The only way to face another person is the two-player game on a shared device.'
			}
		],
		support: landingSupport.en
	}
};
