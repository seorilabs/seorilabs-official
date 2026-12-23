import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string): LandingMedia => ({
	src: `/products/odomark/shots/${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/**
 * 문구 기준
 *
 * - 정비 주기는 이용자가 정한다. 앱이 점검이나 안전을 보장한다고 쓰지 않는다.
 * - 스토어 화면은 영어 화면 하나뿐이라 한국어 페이지에서도 그 사실을 적고 같이 쓴다.
 */
export const odomarkLanding: AppLandingSet = {
	ko: {
		metaTitle: '오도마크 - 자동차 정비 주기와 주유 기록 앱(차계부)',
		metaDescription:
			'엔진오일처럼 거리와 기간이 함께 걸린 정비를 먼저 오는 쪽으로 알려 주는 차계부입니다. 주유, 연비, 비용을 계정 없이 휴대폰에 기록하고 CSV로 옮기거나 내보냅니다.',
		kicker: '정비 예정과 주유 기록',
		title: '오도마크: 차량 정비·주유 기록',
		lead: '"엔진오일을 언제 갈았더라?"에 답하는 차계부입니다. 정비 주기를 거리와 기간으로 정해 두면 둘 중 먼저 오는 쪽을 기준으로 남은 거리와 날짜를 보여 줍니다.',
		quickFacts: ['무료, 광고 포함', '계정과 서버 없음', '오프라인 기록', '한국어 포함 15개 언어'],
		installCtaTitle: '내 차 기록 시작하기',
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Android',
		contentRating: '3세 이상',
		sections: [
			{
				kind: 'prose',
				id: 'next',
				title: '다음 정비가 맨 위에 있습니다',
				paragraphs: [
					'"10,000km 또는 12개월"처럼 주기를 한 번 적어 두면, 주유하면서 입력한 주행거리로 남은 거리를 계산합니다. 많이 타는 달에는 거리가, 거의 세워 둔 해에는 기간이 먼저 찹니다.',
					'기한이 지난 항목은 붉은색으로 맨 위에 오르고, 원하면 예정일에 알림을 받습니다. 정비 주기는 차량 설명서나 정비소의 안내에 맞춰 직접 정해 주세요.',
					'이 페이지의 화면은 영어로 찍은 것입니다. 앱에서는 한국어와 km, 원 단위를 쓸 수 있습니다.'
				],
				media: [
					shot(
						'01-garage',
						'기한이 30일 지난 에어 필터와 23일 남은 엔진오일이 보이는 영어 차고 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'log',
				title: '주유소에서 바로 적을 수 있게',
				items: [
					{
						title: '두 칸만 채우는 주유 기록',
						body: '주유량, 금액, 단가 중 두 가지를 넣으면 나머지 하나를 계산합니다.'
					},
					{
						title: '끊기지 않는 연비',
						body: '가득 넣었는지, 일부만 넣었는지, 빠뜨린 기록이 있는지를 표시해 연비가 엉뚱하게 튀지 않게 합니다.'
					},
					{
						title: '정비와 그 밖의 비용',
						body: '정비 항목 여러 개를 한 번에 적고, 보험료, 세금, 주차비, 통행료, 세차비도 함께 남깁니다.'
					},
					{ title: '차량 여러 대', body: '차마다 거리 단위와 통화를 따로 정합니다.' }
				],
				media: [
					shot('02-fill-up', '주유량과 금액을 넣으면 단가가 계산되는 영어 주유 기록 화면'),
					shot('04-history', '주유와 세차 기록이 달별로 정리된 영어 기록 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'data',
				title: '숫자로 보고, 파일로 가져갑니다',
				items: [
					{
						title: '연비와 월별 비용',
						body: '주유할 때마다 달라지는 연비를 선으로 잇고, 한 달 지출을 주유, 정비, 기타로 나눕니다. 거리당 비용도 나옵니다.'
					},
					{
						title: '쓰던 앱에서 옮기기',
						body: 'Fuelio와 Drivvo에서 내보낸 CSV를 읽습니다. 직접 만든 표도 열을 맞춰 가져옵니다.'
					},
					{
						title: '언제든 내보내기',
						body: 'CSV와 전체 백업은 광고 없이 저장합니다. 새 휴대폰에서는 백업 파일로 되살립니다.'
					},
					{
						title: '정비 이력 PDF',
						body: '차 한 대의 정비 기록을 인쇄용 문서로 만듭니다. 중고차로 팔 때 이력을 보여 주기 좋습니다.'
					}
				],
				media: [
					shot('03-stats', '열두 달 연비가 선그래프로 나타나는 영어 통계 화면'),
					shot('05-import', 'Fuelio, Drivvo와 다른 CSV를 가져오는 방법을 알려 주는 영어 화면')
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고와 데이터',
				bullets: [
					'무료 앱이며 유료 결제가 없습니다.',
					'기록 목록과 통계에 배너가 나오고, 기록을 저장한 뒤나 앱으로 돌아올 때 횟수를 제한한 전면 광고가 나올 수 있습니다. 정비 이력 PDF는 짧은 광고를 본 뒤에 만들어지므로 인터넷 연결이 필요합니다.',
					'차량 기록은 휴대폰에 저장하고 서리랩스 서버로 보내지 않으며, 앱 이용 통계도 모으지 않습니다. Android 기기 백업을 켜 두었다면 기록이 Google 계정의 백업에 담길 수 있습니다. 광고를 위해 Google이 기기와 광고 식별자 등을 처리할 수 있습니다.',
					'설정에서 모든 데이터를 한 번에 지울 수 있습니다. Fuelio와 Drivvo는 각 회사의 상표이며 오도마크와 제휴 관계가 없습니다.'
				]
			}
		],
		faq: [
			{
				q: '주행거리를 매일 입력해야 하나요?',
				a: '아니요. 주유나 정비를 적을 때만 넣어도 됩니다. 기간으로 정한 정비는 주행거리를 넣지 않아도 날짜로 셉니다.'
			},
			{
				q: '휴대폰을 바꾸면 기록은 어떻게 옮기나요?',
				a: '설정에서 전체 백업 파일을 만들고 새 휴대폰에서 복원합니다. 서리랩스 계정이나 서버를 거치지 않으므로 파일을 직접 옮기면 됩니다.'
			},
			{
				q: '아이폰에서도 쓸 수 있나요?',
				a: '지금은 Google Play에서만 받을 수 있습니다.'
			},
			{
				q: '차가 고장 났는지도 알려 주나요?',
				a: '아니요. 차량과 연결하거나 상태를 진단하지 않습니다. 적어 둔 주기와 기록으로 예정일을 계산하는 앱입니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Odomark - car maintenance reminders and fuel log, offline',
		metaDescription:
			'Track services due by distance or time, whichever comes first, plus fuel economy and running costs. No account, records stay on your phone, and CSV import and export are free.',
		kicker: 'Service reminders and fuel log',
		title: 'Odomark: Car Maintenance Log',
		lead: 'When was the last oil change? Odomark keeps the answer. Set an interval in distance and months, and it counts down to whichever limit you reach first.',
		quickFacts: ['Free with ads', 'No account or server', 'Works offline', '15 languages'],
		installCtaTitle: 'Start your car log',
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'next',
				title: 'The next service sits on top',
				paragraphs: [
					'Write an interval once, such as 6,000 miles or 12 months. The odometer readings you enter at the pump update the distance left, while the calendar covers the months when the car barely moves.',
					'Overdue items turn red and rise to the top, and you can ask for a reminder on the due date. Use the intervals from your owner’s manual or your mechanic; the app does not choose them for you.'
				],
				media: [
					shot(
						'01-garage',
						'Garage screen with an air filter 30 days overdue and engine oil due in 23 days'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'log',
				title: 'Quick enough for the pump',
				items: [
					{
						title: 'Two numbers per fill-up',
						body: 'Enter any two of volume, total, and price. The third is worked out for you.'
					},
					{
						title: 'Fuel economy that holds up',
						body: 'Mark a full tank, a partial fill, or a missed entry so one odd stop does not distort the figures.'
					},
					{
						title: 'Services and other costs',
						body: 'Log several service items in one go, along with insurance, tax, parking, tolls, and washes.'
					},
					{
						title: 'More than one car',
						body: 'Each vehicle has its own distance unit and currency.'
					}
				],
				media: [
					shot(
						'02-fill-up',
						'Fill-up form that calculates the price per gallon from fuel and total cost'
					),
					shot('04-history', 'History grouped by month with fill-ups and a car wash')
				]
			},
			{
				kind: 'feature-list',
				id: 'data',
				title: 'See the numbers, keep the file',
				items: [
					{
						title: 'Economy and monthly spend',
						body: 'A line shows economy tank by tank in mpg, km/L, or L/100 km. Monthly costs split into fuel, service, and other, with a cost per mile or km.'
					},
					{
						title: 'Move from another app',
						body: 'Import CSV files exported from Fuelio or Drivvo, or match the columns of your own spreadsheet.'
					},
					{
						title: 'Export whenever you like',
						body: 'CSV and full backups save without an ad. Restore the backup file on your next phone.'
					},
					{
						title: 'Service history PDF',
						body: 'Turn one car’s service record into a printable document, handy when you sell it.'
					}
				],
				media: [
					shot('03-stats', 'Twelve months of fuel economy as a line chart averaging 30.2 mpg'),
					shot('05-import', 'Import screen explaining Fuelio, Drivvo, and other CSV files')
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Ads and your data',
				bullets: [
					'The app is free and has no paid upgrade.',
					'Banners appear in History and Stats, and a limited number of full-screen ads may show after you save a record or return to the app. A service history PDF is created after a short ad, so it needs an internet connection.',
					'Vehicle records are stored on your phone and are not sent to Seori Labs. The app collects no usage statistics. If Android device backup is on, records may be included in your Google account backup. Google may process device and advertising identifiers to serve ads.',
					'Settings has one button that erases everything. Fuelio and Drivvo are trademarks of their owners and are not affiliated with Odomark.'
				]
			}
		],
		faq: [
			{
				q: 'Do I have to enter my mileage every day?',
				a: 'No. Adding it with each fill-up or service is enough. Intervals set in months count down by date even without a reading.'
			},
			{
				q: 'How do I move to a new phone?',
				a: 'Save a full backup from Settings and restore it on the new phone. Nothing passes through a Seori Labs account or server, so you move the file yourself.'
			},
			{
				q: 'Is there an iPhone version?',
				a: 'Not at the moment. Odomark is available on Google Play only.'
			},
			{
				q: 'Can it tell me what is wrong with my car?',
				a: 'No. It does not connect to the vehicle or diagnose faults. It works out due dates from the intervals and records you enter.'
			}
		],
		support: landingSupport.en
	}
};
