import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/bakehand/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const bakehandLanding: AppLandingSet = {
	ko: {
		metaTitle: '베이크핸드 - 디저트 콤보와 파티시에 카드 게임',
		metaDescription:
			'재료 카드를 묶어 디저트 콤보를 굽고 파티시에를 고용해 점수를 키우는 카드 게임입니다. 콤보표와 점수 계산법, 주문 대비, 등급과 레시피북을 여는 조건을 정리했습니다.',
		kicker: '풍미와 윤기로 계산하는 제과점 카드 게임',
		title: '베이크핸드: 디저트 카드 게임',
		lead: '딸기, 블루베리, 말차, 레몬 재료 카드로 콤보를 만들어 그날의 목표 점수를 채웁니다. 어떤 파티시에를 어느 자리에 세우느냐에 따라 같은 디저트의 점수가 몇 배씩 달라집니다.',
		quickFacts: [
			'한 번 구매하는 유료 게임',
			'광고와 인앱 구매 없음',
			'시식 3일과 정식 코스 10일',
			'콤보 11가지, 파티시에 60종',
			'한국어 포함 9개 언어'
		],
		installCtaTitle: '오늘 첫 오븐을 데워 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'score',
				title: '점수는 풍미와 윤기를 곱한 값입니다',
				paragraphs: [
					'콤보마다 기본 풍미와 윤기가 정해져 있습니다. 여기에 채점에 들어간 재료의 숫자를 풍미에 더하고, 윤기를 곱하면 한 판의 점수가 됩니다. 예를 들어 같은 숫자 석 장으로 만드는 트리플 휘핑은 풍미 52에 윤기 6입니다. 재료 숫자가 더해져 풍미가 87이 되면 522점입니다.',
					'그래서 풍미만 쌓거나 윤기만 올리면 금방 한계가 옵니다. 풍미가 이미 높다면 윤기 1이, 윤기가 높다면 재료 숫자 하나가 더 크게 작용합니다. 굽기 전에 예상 점수가 나오므로 카드를 바꿔 끼우며 비교할 수 있습니다.'
				],
				media: [
					shot(
						'01-bake',
						'3일차 목표 340을 앞두고 풍미 87과 윤기 6을 곱한 522점짜리 트리플 휘핑을 고른 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'combos',
				title: '자주 쓰게 되는 콤보',
				items: [
					{
						title: '사색 어소트, 22와 4',
						body: '네 가지 맛을 한 장씩 모읍니다. 숫자를 맞출 필요가 없어 손패가 나쁠 때 꺼내기 쉽습니다.'
					},
					{
						title: '단일 맛 세트, 34와 4',
						body: '같은 맛 넉 장입니다. 한 가지 맛만 남기고 손질하면 만들기 쉽고, 특정 맛을 키우는 파티시에와 잘 맞습니다.'
					},
					{
						title: '4단 케이크, 42와 5',
						body: '숫자가 이어지는 넉 장입니다. 재료는 맛마다 1부터 12까지 한 장씩이라 가운데 숫자를 쥐고 있어야 양쪽으로 잇기 좋습니다.'
					},
					{
						title: '트리플 휘핑, 52와 6',
						body: '같은 숫자 석 장이면 됩니다. 넉 장을 잇는 4단 케이크보다 기본 풍미와 윤기가 높고 카드도 한 장 덜 씁니다.'
					},
					{
						title: '그랑 콰르텟, 140과 12',
						body: '같은 숫자 넉 장으로 만드는 가장 높은 콤보입니다. 재료 48장에 숫자마다 넉 장뿐이라 한 장이라도 먼저 쓰거나 버리면 그날은 만들 수 없습니다.'
					}
				],
				media: [
					shot(
						'05-festival',
						'디저트 페스티벌을 마치고 총점 28,766과 최고 한 판 3,484를 기록한 완주 화면'
					)
				]
			},
			{
				kind: 'prose',
				id: 'chefs',
				title: '윤기를 곱하는 파티시에는 오른쪽에 둡니다',
				paragraphs: [
					'진열대의 파티시에는 왼쪽부터 차례로 점수에 손을 댑니다. 윤기를 더하는 파티시에가 먼저 일하고 윤기를 두 배로 만드는 파티시에가 나중에 일해야 더한 몫까지 두 배가 됩니다. 수석 아기곰은 맨 오른쪽에 있을 때만 윤기를 두 배로 만드니 그 자리를 맡기세요.',
					'자리는 세 칸으로 시작해 3일과 6일이 지나면 한 칸씩 늘어납니다. 빈자리도 쓸모가 있습니다. 여유 토끼는 비어 있는 자리마다 윤기를 2씩 더해서, 살 돈이 없는 초반에 오히려 힘을 냅니다.',
					'2일차를 마치면 시장이 열립니다. 처음 두 등급에서는 커먼이 코인 4개, 언커먼이 6개, 레어가 8개이고 세 번째 등급부터 1개씩 오릅니다. 되팔면 원래 가격의 절반이 돌아옵니다.'
				],
				media: [
					shot(
						'03-counter',
						'진열대의 파티시에 네 명 아래로 시장에 나온 반죽 누에와 아기 햄스터, 도구 두 개가 보이는 화면'
					),
					shot(
						'04-draft',
						'주문을 완수하고 배달 비둘기, 사색 나비, 불꽃 족제비 중 한 명을 무료로 데려오는 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'orders',
				title: '3일, 6일, 9일에는 까다로운 주문이 옵니다',
				items: [
					{
						title: '미리 보고 준비하기',
						body: '주문일은 목표가 평소보다 25% 높고 조건이 하나 붙습니다. 주문을 마치면 파티시에 세 명 가운데 한 명을 무료로 데려옵니다.'
					},
					{
						title: '미스터리 박스',
						body: '손패에 석 장이 뒤집혀 들어옵니다. 덮인 재료가 콤보에 들어가면 숫자를 두 배로 쳐주니, 굽는 자리가 남으면 함께 넣어 보세요.'
					},
					{
						title: '미니 타르트 기준',
						body: '한 번에 석 장까지만 굽습니다. 대신 모든 콤보의 윤기가 3씩 올라가므로 트리플 휘핑이나 3단 레이어를 노리면 됩니다.'
					},
					{
						title: '원재료 직화 주문',
						body: '손질을 할 수 없지만 손패가 열 장으로 늘어납니다. 버리면서 맞추는 대신 손에 든 카드로 여러 번 굽는 날입니다.'
					},
					{
						title: '정 안 맞으면 도장',
						body: '예약 취소 도장이라는 도구를 쓰면 그날 주문의 제약만 사라집니다. 조건에 약한 구성이라면 주문일 전에 한 개 챙겨 두세요.'
					}
				],
				media: [
					shot(
						'02-order',
						'6일차 주문에서 뒤집힌 카드 석 장과 함께 264점짜리 사색 어소트를 고른 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-shift',
				title: '처음 영업하는 날의 요령',
				items: [
					{
						title: '열기 8을 나눠 쓰기',
						body: '굽기는 열기 2, 손질은 1을 씁니다. 네 번 구우면 끝이지만, 굽기 한 번을 손질 두 번으로 바꾸면 나머지 세 번을 더 좋은 콤보로 구울 수 있습니다.'
					},
					{
						title: '목표를 넘기면 그날은 끝',
						body: '목표를 채우는 순간 하루가 끝나고 남은 열기 2마다 코인이 하나 생깁니다. 큰 콤보로 일찍 끝낼수록 다음 시장에서 여유가 생깁니다.'
					},
					{
						title: '목표가 오르는 속도',
						body: '첫날 목표는 120점이고 5일차는 610점, 10일차 축제는 6,920점입니다. 재료 숫자만으로는 따라갈 수 없으니 늦어도 첫 주문 뒤에는 윤기를 올리는 파티시에가 있어야 합니다.'
					},
					{
						title: '콤보 추천 활용하기',
						body: '설정의 콤보 추천은 지금 손패로 만들 수 있는 조합을 골라 줍니다. 처음부터 켜져 있으니, 콤보표를 외운 뒤에 끄고 스스로 찾아보세요.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'after',
				title: '한 번 완주한 뒤에 남는 것',
				paragraphs: [
					'10일 축제를 끝내면 다음 등급이 열립니다. 골목 카페는 목표가 15% 높고, 호텔 파티세리에서는 5일차에도 주문이 오며, 마스터 아틀리에는 열기가 7로 줄어듭니다.',
					'레시피북은 시작할 때의 재료를 바꿉니다. 10일 영업을 한 번 완주하면 블루베리의 낮은 숫자가 딸기로 바뀐 베리 타르트집을 쓸 수 있고, 한 번 구워 2,000점을 내면 높은 숫자를 뺀 라이트 파운드집이 열립니다. 파티시에를 30종 고용하면 도구 두 개를 들고 코인 없이 시작하는 새벽 반죽실을 얻습니다.',
					'오늘의 메뉴는 날짜마다 카드 순서가 정해진 10일짜리 판입니다. 늘 동네 제과점 등급과 기본 레시피북으로 하므로, 같은 날 다시 도전하면 같은 조건에서 기록을 견줄 수 있습니다.'
				],
				media: [
					shot('06-title', '정식 코스 5일차 이어하기와 오늘의 메뉴 버튼이 있는 제과점 첫 화면')
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '구매, 저장, 통계',
				bullets: [
					'유료 게임입니다. 가격은 Google Play에서 확인하고 한 번만 결제하면 등급과 레시피북까지 모두 할 수 있습니다.',
					'광고와 인앱 구매가 없어 코인은 영업으로만 벌 수 있습니다.',
					'굽거나 손질할 때마다 기기에 자동으로 저장합니다. 서버에 사본이 없어 앱을 지우면 영업 기록도 사라집니다.',
					'회원 가입이 없습니다. 이용 통계와 오류 보고를 Firebase로 보내며, 설정에서 끌 수 있습니다. 광고 식별자는 모으지 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '목표를 못 채우면 어떻게 되나요?',
				a: '그 판은 그날로 끝나고 1일차부터 새로 시작합니다. 열린 등급과 레시피북, 도감은 그대로 남습니다.'
			},
			{
				q: '시식 3일과 정식 코스 중 무엇부터 하나요?',
				a: '시식은 사흘짜리라 2~4분이면 끝나고 규칙을 익히기 좋습니다. 다음 등급을 여는 완주 기록은 10일짜리 정식 코스에서만 쌓입니다.'
			},
			{
				q: '오늘의 메뉴는 몇 시에 바뀌나요?',
				a: '협정 세계시 자정에 바뀝니다. 한국에서는 오전 9시입니다. 최고 기록은 기기에만 남고 온라인 순위표는 없습니다.'
			},
			{
				q: '색만으로 재료를 구분해야 하나요?',
				a: '맛마다 그림과 기호가 다르고, 설정에서 맛 기호를 더 크게 강조할 수 있습니다.'
			},
			{
				q: '인터넷이 없어도 오늘의 메뉴를 할 수 있나요?',
				a: '네. 기기의 날짜로 판을 만들기 때문에 연결이 없어도 됩니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Bakehand - Dessert Combo and Patissier Card Game',
		metaDescription:
			'Bake dessert combos from ingredient cards and hire chefs that multiply them. Combo values, how scoring works, tricky orders and what unlocks next.',
		kicker: 'A bakery card game of Taste times Glow',
		title: 'Bakehand: Dessert Card Game',
		lead: 'Strawberry, blueberry, matcha and lemon cards become combos that have to reach the day’s target. Which chefs you hire, and the order they stand in, can multiply what the same dessert is worth.',
		quickFacts: [
			'Paid game, one purchase',
			'No ads or in-app purchases',
			'3-day taster and 10-day full course',
			'11 combos and 60 chefs',
			'English and 8 more languages'
		],
		installCtaTitle: 'Warm up your first oven today',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'score',
				title: 'A score is Taste multiplied by Glow',
				paragraphs: [
					'Every combo has a base Taste and a base Glow. The numbers on the scoring cards are added to Taste, and the total is multiplied by Glow. Triple Whip, three cards of one number, starts at 52 Taste and 6 Glow. If the cards bring Taste to 87, it scores 522.',
					'Raising only one side soon stalls. With plenty of Taste, one more Glow is worth a lot; with plenty of Glow, a higher card is. The expected score appears before you bake, so you can swap cards and compare.'
				],
				media: [
					shot(
						'01-bake',
						'A Triple Whip selected on day 3, worth 522 from 87 Taste and 6 Glow against a target of 340',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'combos',
				title: 'Combos you will use most',
				items: [
					{
						title: 'Assort Mix, 22 and 4',
						body: 'One card of each flavor. Numbers do not matter, so it rescues a poor hand.'
					},
					{
						title: 'Mono-Flavor Set, 34 and 4',
						body: 'Four cards of one flavor. Trim everything else to get there, and pair it with chefs who favor that flavor.'
					},
					{
						title: 'Four-Tier Cake, 42 and 5',
						body: 'Four numbers in a row. Each flavor has one card of every number from 1 to 12, so middle numbers are the ones to hold: they extend both ways.'
					},
					{
						title: 'Triple Whip, 52 and 6',
						body: 'Three cards of the same number. Its base Taste and Glow beat the Four-Tier Cake, and it uses one card fewer.'
					},
					{
						title: 'Grand Quartet, 140 and 12',
						body: 'All four cards of one number, the top combo. The 48-card pantry has exactly four of each, so baking or trimming one early rules it out for the day.'
					}
				],
				media: [
					shot(
						'05-festival',
						'The dessert festival cleared with a total of 28,766 and a best single bake of 3,484',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'chefs',
				title: 'Put chefs who multiply on the right',
				paragraphs: [
					'Chefs on the counter act from left to right. Let the ones who add Glow go first and the ones who double it go last, and the added part is doubled too. Head Bear Chef doubles Glow only from the far right, so keep that place for it.',
					'You start with three places and gain one after day 3 and another after day 6. Empty ones can be useful: Open-Tray Bunny adds 2 Glow for every open place, which is strongest when you cannot afford anyone else.',
					'The market opens once day 2 is done. In the first two grades common chefs cost 4 coins, uncommon 6 and rare 8; from the third grade each costs 1 more. Selling one returns half the base price.'
				],
				media: [
					shot(
						'03-counter',
						'Four chefs on the counter above a market offering two more chefs and two tools',
						true
					),
					shot('04-draft', 'Choosing one of three chefs for free after completing an order', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'orders',
				title: 'Days 3, 6 and 9 bring awkward orders',
				items: [
					{
						title: 'See it coming',
						body: 'An order day raises the target by 25% and adds one condition. Finish it and you pick one of three chefs for free.'
					},
					{
						title: 'Mystery Box',
						body: 'Three cards arrive face down. Their numbers count double if they end up in the combo, so add one when a bake has room to spare.'
					},
					{
						title: 'Petit Four Rule',
						body: 'You may bake three cards at most, but every combo gains 3 Glow. Aim for Triple Whip or Triple Layer.'
					},
					{
						title: 'No-Trim Roast',
						body: 'Trimming is off and your hand grows to ten. Bake several times with what you hold instead of digging for one perfect combo.'
					},
					{
						title: 'The way out',
						body: 'The Order Stamp tool removes the day’s restriction and nothing else. Keep one if your chefs depend on something an order could forbid.'
					}
				],
				media: [
					shot(
						'02-order',
						'A day 6 order with three face-down cards and an Assort Mix worth 264 selected',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-shift',
				title: 'Tips for your first shift',
				items: [
					{
						title: 'Splitting 8 heat',
						body: 'A bake costs 2 heat and a trim costs 1. Four bakes use it all; trade one bake for two trims and the other three can be much better.'
					},
					{
						title: 'The day ends at the target',
						body: 'Once you reach it the day is over, and every 2 heat left becomes a coin. One big combo early leaves more to spend at the next market.'
					},
					{
						title: 'How fast targets climb',
						body: 'Day 1 asks for 120, day 5 for 610 and the day 10 festival for 6,920. Card numbers alone cannot keep up, so have a chef who raises Glow by the end of the first order.'
					},
					{
						title: 'Lean on combo suggestions',
						body: 'The game suggests combos from the cards you are holding. Suggestions start switched on; turn them off in Settings once you know the table.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'after',
				title: 'What is left after the first full course',
				paragraphs: [
					'Clearing the day 10 festival opens the next grade. Lane Cafe asks for 15% more, Grand Hotel Kitchen adds an order on day 5, and Master Atelier starts each day with 7 heat.',
					'Recipe books change your starting pantry. Finishing one 10-day run unlocks Berry Tartlet, which turns low blueberries into strawberries. A single bake of 2,000 opens Light Sponge, with the high numbers removed. Hire 30 different chefs for Dawn Prep, which starts with two tools and no coins.',
					'The Daily Menu is a 10-day run whose deal is set by the date. It always uses the first grade and the House Recipe, so a second try on the same day is a fair comparison with the first.'
				],
				media: [
					shot(
						'06-title',
						'The bakery title screen with a day 5 full course to continue and a Daily Menu button',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Purchase, saves and statistics',
				bullets: [
					'Bakehand is a paid game, with the price listed on Google Play. One payment covers every grade and recipe book.',
					'There are no ads or in-app purchases, so coins come only from baking.',
					'The game saves to your device after every bake and trim. No copy is kept on a server, so deleting the app deletes your bakery.',
					'There is no sign-up. Usage statistics and error reports go to Firebase and can be turned off in Settings. The advertising ID is not collected.'
				]
			}
		],
		faq: [
			{
				q: 'What happens if I miss a target?',
				a: 'The run ends that day and the next one starts from day 1. Unlocked grades, recipe books and your collection stay.'
			},
			{
				q: 'Which course should I play first?',
				a: 'The taster lasts three days, takes 2 to 4 minutes and teaches the rules. Only clears of the 10-day full course open the next grade.'
			},
			{
				q: 'When does the Daily Menu change?',
				a: 'At midnight UTC. Your best score is kept on the device, and there is no online leaderboard.'
			},
			{
				q: 'Do I have to tell ingredients apart by color?',
				a: 'No. Each flavor has its own picture and symbol, and a setting makes the symbols stand out more.'
			},
			{
				q: 'Can I play the Daily Menu offline?',
				a: 'Yes. The deal is built from the date on your device, so no connection is needed.'
			}
		],
		support: landingSupport.en
	}
};
