import { landingSupport, type AppLandingSet } from '$lib/products/landing';
const shot = (locale: 'en' | 'ko', n: number, alt: string) => ({
	src: `/products/planet-merge/shots/${locale}-${n}.webp`,
	alt,
	width: 540,
	height: 960
});
const common = {
	applicationCategory: 'GameApplication',
	operatingSystem: 'Android, iOS',
	contentRating: '4+'
};
export const moonToSunLanding: AppLandingSet = {
	defaultLocale: 'en',
	ko: {
		...common,
		metaTitle: '달에서 태양까지 - 중력으로 길을 그리는 행성 합치기 퍼즐',
		metaDescription:
			'목성 옆에 달을 놓으면 어디로 떨어질까요? 휘어지는 금빛 점선을 따라 같은 천체를 합치고, 한 수로 여섯 번의 합체에 도전하세요.',
		kicker: '출시 예정',
		title: '달에서 태양까지',
		lead: '목성 옆에 달을 놓으면 달이 목성 쪽으로 살짝 끌려갑니다. 손가락을 옮기며 금빛 점선을 따라가 보세요. 끝의 작은 원이 같은 천체에 닿을 때 손을 떼면 두 천체가 하나로 합쳐집니다.',
		quickFacts: ['한 번 구매', '광고와 앱 내 결제 없음', '오프라인 플레이'],
		sections: [
			{
				kind: 'prose',
				id: 'aim',
				title: '한 수로 몇 번까지 합칠 수 있을까요?',
				paragraphs: [
					'지구만큼 크거나 더 큰 천체는 작은 천체를 끌어당깁니다. 한 수 퍼즐 24번에서는 금성을 지구로 바꾼 뒤 오른쪽 벽 근처를 조준해 보세요. 맞는 자리를 찾으면 여섯 번 연달아 합쳐져 블랙홀이 생깁니다.'
				],
				media: [
					shot('ko', 1, '큰 행성 옆으로 휘는 금빛 점선과 첫 접촉 위치'),
					shot('ko', 2, '한 수 퍼즐 24번에서 지구를 조준한 장면')
				]
			},
			{
				kind: 'prose',
				id: 'daily',
				title: '같은 순서로 주어지는 60번의 기회',
				paragraphs: [
					'데일리 60은 같은 날 도전하는 모든 사람에게 같은 순서로 천체를 줍니다. 오랫동안 점수를 쌓고 싶다면 클래식을 고르세요. 두 태양을 만나게 하는 것이 마지막 도전입니다.'
				],
				media: [shot('ko', 3, '데일리 60에서 작은 천체가 떨어질 위치를 살피는 장면')]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '한 번 구매하면 무엇이 포함되나요?',
				bullets: [
					'클래식, 한 수 퍼즐, 데일리 60을 모두 이용할 수 있습니다. 광고도 추가 결제도 없습니다.'
				]
			}
		],
		installCtaTitle: 'Android와 iOS에서 출시 예정',
		faq: [
			{
				q: '점선 끝의 원은 무엇을 가리키나요?',
				a: '천체가 처음 부딪힐 위치를 보여 줍니다. 부딪힌 뒤에는 다른 천체와 함께 굴러갈 수 있어요.'
			},
			{
				q: '세 모드를 따로 구매해야 하나요?',
				a: '한 번 구매하면 세 가지 모드를 모두 플레이할 수 있습니다. 광고나 추가 결제가 없습니다.'
			},
			{
				q: '로그인이 필요한가요?',
				a: '계정 없이도 플레이할 수 있습니다. 순위와 업적은 기기의 게임 서비스에 연결할 때 이용할 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		...common,
		metaTitle: 'Moon to Sun - A planet merging puzzle with gravity',
		metaDescription:
			'Drop a moon beside Jupiter and watch its path bend. Use the golden dots to line up a merge and set off a chain of six in a single drop.',
		kicker: 'Coming soon',
		title: 'Moon to Sun',
		lead: 'Drop a moon beside Jupiter and watch it drift toward the larger planet. Slide your finger to bend the line of golden dots. When the little circle at the end touches a matching body, let go to merge the pair.',
		quickFacts: ['One purchase', 'No ads or in-app purchases', 'Play offline'],
		sections: [
			{
				kind: 'prose',
				id: 'aim',
				title: 'How many merges can you make with one drop?',
				paragraphs: [
					'Earth and larger bodies pull smaller ones toward them. In One drop puzzle 24, swap Venus for Earth and aim near the right wall. Find the sweet spot to set off six merges and form a black hole.'
				],
				media: [
					shot('en', 1, 'The golden dots bend near a large planet and show the first contact.'),
					shot('en', 2, 'Aiming Earth in One drop puzzle 24.')
				]
			},
			{
				kind: 'prose',
				id: 'daily',
				title: 'Sixty drops in the same order for everyone',
				paragraphs: [
					'Daily 60 gives everyone the same sequence for the day. For a longer high-score run, choose Classic and see if you can bring two suns together.'
				],
				media: [shot('en', 3, 'Aiming a small body on the Daily 60 board')]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'What does one purchase include?',
				bullets: ['Classic, One drop and Daily 60 are included. No ads or extra payments.']
			}
		],
		installCtaTitle: 'Coming to Android and iOS',
		faq: [
			{
				q: 'What does the circle at the end of the dots mean?',
				a: 'It marks the first contact. The body can still roll after it lands.'
			},
			{
				q: 'Do I buy the modes separately?',
				a: 'One purchase includes all three modes. There are no ads or in-app purchases.'
			},
			{
				q: 'Do I need an account?',
				a: 'You can play offline without an account. Connect to your platform’s game service for rankings and achievements.'
			}
		],
		support: landingSupport.en
	}
};
