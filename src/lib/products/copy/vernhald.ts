import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/vernhald/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 1168
});

/** 화면은 App Store 등록 화면이다. */
export const vernhaldLanding: AppLandingSet = {
	ko: {
		metaTitle: '베른할드 연대기 - 혼자 하는 20라운드 오토체스',
		metaDescription:
			'기사와 궁수, 마법사를 사서 합치고 배치하면 전투가 저절로 벌어지는 싱글 오토체스입니다. 한 판 15~20분, 도전과 무한모드는 오프라인으로 즐기고 광고는 고를 때만 봅니다.',
		kicker: '혼자 두는 중세 판타지 오토체스',
		title: '베른할드 연대기',
		lead: '오토체스를 하고 싶지만 여덟 명이 모이기를 기다리거나 남의 속도에 맞추기 싫은 사람을 위한 게임입니다. 상점에서 말을 사고 판을 짜는 시간에 제한 없이, 혼자 20라운드를 버팁니다.',
		quickFacts: ['무료, 선택형 광고', '한 판 15~20분', '오프라인 플레이', '판 밖 전투력 없음'],
		installCtaTitle: '첫 판 시작하기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 전체이용가, App Store 12+',
		sections: [
			{
				kind: 'prose',
				id: 'round',
				title: '사고, 합치고, 세워 두면 싸웁니다',
				paragraphs: [
					'라운드가 시작되기 전에 상점에서 말을 골라 판에 놓습니다. 같은 말 세 개를 모으면 별이 하나 오르고 능력치가 크게 뜁니다. 전투가 시작되면 말들이 알아서 움직이므로, 승패는 어디에 누구를 세웠는지에서 갈립니다.',
					'마지막 20라운드에는 보스가 나옵니다. 위쪽 진행 줄에 다음 정예와 보스가 미리 표시되어 있어, 언제 힘을 모을지 계획할 수 있습니다.'
				],
				media: [
					shot('01-prepare', '12라운드 전투를 앞두고 기사와 마법사를 판에 배치한 준비 화면'),
					shot('02-battle', '배치한 말들이 적과 자동으로 싸우는 전투 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'decisions',
				title: '매 판 새로 고민하는 것들',
				items: [
					{
						title: '이번 판의 출신',
						body: '왕국, 숲, 산맥, 교단, 마탑, 뒷골목, 이계 가운데 다섯 출신만 나옵니다. 지난 판에 이긴 조합이 이번에는 아예 없을 수 있습니다.'
					},
					{
						title: '시너지',
						body: '출신이 같은 말은 둘, 넷, 여섯, 역할이 같은 말은 둘, 넷을 모을 때마다 효과가 커집니다. 왕국 말은 모일수록 받는 피해가 줄어드는 식입니다.'
					},
					{
						title: '강화 카드',
						body: '3, 9, 15라운드에 세 장 중 한 장을 고릅니다. 고른 효과는 그 판이 끝날 때까지 남습니다.'
					},
					{
						title: '골드',
						body: '가진 골드 10마다 이자 1이 붙고, 한 번에 5까지 받습니다. 지금 말을 살지, 한 라운드 참고 이자를 받을지 정해야 합니다.'
					}
				],
				media: [
					shot('03-augment', '날 선 무기, 매복, 벼락치기 가운데 하나를 고르는 강화 카드 화면'),
					shot('04-synergy', '왕국 출신을 둘, 넷, 여섯 모았을 때의 피해 감소를 보여 주는 설명')
				]
			},
			{
				kind: 'feature-list',
				id: 'modes',
				title: '두 가지로 즐깁니다',
				items: [
					{
						title: '도전',
						body: '20라운드 생존이 목표입니다. 한 단계를 깨면 더 어려운 단계와 새 강화 카드가 열립니다.'
					},
					{
						title: '무한모드',
						body: '첫 판을 마치면 열립니다. 체력이 남아 있는 한 20라운드 뒤로도 계속 갑니다.'
					}
				],
				media: [shot('05-title', '새 판과 말 도감 버튼이 있는 베른할드 연대기 첫 화면')]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 저장',
				bullets: [
					'무료이며 인앱 구매가 없습니다. 판을 유리하게 만드는 영구 강화도 쌓이지 않습니다.',
					'광고는 강화 카드를 다시 뽑거나 진 뒤에 체력을 되찾고 싶을 때 직접 고르는 보상형뿐입니다. 전면 광고와 배너는 없습니다.',
					'도전과 무한모드 진행은 기기에만 저장됩니다. 앱을 지우면 함께 사라지고 돌아오지 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '다른 사람과 실시간으로 겨루나요?',
				a: '아니요. 도전과 무한모드 모두 혼자 합니다.'
			},
			{
				q: '오토체스를 처음 해도 되나요?',
				a: '됩니다. 준비 시간에 제한이 없어 말 설명과 시너지를 천천히 읽고 결정할 수 있습니다. 첫 도전 단계부터 차례로 어려워집니다.'
			},
			{
				q: '인터넷이 필요한 부분은 어디인가요?',
				a: '광고 보상을 받을 때만 필요합니다. 도전과 무한모드는 연결 없이 진행됩니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Vernhald Chronicles - single-player auto chess in 20 rounds',
		metaDescription:
			'Buy, merge, and place knights, archers, and mages, then watch them fight. Solo auto chess with 15-20 minute runs, offline Challenge and Endless modes, and optional ads only.',
		kicker: 'Fantasy auto chess for one',
		title: 'Vernhald Chronicles',
		lead: 'For anyone who likes auto chess but not the lobby. No waiting for seven other players, and no shop timer. Take as long as you want to build a team, then see whether it lasts 20 rounds.',
		quickFacts: [
			'Free, optional ads',
			'15-20 minutes a run',
			'Plays offline',
			'No power carried between runs'
		],
		installCtaTitle: 'Start your first run',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone 10+ on Google Play, 12+ on the App Store',
		sections: [
			{
				kind: 'prose',
				id: 'round',
				title: 'Buy, merge, place, and let them fight',
				paragraphs: [
					'Before each round you buy pieces and set them on the board. Three copies merge into one with an extra star and much better stats. Once the fight starts the pieces act alone, so where you put them decides a lot.',
					'A boss waits in round 20. The track along the top shows upcoming elites and bosses, which helps you decide when to save and when to spend.'
				],
				media: [
					shot(
						'01-prepare',
						'Preparing for round 12 with knights and mages placed on the board',
						true
					),
					shot('02-battle', 'Pieces fighting automatically during round 12', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'decisions',
				title: 'What changes every run',
				items: [
					{
						title: 'Which origins appear',
						body: 'Only five of seven origins are in play each time. The team that won your last run may not exist in this one.'
					},
					{
						title: 'Synergies',
						body: 'Collect two, four, or six pieces of one origin, or two or four of one role, and the bonus grows. Crownlands pieces, for example, take less damage together.'
					},
					{
						title: 'Upgrade cards',
						body: 'Choose one of three in rounds 3, 9, and 15. It stays with you until the run ends.'
					},
					{
						title: 'Gold',
						body: 'Every 10 gold you hold earns 1 in interest, up to 5. Buy now, or wait a round and collect?'
					}
				],
				media: [
					shot(
						'03-augment',
						'Upgrade card choice between Sharp Edges, Ambush, and Fast Study',
						true
					),
					shot('04-synergy', 'Crownlands origin bonus at two, four, and six pieces', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'modes',
				title: 'Two ways to play',
				items: [
					{
						title: 'Challenge',
						body: 'Survive 20 rounds. Each clear opens a harder step and new upgrade cards.'
					},
					{
						title: 'Endless',
						body: 'Opens after your first run. Keep going past round 20 for as long as your health holds.'
					}
				],
				media: [shot('05-title', 'Title screen with New run and Piece catalogue', true)]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads and saves',
				bullets: [
					'The game is free with no in-app purchases, and no permanent power builds up between runs.',
					'The only ads are ones you pick, to redraw upgrade cards or recover health after a loss. There are no full-screen or banner ads.',
					'Challenge and Endless progress is saved only on the device. Uninstalling the app deletes it for good.'
				]
			}
		],
		faq: [
			{
				q: 'Do I play against people in real time?',
				a: 'No. Both Challenge and Endless are solo.'
			},
			{
				q: 'Is it a good first auto chess game?',
				a: 'It can be. Nothing rushes you between rounds, so there is time to read what each piece and synergy does. Challenge steps get harder one at a time.'
			},
			{
				q: 'Which parts need internet?',
				a: 'Only ad rewards. Challenge and Endless run offline.'
			}
		],
		support: landingSupport.en
	}
};
