import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/malang/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 1173
});

/** 스트레스나 불안을 줄인다는 효과는 쓰지 않는다. 화면은 App Store 등록 화면이다. */
export const malangLanding: AppLandingSet = {
	ko: {
		metaTitle: '말랑 - 누르고 늘리는 말랑이 ASMR 장난감 게임',
		metaDescription:
			'말랑볼, 왁스볼, 팝잇, 해파리 젤리까지 장난감 24종을 누르고 늘리고 튕깁니다. 장난감마다 소리와 진동이 다르고 광고와 회원가입이 없습니다. 오프라인에서도 됩니다.',
		kicker: '휴대폰 속 말랑이 상자',
		title: '말랑: 말랑이 ASMR',
		lead: '이겨야 할 상대도 시간 제한도 없는 장난감 게임입니다. 손가락으로 꾹 누르면 자국이 남고, 쭉 늘였다가 놓으면 출렁이며 돌아옵니다. 장난감마다 재질에 맞는 소리와 진동이 따라옵니다.',
		quickFacts: [
			'무료, 선택 구매',
			'광고 없음',
			'회원가입 없음',
			'오프라인 가능',
			'한국어 / English / 日本語'
		],
		installCtaTitle: '말랑이 만져 보기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'touch',
				title: '같은 손짓에도 다르게 반응합니다',
				paragraphs: [
					'왁스볼은 겉이 와그작 깨지고, 팝잇 원판은 칸을 모두 누르면 뒤집힙니다. 폭신한 식빵을 누르면 움푹 들어간 자리가 천천히 차오르고, 해파리 젤리는 쓰다듬을 때 반짝입니다.',
					'두 손가락으로 주무르거나 벽에 던져 튕기는 것도 됩니다. 이렇게 만지다 보면 장난감마다 숨어 있는 반응 세 가지를 하나씩 찾게 됩니다.'
				],
				media: [
					shot('01-toy', '분홍 말랑볼이 받침 위에 놓인 놀이 화면과 발견 표시'),
					shot('02-pop', '색색의 칸을 누르면 뒤집히는 팝잇 원판')
				]
			},
			{
				kind: 'feature-list',
				id: 'collect',
				title: '만지고, 모으고, 만듭니다',
				items: [
					{
						title: '장난감 상자',
						body: '놀면서 쌓인 코인으로 장난감을 엽니다. 상자에 든 24종은 모두 코인만으로 열 수 있습니다.'
					},
					{
						title: '오늘의 선물',
						body: '하루에 한 번 우편함으로 코인이 옵니다. 바로 받지 않아도 세 개까지 쌓여 있습니다.'
					},
					{
						title: '꾸미기',
						body: '색을 바꾸고 반짝이, 별, 비즈를 속에 넣거나 겉에 왁스를 입힙니다.'
					},
					{
						title: '말랑 공방',
						body: '장난감 여섯 종을 모으면 열립니다. 모양과 촉감, 껍질, 얼굴을 골라 이름을 붙이고 선반에 올려 둡니다.'
					}
				],
				media: [
					shot('03-toybox', '열린 장난감과 코인으로 열 장난감이 나란히 있는 장난감 상자'),
					shot('04-decorate', '색과 속재료, 왁스를 고르는 꾸미기 화면'),
					shot('05-workshop', '열두 가지 모양 가운데 하나를 골라 이름을 짓는 말랑 공방')
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '구매와 개인정보',
				bullets: [
					'게임은 무료이고 광고가 하나도 없습니다.',
					'반짝 컬렉션은 한 번만 사는 선택 상품입니다. 반짝이는 장난감 6종과 특별 속재료 3종을 쓰고, 공방 선반을 제한 없이 늘립니다. 구독이나 무작위 상품은 아닙니다.',
					'처음 실행할 때 태어난 해를 묻고 어린이인지 일반인지만 기기에 남깁니다. 어린이로 구분되면 플레이 통계를 보내지 않고, 구매 전에 어른용 확인 문제를 냅니다.',
					'그 밖의 이용자는 익명 플레이 통계를 설정에서 끌 수 있습니다.',
					'모은 장난감과 코인은 기기에만 저장되어 다른 기기로 옮겨지지 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '정말 광고가 없나요?',
				a: '없습니다. 배너, 전면, 보상형 광고를 모두 넣지 않았습니다. 수익은 선택 상품인 반짝 컬렉션에서만 납니다.'
			},
			{
				q: '소리 없이도 즐길 수 있나요?',
				a: '네. 효과음, 음악, 진동을 따로 끄고 켤 수 있습니다. 움직임 줄이기와 큰 글자도 설정에 있습니다.'
			},
			{
				q: '반짝 컬렉션을 사지 않으면 못 여는 장난감이 있나요?',
				a: '반짝이는 장난감 6종은 구매해야 열립니다. 장난감 상자의 24종과 공방, 매일 선물은 사지 않아도 모두 이용합니다.'
			},
			{
				q: '휴대폰을 바꾸면 구매한 것은 어떻게 되나요?',
				a: '같은 스토어 계정으로 로그인하면 반짝 컬렉션을 복원할 수 있습니다. 코인과 모은 장난감은 옮겨지지 않습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Squish Nook - ad-free squishy ASMR toys to press and stretch',
		metaDescription:
			'Press, stretch, and flick 24 squishy toys, from wax balls to pop-its and jellyfish jelly. Each has its own sound and vibration. No ads, no sign-up, and it works offline.',
		kicker: 'A toy box for your thumbs',
		title: 'Squish Nook: ASMR Toys',
		lead: 'There is no opponent and no timer here, only toys. Press one and it dents. Pull it and it wobbles back into shape. The sound and vibration change with whatever the toy is made of.',
		quickFacts: [
			'Free, optional purchases',
			'No ads',
			'No sign-up',
			'Works offline',
			'English / Korean / Japanese'
		],
		installCtaTitle: 'Give it a squish',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'touch',
				title: 'The same touch, a different answer',
				paragraphs: [
					'The wax ball cracks. The pop-it disc flips over once every bubble is down. A dent in the fluffy toast fills back slowly, and the jellyfish glows when you stroke it.',
					'Knead with two fingers or throw a toy at the wall. Keep playing and you will come across the three hidden reactions in each one.'
				],
				media: [
					shot(
						'01-toy',
						'A pink squishy ball on a stand with a counter for hidden reactions',
						true
					),
					shot('02-pop', 'A pop-it disc with colored bubbles that flips when all are pressed', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'collect',
				title: 'Play, collect, make',
				items: [
					{
						title: 'Toy Box',
						body: 'Playing earns coins and coins open toys. All 24 toys in the box can be opened this way.'
					},
					{
						title: 'Daily gift',
						body: 'Coins arrive in your mailbox once a day. Up to three gifts wait for you if you skip a day or two.'
					},
					{
						title: 'Customize',
						body: 'Change the color, add glitter, stars, or beads inside, or coat the outside with wax.'
					},
					{
						title: 'Squish Nook Maker',
						body: 'Collect six toys to open it. Choose a shape, feel, shell, and face, then name your squishy and put it on the shelf.'
					}
				],
				media: [
					shot('03-toybox', 'Toy Box with opened toys next to toys that cost coins', true),
					shot('04-decorate', 'Customize screen with colors, fillings, and a wax coat', true),
					shot('05-workshop', 'Maker screen with twelve shapes and a name field', true)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Purchases and privacy',
				bullets: [
					'The game is free and has no ads of any kind.',
					'The Sparkle Collection is an optional one-time purchase. It adds six sparkling toys, three special fillings, and unlimited shelf space. It is not a subscription and nothing in it is random.',
					'On first launch the game asks for a birth year and keeps only an age group, child or general, on the device. Children send no play statistics and see a grown-up check before buying.',
					'Everyone else can switch off anonymous play statistics in Settings.',
					'Toys and coins are saved only on the device and do not move to another one.'
				]
			}
		],
		faq: [
			{
				q: 'Are there really no ads?',
				a: 'None. No banners, no full-screen ads, and no reward videos. The optional Sparkle Collection is the only thing for sale.'
			},
			{
				q: 'Can I play with the sound off?',
				a: 'Yes. Effects, music, and vibration each have their own switch, and Settings also has reduced motion and larger text.'
			},
			{
				q: 'Which toys need a purchase?',
				a: 'Only the six sparkling ones. The 24 toys in the box, the maker, and daily gifts are included for free.'
			},
			{
				q: 'What carries over to a new phone?',
				a: 'The Sparkle Collection can be restored with the same store account. Coins and collected toys cannot.'
			}
		],
		support: landingSupport.en
	}
};
