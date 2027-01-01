import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/spiritgate-defenders/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/** 수치는 공개 버전 1.1.7의 게임 데이터 기준이다. 같은 세계의 Riftfall과 구분되도록 관문, 웨이브, 상점을 축으로 쓴다. */
export const spiritgateDefendersLanding: AppLandingSet = {
	ko: {
		metaTitle: '혼문: 픽셀 디펜스 RPG - 영웅 한 명으로 관문 지키기',
		metaDescription:
			'영웅 한 명을 키워 23번의 웨이브에서 관문을 지키는 픽셀 디펜스입니다. 준비 시간에 재료를 모아 장비를 조합하고, 보스의 큰 공격은 전장을 탭해 피합니다. 인앱 결제는 없고 광고가 있습니다.',
		kicker: '영웅 하나가 관문 하나를 지키는 디펜스',
		title: '혼문: 픽셀 디펜스 RPG',
		lead: '탑을 여러 개 세우는 디펜스와 달리 영웅 한 명만 마지막 관문 앞에 나섭니다. 영웅은 다가오는 적을 스스로 찾아 싸웁니다. 플레이어는 능력치와 장비를 정하고, 보스가 큰 공격을 준비하면 영웅의 자리를 옮깁니다.',
		quickFacts: [
			'무료, 인앱 결제 없음',
			'이야기 23웨이브와 보스 셋',
			'영웅 5명, 처음에는 2명',
			'한국어 포함 7개 언어',
			'진행은 기기에 저장'
		],
		installCtaTitle: '첫 웨이브 막아 보기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 12세 이상, App Store 12+',
		pixelArt: true,
		sections: [
			{
				kind: 'prose',
				id: 'gate',
				title: '영웅이 쓰러져도 관문이 남아 있으면 계속됩니다',
				paragraphs: [
					'한 판의 승패는 체력 1000인 관문에 달려 있습니다. 영웅은 쓰러져도 5초 뒤에 돌아오지만, 그동안 적은 아무 방해 없이 관문을 때립니다. 그래서 영웅의 체력을 조금 올려 자리를 오래 지키는 편이 공격만 올리는 것보다 나을 때가 있습니다.',
					'보스는 8웨이브의 분노한 오니, 16웨이브의 공허검존, 23웨이브의 천안사입니다. 오니는 체력이 절반으로 줄어든 뒤부터 9초마다 돌진하는데, 바닥에 붉은 범위가 나타나고 0.7초 만에 들이닥칩니다. 이때 전장을 탭하면 영웅이 그 자리로 움직입니다.'
				],
				media: [
					shot('02-gate', '23웨이브 중 6웨이브, 영웅이 화면 아래 관문 앞에서 적과 싸우는 장면'),
					shot('04-boss', '8웨이브 보스 분노한 오니가 붉은 범위로 돌진을 예고하는 장면')
				]
			},
			{
				kind: 'feature-list',
				id: 'build',
				title: '판마다 달라지는 네 가지 결정',
				items: [
					{
						title: '목표 장비',
						body: '완성할 장비를 목표로 걸어 두면 준비 시간이 시작될 때 재료를 차례로 사서 저절로 합칩니다. 청람검객의 첫 추천 목표인 풍뢰검은 뇌전검, 질풍 깃털, 바람 부적이 모이면 완성됩니다.'
					},
					{
						title: '여섯 능력치',
						body: '레벨이 오를 때마다 공격, 체력, 내공, 민첩, 치명, 회복 가운데 하나에 1점을 넣습니다. 영웅에게 잘 맞는 능력치에는 추천 표시가 붙고, 고르기 전에 수치 변화를 보여 줍니다.'
					},
					{
						title: '보스가 남기는 유물',
						body: '세 보스를 쓰러뜨릴 때마다 유물 셋 중 하나를 가집니다. 처음에는 12종 가운데 4종만 나오고, 나머지는 모은 정령석으로 하나씩 엽니다.'
					},
					{
						title: '난이도',
						body: '혹독에서는 적의 체력이 1.35배, 공격이 1.25배로 오르는 대신 정령석을 1.5배로 받습니다. 평온은 적이 약한 만큼 정령석이 0.75배입니다.'
					}
				],
				media: [
					shot(
						'01-hero',
						'청람검객의 능력치와 8초마다 쓰는 연속 베기 기술을 보여 주는 영웅 선택 화면'
					),
					shot('03-shop', '뇌전검과 질풍 깃털, 바람 부적을 살 수 있고 풍뢰검이 첫 목표로 걸린 상점')
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: '처음 완주하기 전에 알아 둘 것',
				items: [
					{
						title: '목표 순서부터 확인하세요',
						body: '자동 구매는 첫 목표의 다음 재료를 살 돈이 모자라면 둘째 목표로 넘어가지 않고 기다립니다. 비싼 장비가 맨 위에 있으면 골드를 쥔 채 웨이브를 맞으므로, 빨리 끝나는 목표를 위로 올려 두세요.'
					},
					{
						title: '관문이 맞지 않은 웨이브에 보너스가 붙습니다',
						body: '웨이브 내내 관문이 피해를 입지 않으면 완벽 방어로 처리되어 클리어 골드의 40%를 더 받습니다. 판이 끝난 뒤 정령석도 웨이브마다 5개씩 더 들어옵니다.'
					},
					{
						title: '3초 안에 다음 적을 잡으세요',
						body: '콤보가 이어지는 동안 처치 골드가 최대 25%까지 늘어나고, 10콤보마다 충격파가 주변을 때립니다. 몰려 있는 적 쪽으로 영웅을 옮기면 콤보를 잇기 쉽습니다.'
					},
					{
						title: '정령석은 수련장과 새 영웅 중에 고르세요',
						body: '수련장은 첫 단계가 정령석 40개라 초반에 바로 도움이 됩니다. 새 영웅은 염화술사가 1000개, 그림자 송곳니가 2000개, 백현선인이 3500개입니다.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'riftfall',
				title: 'Spiritgate: Riftfall과는 어떻게 다른가요',
				paragraphs: [
					'두 게임은 같은 세계와 다섯 영웅을 나눠 쓰지만 노는 방법이 다릅니다. 이 게임에는 지켜야 할 관문과 준비 시간, 상점이 있고 장비를 조합하는 계획이 승부를 가릅니다.',
					'Riftfall에는 관문이 없습니다. 영웅을 계속 끌어 움직이며 10분 동안 살아남고 무기를 진화시키는 액션입니다. 차분히 계획을 세우고 싶으면 이 게임을, 쉬지 않고 피하며 움직이고 싶으면 Riftfall을 고르세요.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고가 나오는 때와 저장',
				bullets: [
					'돈을 내고 사는 상품은 없습니다. 영웅과 유물, 수련은 플레이해서 모은 정령석으로만 엽니다.',
					'무너진 관문 되살리기, 정령석 두 배, 유물 다시 뽑기, 준비 시간 골드는 보상형 광고를 직접 골랐을 때 받습니다. 부활은 한 판에 한 번이고 관문 체력 40%로 이어집니다.',
					'결과 화면에서 메인 메뉴로 나갈 때 전면 광고가 나올 수 있습니다. 맨 처음 한 판을 마쳤을 때와 결과 화면에서 바로 다시 도전할 때는 나오지 않습니다.',
					'최고 기록, 해금, 수련은 이 기기에만 남습니다. 계정이 없어서 앱을 지우면 되돌릴 수 없습니다.',
					'게임 이용 통계는 허용했을 때만 보내며, 허용하지 않아도 게임과 광고 보상은 똑같습니다.'
				]
			}
		],
		faq: [
			{
				q: '영웅이 알아서 싸우면 저는 무엇을 하나요?',
				a: '장비 목표와 능력치를 정하고, 위험할 때 영웅을 옮깁니다. 기술은 자동으로 나가게 두거나 자동을 끄고 원하는 순간에 직접 쓸 수 있습니다.'
			},
			{
				q: '23웨이브를 깨면 끝나나요?',
				a: '그 자리에서 무한 생존으로 이어집니다. 웨이브마다 적이 늘고 8웨이브마다 보스가 다시 나오며, 넘긴 웨이브 수가 기록으로 남습니다.'
			},
			{
				q: '지면 처음부터 다시 키워야 하나요?',
				a: '그 판의 레벨과 장비, 골드는 사라집니다. 정령석은 져도 버틴 웨이브 수에 따라 받으므로 수련과 해금은 계속 쌓입니다.'
			},
			{
				q: '어떤 난이도로 시작하면 좋을까요?',
				a: '표준이 기본값입니다. 관문을 자주 잃는다면 평온으로 내려 보세요. 적의 체력이 20%, 공격이 25% 낮아지고 웨이브 구성과 골드는 그대로입니다.'
			},
			{
				q: '어떤 언어로 할 수 있나요?',
				a: '한국어, 영어, 일본어, 독일어, 프랑스어, 스페인어, 브라질 포르투갈어를 게임 설정에서 고릅니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Spiritgate: Pixel Defense RPG - One Hero, One Gate',
		metaDescription:
			'A pixel defense RPG where one hero guards the last gate for 23 waves. Plan crafted gear, pick relics, and dodge boss attacks. Ads, no purchases.',
		kicker: 'A defense game with one hero and no towers',
		title: 'Spiritgate: Pixel Defense RPG',
		lead: 'There are no towers to build here. You send a single hero to stand in front of the last gate, and the hero finds and fights enemies alone. Your part is choosing stats and gear, then moving the hero out of the way when a boss winds up a big attack.',
		quickFacts: [
			'Free, no in-app purchases',
			'23 story waves, three bosses',
			'Five heroes, two at the start',
			'Seven languages',
			'Progress saved on the device'
		],
		installCtaTitle: 'Hold your first wave',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play Everyone 10+, App Store 12+',
		pixelArt: true,
		sections: [
			{
				kind: 'prose',
				id: 'gate',
				title: 'Losing the hero is fine. Losing the gate is not.',
				paragraphs: [
					'A run lives or dies with the gate, which has 1,000 health. A fallen hero returns after five seconds, but until then nothing stands between the enemies and the gate. A few points in health can be worth more than another point in attack for that reason.',
					'The bosses are the Raging Oni on wave 8, the Hollow Blademaster on wave 16, and the Thousand-Eye Serpent on wave 23. Once the Oni drops to half health it charges every nine seconds. A red path appears on the ground and the hit lands 0.7 seconds later, so tap the field to send your hero somewhere else.'
				],
				media: [
					shot('02-gate', 'Wave 6 of 23, with the hero fighting just above the gate', true),
					shot('04-boss', 'The Raging Oni on wave 8 marking its charge path in red', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'build',
				title: 'Four decisions that change each run',
				items: [
					{
						title: 'Gear goals',
						body: 'Set the gear you want as a goal, and the game buys its parts and combines them when prep time begins. The first goal suggested for Azure Blade is the Stormcaller Blade, made from a Storm Blade, a Gale Feather, and a Wind Talisman.'
					},
					{
						title: 'Six stats',
						body: 'Each level gives one point for attack, health, spirit, agility, critical, or recovery. Stats that suit your hero carry a recommended mark, and you can see the change before you commit.'
					},
					{
						title: 'Boss relics',
						body: 'Every boss you beat offers three relics, and you keep one. Only four of the twelve can appear at first. The others are unlocked one by one with Spirit Stones.'
					},
					{
						title: 'Difficulty',
						body: 'Harsh gives enemies 1.35 times the health and 1.25 times the damage, and pays 1.5 times the Spirit Stones. Calm goes easier on you and pays 0.75 times as many.'
					}
				],
				media: [
					shot(
						'01-hero',
						'Hero select screen showing Azure Blade and the eight-second Flurry skill',
						true
					),
					shot(
						'03-shop',
						'Shop with the parts for the Stormcaller Blade, which is set as the first goal',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: 'Worth knowing before your first clear',
				items: [
					{
						title: 'Check the order of your goals',
						body: 'If you cannot afford the next part of goal one, the game waits instead of skipping to goal two. An expensive item at the top means you face waves with unspent gold, so move a cheaper goal up.'
					},
					{
						title: 'Keep the gate untouched',
						body: 'A wave in which the gate takes no damage counts as flawless. It pays 40% more clear gold right away and five extra Spirit Stones when the run ends.'
					},
					{
						title: 'Chain kills within three seconds',
						body: 'A running combo raises kill gold by up to 25%, and every tenth kill in a row sets off a shockwave. Moving your hero toward a cluster makes the chain easier to hold.'
					},
					{
						title: 'Choose between training and heroes',
						body: 'The first level of any training costs 40 Spirit Stones, so it helps early. New heroes are a longer plan: Flame Adept costs 1,000, Shadow Fang 2,000, and White Sage 3,500.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'riftfall',
				title: 'How it differs from Spiritgate: Riftfall',
				paragraphs: [
					'Both games share a world and the same five heroes, but they play differently. This one has a gate to protect, prep time between waves, and a shop, so a good crafting plan decides most runs.',
					'Riftfall has no gate. You keep dragging the hero around the field, survive for ten minutes, and evolve weapons. Pick this game if you like planning, and Riftfall if you would rather keep moving.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'When ads appear, and where progress lives',
				bullets: [
					'Nothing is sold for money. Heroes, relics, and training open only with Spirit Stones earned by playing.',
					'Rewarded ads are your choice. They can restore a fallen gate once per run at 40% health, double your Spirit Stones, redraw a relic offer, or add gold during prep.',
					'A full-screen ad may play when you leave the result screen for the main menu. It does not play after your very first run, or when you retry straight from the result screen.',
					'Records, unlocks, and training stay on this device. There is no account, so removing the app removes them for good.',
					'Usage statistics are sent only if you allow them. Saying no changes nothing about the game or its ad rewards.'
				]
			}
		],
		faq: [
			{
				q: 'If the hero fights alone, what do I do?',
				a: 'You set gear goals, spend stat points, and move the hero when something dangerous is coming. Skills can fire automatically, or you can turn that off and time them yourself.'
			},
			{
				q: 'Does the game end at wave 23?',
				a: 'The run carries straight on into endless survival. Each wave brings more enemies, a boss returns every eight waves, and the number you reach is kept as a record.'
			},
			{
				q: 'What do I keep after a loss?',
				a: 'Levels, gear, and gold from that run are gone. Spirit Stones are paid for the waves you survived even when you lose, so training and unlocks keep building up.'
			},
			{
				q: 'Which difficulty should I start with?',
				a: 'Standard is the default. If the gate keeps falling, try Calm, where enemies have 20% less health and deal 25% less damage while waves and gold stay the same.'
			},
			{
				q: 'Which languages are included?',
				a: 'English, Korean, Japanese, German, French, Spanish, and Brazilian Portuguese. You can switch in the settings.'
			}
		],
		support: landingSupport.en
	}
};
