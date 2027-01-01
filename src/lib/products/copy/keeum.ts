import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/keeum/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/** 게임은 한국어만 지원한다. 영어 페이지의 화면도 한국어이며 첫 문장에서 그 사실을 알린다. */
export const keeumLanding: AppLandingSet = {
	ko: {
		metaTitle: '내 새끼 대학 보내기 - 네 살부터 입시까지 육성 게임',
		metaDescription:
			'네 살 아이가 대학 원서를 쓸 때까지 48개월을 한 달씩 계획하는 육성 게임입니다. 기질에 맞는 공부법을 찾고 스트레스를 살피면 40가지 결말 가운데 하나로 이어집니다. 무료이며 로그인 없이 시작합니다.',
		kicker: '한 달씩 키우는 육아 시뮬레이션',
		title: '내 새끼 대학 보내기',
		lead: '부모가 되어 아이의 한 달을 정하는 게임입니다. 무엇을 배우게 할지, 얼마나 놀게 할지 고르다 보면 아이는 열아홉 살이 되고, 그동안 쌓인 성적과 마음이 결말을 가릅니다.',
		quickFacts: [
			'무료, 앱 내 구매 없음',
			'보상형 광고와 전면 광고',
			'결말 40가지',
			'한국어 전용',
			'로그인 없음'
		],
		installCtaTitle: '첫 아이 만나기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'month',
				title: '한 번에 한 달, 모두 마흔여덟 번',
				paragraphs: [
					'한 달에 두 칸을 채웁니다. 첫 칸에는 학습 활동을, 둘째 칸에는 여가 활동을 하나씩 넣고 결정을 누르면 그달이 지나갑니다. 지난달과 똑같이 보내고 싶을 때는 지난 달 유지를 누르면 됩니다.',
					'유아기가 여섯 달, 초등과 중등이 열두 달씩, 고등이 열다섯 달, 마지막 입시가 석 달입니다. 유아기에는 고를 수 있는 활동이 여섯 개이고, 학교급이 오를 때마다 새 활동이 더해져 고등 시기에는 24개 가운데서 고릅니다. 넉 달마다 학기 정산에서 성적과 아이의 상태를 함께 확인합니다.'
				],
				media: [
					shot(
						'01-home',
						'거실 소파 앞에 선 네 살 아이와 코인 300개, 이번 달 활동 정하기 단추가 보이는 홈'
					),
					shot(
						'02-monthly-plan',
						'학습 칸의 그림책 읽어주기와 여가 칸의 동네 놀이터 가운데 이번 달 활동을 고르는 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'fit',
				title: '성적이 안 오를 때 먼저 볼 것',
				items: [
					{
						title: '기질과 공부 방법의 궁합',
						body: '아이는 성실, 산만, 승부욕, 감성, 몰입, 느긋 여섯 기질 중 하나를 타고납니다. 스파르타 수업은 승부욕형에게 1.3배로 듣지만 산만형과 감성형에게는 0.6배에 그칩니다. 몰입형은 개념이해 수업에서 1.4배를 얻습니다.'
					},
					{
						title: '물음표로 가려진 적성',
						body: '암기, 이해, 언어, 수리, 창의, 신체감각 등급은 처음에 보이지 않습니다. 관련된 과목을 시켜 봐야 드러나므로, 어릴 때 여러 활동을 섞어 보는 편이 나중에 길을 정하기 쉽습니다.'
					},
					{
						title: '스트레스가 깎는 효율',
						body: '스트레스가 40보다 낮으면 배운 만큼 남습니다. 75를 넘기면 효율이 0.55배로 떨어지고 90부터는 0.35배가 됩니다. 수업을 하나 더 넣는 것보다 한 달 쉬는 쪽이 성적에 나을 때가 있습니다.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'first-child',
				title: '첫 아이를 키울 때 알아 두면 좋은 것',
				items: [
					{
						title: '돈은 천천히 들어옵니다',
						body: '300코인으로 시작해 매달 50코인을 받습니다. 방학 여행은 150코인, 막바지의 파이널 특강은 200코인이 들기 때문에 초등 때부터 조금씩 남겨 두어야 합니다.'
					},
					{
						title: '가만히 두어도 지칩니다',
						body: '정서와 체력은 매달 2씩 줄고, 학년이 오를수록 기본으로 쌓이는 스트레스도 커집니다. 집에서 푹 쉬기는 돈이 들지 않으면서 스트레스를 14 낮춥니다.'
					},
					{
						title: '번아웃에는 쉬는 선택이 있습니다',
						body: '스트레스가 90 안팎까지 차면 아이가 멈춰 섭니다. 이때 쉬게 하면 스트레스가 35 내려가고 유대가 오릅니다. 밀어붙이면 가장 잘하는 과목이 4 오르는 대신 정서와 유대가 8씩 깎입니다.'
					},
					{
						title: '인생의 고비마다 대화가 찾아옵니다',
						body: '초등 입학 전, 사춘기, 고등학교에 올라갈 때 한 번씩 아이와 길게 이야기합니다. 유대가 높을수록 통할 확률이 커지고, 통하면 아이의 기질이 고른 방향으로 바뀝니다.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'shortcut',
				title: '편법은 나중에 한꺼번에 돌아옵니다',
				paragraphs: [
					'키우는 동안 떳떳하지 않은 제안이 다섯 종류 찾아옵니다. 받아들이면 바로 이득을 보지만 위험도가 보이지 않게 쌓입니다. 같은 제안을 되풀이하면 얻는 것은 줄고 위험은 더 빨리 늘어납니다.',
					'어느 한 가지 제안이라도 위험도가 100에 닿으면 들통이 납니다. 국어, 영어, 수학, 과학, 탐구가 25씩 떨어지고 아이와의 유대도 15 줄어듭니다. 그 뒤에는 남은 달을 아무리 잘 보내도 편법의 대가를 치르는 결말로 정해집니다.'
				]
			},
			{
				kind: 'prose',
				id: 'endings',
				title: '합격만이 결말은 아닙니다',
				paragraphs: [
					'원서는 어려운 대학에 도전하기, 안정 지원, 예체능과 특기, 진로 자유 네 가지입니다. 같은 합격이라도 아이의 정서와 스트레스가 어땠는지에 따라 행복한 합격과 지쳐 버린 합격으로 갈립니다. 성적이 눈에 띄지 않아도 정서와 유대가 높으면 평범하지만 행복한 아이로 자랍니다.',
					'결말은 40가지이고 그중 12가지에는 전용 그림이 있습니다. 본 결말은 도감에 남고, 아직 보지 못한 결말은 실루엣으로 표시됩니다.'
				],
				media: [
					shot(
						'03-ending',
						'평범하지만 행복한 아이 결말과 젬 60개 보상, 도감에 등록 표시가 나온 화면'
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 젬, 저장 안내',
				bullets: [
					'무료 게임이고 앱 안에서 돈을 내고 사는 상품이 없습니다.',
					'보상형 광고는 활동 보너스 칸이나 홈의 젬 받기를 직접 눌렀을 때만 재생됩니다.',
					'전면 광고는 게임을 두 번째로 켰을 때부터 학기 정산을 마치고 홈으로 돌아오는 순간에 나올 수 있습니다. 가족 대화와 결말 장면에는 넣지 않았습니다.',
					'꾸미기 뽑기는 무료로 모은 젬만 씁니다. 확률은 스페셜 3%, 레어 17%, 일반 80%이고, 39번 연속으로 스페셜이 없었다면 40번째에 반드시 나옵니다. 나온 물건은 겉모습만 바꿉니다.',
					'키우던 아이와 결말 도감은 이 휴대전화에만 저장됩니다. 앱을 지우거나 기기를 바꾸면 이어받을 수 없습니다.',
					'회원 가입과 이용 통계 수집은 없으며, 광고 표시에는 Google AdMob을 사용합니다. 부모의 눈높이에서 만든 게임이며 어린이를 대상으로 하지 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '아들과 딸 중 누구를 고르는지가 결과에 영향을 주나요?',
				a: '성별은 겉모습만 바꿉니다. 아들, 딸, 중성 중에서 고르며 능력치와 결말 조건은 같습니다.'
			},
			{
				q: '도중에 게임이 끝나 버리는 경우가 있나요?',
				a: '없습니다. 번아웃이 오거나 대화가 통하지 않아도 이야기는 이어지고, 어떤 아이든 48개월을 마치면 결말을 봅니다.'
			},
			{
				q: '젬을 가장 확실하게 모으는 방법은 무엇인가요?',
				a: '아이를 끝까지 키우면 40개를 받고, 처음 보는 결말이면 20개를 더 받습니다. 홈에서 광고를 보면 하루 한 번 60개를 받을 수 있습니다.'
			},
			{
				q: '아이패드나 아이폰에서도 할 수 있나요?',
				a: '지금은 Google Play의 Android 버전만 있습니다. App Store에는 올라와 있지 않습니다.'
			},
			{
				q: '화면 움직임을 줄이거나 글자를 키울 수 있나요?',
				a: '설정에서 모션 감소와 글자 크기를 바꿀 수 있습니다. 진동과 배경음, 효과음 크기도 따로 조절합니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Keeum - a Korean-language parenting sim, age 4 to exams',
		metaDescription:
			'A parenting sim in Korean only. Plan 48 months from age four to college applications, match study methods to temperament and reach one of 40 endings. Free.',
		kicker: 'Korean-language parenting sim',
		title: 'Keeum (내 새끼 대학 보내기)',
		lead: 'This game is in Korean only, with no English text or menus. If you read Korean, you play a parent who plans a child’s life one month at a time, from age four to the college entrance season. The title means “Sending My Kid to College”.',
		quickFacts: [
			'Korean text only',
			'Free, no in-app purchases',
			'Rewarded and full-screen ads',
			'40 endings',
			'No sign-in'
		],
		installCtaTitle: 'Raise your first child',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Teen',
		sections: [
			{
				kind: 'prose',
				id: 'month',
				title: 'One turn is one month, and there are 48',
				paragraphs: [
					'Each month has two slots. One takes a study activity and the other takes free time, and then the month plays out. A repeat button fills in last month’s plan when nothing needs to change.',
					'Early childhood lasts six months, elementary and middle school twelve each, high school fifteen, and the exam season three. You begin with six activities, and each school stage adds more until high school offers all 24. Every four months a term report shows grades next to how the child is holding up. The screenshots on this page are in Korean because the game is.'
				],
				media: [
					shot(
						'01-home',
						'Korean-language home screen with a four-year-old in the living room and 300 coins',
						true
					),
					shot(
						'02-monthly-plan',
						'Korean-language planner with picture books and block play to study, a playground and nature trip for free time',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'fit',
				title: 'When grades will not move',
				items: [
					{
						title: 'Check the match between child and method',
						body: 'A child is born diligent, distracted, competitive, sensitive, immersive or relaxed. Spartan drilling works at 1.3 times for the competitive child and only 0.6 times for a distracted or sensitive one. Concept lessons give the immersive child 1.4 times.'
					},
					{
						title: 'Uncover hidden aptitudes',
						body: 'Memory, understanding, language, math, creativity and body sense all start as question marks. A grade appears only after the child tries a related subject, so variety in the early years pays off later.'
					},
					{
						title: 'Lower the stress first',
						body: 'Below 40 stress, lessons count in full. Past 75 they are worth 0.55 times, and from 90 only 0.35. A month of rest can do more for grades than one more class.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'first-child',
				title: 'Tips for a first playthrough',
				items: [
					{
						title: 'Save early for senior year',
						body: 'You start with 300 coins and receive 50 a month. A vacation trip costs 150 and the final cram course costs 200.'
					},
					{
						title: 'Plan for wear and tear',
						body: 'Mood and stamina slip by 2 every month, and the background stress rises with each school stage. Resting at home is free and removes 14 stress.'
					},
					{
						title: 'Let a burned-out child rest',
						body: 'Around 90 stress the child shuts down. Rest takes away 35 stress and strengthens your bond. Pushing on adds 4 to the best subject but costs 8 mood and 8 bond.'
					},
					{
						title: 'Be ready for three turning points',
						body: 'You sit down with the child before elementary school, in adolescence and on entering high school. A close bond raises the odds, and a talk that lands shifts the child’s temperament in the direction you chose.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'shortcut',
				title: 'Cheating sends the bill later',
				paragraphs: [
					'Five kinds of dishonest offers turn up along the way. Each one helps at once and quietly adds risk. Accept the same offer again and it helps less while the risk climbs faster.',
					'When the risk of any one offer reaches 100, you are caught. Five core subjects lose 25 points each, the bond drops by 15, and the run is locked into the ending about paying for shortcuts, however well the remaining months go.'
				]
			},
			{
				kind: 'prose',
				id: 'endings',
				title: 'Getting in is not the only way to finish',
				paragraphs: [
					'There are four application routes: aim high, play safe, arts and sports, or choose your own path. An acceptance letter can lead to a happy ending or an exhausted one depending on mood and stress. A child with modest grades but a warm home can end up ordinary and happy.',
					'Twelve of the 40 endings have their own illustration. The ones you have seen stay in a collection, and the rest appear as silhouettes.'
				],
				media: [
					shot(
						'03-ending',
						'Korean-language ending card for an ordinary but happy child, with a 60-gem reward',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, gems and your save',
				bullets: [
					'All 48 months and every ending are free, with nothing to buy along the way.',
					'Rewarded ads play only when you tap the bonus activity slot or the gem offer on the home screen.',
					'From the second launch on, a full-screen ad may appear as you return home from a term report. Family talks and endings are left alone.',
					'The cosmetic draw runs on gems you earn for free. The odds are 3% special, 17% rare and 80% common, and after 39 draws without a special the 40th is guaranteed. Items change looks only.',
					'The child you are raising and your ending collection stay on this phone. Deleting the app or switching devices means starting over.',
					'There is no account and no usage analytics. Google AdMob serves the ads. The game is told from an adult parent’s view and was not designed for children.'
				]
			}
		],
		faq: [
			{
				q: 'Is an English version available?',
				a: 'No. Every menu, event and ending is written in Korean, and the settings have no language option.'
			},
			{
				q: 'Does choosing a son or a daughter change the result?',
				a: 'No. Son, daughter and neutral differ in appearance only. Stats and ending conditions are the same.'
			},
			{
				q: 'Can a run end early in failure?',
				a: 'It cannot. Burnout and failed talks leave marks, but every child reaches an ending after 48 months.'
			},
			{
				q: 'How do I earn gems?',
				a: 'Finishing a run gives 40, plus 20 for an ending you have not seen. The home screen also offers 60 for one ad a day.'
			},
			{
				q: 'Is there an iPhone version?',
				a: 'Not at the moment. The game is on Google Play for Android only.'
			}
		],
		support: landingSupport.en
	}
};
