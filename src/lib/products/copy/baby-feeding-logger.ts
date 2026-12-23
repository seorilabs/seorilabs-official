import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, height = 1077): LandingMedia => ({
	src: `/products/baby-feeding-logger/shots/${file}.webp`,
	alt,
	width: 540,
	height
});

/**
 * 문구 기준
 *
 * - 기록을 남기고 다시 보는 도구로만 설명한다. 수유량, 수면, 성장에 대한 판단이나 효과는 쓰지 않는다.
 * - 육아 기록은 기기에만 저장하지만 배너 광고와 이용 통계 SDK가 들어 있다.
 *   "광고 없음"이나 "외부 전송 없음"이라고 쓰지 않는다.
 * - 영어 스토어의 화면은 2020년 화면이라 쓰지 않고, 영어 페이지에도 현재 한국어 화면을 쓴다.
 */
export const babyFeedingLoggerLanding: AppLandingSet = {
	ko: {
		metaTitle: '수유로그 - 모유수유 타이머와 아기 수유 기록 앱',
		metaDescription:
			'모유수유 시간을 좌우로 나눠 재고 젖병, 유축, 이유식, 기저귀, 수면을 큰 버튼으로 기록합니다. 가입 없이 쓰고, 육아 기록은 휴대폰에 저장합니다. 배너 광고가 있습니다.',
		kicker: '아기 수유와 육아 기록',
		title: '수유로그',
		lead: '아기를 안은 채 한 손으로 누를 수 있게 버튼을 크게 만든 수유 기록 앱입니다. 모유수유, 젖병, 유축, 이유식, 기저귀, 수면을 첫 화면에서 바로 고르고, 지난 기록은 달별로 모아 봅니다.',
		quickFacts: ['무료, 배너 광고', '가입 없음', '여러 자녀 기록', '한국어 / English'],
		installCtaTitle: '수유로그 내려받기',
		applicationCategory: 'LifestyleApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '3세 이상',
		sections: [
			{
				kind: 'prose',
				id: 'what',
				title: '첫 화면이 곧 기록 버튼입니다',
				paragraphs: [
					'앱을 열면 여섯 가지 기록 버튼이 화면을 채웁니다. 새벽에 불을 끈 채로도 무엇을 눌러야 하는지 그림으로 알아볼 수 있습니다.',
					'기록 화면 위쪽에는 가장 최근 기록과 지난 시간이 보입니다. 직전에 왼쪽으로 먹였는지, 마지막 젖병이 언제였는지 먼저 확인하고 새 기록을 남깁니다.'
				],
				media: [
					shot(
						'01-home',
						'모유수유, 이유식, 젖병수유, 기저귀, 유축, 수면 버튼이 있는 수유로그 첫 화면'
					),
					shot('02-breastfeeding', '왼쪽과 오른쪽을 나눠 시간을 재는 모유수유 타이머 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'records',
				title: '남길 수 있는 기록',
				items: [
					{
						title: '모유수유',
						body: '왼쪽과 오른쪽을 고르고 타이머로 시간을 잽니다. 저장한 뒤에도 왼쪽과 오른쪽 시간을 따로 고칠 수 있습니다.'
					},
					{
						title: '젖병수유',
						body: '모유인지 분유인지 고르고 양을 ml로 맞춥니다. 슬라이더로 대략 옮긴 뒤 10ml와 50ml 버튼으로 다듬습니다.'
					},
					{ title: '유축', body: '유축한 시각과 양을 왼쪽, 오른쪽으로 나눠 남깁니다.' },
					{ title: '이유식', body: '먹은 양을 ml로 남기고, 재료는 메모에 적어 둘 수 있습니다.' },
					{
						title: '기저귀와 수면',
						body: '소변, 대변, 둘 다를 구분하고, 잠든 때와 일어난 때를 남깁니다.'
					}
				],
				media: [shot('03-bottle', '젖병수유 양을 120ml로 맞추고 모유와 분유를 고르는 화면', 1075)]
			},
			{
				kind: 'feature-list',
				id: 'review',
				title: '지난 기록 다시 보기',
				items: [
					{
						title: '월별 타임라인',
						body: '하루 동안 있었던 일을 시간 순서로 봅니다. 잘못 누른 기록은 고치거나 지우고, 메모를 덧붙입니다.'
					},
					{
						title: '24시간, 7일, 30일 통계',
						body: '선택한 기간의 수유량과 횟수를 막대그래프로 모아 봅니다. 숫자가 많고 적음을 판단해 주지는 않습니다.'
					},
					{
						title: '자녀별 기록',
						body: '쌍둥이나 형제자매를 각각 등록하고 화면 오른쪽 위에서 아이를 바꿔 기록합니다.'
					}
				],
				media: [
					shot('04-timeline', '날짜별로 젖병수유, 이유식, 모유수유 기록이 이어지는 월별 타임라인'),
					shot('05-stats', '최근 24시간의 이유식과 유축 양을 막대로 보여 주는 통계 화면'),
					shot('06-children', '두 자녀를 등록하고 기록할 아이를 고르는 설정 화면', 1081)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고, 요금, 기록 저장',
				bullets: [
					'모든 기록 기능을 무료로 쓸 수 있고 유료 상품은 없습니다.',
					'첫 화면, 기록 입력 화면, 기록 목록의 아래쪽에 배너 광고가 나옵니다. 화면을 덮는 전면 광고는 넣지 않았습니다.',
					'아이 정보와 육아 기록은 휴대폰 안에 저장하며 서버로 올리지 않습니다. 그래서 앱을 지우면 기록도 함께 사라집니다.',
					'광고 표시와 오류 확인, 화면 이용 통계를 위해 Google의 광고, 분석, 오류 보고 도구가 기기 정보와 이용 정보를 처리할 수 있습니다.'
				]
			}
		],
		faq: [
			{
				q: '인터넷이 없어도 기록할 수 있나요?',
				a: '네. 기록을 휴대폰에 저장하므로 연결이 없어도 남기고 볼 수 있습니다. 광고를 불러올 때는 인터넷을 씁니다.'
			},
			{
				q: '배우자와 기록을 함께 볼 수 있나요?',
				a: '아니요. 기록이 휴대폰 한 대에만 저장되어 다른 휴대폰과 맞춰지지 않습니다. 한 휴대폰에서 여러 아이를 나눠 기록할 수는 있습니다.'
			},
			{
				q: '타이머를 깜빡했을 때는 어떻게 하나요?',
				a: '타이머를 잠깐 켰다가 저장한 뒤, 타임라인에서 그 기록을 열어 왼쪽과 오른쪽 시간을 고치면 됩니다.'
			},
			{
				q: '적정 수유량을 알려 주나요?',
				a: '알려 주지 않습니다. 남긴 기록을 보여 주는 앱이며, 수유량이나 건강에 관한 판단은 소아청소년과 등 전문가와 상의해 주세요.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Baby Feeding Logger - breastfeeding timer and baby log',
		metaDescription:
			'Time breastfeeding by side and log bottles, pumping, solids, diapers, and sleep with large buttons. No sign-up, and baby records stay on your phone. Includes banner ads.',
		kicker: 'Feeding and baby care log',
		title: 'Baby Feeding Logger',
		lead: 'A feeding log with buttons big enough to hit one-handed while you hold a baby. Pick breastfeeding, bottle, pumping, solids, diaper, or sleep from the first screen, then look back month by month.',
		quickFacts: [
			'Free with banner ads',
			'No sign-up',
			'More than one child',
			'English / Korean',
			'Google Play: South Korea only'
		],
		installCtaTitle: 'Get Baby Feeding Logger',
		applicationCategory: 'LifestyleApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Rated 4+ on the App Store',
		sections: [
			{
				kind: 'prose',
				id: 'what',
				title: 'The first screen is the log',
				paragraphs: [
					'Open the app and six large picture buttons fill the screen, so there is nothing to look for during a night feed.',
					'Each log screen starts with your most recent entry and how long ago it was. Check which side you used last, or when the last bottle was, before you add the next one.',
					'The pictures on this page show the Korean version. The app follows your phone language and is also available in English.'
				],
				media: [
					shot(
						'01-home',
						'First screen in Korean with six buttons: breastfeeding, solids, bottle, diaper, pumping, sleep'
					),
					shot(
						'02-breastfeeding',
						'Breastfeeding timer in Korean with separate left and right sides'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'records',
				title: 'What you can log',
				items: [
					{
						title: 'Breastfeeding',
						body: 'Choose left or right and run the timer. You can still correct the time for each side after saving.'
					},
					{
						title: 'Bottles',
						body: 'Mark breast milk or formula and set the amount in ml. Drag the slider to get close, then adjust with the 10 ml and 50 ml buttons.'
					},
					{
						title: 'Pumping',
						body: 'Save when you pumped and how much, separately for each side.'
					},
					{
						title: 'Solids',
						body: 'Save how much was eaten in ml and use the note for ingredients.'
					},
					{
						title: 'Diapers and sleep',
						body: 'Tell pee, poo, or both apart, and save when your baby fell asleep and woke up.'
					}
				],
				media: [
					shot(
						'03-bottle',
						'Bottle entry in Korean set to 120 ml with breast milk and formula buttons',
						1075
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'review',
				title: 'Looking back',
				items: [
					{
						title: 'Monthly timeline',
						body: 'See each day in order. Fix or delete an entry you tapped by mistake, or add a note to it.'
					},
					{
						title: '24-hour, 7-day, and 30-day charts',
						body: 'Bar charts add up amounts and counts for the period you pick. They do not tell you whether a number is high or low.'
					},
					{
						title: 'Separate logs per child',
						body: 'Add twins or siblings and switch between them from the top right corner of the screen.'
					}
				],
				media: [
					shot(
						'04-timeline',
						'Monthly timeline in Korean listing bottle, solids, and breastfeeding entries'
					),
					shot(
						'05-stats',
						'Statistics in Korean with bars for solids and pumped milk in the last 24 hours'
					),
					shot('06-children', 'Settings in Korean with two children registered', 1081)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads, price, and where records live',
				bullets: [
					'Every logging feature is free and nothing is sold inside the app.',
					'Banner ads appear at the bottom of the first screen, the entry screens, and the record list. There are no full-screen ads.',
					"Your child's details and records are saved on your phone and are not uploaded to a server. Deleting the app deletes them.",
					'Google advertising, analytics, and crash reporting tools in the app may process device and usage information.',
					'The Google Play version is currently offered in South Korea. In other countries, look for it on the App Store.'
				]
			}
		],
		faq: [
			{
				q: 'Does it work without internet?',
				a: 'Yes. Records are kept on the phone, so you can add and read them offline. Only ads need a connection.'
			},
			{
				q: 'Can two parents share one log?',
				a: 'No. Records stay on one phone and do not sync to another. You can keep logs for several children on the same phone.'
			},
			{
				q: 'What if I forget to start the timer?',
				a: 'Start it briefly and save, then open that entry in the timeline and correct the left and right times.'
			},
			{
				q: 'Does it tell me how much my baby should eat?',
				a: 'No. It shows what you recorded. Please ask a pediatrician or another professional about feeding amounts and health.'
			}
		],
		support: landingSupport.en
	}
};
