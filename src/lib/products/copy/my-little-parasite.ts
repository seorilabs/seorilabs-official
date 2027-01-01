import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/my-little-parasite/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const myLittleParasiteLanding: AppLandingSet = {
	ko: {
		metaTitle: 'My Little Parasite - 일주일을 함께 사는 픽셀 친구 돌보기',
		metaDescription:
			'화면 틈에 사는 픽셀 생물과 현실 시간으로 5~7일을 보내는 돌보기 게임입니다. 여덟 가지 교감 방법, 성장 시간표, 반짝이 모으는 법, 작별과 재회가 이루어지는 방식을 안내합니다.',
		kicker: '5일에서 7일, 그리고 다시 만남',
		title: 'My Little Parasite',
		lead: '화면 틈에서 움직이는 작은 점을 건드리면 친구 하나가 기어 나옵니다. 이 친구는 현실 시간으로 5일에서 7일을 머물다 더 넓은 세상으로 떠납니다. 배고파 죽거나 병드는 일은 없고, 떠난 뒤에도 도감에서 다시 부를 수 있습니다.',
		quickFacts: [
			'무료, 인앱결제 없음',
			'둥지 화면에 배너 광고 하나',
			'한 친구와 현실 시간 5~7일',
			'며칠 쉬어도 불이익 없음',
			'회원가입 없음, 오프라인 가능',
			'한국어 / English'
		],
		installCtaTitle: '틈 속의 친구 만나기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		pixelArt: true,
		sections: [
			{
				kind: 'feature-list',
				id: 'timeline',
				title: '만남부터 작별까지의 시간표',
				items: [
					{
						title: '첫 24시간',
						body: '몸집이 작은 시기입니다. 이름을 지어 주지 않으면 게임이 고른 이름으로 불리고, 도구의 이름 메뉴에서 언제든 바꿀 수 있습니다.'
					},
					{
						title: '하루가 지난 뒤',
						body: '몸집이 커지고 가장 긴 시기가 이어집니다. 함께 지내는 시간은 친구마다 다르며 태어날 때 120시간에서 168시간 사이로 정해집니다.'
					},
					{
						title: '마지막 12시간',
						body: '고치처럼 조용해지고 쓰다듬기나 먹이 주기를 할 수 없습니다. 그날 하고 싶은 일이 있다면 이 시간이 오기 전에 해 두세요.'
					},
					{
						title: '작별',
						body: '틈이 열리고 떠나는 장면이 나옵니다. 그 시간에 게임을 켜지 않았다면 다음에 돌아왔을 때 작별 인사를 합니다.'
					}
				],
				media: [
					shot(
						'01-first-touch',
						'등불이 켜진 둥지에서 고사리 모양 친구를 처음 쓰다듬어 반짝이 5개를 받는 장면'
					),
					shot(
						'02-farewell',
						'다 자란 친구가 떠날 준비를 하고 아래에 추억 간직하기 버튼이 나온 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'eight-ways',
				title: '여덟 가지 교감과 손짓',
				items: [
					{
						title: '쓰다듬기, 빗질, 재우기',
						body: '모두 몸 위를 문지르는 동작입니다. 재울 때는 아주 천천히 쓸어야 잠이 듭니다. 너무 빠르게 쓰다듬으면 간지럼을 타는데, 예민한 친구일수록 느린 손길에도 반응합니다.'
					},
					{
						title: '먹이',
						body: '이끼 롤, 달 부스러기, 꿀 방울 등 16가지를 골라 친구 가까이에 놓습니다. 개수가 줄지 않아 마음껏 줄 수 있습니다.'
					},
					{
						title: '장난감과 따라오기',
						body: '말랑 공이나 리본 같은 장난감 8가지를 손가락으로 끌면 쫓아옵니다. 따라오기는 장난감 없이 손가락만 천천히 움직입니다.'
					},
					{
						title: '숨바꼭질',
						body: '친구가 사라지면 둥지 오른쪽 아래를 살펴보세요. 작은 눈 두 개가 보입니다. 그 자리를 누르면 찾은 것입니다.'
					},
					{
						title: '리듬',
						body: '화면을 세 번 두드리면 그 간격을 기억했다가 따라 합니다. 빠르게도 느리게도 두드려 보세요.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'getting-to-know',
				title: '좋아하는 것은 타고나지만 바뀔 수도 있습니다',
				paragraphs: [
					'생김새는 리본형, 등불형, 달팽이형, 고사리형 등 16가지 몸에 색과 더듬이, 무늬가 섞여 정해집니다. 호기심, 사교성, 활발함, 예민함은 0에서 100 사이이며 사교성이 높으면 손가락에 더 가까이 붙고 활발하면 더 빨리 움직입니다.',
					'좋아하는 먹이와 장난감도 하나씩 있습니다. 맞는 것을 주면 기분 좋게 꼬물거리고, 다른 것을 주면 놀란 몸짓을 합니다. 그런데 같은 것을 세 번 이상, 다른 것보다 자주 주면 그것을 새로 좋아하게 됩니다. 마음에 둔 먹이가 있다면 계속 건네 보세요.',
					'같은 교감을 1번째, 3번째, 7번째, 14번째, 28번째 할 때마다 짧은 추억 장면이 하나씩 열립니다. 여덟 가지 교감에 다섯 장면씩, 한 친구에게 볼 수 있는 추억은 모두 40개입니다.'
				],
				media: [
					shot('03-album', '도감에 남은 친구의 세 시기 모습과 좋아하는 것, 성격 수치, 추억 목록')
				]
			},
			{
				kind: 'prose',
				id: 'sparkles',
				title: '반짝이는 하루에 50개까지 모입니다',
				paragraphs: [
					'그날 처음 둥지를 열면 10개, 교감마다 그날 첫 번째에 5개씩 받습니다. 여덟 가지를 한 번씩 하면 하루치 50개가 모두 모이고 그 뒤로는 더 쌓이지 않으니 오래 붙잡고 있을 필요가 없습니다. 작별할 때는 100개를 받습니다. 하루가 바뀌는 시각은 세계 표준시 자정이라 한국에서는 오전 9시입니다.',
					'반짝이로는 둥지 장식 24가지를 삽니다. 값은 25개, 75개, 150개 세 가지이고 한 번 산 장식은 계속 남습니다. 둥지에는 여섯 자리가 있어서 골라 놓거나 보관할 수 있습니다. 호박빛 틈, 이끼 구석, 저녁 유리 테마 세 가지는 처음부터 무료로 바꿔 쓸 수 있습니다.'
				]
			},
			{
				kind: 'prose',
				id: 'reunion',
				title: '떠난 친구를 다시 부르면',
				paragraphs: [
					'도감에서 친구를 골라 둥지로 초대하면 지금 키우는 친구 옆에 나란히 앉습니다. 쓰다듬고 먹이를 주는 것도 그대로 됩니다. 다만 놀러 온 친구는 더 자라지 않고, 이때 한 교감은 기록이나 반짝이에 더해지지 않습니다.',
					'도감에서는 그 친구와 연 추억 장면과 작별 장면을 다시 볼 수도 있습니다. 새 친구는 앞서 만난 친구와 겉모습이 겹치지 않게 태어납니다.'
				],
				media: [
					shot(
						'04-reunion',
						'초대받은 고사리 모양 친구와 몸을 둥글게 세운 자벌레 모양 친구가 둥지에 함께 있는 모습'
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '배너 광고, 저장, 통계',
				bullets: [
					'무료 게임이며 돈을 내고 사는 꾸미기 상품이 없습니다.',
					'광고는 둥지 화면 맨 아래의 배너 하나입니다. 첫 만남 전, 고치가 된 시간과 작별 장면, 도감과 설정 화면에서는 나오지 않습니다.',
					'광고 SDK가 IP 주소와 기기 정보, 식별자를 처리할 수 있습니다. 필요한 지역에서는 설정의 광고 개인정보 선택을 다시 열 수 있습니다.',
					'둥지와 도감은 이 기기에만 저장됩니다. 앱을 지우거나 휴대폰을 바꾸면 되살릴 수 없으니 주의해 주세요.',
					'플레이 통계 보내기는 처음에 꺼져 있습니다. 직접 켜면 교감과 성장 같은 활동이 Google Analytics로 전송되며, 친구의 이름과 추억은 포함하지 않습니다.',
					'이용 대상은 13세 이상입니다.'
				]
			}
		],
		faq: [
			{
				q: '며칠 동안 못 들어가면 친구가 죽나요?',
				a: '죽지 않습니다. 시간은 그대로 흘러 자라거나 떠날 때가 되지만, 작별 장면은 돌아올 때까지 시작하지 않습니다. 돌보지 못했다고 벌을 받는 일도 없습니다.'
			},
			{
				q: '친구를 더 오래 데리고 있을 방법이 있나요?',
				a: '머무는 시간은 태어날 때 정해져 늘릴 수 없습니다. 떠난 뒤에는 도감에서 횟수 제한 없이 초대할 수 있습니다.'
			},
			{
				q: '홈 화면에서도 볼 수 있나요?',
				a: '네, 작은 크기와 중간 크기의 위젯이 있습니다. 마지막으로 저장된 모습과 상태를 보여 주며, 누르면 게임이 열립니다.'
			},
			{
				q: '제목에 기생충이 들어가는데 징그럽지 않나요?',
				a: '애벌레나 달팽이를 닮은 도트 그림 생물입니다. 사람이나 동물의 몸에 들어가는 장면은 없고, 휴대폰 화면 틈에 둥지를 틀었다는 설정입니다.'
			},
			{
				q: '배터리를 아낄 수 있나요?',
				a: '설정의 절전 모드를 켜면 화면을 1초에 30번만 그립니다. 음악, 효과음, 진동도 각각 끌 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'My Little Parasite - a pixel pet that stays for a week',
		metaDescription:
			'Spend five to seven real days with a pixel creature living in your screen. See how it grows, the eight ways to bond, how sparkles add up, and how reunions work.',
		kicker: 'A week together, then a way back',
		title: 'My Little Parasite',
		lead: 'Touch the speck moving in a crack of your screen and a small creature crawls out. It stays for five to seven real days and then leaves for a wider world. It never starves or falls ill, and once it has gone you can call it back from the album.',
		quickFacts: [
			'Free, no in-app purchases',
			'One banner ad on the nest screen',
			'5 to 7 real days per companion',
			'No penalty for time away',
			'No account, plays offline',
			'English / 한국어'
		],
		installCtaTitle: 'See who lives in the crack',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		pixelArt: true,
		sections: [
			{
				kind: 'feature-list',
				id: 'timeline',
				title: 'From hello to goodbye',
				items: [
					{
						title: 'The first 24 hours',
						body: 'Your companion is still small. It arrives with a name picked by the game, and you can change that whenever you like under Tools.'
					},
					{
						title: 'After a day',
						body: 'It grows larger and settles in for the longest stretch. Each one is born with a set length of stay, somewhere between 120 and 168 hours.'
					},
					{
						title: 'The last 12 hours',
						body: 'It goes quiet, like a cocoon, and cannot be stroked or fed. If you have something left to do together, do it before then.'
					},
					{
						title: 'The farewell',
						body: 'The seam opens and your companion sets off. If you were not there at the time, the scene waits for your next visit.'
					}
				],
				media: [
					shot(
						'01-first-touch',
						'A fern-shaped companion in a lantern-lit nest, earning 5 sparkles for the first touch',
						true
					),
					shot(
						'02-farewell',
						'A grown companion ready to leave, with a Keep this memory button below',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'eight-ways',
				title: 'Eight ways to spend time together',
				items: [
					{
						title: 'Petting, brushing, and sleep',
						body: 'All three are strokes along the body. Bedtime needs a very slow hand. Pet too fast and your companion gets ticklish, and a sensitive one reacts even to gentle strokes.'
					},
					{
						title: 'Food',
						body: 'Pick from 16 snacks such as Moss roll, Moon crumb, and Honey dot, and place one nearby. They never run out.'
					},
					{
						title: 'Toys and following',
						body: 'Drag one of eight toys, like the Soft ball or the Ribbon, and it gives chase. Follow works the same way with only your finger.'
					},
					{
						title: 'Hide and seek',
						body: 'When your companion disappears, look toward the lower right of the nest. Two small eyes give it away. Tap them.'
					},
					{
						title: 'Rhythm',
						body: 'Tap three times and it repeats your timing back to you. Try it fast, then slow.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'getting-to-know',
				title: 'Favorites are inborn, but you can change them',
				paragraphs: [
					'Looks are drawn from 16 body types, among them Ribbon, Lantern, Snail, and Fern, mixed with colors, antennae, and markings. Curiosity, sociability, activity, and sensitivity each run from 0 to 100. A sociable companion keeps closer to your finger, and an active one moves faster.',
					'Each one also has a favorite snack and a favorite toy. Get it right and it wiggles happily. Anything else gets a look of surprise. Keep offering the same thing, though, and once you have given it at least three times and more than anything else, that becomes the new favorite.',
					'The 1st, 3rd, 7th, 14th, and 28th time you repeat the same activity opens a short memory scene. With five scenes for each of the eight activities, one companion can leave you with 40.'
				],
				media: [
					shot(
						'03-album',
						'An album page showing three stages of growth, favorites, personality numbers, and memories',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'sparkles',
				title: 'Fifty sparkles a day, and then you can rest',
				paragraphs: [
					'Opening the nest gives 10 sparkles once a day, and the first time you do each activity gives 5. Do all eight once and you have the full 50. Nothing more can be earned that day, so there is no reason to keep grinding. A farewell adds 100. The day changes at midnight UTC.',
					'Sparkles buy 24 decorations at 25, 75, or 150 each, and they are yours to keep. The nest has six spots to fill, and anything can be moved or put away. Three themes, Amber seam, Moss nook, and Evening glass, are free from the start.'
				]
			},
			{
				kind: 'prose',
				id: 'reunion',
				title: 'When an old friend visits',
				paragraphs: [
					'Choose someone from the album and invite them, and they settle down beside the companion you are raising now. You can pet and feed the guest as before. Guests do not grow, and time spent with them adds no sparkles or records.',
					'The album also replays each memory and the farewell. A new companion never arrives with the same looks as one you have already met.'
				],
				media: [
					shot(
						'04-reunion',
						'A visiting fern-shaped friend next to an inchworm-shaped companion arching its back',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'The banner, your save, and statistics',
				bullets: [
					'The game is free and has no paid decorations.',
					'The only ad is a banner at the bottom of the nest screen. It stays away before the first meeting, during the cocoon hours and the farewell, and in the album and settings.',
					'The ad SDK may process your IP address, device information, and identifiers. Where it applies, you can reopen the ad privacy choices in Settings.',
					'The nest and album are saved on this device only. Deleting the app or changing phones loses them for good.',
					'Play statistics are off until you turn them on. If you do, activities such as bonding and growth go to Google Analytics, without names or memories.',
					'The game is intended for players aged 13 and over.'
				]
			}
		],
		faq: [
			{
				q: 'Will it die if I stay away for a few days?',
				a: 'No. Time keeps passing, so it may grow or become ready to leave, but the farewell does not begin until you are back. You are never punished for a missed day.'
			},
			{
				q: 'Can I make a companion stay longer?',
				a: 'No, its stay is fixed when it is born. After it leaves, you can invite it back from the album as often as you want.'
			},
			{
				q: 'Is there a home screen widget?',
				a: 'Yes, in a small and a medium size. It shows how your companion looked when the game last saved, and tapping it opens the game.'
			},
			{
				q: 'The title says parasite. Is it gross?',
				a: 'Not really. These are pixel creatures that look like caterpillars and snails. Nobody is infected, and the only thing they live in is a crack in your phone screen.'
			},
			{
				q: 'Does it have a battery saving option?',
				a: 'Power saving in the settings limits the game to 30 frames a second. Music, sound effects, and vibration can each be switched off as well.'
			}
		],
		support: landingSupport.en
	}
};
