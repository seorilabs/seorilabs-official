import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/infect-everything/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const infectEverythingLanding: AppLandingSet = {
	ko: {
		metaTitle: '모든 것을 감염시켜라 - DNA를 골라 모으는 바이러스 키우기',
		metaDescription:
			'10초 동안 DNA를 모아 숙주 30종을 차례로 정복하는 바이러스 키우기 게임입니다. 다섯 계통의 상성, 집중과 혼합의 배수, 보스 도전 15개의 규칙을 숫자로 풀었습니다.',
		kicker: '어떤 DNA를 모을지가 승부인 게임',
		title: '모든 것을 감염시켜라',
		lead: '배양 접시에 떠다니는 DNA를 10초 동안 모으면 바이러스가 작은 숙주부터 차례로 덮칩니다. 같은 시간을 써도 어떤 계통의 DNA를 모았느냐에 따라 도착하는 곳이 달라집니다. 대장균에서 출발해 관측 가능한 우주까지 가는 길을 다섯 시대로 나누었습니다.',
		quickFacts: [
			'유료, 가격은 스토어에서 확인',
			'DNA 수집 10초부터 시작',
			'숙주 30종, 보스 도전 15개',
			'광고와 추가 구매 없음',
			'인터넷 연결 필요 없음',
			'한국어 포함 9개 언어'
		],
		installCtaTitle: '배양 접시 열어 보기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 전체이용가, App Store 12+',
		sections: [
			{
				kind: 'prose',
				id: 'ten-seconds',
				title: '10초 동안 모으고, 남은 힘으로 어디까지 갈까요',
				paragraphs: [
					'접시 위에서 손가락을 끌어 조준하면 내 바이러스가 알아서 DNA를 공격합니다. DNA가 깨질 때마다 감염력이 쌓이고, 화면 위쪽에는 지금 힘으로 이길 수 있는 숙주와 그다음 숙주가 계속 표시됩니다.',
					'시간이 끝나면 정복이 저절로 시작됩니다. 숙주 하나를 이기고 남은 감염력으로 다음 숙주에 도전하고, 힘이 모자란 숙주에서 판이 끝납니다. 끝까지 이기지 못한 숙주도 깎아 낸 만큼 보상을 조금 줍니다. 여기서 번 생체질량으로 바이러스를 영구히 강화합니다.'
				],
				media: [
					shot(
						'01-dna',
						'배양 접시에서 DNA를 모으는 화면, 남은 시간 12.7초와 키메라 시너지 1.25배'
					),
					shot('02-whale', '2시대 보스인 심해 대왕고래를 정복하는 장면과 포식 일치 5.3배 표시')
				]
			},
			{
				kind: 'feature-list',
				id: 'early-evolution',
				title: '초반 강화는 이 순서가 편합니다',
				items: [
					{
						title: '첫 판은 져도 됩니다',
						body: '숙주를 하나도 이기지 못해도 생체질량 12를 받습니다. 대장균을 이기면 18, 그다음 적혈구는 32를 줍니다.'
					},
					{
						title: '20과 24짜리부터',
						body: 'DNA 공격 강화 I은 20, 더 자주 공격은 24입니다. 더 자주 공격을 사면 45부터 시작하는 DNA 수집 시간 늘리기가 열리고, 단계마다 1.2초를 더 모을 수 있습니다.'
					},
					{
						title: '2등급 DNA를 일찍 여세요',
						body: '1등급 DNA는 감염력 11을, 2등급은 52를 줍니다. 대신 체력이 세 배라 공격력이 어느 정도 있어야 제시간에 깹니다.'
					},
					{
						title: '자동 스킬은 여섯 가지',
						body: '충격파, 연쇄 번개, 추적 파지, 포자, 광선, 소용돌이가 정해진 간격으로 저절로 나갑니다. 충격파가 생체질량 110으로 가장 먼저 열립니다.'
					},
					{
						title: '앞 시대를 건너뛰는 강화',
						body: '시작 시대 선택은 첫 단계가 생체질량 35만이라 나중에 살 강화입니다. 한 단계마다 한 시대씩 뒤에서 출발할 수 있고, 건너뛴 숙주의 기본 보상도 받습니다. 새 시대의 보스에서 막혔을 때 앞 시대에 쓰던 감염력을 아낄 수 있습니다.'
					}
				],
				media: [
					shot('03-evolution', '지금 살 수 있는 진화 14개를 모아 보여 주는 연구소 목록'),
					shot('04-skills', '자동 스킬 여섯 개를 모두 연 30단계 바이러스가 DNA를 모으는 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'families',
				title: 'DNA 다섯 계통과 그 계통이 통하는 시대',
				items: [
					{
						title: '미생물 DNA, 1시대 미시 세계',
						body: '대장균의 체력은 40, 보스인 장갑 물곰은 4,800입니다. 처음부터 쓸 수 있고, 이 시대의 숙주는 계통이 맞지 않아도 벌칙이 없습니다.'
					},
					{
						title: '포식 DNA, 2시대 생명 생태계',
						body: '흡혈 모기부터 심해 대왕고래까지 상대합니다. 생체질량 500으로 엽니다.'
					},
					{
						title: '신경 DNA, 3시대 문명 인프라',
						body: '생물격리 연구소에서 시작해 전 지구 문명망에서 끝납니다.'
					},
					{
						title: '행성 DNA, 4시대 행성과 항성',
						body: '달 기지 식민지와 행성 지구 핵을 지나 항성 요람 성운이 보스로 기다립니다.'
					},
					{
						title: '우주 DNA, 5시대 우주 특이점',
						body: '중성자 펄사를 지나 마지막 숙주인 관측 가능한 우주에 닿습니다.'
					}
				],
				media: [
					shot('05-planet-core', '4시대 숙주인 행성 지구 핵을 행성 일치 16.6배로 정복하는 장면')
				]
			},
			{
				kind: 'prose',
				id: 'focus-or-mix',
				title: '한 계통에 집중할까요, 여러 계통을 섞을까요',
				paragraphs: [
					'숙주와 같은 계통의 DNA가 있으면 그 숙주를 이기는 데 드는 감염력이 줄어듭니다. 강화 전 기준으로 가장 낮은 등급의 DNA를 한 개만 가져도 약 1.9배, 다섯 개면 약 2.5배, 스무 개면 약 3.2배의 효율이 납니다. 처음 몇 개의 효과가 크고 뒤로 갈수록 완만해집니다.',
					'반대로 2시대부터는 맞는 계통이 하나도 없으면 힘이 0.72배로 깎여, 같은 숙주에 약 1.4배의 감염력을 쏟아야 합니다. 그래서 다음에 만날 시대의 DNA를 몇 개라도 챙기는 편이 안전합니다.',
					'섞으면 감염력 전체가 커집니다. 두 계통은 1.25배, 세 계통은 1.65배, 네 계통은 2.25배, 다섯 계통은 3.2배입니다. 한 종류에 집중하는 강화를 켜면 고른 DNA가 더 자주 나오고 일치 효과가 1.5배가 되지만 혼합 보너스는 절반으로 줄어듭니다. 보스 하나를 넘지 못할 때는 집중이, 여러 시대를 길게 이어 가고 싶을 때는 혼합이 어울립니다.'
				]
			},
			{
				kind: 'feature-list',
				id: 'trials',
				title: '우주를 정복한 뒤의 도전 15개',
				items: [
					{
						title: '단일 계통',
						body: '그 시대의 DNA 한 종류만 나옵니다. 보스를 이기고 남은 감염력이 많을수록 좋은 기록입니다.'
					},
					{
						title: '시간 단축',
						body: '이 도전에서만 지금 정복 시작 버튼이 나옵니다. 이길 만큼 모았다고 판단한 순간에 누르고, 걸린 시간으로 겨룹니다.'
					},
					{
						title: '최소 진화',
						body: '다섯 판 안에 보스를 이겨야 합니다. 강화를 적게 살수록 기록이 좋습니다.'
					},
					{
						title: '출발 조건은 고정입니다',
						body: '다섯 시대의 보스마다 세 규칙이 하나씩 있습니다. 도전마다 정해진 강화로 시작하고 모아 둔 유물은 쓰지 않으며, 본편의 진행은 바뀌지 않습니다. 도전 중에 게임을 끄면 그 도전은 처음부터 다시 합니다.'
					}
				]
			},
			{
				kind: 'audience',
				id: 'who-it-suits',
				title: '이런 방식이 좋다면 잘 맞습니다',
				items: [
					{
						title: '판마다 작은 결정을 하고 싶은 분',
						body: '눈앞의 DNA가 지금 막힌 숙주에 맞는지 보고 조준을 옮깁니다. 예고 표시가 바로 바뀌어 고른 결과를 금방 알 수 있습니다.'
					},
					{
						title: '도감을 채우는 분',
						body: '황금 실험 햄스터, 슈뢰딩거의 양자 고양이 같은 희귀 변종이 8종 있습니다. 변종을 정복하면 25% 확률로 유물을 얻고, 놓칠 때마다 확률이 10%포인트씩 최대 90%까지 오릅니다.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '구매 방식과 데이터',
				bullets: [
					'스토어에서 값을 치르고 받는 유료 게임입니다. 현재 가격은 스토어에 나옵니다.',
					'광고가 없고, 생체질량이나 유물을 파는 상품도 없습니다.',
					'로그인 과정이 없으며 네트워크를 쓰는 기능이 들어 있지 않습니다.',
					'진행 상황은 기기에 저장하고, 바로 전 저장본도 함께 남겨 파일이 손상될 때를 대비합니다. 다른 기기와 이어지지는 않습니다.',
					'이용 통계를 수집하지 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '실제 질병을 다루는 게임인가요?',
				a: '아닙니다. 바이러스가 물곰과 대왕고래, 도시, 행성, 은하를 차례로 감염시키는 공상 이야기입니다. 실제 질병이나 치료에 관한 정보는 나오지 않습니다.'
			},
			{
				q: '모으는 도중에 메인 화면으로 나가면 어떻게 되나요?',
				a: '그 판에서 모은 감염력과 보상은 사라집니다. 강화와 도감은 그대로 남으니, 급할 때가 아니라면 정복이 끝난 뒤에 나가세요.'
			},
			{
				q: '심고, 키워라!도 짧은 판을 반복하는데 무엇이 다른가요?',
				a: '그쪽은 물을 준 양이 늘수록 토양이 오르고, 수확은 늘 첫 작물부터 차례대로입니다. 이쪽은 모은 양만큼 종류가 중요해서, 같은 감염력이라도 계통이 맞으면 훨씬 멀리 갑니다.'
			},
			{
				q: '자리를 비워도 생체질량이 들어오나요?',
				a: '들어오지 않습니다. 생체질량은 직접 DNA를 모아 숙주를 정복한 판에서만 얻습니다.'
			},
			{
				q: '번쩍이는 효과를 줄일 수 있나요?',
				a: '설정의 모션 줄이기를 켜면 움직임이 큰 연출이 줄어듭니다. 배경음악, 효과음, UI 효과음도 따로 조절할 수 있습니다.'
			},
			{
				q: '지원하는 언어를 알려 주세요.',
				a: '한국어, 영어, 일본어, 중국어 간체와 번체, 독일어, 프랑스어, 스페인어, 브라질 포르투갈어입니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Infect Everything - a virus game about picking the right DNA',
		metaDescription:
			'Gather DNA for 10 seconds, then watch your virus take on 30 hosts in a row. See how the five DNA families match up, when to mix them, and how the trials work.',
		kicker: 'Short runs, one real decision',
		title: 'Infect Everything',
		lead: 'You have ten seconds to gather DNA from a petri dish before your virus sets off against the smallest host and works its way up. Two runs with the same power can end in very different places, because each kind of DNA works on a different era. The road goes from E. coli to the observable universe.',
		quickFacts: [
			'Paid game, price shown in the store',
			'Runs begin at 10 seconds',
			'30 hosts and 15 boss trials',
			'No ads or extra purchases',
			'No connection required',
			'English and 8 more languages'
		],
		installCtaTitle: 'Open the petri dish',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Teen on Google Play, 12+ on the App Store',
		sections: [
			{
				kind: 'prose',
				id: 'ten-seconds',
				title: 'Ten seconds to gather, one chain to spend it on',
				paragraphs: [
					'Drag across the dish to aim and your virus attacks by itself. Every strand it breaks adds viral power. A line at the top keeps telling you which host you can beat right now and which one comes after it.',
					'When the time is up, the conquest starts without you. Power left over from one host goes into the next, and the run ends at the host you cannot afford. Even that last one pays a share for the damage you did. The Bio-Mass you earn buys permanent upgrades.'
				],
				media: [
					shot(
						'01-dna',
						'Gathering DNA in the dish with 12.7 seconds left and a 1.25 chimera bonus',
						true
					),
					shot(
						'02-whale',
						'Conquering the Deep Blue Whale, the boss of the second era, with an Apex match of 5.3',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'early-evolution',
				title: 'A comfortable order for your first upgrades',
				items: [
					{
						title: 'Losing the first run is fine',
						body: 'You get 12 Bio-Mass even if no host falls. E. coli pays 18 and the Red Blood Cell after it pays 32.'
					},
					{
						title: 'Begin with the ones at 20 and 24',
						body: 'Stronger hits I costs 20 and Faster attacks costs 24. Faster attacks also opens More time, which starts at 45 and adds 1.2 seconds per level.'
					},
					{
						title: 'Unlock grade 2 DNA early',
						body: 'A grade 1 strand gives 11 power and a grade 2 strand gives 52. It also has three times the health, so make sure you hit hard enough to break it in time.'
					},
					{
						title: 'Six skills that fire themselves',
						body: 'Shockwave, Lightning, Hunters, Spores, Beam, and Vortex go off on a timer. Shockwave comes first, at 110 Bio-Mass.'
					},
					{
						title: 'Skip the early eras',
						body: 'Choose starting era is one for later, since its first level costs 350,000 Bio-Mass. Each level lets you begin one era further on and still pays the base reward for every host you skip. When a new boss stops you, that saves the power you were spending on old ones.'
					}
				],
				media: [
					shot('03-evolution', 'The lab list with 14 upgrades that are affordable right now', true),
					shot(
						'04-skills',
						'A tier 30 virus gathering DNA with all six automatic skills unlocked',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'families',
				title: 'Five DNA families and where each one works',
				items: [
					{
						title: 'Micro, for the Micro World',
						body: 'E. coli has 40 HP and the boss, the Armored Tardigrade, has 4,800. You own this family from the start, and nothing in this era punishes a mismatch.'
					},
					{
						title: 'Apex, for the Biosphere',
						body: 'From the Vector Mosquito to the Deep Blue Whale. It costs 500 Bio-Mass to unlock.'
					},
					{
						title: 'Neuro, for Civilization',
						body: 'Starts at a Bio-Containment Lab and ends with the whole of Global Civilization.'
					},
					{
						title: 'Terra, for the Planetary era',
						body: 'A Lunar Colony and the core of the Earth stand between you and the Stellar Nursery Nebula.'
					},
					{
						title: 'Omega, for the Cosmic era',
						body: 'Past a Neutron Pulsar lies the last host of all, the Observable Universe.'
					}
				],
				media: [
					shot(
						'05-planet-core',
						'Taking the Planet Earth Core in the fourth era with a Terra match of 16.6',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'focus-or-mix',
				title: 'Focus on one family or mix them?',
				paragraphs: [
					'Holding DNA of the same family as a host makes that host cheaper to beat. Before upgrades, a single strand of the lowest grade already makes your power go about 1.9 times as far. Five strands give about 2.5 times and twenty give about 3.2. The first few matter most.',
					'From the second era on, having no matching strand at all cuts your power to 0.72, so the same host takes about 1.4 times as much. It pays to pick up at least a few strands for the era you are about to enter.',
					'Mixing raises your total power instead. Two families multiply it by 1.25, three by 1.65, four by 2.25, and all five by 3.2. The Focus on one type upgrade makes your chosen DNA appear more often and lifts its match by half, but it also halves the mix bonus. Use it when a single boss is in the way, and mix when you want a long chain through several eras.'
				]
			},
			{
				kind: 'feature-list',
				id: 'trials',
				title: 'Fifteen trials after the ending',
				items: [
					{
						title: 'Single DNA',
						body: 'Only the family of that era appears. The more power you have left after the boss, the better the score.'
					},
					{
						title: 'Speed',
						body: 'The one mode with a Start conquest now button. Press it when you think you have enough, because the clock is your score.'
					},
					{
						title: 'Fewest ranks',
						body: 'Beat the boss within five runs while buying as few upgrades as you can.'
					},
					{
						title: 'Fixed starting conditions',
						body: 'Each of the five bosses has all three rules. Trials hand you a fixed set of upgrades, ignore your relics, and leave the main game alone. Closing the game during a trial means starting that trial over.'
					}
				]
			},
			{
				kind: 'audience',
				id: 'who-it-suits',
				title: 'You will probably like it if',
				items: [
					{
						title: 'You want a choice in every run',
						body: 'You look at the strand in front of you, check it against the host that stopped you, and move your aim. The forecast changes at once, so you see whether it was a good call.'
					},
					{
						title: 'You fill in collections',
						body: 'Eight rare variants turn up along the way, among them a Golden Lab Hamster and a quantum cat. Beating one has a 25% chance to drop its relic, and each miss adds 10 points up to 90%.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'How it is sold and what it stores',
				bullets: [
					'You buy the game once in the store, where the current price is listed.',
					'It has no ads, and neither Bio-Mass nor relics are for sale.',
					'There is no login, and the game contains no networking features.',
					'Progress is stored on your device together with a copy of the previous save in case a file gets damaged. It does not sync between devices.',
					'Usage statistics are not collected.'
				]
			}
		],
		faq: [
			{
				q: 'Is this about real diseases?',
				a: 'No. It is a tall tale in which a virus takes over a tardigrade, a whale, a city, a planet, and a galaxy. It contains no information about real illnesses or treatment.'
			},
			{
				q: 'What happens if I leave in the middle of a run?',
				a: 'Going back to the main menu drops the power and rewards from that run. Upgrades and the codex are safe. If you can, wait until the conquest is over.'
			},
			{
				q: 'Plant & Grow! has short runs too. What is different here?',
				a: 'There, more watering means better soil and the harvest always follows the same order. Here the kind of DNA matters as much as the amount, and the same power travels much farther when the family is right.'
			},
			{
				q: 'Does Bio-Mass build up while I am away?',
				a: 'No. It comes only from runs in which you gather DNA and conquer hosts yourself.'
			},
			{
				q: 'Can I tone down the effects?',
				a: 'Turn on Reduced Motion in the settings for calmer scenes. Music, sound effects, and interface sounds have their own volume controls.'
			},
			{
				q: 'Which languages are included?',
				a: 'English, Korean, Japanese, Simplified and Traditional Chinese, German, French, Spanish, and Brazilian Portuguese.'
			}
		],
		support: landingSupport.en
	}
};
