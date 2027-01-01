import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/cosmic-slime/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const cosmicSlimeLanding: AppLandingSet = {
	ko: {
		metaTitle: '우주 먹보 슬라임 - 먼지부터 우주까지 먹는 슬라임 키우기',
		metaDescription:
			'몸무게로 설비를 사고, 몸무게로 다음 무대를 여는 슬라임 키우기 게임입니다. 임계 분열에서 남는 것, 특별 식단 6종의 조건, 처음에 막히는 지점을 숫자와 함께 설명합니다.',
		kicker: '몸무게가 곧 돈인 키우기 게임',
		title: '우주 먹보 슬라임',
		lead: '연구실 책상에서 먼지 뭉치를 먹던 슬라임이 도시와 행성을 지나 우주까지 삼킵니다. 따로 모으는 돈이 없고, 먹어서 불린 몸무게를 그대로 내고 설비를 삽니다. 그래서 더 살지, 참고 몸집을 키울지를 계속 정하게 됩니다.',
		quickFacts: [
			'유료, 가격은 스토어에서 확인',
			'광고와 추가 결제 없음',
			'오프라인 전용',
			'세로 화면, 한 손가락 조작',
			'엔딩까지 약 3시간',
			'한국어 포함 9개 언어'
		],
		installCtaTitle: '슬라임에게 첫 먹이 주기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 전체이용가, App Store 4+',
		sections: [
			{
				kind: 'prose',
				id: 'weight',
				title: '설비를 사면 몸이 가벼워집니다',
				paragraphs: [
					'무대는 연구실 책상, 주방과 정원, 마을과 도시, 지구와 대기권, 태양계, 은하와 성운, 우주 끝자락까지 일곱 곳입니다. 두 번째 무대는 1 kg, 세 번째는 450 kg, 네 번째는 350 t에서 열립니다. 기준은 지금까지 먹은 총량이 아니라 한 번에 들고 있던 최대 몸무게입니다.',
					'예를 들어 900 g일 때 200 g짜리 꼬마 분신을 사면 몸무게가 700 g으로 줄어 1 kg에서 멀어집니다. 대신 분신이 계속 먹어 주니 조금 뒤에는 더 빨리 도착합니다. 한번 열린 무대는 설비를 사서 가벼워져도 닫히지 않습니다.',
					'무대마다 먹이가 네 가지씩 있고, 무게가 늘어나는 순서대로 나타납니다. 마지막 먹이의 이름은 우주 그 자체입니다.'
				],
				media: [
					shot('01-desk', '연구실 책상 위의 초록 슬라임과 몸무게 63 g, 아래쪽의 설비 구매 목록'),
					shot('02-town', '마을과 도시 무대에서 3.52 t이 된 슬라임과 주변에 늘어선 설비')
				]
			},
			{
				kind: 'feature-list',
				id: 'feeding',
				title: '먹는 방법 네 가지',
				items: [
					{
						title: '두드리기와 누르고 있기',
						body: '화면을 누르고 있으면 처음에는 1초에 3.5번 먹습니다. 진공 흡입 돌연변이를 올리면 단계마다 1초에 1.5번씩 늘어납니다.'
					},
					{
						title: '폭식 게이지',
						body: '스물네 입을 채우면 8초 동안 피버가 켜져 탭은 2.6배, 설비는 1.6배로 먹습니다. 손을 놓고 있으면 게이지가 1초에 1.5칸씩 줄어드니 띄엄띄엄 누르기보다 한 번에 몰아서 채우는 쪽이 낫습니다.'
					},
					{
						title: '황금 간식',
						body: '1분이 조금 안 되는 간격으로 지나갑니다. 잡으면 설비가 20초 동안 만드는 양을 한입에 얻고 폭식 게이지도 45% 찹니다.'
					},
					{
						title: '설비 여덟 가지',
						body: '끈적 촉수부터 빅뱅 솥까지 무대가 넓어질 때마다 새로 열립니다. 같은 설비가 10, 25, 50, 100, 150, 200개가 될 때마다 그 설비의 생산이 1.16배로 뜁니다.'
					}
				],
				media: [
					shot('03-fever-mutations', '태양계 무대에서 30콤보 피버가 켜진 모습과 돌연변이 강화 목록')
				]
			},
			{
				kind: 'prose',
				id: 'big-pop',
				title: '임계 분열을 하면 무엇이 남나요',
				paragraphs: [
					'지금까지 먹은 양이 모두 더해 400 kg을 넘으면 분열할 수 있습니다. 몸무게, 무대, 설비, 돌연변이는 처음으로 돌아가고 원시 핵, 영구 진화, 도감, 별은 남습니다. 400 kg에서 바로 분열하면 받는 원시 핵 두 개로는 모든 먹기를 1.23배로 만드는 원시 식욕이나 초반 설비를 25% 싸게 만드는 고속 소화 유전자를 고를 수 있습니다.',
					'핵의 수는 게임을 시작한 뒤 먹은 총량으로 정하고, 이미 받은 만큼 뺍니다. 일찍 분열해도 받을 핵이 줄지는 않는다는 뜻입니다. 추가 진화가 없을 때 총 세 개를 받으려면 약 1.4 t, 네 개는 약 14 t, 다섯 개는 약 85 t을 먹어야 합니다. 갈수록 간격이 크게 벌어지므로 다음 핵이 멀다 싶으면 먼저 터뜨리고 강해져서 돌아오세요.'
				],
				media: [
					shot(
						'04-big-pop-diets',
						'은하와 성운 무대의 분열 화면에 나온 특별 식단과 목표 단계, 성공 보상'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'diets',
				title: '특별 식단은 규칙 하나를 지키는 도전입니다',
				items: [
					{
						title: '촉수만',
						body: '4단계에 가 본 뒤 열립니다. 설비를 끈적 촉수만 사면서 3단계에 도착해야 합니다.'
					},
					{
						title: '손대지 않기',
						body: '4단계에 가 본 뒤 열리고 목표도 4단계입니다. 탭과 자동 탭, 황금 간식이 모두 멈추므로 설비만으로 커야 합니다.'
					},
					{
						title: '돌연변이 금지',
						body: '5단계에 가 본 뒤 열립니다. 돌연변이를 하나도 사지 않고 4단계까지 갑니다.'
					},
					{
						title: '피버 금지',
						body: '6단계에 가 본 뒤 열리고 목표도 6단계입니다. 폭식 게이지가 아예 차지 않습니다.'
					},
					{
						title: '소식',
						body: '7단계에 가 본 뒤 열리고 목표도 7단계입니다. 모든 생산이 9%로 줄어든 채 진행합니다.'
					},
					{
						title: '빈속',
						body: '7단계에 가 본 뒤 열립니다. 모아 둔 핵과 영구 진화의 효과 없이 4단계까지 가야 합니다.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'sticking-points',
				title: '처음에 막히기 쉬운 곳',
				items: [
					{
						title: '다음 무대 바로 앞',
						body: '목표 무게의 90%쯤 왔다면 설비를 더 사지 말고 잠시 모으세요. 계속 사면 몸무게가 오르내리기만 합니다.'
					},
					{
						title: '설비를 고르게 사는 습관',
						body: '촉수가 8개라면 다른 설비를 하나 더 사기 전에 두 개를 보태 10개를 채워 보세요. 10개째에 그 설비 전체의 생산이 오릅니다.'
					},
					{
						title: '쓸 곳을 모르는 소화 정수',
						body: '소화 정수는 두 번째 무대부터 쌓이고 뒤쪽 돌연변이를 살 때 몸무게와 함께 냅니다. 분열하면 사라지니 터뜨리기 전에 살 수 있는 돌연변이가 있는지 살펴보세요.'
					},
					{
						title: '별을 놓친 먹이',
						body: '먹이마다 170입, 950입, 2,900입을 먹으면 별이 하나씩 붙습니다. 서두르지 않아도 됩니다. 엔딩을 보면 지난 무대를 골라 다시 찾아갈 수 있습니다.'
					}
				],
				media: [shot('05-food-dex', '우주 끝자락 무대의 도감에 표시된 먹이 27종과 별 46개')]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '구매, 저장, 개인정보',
				bullets: [
					'유료 게임이며 가격은 스토어에서 확인할 수 있습니다. 게임 안에서 따로 파는 상품은 없습니다.',
					'배너나 보상형을 포함해 어떤 광고도 나오지 않습니다.',
					'Android판은 인터넷 권한 없이 만들어 비행기 모드에서도 똑같이 진행됩니다.',
					'계정을 만들지 않고, 먹은 기록과 도감은 기기 안에만 저장합니다. 다른 기기로 옮기는 기능은 없습니다.',
					'플레이 통계를 모으는 기능도 넣지 않았습니다.'
				]
			}
		],
		faq: [
			{
				q: '게임을 꺼 두어도 슬라임이 자라나요?',
				a: '조금 자랍니다. 꺼 둔 동안에는 설비가 평소의 25%로 먹고, 한 번에 최대 1시간까지만 계산합니다. 1시간을 꽉 채우면 켜 두었을 때 15분쯤 먹은 양이 됩니다.'
			},
			{
				q: '계속 두드리지 않으면 진행이 안 되나요?',
				a: '설비만으로도 커집니다. 다만 두드리면 피버가 켜져 더 빠르고, 나중에는 자동 폭식 본능이라는 영구 진화가 1초에 2.5번씩 대신 눌러 줍니다.'
			},
			{
				q: '특별 식단에 실패하면 잃는 것이 있나요?',
				a: '실패해서 잃는 것은 없습니다. 시간 제한이 없고, 중간에 그만두면 제한만 풀린 채 하던 판을 이어 갑니다. 다만 식단은 분열하면서 시작하므로 그때까지의 몸무게와 설비는 처음으로 돌아갑니다. 성공하면 모든 생산이 1.17배가 되고 새 슬라임 색을 고를 수 있습니다.'
			},
			{
				q: '심고, 키워라!나 모든 것을 감염시켜라와는 어떻게 다른가요?',
				a: '두 게임은 몇 초 동안 모은 힘을 한 번에 쓰는 짧은 판을 되풀이합니다. 이 게임은 판이 끊기지 않고 슬라임 한 마리가 계속 커지며, 분열로 스스로 처음부터 다시 시작할 때를 정합니다.'
			},
			{
				q: '어떤 언어로 할 수 있나요?',
				a: '한국어, English, 日本語, 简体中文, 繁體中文, Deutsch, Français, Español, Português (Brasil) 가운데 설정에서 고릅니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Cosmic Slime - an idle slime game where weight is money',
		metaDescription:
			'Feed a slime from dust to the universe. See how weight pays for gear, what a Big Pop keeps, how the six special diets work, and where new players get stuck.',
		kicker: 'An incremental game about being hungry',
		title: 'Cosmic Slime',
		lead: 'A slime that starts on dust bunnies ends up eating cities, planets, and then everything else. There is no separate currency. You pay for gear with the weight you have just gained, so every purchase makes the slime smaller for a while.',
		quickFacts: [
			'Paid game, see the store for the price',
			'No ads or in-app purchases',
			'Fully offline',
			'Portrait, one finger',
			'About 3 hours to the ending',
			'English and 8 more languages'
		],
		installCtaTitle: 'Give the slime its first bite',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone on Google Play, 4+ on the App Store',
		sections: [
			{
				kind: 'prose',
				id: 'weight',
				title: 'Buying gear makes you lighter',
				paragraphs: [
					'There are seven worlds: Lab Desk, Kitchen & Garden, Town & City, Earth & Sky, Solar System, Galaxy & Nebula, and Edge of Cosmos. The second opens at 1 kg, the third at 450 kg, and the fourth at 350 t. What counts is the most you have held at one time in this run, not the total you have eaten.',
					'Say you weigh 900 g and buy Mini Blobs for 200 g. You drop to 700 g and the 1 kg mark moves away, but the blobs keep eating and soon carry you past it. A world that has opened stays open, however light you get.',
					'Each world has four foods, which turn up in order of weight. The last one on the list is called The Universe.'
				],
				media: [
					shot(
						'01-desk',
						'A green slime at 62 g on the lab desk above a list of gear to buy',
						true
					),
					shot(
						'02-town',
						'The slime at 3.52 t in Town & City with its gear standing around it',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'feeding',
				title: 'Four ways to eat',
				items: [
					{
						title: 'Tap or hold',
						body: 'Holding a finger down takes 3.5 bites a second at first. Each level of the Vacuum Slurp mutation adds another 1.5.'
					},
					{
						title: 'The Feast gauge',
						body: 'Twenty-four bites set off an 8-second Fever, with taps worth 2.6 times as much and gear 1.6 times. The gauge leaks 1.5 bites a second while you rest, so fill it in one burst.'
					},
					{
						title: 'Golden treats',
						body: 'One drifts past a little more often than once a minute. Catch it for about 20 seconds of gear output and 45% of a Feast gauge.'
					},
					{
						title: 'Eight kinds of gear',
						body: 'From the Sticky Tentacle to the Big Bang Pot, new gear arrives as the worlds get larger. Owning 10, 25, 50, 100, 150, and 200 of the same kind raises its output by 1.16 times each time.'
					}
				],
				media: [
					shot(
						'03-fever-mutations',
						'A 30-combo Fever in the Solar System with the mutation upgrades listed below',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'big-pop',
				title: 'What you keep after a Big Pop',
				paragraphs: [
					'Once you have eaten 400 kg in total, you can pop. Your weight, world, gear, and mutations start over. Primal Core, permanent evolutions, the Food Dex, and its stars stay. A first pop at 400 kg pays two Core, enough for either Primal Appetite, which makes everything you eat count 1.23 times, or Fast Digest Gene, which takes 25% off early gear.',
					'Core is worked out from everything you have eaten since you began, minus what you have already been paid, so popping early never costs you Core. Without bonus evolutions, a lifetime total of three Core takes about 1.4 t, four takes about 14 t, and five takes about 85 t. The gaps grow quickly. If the next Core looks far off, pop and come back stronger.'
				],
				media: [
					shot(
						'04-big-pop-diets',
						'The pop tab in Galaxy & Nebula showing two special diets with their goals and rewards',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'diets',
				title: 'Six special diets, one strict rule each',
				items: [
					{
						title: 'Tentacles Only',
						body: 'Opens once you have seen world 4. Reach world 3 with no gear except Sticky Tentacles.'
					},
					{
						title: 'Hands-Off',
						body: 'Opens at world 4 and ends at world 4. Taps, auto taps, and golden treats all stop, so gear has to do the work.'
					},
					{
						title: 'No Mutations',
						body: 'Opens at world 5. Get to world 4 without buying a single mutation.'
					},
					{
						title: 'No Fever',
						body: 'Opens at world 6 and ends at world 6. The Feast gauge never fills.'
					},
					{
						title: 'Small Bites',
						body: 'Opens at world 7 and ends at world 7, with all output cut to 9%.'
					},
					{
						title: 'Empty Core',
						body: 'Opens at world 7. Your Core and permanent evolutions stop working until you reach world 4.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'sticking-points',
				title: 'Where new players get stuck',
				items: [
					{
						title: 'Just short of the next world',
						body: 'At around 90% of the target, stop shopping and let the weight build. If you keep buying, it only bounces up and down.'
					},
					{
						title: 'Spreading gear too evenly',
						body: 'With eight tentacles, buy two more before trying something else. The tenth lifts the output of all of them.'
					},
					{
						title: 'Unspent Digestive Essence',
						body: 'Essence starts to collect in the second world and pays for later mutations alongside weight. A Big Pop wipes it, so check the Mutate tab before you burst.'
					},
					{
						title: 'Foods with missing stars',
						body: 'A food earns stars at 170, 950, and 2,900 bites. There is no rush, because the ending lets you go back to any earlier world.'
					}
				],
				media: [
					shot(
						'05-food-dex',
						'The Food Dex at the Edge of Cosmos with 27 of 28 foods and 46 of 84 stars',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Price, saves, and privacy',
				bullets: [
					'This is a paid game and the store shows the current price. Nothing else is sold inside it.',
					'It shows no ads of any kind, including rewarded ones.',
					'The Android version is built without internet permission and plays the same in airplane mode.',
					'There is no account. Your slime and Dex are saved only on the device and cannot be moved to another one.',
					'The game has no code that collects play statistics.'
				]
			}
		],
		faq: [
			{
				q: 'Does the slime grow while the game is closed?',
				a: 'A little. Gear eats at 25% of its normal rate and only the first hour counts. A full hour away is worth roughly 15 minutes of play.'
			},
			{
				q: 'Do I have to keep tapping?',
				a: 'No, gear alone will get you there. Tapping is faster because it sets off Fevers, and a later evolution called Auto Chomp adds 2.5 taps a second for you.'
			},
			{
				q: 'What do I lose if I give up on a special diet?',
				a: 'Nothing. Diets have no time limit, and quitting only lifts the rule while the run carries on. Starting one does trigger a Big Pop, though, so your weight and gear reset at that point. Finishing one multiplies all output by 1.17 and adds a slime color.'
			},
			{
				q: 'How is it different from Plant & Grow! and Infect Everything?',
				a: 'Those two are made of short runs in which you gather power for a few seconds and spend it all at once. Here a single slime keeps growing without a break, and you choose when to burst and begin again.'
			},
			{
				q: 'Can I change the game language?',
				a: 'Yes. English, 한국어, 日本語, 简体中文, 繁體中文, Deutsch, Français, Español, and Português (Brasil) are all in the settings menu.'
			}
		],
		support: landingSupport.en
	}
};
