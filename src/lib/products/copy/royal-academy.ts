import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/royal-academy/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/** 게임은 한국어만 지원한다. 날짜와 비용은 공개 버전 1.1.0의 데이터 파일에서 읽은 값이다. */
export const royalAcademyLanding: AppLandingSet = {
	ko: {
		metaTitle: '왕립 아카데미: 수련생 육성 - 광고 없는 도트 육성 게임',
		metaDescription:
			'처음에는 활동을 직접 고르고, 자동 진행을 켜면 수련생이 성장 방향에 맞춰 수업과 아르바이트를 스스로 고르는 도트 육성 게임입니다. 28일 시즌마다 칭호를 받으며, 광고와 결제가 없고 오프라인에서도 즐깁니다.',
		kicker: '맡기고 지켜보는 도트 육성 게임',
		title: '왕립 아카데미: 수련생 육성',
		lead: '처음에는 활동을 직접 골라 익히고, 자동 진행을 켜면 방향만 정해 주어도 되는 육성 게임입니다. 수련생은 정해 준 방향과 지갑 사정, 피로를 따져 다음 활동을 고르고 그 이유도 알려 줍니다.',
		quickFacts: [
			'무료, 광고와 결제 없음',
			'인터넷 없이 플레이',
			'활동 43종, 칭호 38종',
			'한국어 전용',
			'도트 그래픽'
		],
		installCtaTitle: '수련생 맞이하기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		pixelArt: true,
		sections: [
			{
				kind: 'prose',
				id: 'direction',
				title: '수련생에게 무엇을 맡기나요',
				paragraphs: [
					'균형, 무예, 학문, 예술, 리더십, 돌봄, 탐험, 번영 가운데 성장 방향을 하나 고릅니다. 방향을 바꾸면 다음 활동부터 고르는 기준이 달라집니다. 자동 진행을 켜고 화면을 열어 두면 게임 속 하루가 5초 만에 지나갑니다. 수업 하나는 보통 하루지만 원정과 시험은 이틀에서 엿새까지 걸립니다.',
					'무리한 계획은 수련생이 알아서 끊습니다. 에너지가 20 아래로 내려가거나 스트레스가 정해 둔 한도에 닿으면 휴식부터 합니다. 처음 한도는 72이고, 세 번째 시즌 심사를 마치면 직접 바꿀 수 있습니다.'
				],
				media: [
					shot('01-trainee', '도서관에 선 수련생 세라와 다음 칭호까지 남은 지력이 표시된 홈 화면'),
					shot('02-activities', '학습, 알바, 휴식, 모험, 시험으로 나뉜 활동 목록과 활동별 비용'),
					shot('03-lesson-result', '왕립 교양학을 마치고 지력과 소통이 오른 결과 창')
				]
			},
			{
				kind: 'feature-list',
				id: 'unlocks',
				title: '메뉴가 열리는 순서',
				items: [
					{
						title: '활동 3회와 8회',
						body: '처음에는 학습 세 가지와 휴식 두 가지만 보입니다. 활동을 세 번 하면 아르바이트가, 여덟 번 하면 계획과 성장 메뉴가 나타납니다.'
					},
					{
						title: '14일째',
						body: '나머지 수업과 일자리, 아카데미 종합 시험이 열립니다. 시험 날은 4일째라서 첫 응시는 다음 시즌이 됩니다.'
					},
					{
						title: '첫 시즌 심사 뒤',
						body: '기록과 주간 계약이 생깁니다. 계약은 세 개씩 나오고, 하나를 고정하면 수련생이 그 목표를 먼저 챙깁니다.'
					},
					{
						title: '두 번째 심사 뒤',
						body: '원정을 떠나는 월드와 일곱 대회, 장비 상점, 이벤트, 관계가 한꺼번에 열립니다. 장비는 의상, 무기, 보호구, 장신구 네 칸에 끼웁니다.'
					},
					{
						title: '세 번째 심사 뒤',
						body: '최소 보유금과 위험 허용, 하지 않을 활동의 태그를 정하고 능력치 비중까지 직접 짤 수 있습니다. 라이벌 다섯 명과 겨루는 리그도 시작됩니다.'
					}
				],
				media: [shot('04-abilities', '세계 티어 2와 명성, 수련생의 능력치 막대가 늘어선 성장 화면')]
			},
			{
				kind: 'feature-list',
				id: 'season',
				title: '28일 시즌을 짜는 요령',
				items: [
					{
						title: '시험 날짜는 늘 같습니다',
						body: '아카데미 종합 시험은 4일, 마법 안전 실기는 7일, 수호 무투전은 10일, 리듬 체전은 13일입니다. 창작 작품전 16일, 공공 연설전 19일, 계절 요리 경연 21일, 개척 원정 리그 24일이 뒤를 잇습니다. 대회마다 기준이 있어서 무투전에 나가려면 전투가 90은 되어야 합니다.'
					},
					{
						title: '원정은 시험 사이에 보냅니다',
						body: '시험은 그날이 되면 저절로 참가하지만, 직접 보낸 원정과 겹치면 그 시험은 빠집니다. 출발하기 전에 겹치는 시험을 알려 주니 단추 글자를 확인하세요.'
					},
					{
						title: '한 우물이 심사에 유리합니다',
						body: '심사 명성은 기본 20에 도전 승리마다 8, 마친 계약마다 5가 붙습니다. 정해 둔 방향과 실제 활동이 잘 맞으면 최대 30이 더해지므로 시즌 중간에 방향을 자주 바꾸면 손해입니다.'
					},
					{
						title: '같은 활동을 거듭하면 숙련이 쌓입니다',
						body: '10회, 25회, 50회, 100회가 고비입니다. 급한 능력치가 없다면 고비를 앞둔 활동을 먼저 채워도 좋습니다.'
					}
				],
				media: [
					shot(
						'05-expedition',
						'은잎 숲 탐사가 시험과 겹친다고 알리고 시험 빠지고 출발 단추를 보여 주는 월드 화면'
					),
					shot('06-season-record', '2연차 4시즌의 심사 준비와 주간 계약이 정리된 기록 화면')
				]
			},
			{
				kind: 'prose',
				id: 'setback',
				title: '실패해도 처음으로 돌아가지 않습니다',
				paragraphs: [
					'시험이나 대회에서 져도 이겼을 때 얻는 경험의 30%가 남습니다. 원정에서 지면 다쳐서 잠시 쉬고 다시 도전합니다. 정해진 마지막 날이나 강제로 끝나는 결말이 없어서, 네 시즌이 지나 해가 바뀌어도 같은 수련생이 계속 자랍니다.',
					'시즌 심사에서 진로 조건을 채우면 칭호를 받습니다. 도시 안전대원부터 왕국 총괄관까지 38종이 있고, 이미 받은 칭호를 다시 얻으면 별이 오릅니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '비용과 기록 보관',
				bullets: [
					'내려받는 것부터 모든 메뉴까지 무료입니다. 광고도 앱 내 구매도 없습니다.',
					'수련생의 능력치와 칭호, 장비는 기기 안에만 저장됩니다. 앱을 지우면 함께 사라집니다.',
					'계정이나 온라인 순위가 없어서 비행기 안에서도 처음부터 끝까지 같은 내용을 즐길 수 있습니다.',
					'앱 안에 외부 분석 도구나 광고 도구를 넣지 않았습니다.'
				]
			}
		],
		faq: [
			{
				q: '앱을 꺼 두어도 수련생이 자라나요?',
				a: '자동 진행을 켜 두었다면 자랍니다. 꺼 둔 시간 1분을 하루로 계산하고 한 번에 최대 8시간까지 반영합니다. 새 게임은 자동 진행이 꺼진 상태로 시작하니 먼저 켜야 합니다.'
			},
			{
				q: '이벤트에 답하지 않으면 어떻게 되나요?',
				a: '진행은 멈추지 않습니다. 이벤트 26종 모두 24시간 동안 답을 기다리고, 그때까지 고르지 않으면 안전한 선택이 적용됩니다.'
			},
			{
				q: '골드가 바닥나면 아무것도 못 하나요?',
				a: '기숙사에서 쉬기는 돈이 들지 않고 아르바이트로 다시 벌 수 있습니다. 시작할 때 3,000골드를 주고, 자동 선택은 기본으로 300골드를 남겨 둡니다.'
			},
			{
				q: '산 장비를 되팔 수 있나요?',
				a: '산 값의 절반을 돌려받습니다. 상점에는 장비 14종과 소비품 7종이 있습니다.'
			},
			{
				q: '영어로 바꿀 수 있나요?',
				a: '지금은 한국어만 지원하고 언어 설정이 없습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Royal Academy: Raising Trainees - Korean pixel raising sim',
		metaDescription:
			'A pixel raising sim in Korean only. Run the first activities yourself, then let auto-run pick lessons, jobs and trips. No ads or purchases, works offline.',
		kicker: 'Korean-language pixel raising sim',
		title: 'Royal Academy: Raising Trainees (왕립 아카데미)',
		lead: 'All text in this game is Korean, and there is no language setting. In English the name would be Royal Academy: Raising Trainees. You run the first activities by hand. Once you pick a direction and switch on auto-run, your adult trainee chooses each lesson, job or break and tells you why.',
		quickFacts: [
			'Korean text only',
			'Free, no ads or purchases',
			'Plays offline',
			'43 activities, 38 titles',
			'Pixel art'
		],
		installCtaTitle: 'Meet your trainee',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		pixelArt: true,
		sections: [
			{
				kind: 'prose',
				id: 'direction',
				title: 'What you decide and what the trainee decides',
				paragraphs: [
					'You pick one of eight directions: balance, martial arts, scholarship, art, leadership, care, exploration or prosperity. The choice takes effect from the next activity. With auto-run on and the game open, an in-game day passes in five seconds. A lesson usually takes one day, while expeditions and exams take two to six.',
					'The trainee will not run into the ground. Below 20 energy, or once stress reaches your limit, rest comes first. That limit starts at 72, and you can change it after the third season review. The screenshots here are in Korean, as is the whole game.'
				],
				media: [
					shot(
						'01-trainee',
						'Korean-language home screen with trainee Sera standing in a library',
						true
					),
					shot(
						'02-activities',
						'Korean-language activity list split into study, jobs, rest, adventure and exams',
						true
					),
					shot(
						'03-lesson-result',
						'Korean-language result card after a lesson raises two stats',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'unlocks',
				title: 'The order menus open up',
				items: [
					{
						title: 'After 3 and 8 activities',
						body: 'You begin with three lessons and two ways to rest. Part-time jobs arrive after the third activity, planning and growth after the eighth.'
					},
					{
						title: 'On day 14',
						body: 'The remaining lessons and jobs open along with the academy exam. That exam is held on day 4, so your first attempt comes next season.'
					},
					{
						title: 'After the first season review',
						body: 'Records and weekly contracts appear. Contracts come three at a time, and pinning one tells the trainee to put it first.'
					},
					{
						title: 'After the second review',
						body: 'Expeditions, seven more contests, the shop, events and relationships all open together. Gear goes into outfit, weapon, armor and accessory slots.'
					},
					{
						title: 'After the third review',
						body: 'You can set a minimum purse, a risk tolerance and banned activity tags, or weight every stat yourself. A league against five rivals starts here too.'
					}
				],
				media: [
					shot(
						'04-abilities',
						'Korean-language growth screen listing stat bars at world tier 2',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'season',
				title: 'Planning a 28-day season',
				items: [
					{
						title: 'Exam days never move',
						body: 'The academy exam falls on day 4, magic safety on 7, the martial bout on 10 and the rhythm meet on 13. Art follows on 16, public speaking on 19, seasonal cooking on 21 and the expedition league on 24. Each contest has an entry bar, such as 90 combat for the martial bout.'
					},
					{
						title: 'Send expeditions between exams',
						body: 'The trainee enters exams automatically, but an expedition you launch on the same day means missing that one. The game warns you about the clash before departure.'
					},
					{
						title: 'Stay on course for a better review',
						body: 'A review pays 20 renown, plus 8 per challenge won and 5 per finished contract. Sticking to your chosen direction adds up to 30 more, so switching halfway through a season is costly.'
					},
					{
						title: 'Repeat an activity to master it',
						body: 'Mastery steps come at 10, 25, 50 and 100 completions. When no stat is urgent, finish whichever is closest to the next step.'
					}
				],
				media: [
					shot(
						'05-expedition',
						'Korean-language world screen warning that a forest expedition clashes with an exam',
						true
					),
					shot(
						'06-season-record',
						'Korean-language record screen for year 2, season 4 with weekly contracts',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'setback',
				title: 'A loss never resets the trainee',
				paragraphs: [
					'Losing an exam or contest still leaves 30% of the experience a win would give. A failed expedition means an injury, some rest and another try. There is no final day or forced ending, so the same trainee keeps growing after the fourth season turns into a new year.',
					'Meet a career’s requirements at a season review and you earn its title. There are 38, from city guard to overseer of the kingdom. Earning a title again raises its star.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Cost and where progress is kept',
				bullets: [
					'Everything in the game is free. It has no ads and no in-app purchases.',
					'Stats, titles and gear are kept on the device alone, and uninstalling removes them.',
					'With no account and no online ranking, the full game is available in airplane mode.',
					'The app contains no outside analytics or advertising tools.'
				]
			}
		],
		faq: [
			{
				q: 'Can I play without reading Korean?',
				a: 'It would be hard. Choices depend on written activity descriptions, exam names and event text, none of which is translated.'
			},
			{
				q: 'Does the trainee progress while the app is closed?',
				a: 'Only with auto-run switched on, and a new game starts with it off. Each minute away counts as one day, up to eight hours at a time.'
			},
			{
				q: 'What happens to events I ignore?',
				a: 'Play carries on. Each of the 26 events waits 24 hours and then settles on the safe option.'
			},
			{
				q: 'Can I get stuck without gold?',
				a: 'No. Resting in the dormitory is free and jobs bring money back. You start with 3,000 gold, and automatic choices keep 300 in reserve by default.'
			},
			{
				q: 'Can I sell gear I no longer need?',
				a: 'Yes, for half of what it cost. The shop carries 14 pieces of gear and 7 consumables.'
			}
		],
		support: landingSupport.en
	}
};
