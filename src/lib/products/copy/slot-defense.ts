import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/slot-defense/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/** 공개 버전 0.2.3 기준이다. main의 이후 변경은 적지 않는다. 슈팅인 Titanstride와 구분되도록 릴과 배치를 축으로 쓴다. */
export const slotDefenseLanding: AppLandingSet = {
	ko: {
		metaTitle: '타이탄스트라이드: 코어 디펜스 - 릴로 영웅을 부르는 디펜스',
		metaDescription:
			'릴 셋을 돌려 나온 영웅을 길목과 고지대에 세우고 기계 군단을 막는 3D 타워 디펜스입니다. 40단계 캠페인과 일일 도전, 무한 방어를 인터넷 없이 플레이하고 릴 확률도 미리 볼 수 있습니다.',
		kicker: '릴이 부른 영웅으로 짜는 방어선',
		title: '타이탄스트라이드: 코어 디펜스',
		lead: '이번에 누가 올지는 릴이 정하고, 어디에 세울지는 플레이어가 정합니다. 쓸 만한 칸은 고정한 채 나머지만 다시 돌리고, 나온 영웅을 길 위와 고지대에 나눠 세워 도시의 동력핵을 지킵니다.',
		quickFacts: [
			'무료, 보상형 광고와 선택 구매',
			'캠페인 40단계와 보스 8종',
			'영웅 12명, 시작은 5명',
			'오프라인 플레이',
			'한국어와 영어',
			'Android 전용'
		],
		installCtaTitle: '첫 릴 돌려 보기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Google Play 12세 이상',
		sections: [
			{
				kind: 'prose',
				id: 'reels',
				title: '릴 한 번에서 얻는 것',
				paragraphs: [
					'가운데 줄에 같은 영웅이 둘이면 별 2개, 셋이면 별 3개를 단 영웅이 옵니다. 셋이 모두 다르면 그중 마음에 드는 한 명을 별 1개로 받습니다. 프라임 칸은 어떤 영웅과도 짝이 되고, 고철 칸은 에너지를 2씩 돌려줍니다.',
					'돌리기 비용은 에너지 10에서 시작해 한 판 동안 2씩 오르다 30에서 멈춥니다. 한 칸을 고정하고 다시 돌리는 값은 그 절반입니다. 고정 없이 한 번 돌렸을 때 별 3개는 3.95%, 별 2개는 38.40%이고, 같은 표를 편성 화면의 릴 확률에서 확인할 수 있습니다.'
				],
				media: [
					shot(
						'01-reels',
						'케스트렐 두 칸이 맞은 릴에서 한 칸을 고정하고 에너지 7로 다시 돌리기 직전'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'roles',
				title: '역할이 설 자리를 정합니다',
				items: [
					{
						title: '방벽은 길 위에',
						body: '적의 앞을 막고 서는 영웅입니다. 별이 하나, 둘, 셋일 때 적을 둘, 셋, 넷까지 붙잡고, 빠른 적에게 피해를 20% 더 줍니다.'
					},
					{
						title: '화력은 고지대에',
						body: '사거리 안에서 동력핵에 가장 가까이 온 적부터 쏩니다. 덩치 큰 적에게 강해서 길이 꺾이는 곳을 넓게 보는 칸이 좋습니다.'
					},
					{
						title: '지원도 고지대에',
						body: '한 번에 적 셋까지 이어 맞히고, 떼로 오는 일반 적에게 강합니다. 루멘과 아이리스는 둘레의 영웅을 수리합니다.'
					},
					{
						title: '겹치면 별이 오릅니다',
						body: '같은 영웅을 같은 별끼리 포개면 별이 하나 늘고 체력도 가득 찹니다. 공격은 별 2개에서 1.8배, 별 3개에서 3.2배가 됩니다.'
					}
				],
				media: [
					shot('02-merge', '이끼 낀 수로 지도에서 별 1개 플린트를 겹쳐 별 2개로 올리는 장면'),
					shot('03-boss', '스톰 크라운이 고지대 칸 타격을 예고해 칸 둘레가 붉게 표시된 장면')
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: '별 3개를 놓치지 않는 요령',
				items: [
					{
						title: '큰 적 하나가 별 하나입니다',
						body: '동력핵 내구는 20이고 18 이상 남겨야 별 3개입니다. 일반 적과 빠른 적은 1, 대형 적은 3, 보스는 10을 깎으므로 대형 적만큼은 한 기도 보내지 마세요.'
					},
					{
						title: '붉은 칸에서는 영웅을 빼세요',
						body: '보스는 때리기 1.2초 전에 칸을 붉게 표시합니다. 그 칸의 영웅을 회수하면 피해를 입지 않고, 별 하나마다 에너지 5도 돌아옵니다.'
					},
					{
						title: '보관함을 비워 두세요',
						body: '받은 영웅은 두 명까지만 들고 있을 수 있습니다. 두 칸이 차면 릴이 잠기니, 급하지 않아도 일단 세우고 나중에 겹치는 편이 낫습니다.'
					},
					{
						title: '멈춘 방벽은 돌아옵니다',
						body: '방벽의 체력이 바닥나면 10초 동안 길이 열리고 그 뒤 절반 체력으로 다시 섭니다. 바로 뒤에 방벽을 하나 더 두면 그 10초를 버틸 수 있습니다.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'expedition',
				title: '네 지역을 지나는 원정',
				items: [
					{
						title: '캠페인',
						body: '구리 사막, 이끼 수로, 유리 주조소, 폭풍 능선에 열 단계씩 있고 다섯째와 열째 단계를 보스가 지킵니다. 4-5에서 만나는 모스까지, 보스를 넘을 때마다 새 영웅이 한 명씩 합류합니다.'
					},
					{
						title: '일일 도전',
						body: '1-10을 깨면 열립니다. 같은 날에는 모두 같은 릴을 받으므로, 운이 아니라 배치를 바꿔 가며 다시 도전하게 됩니다.'
					},
					{
						title: '무한 방어',
						body: '각 지역의 열째 단계를 깨면 그 지역에서 열립니다. 웨이브마다 적의 체력이 늘고 다섯 웨이브를 넘길 때마다 합금을 받습니다.'
					},
					{
						title: '월요일마다 바뀌는 규칙',
						body: '일일 도전과 무한 방어에는 주간 규칙이 붙습니다. 에너지 40으로 시작하는 주도 있고, 고지대 칸 하나가 막히는 주도 있습니다.'
					}
				],
				media: [
					shot('05-map', '유리 주조소의 단계와 모은 별 12개를 보여 주는 원정 지도'),
					shot('04-hero', '브라스의 레벨과 보호막 40% 기술, 다음 강화 비용이 나온 영웅 화면'),
					shot('06-result', '3-5를 별 3개로 깨고 새 영웅 브라스를 얻은 결과 화면')
				]
			},
			{
				kind: 'prose',
				id: 'titanstride',
				title: 'Titanstride와 이름이 비슷한 까닭',
				paragraphs: [
					'Titanstride에 나오는 리벳, 케스트렐, 루멘 같은 영웅과 기계 보스가 이 게임에도 그대로 나옵니다. 다만 그쪽은 병사들을 좌우로 끌어 숫자 게이트를 지나는 슈팅이고, 이쪽은 자리를 잡고 막는 디펜스입니다.',
					'두 앱의 진행과 구매는 서로 이어지지 않습니다. 이야기를 몰라도 되니 손이 바쁜 쪽이 좋으면 Titanstride, 배치를 고민하는 쪽이 좋으면 코어 디펜스부터 하세요.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고, 상점, 저장 방식',
				bullets: [
					'광고는 전부 골라서 보는 보상형이며 1-5를 깨기 전에는 나오지 않습니다. 패배한 판을 동력핵 10을 채워 이어 가기, 다시 깬 단계의 보상 두 배, 하루 한 번의 합금 보급에 쓰입니다.',
					'상점에서는 영웅, 합금 묶음, 시작 묶음, 광고 없이 보상 받기를 팝니다. 파는 영웅 여섯 명은 모두 캠페인에서도 얻습니다.',
					'릴은 전투 중에 저절로 차는 에너지로만 돌립니다. 에너지와 다시 돌리기는 팔지 않으며, 무엇이 나올지 모르는 유료 상품도 없습니다.',
					'한 번만 사는 영웅과 광고 없이 보상 받기는 구매 복원으로 되찾습니다. 합금과 단계 기록은 기기에만 있어 앱을 지우면 없어질 수 있습니다.',
					'이용 통계와 오류 보고는 기본으로 켜져 있고, 원하지 않으면 설정에서 끕니다. 이 게임은 만 13세 이상을 대상으로 합니다.'
				]
			}
		],
		faq: [
			{
				q: '릴 운이 나쁘면 못 이기나요?',
				a: '셋이 다 달라도 한 명은 골라 받고, 같은 영웅을 모아 겹치면 높은 별을 만들 수 있습니다. 릴 하나를 고정하고 다시 돌리면 짝이 맞을 가능성도 올라갑니다.'
			},
			{
				q: '인터넷 없이 어디까지 되나요?',
				a: '캠페인과 일일 도전, 무한 방어, 영웅 강화가 모두 됩니다. 광고를 보거나 상점에서 살 때만 연결이 필요합니다.'
			},
			{
				q: '새로 얻은 영웅은 1레벨부터 키우나요?',
				a: '아닙니다. 지금 출전하는 다섯 명 가운데 가장 낮은 레벨에 맞춰 들어오므로 바로 편성에 넣을 수 있습니다.'
			},
			{
				q: 'iPhone에서도 할 수 있나요?',
				a: '지금은 Google Play에만 공개되어 있습니다.'
			},
			{
				q: '화면이 흔들리거나 번쩍이는 게 불편하면요?',
				a: '설정에서 화면 흔들림을 끄고 번쩍임을 줄일 수 있습니다. 움직임 줄이기를 켜면 두 가지가 함께 적용됩니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Titanstride: Core Defense - Tower Defense with Hero Reels',
		metaDescription:
			'Spin three reels to recruit heroes, place them on roads and high ground, and hold off machines in 40 offline stages. Reel odds are shown in the game.',
		kicker: 'Build a defense from whoever the reels send',
		title: 'Titanstride: Core Defense',
		lead: 'The reels decide who shows up. You decide where they stand. Hold the symbol you like, spin the others again, then split your heroes between the road and the high ground to protect the city core.',
		quickFacts: [
			'Free, opt-in ads and purchases',
			'40 stages, eight bosses',
			'12 heroes, five to start',
			'Plays offline',
			'English and Korean',
			'Android only'
		],
		installCtaTitle: 'Take your first spin',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Google Play Everyone 10+',
		sections: [
			{
				kind: 'prose',
				id: 'reels',
				title: 'What one spin gives you',
				paragraphs: [
					'Two matching heroes on the middle row arrive as one two-star hero, and three arrive as a three-star. If all three differ, you choose one of them at one star. Prime counts as any hero, and each Scrap symbol refunds two energy.',
					'A spin costs 10 energy at first and rises by 2 during the battle until it stops at 30. Holding one reel and respinning the others costs half. A single spin with no hold gives a three-star hero 3.95% of the time and a two-star 38.40% of the time. The same table is on the reel odds screen where you pick your squad.'
				],
				media: [
					shot(
						'01-reels',
						'Two Kestrels on the reels, with one reel held for a seven-energy respin',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'roles',
				title: 'Each role has its place',
				items: [
					{
						title: 'Bulwarks on the road',
						body: 'They stand in the way. At one, two, and three stars they hold back two, three, and four enemies, and they deal 20% more damage to fast ones.'
					},
					{
						title: 'Piercers on high ground',
						body: 'They shoot whichever enemy in range is closest to the core, and they are strong against giants. Cells that overlook a bend in the road suit them well.'
					},
					{
						title: 'Support on high ground',
						body: 'Their shots chain through up to three enemies, which makes them good against crowds of basic machines. Lumen and Iris also repair heroes around them.'
					},
					{
						title: 'Stack to gain stars',
						body: 'Drop a hero on a copy with the same stars to gain one star and a full heal. Attack rises to 1.8 times at two stars and 3.2 times at three.'
					}
				],
				media: [
					shot(
						'02-merge',
						'A one-star Flint being merged into a two-star on the moss-covered canal map',
						true
					),
					shot(
						'03-boss',
						'Storm Crown warning that it will strike high ground, with the cell ringed in red',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: 'How to keep all three stars',
				items: [
					{
						title: 'One giant costs you a star',
						body: 'The core has 20 durability and three stars need 18 left. Basic and fast enemies take 1, giants 3, and bosses 10, so a single giant slipping through is already too much.'
					},
					{
						title: 'Pull heroes off red cells',
						body: 'Bosses mark their target 1.2 seconds before they hit. Recall the hero standing there and the blow lands on nothing. You also get back five energy for each star.'
					},
					{
						title: 'Keep the tray clear',
						body: 'Only two recruited heroes can wait in the tray. When both spaces are full the reels lock, so place someone now and merge later.'
					},
					{
						title: 'A stopped Bulwark comes back',
						body: 'At zero health a Bulwark leaves the road open for ten seconds, then stands up with half its health. A second one right behind covers the gap.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'expedition',
				title: 'An expedition through four regions',
				items: [
					{
						title: 'Campaign',
						body: 'Copper Desert, Moss Conduit, Glass Foundry, and Storm Spine have ten stages each, with bosses on the fifth and tenth. Each boss you beat brings a new hero, up to Moss at 4-5.'
					},
					{
						title: 'Daily challenge',
						body: 'Opens after 1-10. Everyone gets the same reels on the same date, so a second attempt is about better placement rather than better luck.'
					},
					{
						title: 'Endless defense',
						body: 'Opens in each region once you clear its tenth stage. Enemy health climbs every wave, and every fifth wave pays alloy.'
					},
					{
						title: 'A new rule every Monday',
						body: 'The daily challenge and endless defense follow a weekly rule. One week you start with 40 energy, another week one high cell is sealed.'
					}
				],
				media: [
					shot('05-map', 'Expedition map of the Glass Foundry with 12 stars collected', true),
					shot(
						'04-hero',
						'Hero screen for Brass with its level, 40% shield skill, and next upgrade cost',
						true
					),
					shot('06-result', 'Three-star result on 3-5 with Brass joining as a new hero', true)
				]
			},
			{
				kind: 'prose',
				id: 'titanstride',
				title: 'How it relates to Titanstride',
				paragraphs: [
					'Rivet, Kestrel, Lumen, and the other heroes come from Titanstride, and so do the machine bosses. That game is a shooter in which you drag a squad left and right through number gates. This one is about picking a position and holding it.',
					'Progress and purchases do not carry over between the two apps, and you need no story knowledge for either. Choose Titanstride for quick hands, or Core Defense for careful placement.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, shop, and saves',
				bullets: [
					'Every ad is a rewarded one you choose, and none appear before you clear 1-5. They continue a lost battle with 10 core durability restored, double the reward for replayed stages, or deliver alloy once a day.',
					'The shop sells heroes, alloy packs, a starter pack, and ad-free rewards. All six heroes on sale can also be earned in the campaign.',
					'Reels run only on energy that fills during battle. Energy and respins are never sold, and no paid item has random contents.',
					'One-time purchases, meaning heroes and ad-free rewards, can be restored. Alloy and stage progress stay on the device and may be lost if you uninstall.',
					'Usage analytics and crash reports are on by default. You can turn them off in Settings. The game is intended for players aged 13 and older.'
				]
			}
		],
		faq: [
			{
				q: 'Can bad reels lose me the battle?',
				a: 'Even three different symbols let you pick a hero, and collecting copies to merge is a steady way to higher stars. Holding one reel for a respin also makes a match more likely.'
			},
			{
				q: 'What works without internet?',
				a: 'The campaign, the daily challenge, endless defense, and hero upgrades. You need a connection only for ads and the shop.'
			},
			{
				q: 'Do new heroes start at level one?',
				a: 'No. They join at the level of the lowest hero in your current squad of five, so you can use them right away.'
			},
			{
				q: 'Is there an iPhone version?',
				a: 'Not at the moment. The game is available on Google Play only.'
			},
			{
				q: 'Can I reduce shaking and flashing?',
				a: 'Yes. Settings has a switch for screen shake and another for flashing, and the reduced motion option applies both together.'
			}
		],
		support: landingSupport.en
	}
};
