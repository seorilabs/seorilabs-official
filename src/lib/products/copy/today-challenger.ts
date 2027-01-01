import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/today-challenger/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 두 마켓의 공개 버전이 다르다(Android 1.1.6, iOS 1.1.5). 전투 규칙은 같고 광고와 통계만 달라서
 * 정책 항목은 버전을 나눠 적는다. 등록 화면은 영어판도 한국어라 영어 alt에 밝힌다.
 */
export const todayChallengerLanding: AppLandingSet = {
	ko: {
		metaTitle: '오늘도 도전자 - 자동 격투와 여섯 능력 배분 게임',
		metaDescription:
			'싸움은 저절로 벌어지고 플레이어는 여섯 능력에 포인트를 나누는 자동 격투 게임입니다. 하루 열 번째 상대는 사연이 이어지는 라이벌입니다. 배분은 무료로 되돌릴 수 있고 져도 성장이 깎이지 않습니다.',
		kicker: '보고 고치는 자동 격투 게임',
		title: '오늘도 도전자',
		lead: '평범한 도전자가 거리를 걷다가 별난 상대를 만나 싸웁니다. 주먹을 직접 휘두르지는 않습니다. 싸우는 모습을 보고 무엇이 모자랐는지 짚어 능력을 다시 나누는 것이 플레이어의 몫입니다.',
		quickFacts: [
			'무료, 앱 내 구매 없음',
			'능력 재배분 무료',
			'일반 상대 60명, 라이벌 40명',
			'앱을 끄면 진행도 멈춤',
			'한국어 / English'
		],
		installCtaTitle: '오늘의 첫 상대 만나기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 전체이용가, App Store 12+',
		sections: [
			{
				kind: 'prose',
				id: 'day',
				title: '하루는 열 번의 싸움입니다',
				paragraphs: [
					'걷다가 상대를 만나고, 몇 마디 주고받은 뒤 싸움이 시작됩니다. 한 판은 길어야 60초이고 그때까지 쓰러뜨리지 못하면 진 것으로 칩니다. 이기면 레벨과 성장 포인트가 하나씩 오릅니다.',
					'하루의 첫 상대는 조금 약하게, 아홉 번째 상대는 두 배 가까이 세게 나옵니다. 열 번째에는 라이벌이 기다립니다. 다음 날이 되면 주택가, 시장, 항구, 공사장처럼 다른 거리로 옮겨 가고 그곳의 상대 여섯 명을 만납니다.'
				],
				media: [
					shot(
						'01-park-standoff',
						'분수가 있는 공원에서 도전자와 벤치 예약자가 주먹을 들고 마주 선 3일째 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'symptoms',
				title: '진 이유로 고르는 다음 포인트',
				items: [
					{
						title: '헛주먹이 많다면 기교',
						body: '기교는 명중률과 급소 타격, 연속 공격과 잡기를 함께 올립니다. 공격력을 아무리 올려도 맞히지 못하면 소용이 없습니다.'
					},
					{
						title: '뒤로 갈수록 느려진다면 지구력',
						body: '기력이 바닥나면 도전자가 지쳐서 주춤합니다. 지구력은 기력의 최대치와 회복 속도를 늘리고 기술에 드는 기력을 줄입니다.'
					},
					{
						title: '체력이 먼저 떨어지면 맷집',
						body: '쓰러질 때까지 견디는 피해가 늘고 밀려나거나 넘어지는 일이 줄어듭니다. 막고 피하고 받아치는 횟수를 늘리고 싶다면 방어를 올리세요.'
					},
					{
						title: '시간이 모자라면 공격력과 속도',
						body: '버티기는 하는데 60초 안에 끝내지 못할 때는 두 능력을 살펴봅니다. 공격력은 한 방의 피해를, 속도는 때리기 전후의 빈틈을 바꿉니다.'
					}
				],
				media: [
					shot(
						'02-allocate-points',
						'공격력, 속도, 기교, 방어 옆에 빼기와 더하기 단추가 있는 능력 올리기 창'
					)
				]
			},
			{
				kind: 'prose',
				id: 'power-number',
				title: '싸움실력이 높은데 왜 질까요',
				paragraphs: [
					'화면 위의 싸움실력은 쓴 포인트를 더해 만든 참고 숫자입니다. 포인트 하나에 12점이 오르고, 여섯 능력에 모두 투자하면 가장 낮은 능력만큼 점수가 더 붙습니다. 그래서 고르게 나누면 숫자는 커지지만 지금 만난 상대에게 꼭 맞는 배분이라는 뜻은 아닙니다.',
					'배분을 바꾸기 전에 비교를 눌러 보세요. 같은 훈련 상대와 여덟 번 겨룬 평균으로 초당 피해와 버티는 시간을 계산해 바꾸기 전과 나란히 보여 줍니다. 마음에 드는 배분은 세 개까지 저장해 두고 상대에 따라 꺼내 쓸 수 있습니다.'
				],
				media: [
					shot(
						'03-compare-build',
						'능력 올리기 창 아래쪽의 육각형 그래프와 초당 피해 3.48, 버티는 시간 16.5초 표시'
					)
				]
			},
			{
				kind: 'prose',
				id: 'rivals',
				title: '라이벌은 처음 만난 날에 멈춰 있습니다',
				paragraphs: [
					'라이벌은 모두 40명이고 저마다 다섯 편의 이야기가 있습니다. 이겨야 다음 편으로 넘어갑니다. 진 라이벌의 세기는 처음 만났을 때 그대로 기록되므로, 그동안 포인트를 모은 뒤 이야기 화면에서 재도전을 예약하면 훨씬 수월합니다.',
					'일반 상대에게 계속 지면 다음 상대가 조금씩 약하게 나옵니다. 두 번 연달아 질 때마다 레벨과 포인트도 하나씩 오르기 때문에 한자리에 오래 묶이지 않습니다. 다만 라이벌의 세기는 낮아지지 않습니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '스토어마다 다른 광고와 통계',
				bullets: [
					'두 스토어 모두 무료이며 앱 내 구매 상품은 없습니다.',
					'iPhone 버전에는 진 싸움을 체력 65%로 이어 가거나 포인트 2개를 받는 보상형 광고가 있고, 누를 때만 재생됩니다.',
					'iPhone 버전의 전면 광고는 두 번째 실행부터, 라이벌을 이긴 결과 창을 닫은 뒤에 나올 수 있습니다.',
					'Google Play에는 광고가 포함된 앱으로 표시되어 있지만, 지금 받을 수 있는 Android 버전에서는 광고가 나오지 않습니다.',
					'Android 버전은 처음에 이용 통계를 보낼지 묻습니다. 허용했을 때만 앱 실행과 이용 시간을 모으며 설정에서 언제든 바꿀 수 있습니다. iPhone 버전은 이용 통계를 모으지 않습니다.',
					'레벨과 배분, 라이벌 기록은 사용하는 기기에 저장됩니다. 계정 연결과 온라인 백업은 아직 없습니다.'
				]
			}
		],
		faq: [
			{
				q: '켜 두기만 해도 강해지나요?',
				a: '화면을 켜 두면 싸움이 이어지고 이긴 만큼 포인트가 쌓입니다. 하지만 포인트는 직접 나눠야 힘이 되고, 앱을 벗어난 동안에는 아무 일도 일어나지 않습니다.'
			},
			{
				q: '배분을 잘못하면 처음부터 다시 해야 하나요?',
				a: '아닙니다. 전부 회수를 누르면 쓴 포인트를 모두 돌려받습니다. 비용도 횟수 제한도 없고, 바꾼 배분은 다음 싸움부터 적용됩니다.'
			},
			{
				q: '포인트를 하나씩 눌러야 하나요?',
				a: '한 번에 1, 10, 100개 단위로 넣고 뺄 수 있습니다.'
			},
			{
				q: '번쩍임이나 흔들림이 불편하면 끌 수 있나요?',
				a: '설정에서 타격 번쩍임, 화면 흔들림, 진동, 효과음을 각각 끌 수 있습니다. 큰 글자도 같은 곳에 있습니다.'
			},
			{
				q: '휴대전화를 바꾸면 기록을 옮길 수 있나요?',
				a: '지금은 옮길 방법이 없습니다. 기록이 기기에만 있으니 쓰던 기기에서 앱을 지우지 마세요.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Today Challenger - auto fighter with six stats to tune',
		metaDescription:
			'An auto-battling street fighter where you tune six stats between bouts. Every tenth fight is a rival with a story, respecs are free and losing costs no growth.',
		kicker: 'Watch the fight, fix the build',
		title: 'Today Challenger',
		lead: 'An ordinary challenger strolls down the street and gets into fights with very odd people. You never throw the punches yourself. Your job is to watch, work out what went wrong and move the points around before the next one.',
		quickFacts: [
			'Free, no in-app purchases',
			'Free respec at any time',
			'60 regulars and 40 rivals',
			'Pauses when you leave',
			'한국어 / English'
		],
		installCtaTitle: 'Meet today’s first opponent',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone on Google Play, 12+ on the App Store',
		sections: [
			{
				kind: 'prose',
				id: 'switch-language',
				title: 'First, switch the game to English',
				paragraphs: [
					'The game opens in Korean. Tap the gear at the bottom right, then the button marked “한국어 / English” at the top of the list. Menus, dialogue and rival stories all change at once. The screenshots on this page show the Korean setting.'
				]
			},
			{
				kind: 'prose',
				id: 'day',
				title: 'Ten fights make a day',
				paragraphs: [
					'You walk, meet someone, trade a few lines and the fight begins. A bout lasts 60 seconds at most, and running out of time counts as a loss. A win is worth one level and one growth point.',
					'The first opponent of the day goes easy on you, and the ninth hits almost twice as hard as normal. The tenth is a rival. The next day moves to another of ten places, such as a market, a harbor or a building site, with six locals of its own.'
				],
				media: [
					shot(
						'01-park-standoff',
						'Day 3 in a park, with the challenger facing a man who claims the bench (Korean text)',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'symptoms',
				title: 'Let the loss pick your next stat',
				items: [
					{
						title: 'Swinging at air? Technique',
						body: 'It raises accuracy, critical hits, combos and grapples together. More Power does nothing for punches that miss.'
					},
					{
						title: 'Slowing down late? Stamina',
						body: 'An exhausted challenger stalls between moves. Stamina enlarges the pool, refills it sooner and makes each move cheaper.'
					},
					{
						title: 'Dropping too fast? Toughness',
						body: 'You take more damage before falling and get knocked down less. If you would rather block, dodge and counter, put the points into Defense.'
					},
					{
						title: 'Out of time? Power and Speed',
						body: 'Sometimes you survive but cannot finish within a minute. Power makes each hit count, and Speed trims the gaps before and after it.'
					}
				],
				media: [
					shot(
						'02-allocate-points',
						'Stat window with plus and minus buttons beside four abilities (Korean text)',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'power-number',
				title: 'Why a higher rating can still lose',
				paragraphs: [
					'The fighting rating at the top is a rough sum of what you have spent. Each point adds 12, and investing in all six stats adds a bonus based on the lowest. An even spread therefore looks strong on paper without being the right answer to the opponent in front of you.',
					'Press Compare before you commit. The game runs eight bouts against the same training partner and shows average damage per second and survival time next to your current build. You can keep three builds and swap them as needed.'
				],
				media: [
					shot(
						'03-compare-build',
						'Lower half of the stat window with a six-sided chart, 3.48 damage per second and 16.5 seconds survival (Korean text)',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'rivals',
				title: 'Rivals stay as strong as the day you met',
				paragraphs: [
					'Each of the 40 rivals has a story in five parts, and you need a win to see the next one. When you lose, the game remembers that rival exactly as they were. Collect points elsewhere, book a rematch from the story screen and the gap closes.',
					'Losing to regular opponents makes the following ones a little weaker. Every second loss in a row also gives you a level and a point, so a rough patch does not last. Rivals never get that discount.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads and analytics differ by store',
				bullets: [
					'The game is free on both stores and has no in-app purchases.',
					'The iPhone version offers rewarded ads that resume a lost fight at 65% health or grant two points. They play only when you tap them.',
					'Also on iPhone, a full-screen ad may follow after you close the result of a win over a rival, starting from the second launch.',
					'Google Play labels the app as containing ads, but the Android version available now does not show any.',
					'The Android version asks once whether to share usage statistics. App launches and play time are collected only if you agree, and Settings lets you change your mind. The iPhone version collects no usage statistics.',
					'Levels, builds and rival records are saved on the device you play on. Account linking and online backup do not exist yet.'
				]
			}
		],
		faq: [
			{
				q: 'Is it an idle game?',
				a: 'Only while it is open. Fights continue on screen by themselves, but nothing happens after you leave, and points do no good until you assign them.'
			},
			{
				q: 'Can I ruin my build?',
				a: 'No. The Reset button returns every point you spent, with no fee and no limit. The new build applies from the next fight.'
			},
			{
				q: 'Do I have to add points one at a time?',
				a: 'You can add or remove them in steps of 1, 10 or 100.'
			},
			{
				q: 'Can I turn off the flashing and shaking?',
				a: 'Yes. Impact flashes, screen shake, vibration and sound each have a switch in Settings, next to a large text option.'
			},
			{
				q: 'The App Store lists English only. Is Korean included?',
				a: 'Yes. The same button in Settings switches between both languages on iPhone as well.'
			}
		],
		support: landingSupport.en
	}
};
