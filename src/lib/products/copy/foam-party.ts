import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/foam-party/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 오물별 세차 순서와 별 기준은 1.3.18의 packages/product-core에서 옮겼다.
 * 스토어 등록 화면은 한국어판도 영어 화면이며, 거품 폭탄 값이 바뀌기 전에 찍었다.
 */
export const foamPartyLanding: AppLandingSet = {
	ko: {
		metaTitle: '버블 버블 거품 세차 - 오물마다 순서가 다른 세차 게임',
		metaDescription:
			'바람, 고압수, 비누, 스펀지로 차를 씻는 세차 게임입니다. 오물 8종을 지우는 순서와 별 3개를 받는 시간과 콤보 기준, 코인을 먼저 쓸 곳을 정리했습니다.',
		kicker: '도구 네 가지로 하는 손 세차',
		title: '버블 버블 거품 세차',
		lead: '더러운 차가 들어오면 얼룩에 맞는 도구를 골라 문질러 씻는 게임입니다. 낙엽은 바람으로, 기름때는 비누부터 시작해야 하고, 순서가 맞으면 콤보가 이어져 별과 코인이 늘어납니다.',
		quickFacts: [
			'무료, 인앱결제 없음',
			'전면광고와 선택형 보상 광고',
			'차량 5종, 오물 8종',
			'오프라인 플레이 가능',
			'한국어 / English'
		],
		installCtaTitle: '첫 손님의 차를 씻어 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'feature-list',
				id: 'dirt-order',
				title: '얼룩마다 통하는 순서가 있습니다',
				items: [
					{
						title: '낙엽과 먼지',
						body: '낙엽은 바람으로 차 밖까지 날려야 없어집니다. 먼지는 바람과 고압수 둘 다 통하지만 비누를 뿌리면 실수로 칩니다.'
					},
					{
						title: '흙탕물',
						body: '고압수나 비누로 먼저 적신 뒤 스펀지로 닦습니다. 마른 흙을 스펀지로 바로 문지르거나 바람을 쏘면 거의 지워지지 않고 실수로 남습니다.'
					},
					{
						title: '오일, 벌레, 새똥',
						body: '셋 다 비누가 먼저입니다. 거품이 얼룩을 불린 다음에는 스펀지로 닦아도 되고 고압수로 헹궈도 됩니다.'
					},
					{
						title: '도로 때와 나무 수액',
						body: '도로 때는 물이나 비누로 모래를 걷어 낸 뒤 스펀지로 마무리합니다. 5단계부터 나오는 나무 수액에는 물이 듣지 않으니 비누로 충분히 불려서 닦으세요.'
					}
				],
				media: [
					shot(
						'02-wash',
						'주황색 시티카에 고압수를 뿌리는 장면. 아래에 바람, 고압수, 비누, 스펀지 버튼이 영어로 적혀 있다'
					),
					shot('04-guide', '네 가지 도구의 쓰임을 알려 주는 세차 가이드. 글자는 영어로 나온다')
				]
			},
			{
				kind: 'prose',
				id: 'three-stars',
				title: '별 3개를 받으려면',
				paragraphs: [
					'차의 98.5%가 깨끗해지면 세차가 끝나고, 끝내기만 해도 별 하나는 받습니다. 첫 단계에서는 140초 안에 마치면 별 둘이고, 75초 안에 마치면서 콤보를 4번 이상 이으면 별 셋입니다. 단계가 오르면 얼룩이 늘고 질겨지는 만큼 시간도 늘어나서, 10단계의 별 셋 기준은 127초와 콤보 7번입니다.',
					'콤보는 얼룩을 하나 지우고 2.5초 안에 다음 얼룩을 지우면 이어집니다. 도구를 바꾸느라 시간을 흘리지 않도록 같은 도구로 지울 수 있는 얼룩을 몰아서 처리하는 편이 좋습니다. 비누가 필요한 얼룩에 거품을 한꺼번에 뿌려 두고 스펀지로 연달아 닦는 식입니다.',
					'90% 넘게 닦았는데 남은 얼룩이 안 보이면 3초만 손을 멈춰 보세요. 덜 지워진 자리가 표시됩니다.'
				],
				media: [
					shot(
						'03-result',
						'시티 1단계를 24초에 끝내고 별 셋과 최고 콤보 5번, 60코인을 받은 영어 결과 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'coins',
				title: '코인을 모으고 쓰는 곳',
				items: [
					{
						title: '도구 강화',
						body: '도구마다 힘과 범위를 세 단계씩 키웁니다. 첫 단계 값은 스펀지가 가장 싸서 힘 70코인, 범위 60코인이고, 고압수가 가장 비싸서 힘 110코인, 범위 80코인입니다.'
					},
					{
						title: '부스터',
						body: '거품 폭탄은 80코인으로 차 전체에 비누를 입히고 얼룩도 조금 깎습니다. 60코인짜리 고압수 부스트는 10초 동안 물줄기를 1.5배로 키웁니다.'
					},
					{
						title: '실수 없는 세차',
						body: '틀린 도구를 한 번도 쓰지 않으면 별 개수에 따라 10코인에서 20코인을 더 받습니다. 다섯 단계마다 처음 깰 때 주는 보너스도 따로 있습니다.'
					},
					{
						title: '꾸미기',
						body: '도구 스킨과 민트, 코랄, 바이올렛 차체 색, FOAM이나 GLOW 같은 번호판을 삽니다. 모두 겉모습만 바꿉니다.'
					}
				],
				media: [
					shot(
						'01-title',
						'벌레 자국 12개를 닦으면 50코인을 주는 일일 미션과 세차 시작, 강화, 스킨 버튼이 있는 영어 첫 화면'
					)
				]
			},
			{
				kind: 'prose',
				id: 'customers',
				title: '차와 손님',
				paragraphs: [
					'시티, 스포츠, 트럭, 밴, 오프로더가 차례로 들어옵니다. 시티에는 먼지와 낙엽과 새똥이, 스포츠에는 오일이, 트럭에는 흙탕물이 많이 묻어 옵니다. 얼룩은 첫 단계 20개에서 시작해 11단계부터 40개로 고정됩니다.',
					'손님의 기분이 바닥나도 세차는 실패하지 않습니다. 기분이 좋을 때 주는 팁을 못 받을 뿐이라, 급하지 않다면 천천히 닦아도 됩니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고, 코인, 저장',
				bullets: [
					'무료 게임이며 코인이나 스킨을 현금으로 팔지 않습니다.',
					'전면광고는 결과 화면에서 다음 차나 다시 세차를 누를 때 세 번에 한 번꼴로 나옵니다. 차를 씻는 도중에는 광고가 끼어들지 않고 배너도 없습니다.',
					'보상 광고는 두 가지입니다. 결과 화면의 코인을 두 배로 받거나, 세차 중에 거품 폭탄을 공짜로 받습니다. 공짜 거품 폭탄은 한 단계에 세 번까지입니다.',
					'깬 단계와 최고 기록, 코인, 산 스킨은 이 기기에만 남습니다. 다른 기기로 옮기는 기능은 없습니다.',
					'단계 진행과 도구 사용 같은 이용 기록을 Firebase Analytics로 모아 난이도를 손보는 데 씁니다.'
				]
			}
		],
		faq: [
			{
				q: 'Google Play에서 찾으니 이름이 조금 다릅니다. 같은 게임인가요?',
				a: '같은 게임입니다. Google Play에는 "버블버블 거품 세차", App Store에는 "버블 버블 거품 세차"로 띄어쓰기만 다르게 올라가 있습니다.'
			},
			{
				q: '화면이 영어인데 한국어로도 할 수 있나요?',
				a: '네. 이 페이지에는 스토어에 올라간 영어 화면을 실었고, 게임은 한국어로도 할 수 있습니다.'
			},
			{
				q: '이미 깬 차를 다시 씻어도 코인을 주나요?',
				a: '절반을 줍니다. 전보다 별을 더 받았다면 새로 얻은 별에 해당하는 몫은 깎지 않습니다. 단계 선택 화면에 단계별 최고 기록이 남아서 기록을 줄이는 재미로 다시 해도 됩니다.'
			},
			{
				q: '날마다 할 일이 있나요?',
				a: '하루에 미션 세 개가 나오고 하나에 50코인에서 100코인을 줍니다. 사흘, 이레, 열나흘 연속으로 게임을 켜면 미션마다 받는 코인이 더 늘어납니다.'
			},
			{
				q: '화면 흔들림이나 진동이 불편하면 끌 수 있나요?',
				a: '네. 음악, 효과음, 진동을 따로 끄고 모션 줄이기와 글자 크기도 설정에서 바꿀 수 있습니다.'
			},
			{
				q: '사진에는 거품 폭탄이 40코인인데 게임에서는 왜 80코인인가요?',
				a: '스토어 화면을 찍은 뒤에 값이 바뀌었습니다. 지금 버전의 값은 80코인이 맞습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Bubble Bubble Foam Party - a car wash game about order',
		metaDescription:
			'Wash cars with air, water, soap, and a sponge. Learn which tool each of the 8 kinds of dirt needs first, and the time and combo that earn three stars.',
		kicker: 'A hand car wash with four tools',
		title: 'Bubble Bubble Foam Party',
		lead: 'A dirty car rolls in and you pick the right tool for every mark on it. Leaves need air, oil needs soap first, and getting the order right keeps your combo going for more stars and coins.',
		quickFacts: [
			'Free, no in-app purchases',
			'Ads between washes, others by choice',
			'5 cars, 8 kinds of dirt',
			'Playable offline',
			'English / 한국어'
		],
		installCtaTitle: 'Wash your first car',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'feature-list',
				id: 'dirt-order',
				title: 'Every stain has an order that works',
				items: [
					{
						title: 'Leaves and dust',
						body: 'Blow leaves all the way off the car with Air. Dust gives way to Air or Jet, but putting soap on it counts as a mistake.'
					},
					{
						title: 'Mud',
						body: 'Wet it with Jet or Soap, then scrub with the Sponge. Scrubbing dry mud or blowing air at it barely works and goes down as a mistake.'
					},
					{
						title: 'Oil, bugs, and droppings',
						body: 'All three want soap first. After the foam has loosened them, either scrub or rinse.'
					},
					{
						title: 'Road grime and tree sap',
						body: 'Rinse or soap the grit off road grime before you finish it with the Sponge. Sap shows up from level 5 and ignores water completely, so give it plenty of soap and then scrub.'
					}
				],
				media: [
					shot(
						'02-wash',
						'Jet water hitting an orange city car at 35% clean, with Air, Jet, Soap, and Sponge along the bottom',
						true
					),
					shot(
						'04-guide',
						'The in-game Wash Guide explaining what each of the four tools does',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'three-stars',
				title: 'How to earn three stars',
				paragraphs: [
					'A wash ends when the car is 98.5% clean, and finishing is always worth one star. On level 1, finishing within 140 seconds earns two. For three you need 75 seconds or less and a combo of at least 4. Later levels have more and tougher dirt, so the limits stretch with them: level 10 asks for 127 seconds and a combo of 7.',
					'Your combo continues if the next mark comes off within 2.5 seconds. Switching tools eats that time, so deal with everything one tool can handle before you change. Soaping all the stubborn marks in one pass and then scrubbing them in a row works well.',
					'Over 90% clean and unable to find the last spot? Stop for three seconds and the game points out what is left.'
				],
				media: [
					shot(
						'03-result',
						'All Clean result for City 01: three stars in 24 seconds, best combo 5, and 60 coins',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'coins',
				title: 'Where coins come from and where they go',
				items: [
					{
						title: 'Tool upgrades',
						body: 'Power and reach each have three steps per tool. The Sponge is the cheapest to start, at 70 coins for power and 60 for reach. The Jet costs the most, at 110 and 80.'
					},
					{
						title: 'Boosters',
						body: 'A Foam Bomb costs 80 coins, soaps the whole car, and wears the dirt down a little. Jet Boost costs 60 and makes the water 1.5 times bigger and stronger for ten seconds.'
					},
					{
						title: 'Clean technique',
						body: 'Finish without using a wrong tool and you get 10 to 20 extra coins, depending on your stars. Every fifth level also pays a bonus the first time you clear it.'
					},
					{
						title: 'Looks',
						body: 'Buy tool skins, coral, mint, or violet paint, and plates that say things like FOAM or GLOW. They change how things look and nothing else.'
					}
				],
				media: [
					shot(
						'01-title',
						'Title screen with a daily mission to wipe 12 bug marks for 50 coins, plus Start Wash, Upgrades, and Skins',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'customers',
				title: 'The cars and their owners',
				paragraphs: [
					'City, Sports, Truck, Van, and Off-roader take turns in the bay. City cars tend to arrive with dust, leaves, and droppings, sports cars with oil, and trucks caked in mud. You start with 20 marks per car and the number stops growing at 40 from level 11.',
					'A customer who runs out of patience does not end the wash. You only miss the tip they leave when they are happy, so there is no harm in taking your time.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, coins, and your save',
				bullets: [
					'The game is free, and neither coins nor skins are sold for real money.',
					'A full-screen ad plays about once every three times you leave the result screen with Next Car or Rewash. Nothing interrupts a wash in progress, and there are no banners.',
					'There are two reward ads. One doubles the coins on the result screen and the other gives you a free Foam Bomb mid-wash, up to three times per level.',
					'Cleared levels, best times, coins, and skins stay on this device. There is no way to move them to another one.',
					'We use Firebase Analytics to record things like level progress and tool use, which helps us tune the difficulty.'
				]
			}
		],
		faq: [
			{
				q: 'Google Play shows a game called Foam Party. Is that this one?',
				a: 'Yes. It is listed as Foam Party on Google Play and as Bubble Bubble Foam Party on the App Store.'
			},
			{
				q: 'Do I earn coins for washing a car again?',
				a: 'Half the usual amount, except that any star you had not earned before pays in full. The level list keeps your best time for each car if you want to beat it.'
			},
			{
				q: 'Is there something new each day?',
				a: 'Three missions a day, worth 50 to 100 coins each. Playing 3, 7, and 14 days in a row raises what each mission pays.'
			},
			{
				q: 'Can I turn off vibration or reduce motion?',
				a: 'Yes. Music, sound effects, and haptics have their own switches, and you can also turn on reduced motion or change the text size.'
			},
			{
				q: 'The picture says a Foam Bomb costs 40 coins. Why am I paying 80?',
				a: 'The store pictures were taken before the price changed. In the current version it costs 80 coins.'
			}
		],
		support: landingSupport.en
	}
};
