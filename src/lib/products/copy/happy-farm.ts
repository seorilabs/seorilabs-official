import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/happy-farm/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 1080
});

/**
 * 수치는 1.14.0의 packages/farm-core/src/balance.json에서 옮겼다.
 * 화면은 스토어 등록 화면이며, 하단 탭 바가 생기기 전의 배치다. 본문에 그 사실을 적어 둔다.
 */
export const happyFarmLanding: AppLandingSet = {
	ko: {
		metaTitle: '행복 농장 타이쿤 - 작물 47종을 키우는 방치형 농장 게임',
		metaDescription:
			'50골드와 밭 6칸으로 시작하는 방치형 농장 게임입니다. 구역을 여는 조건, 자리를 비운 동안의 수익 계산, 자동 수확에 드는 연구 점수, 농장 졸업까지 실제 수치로 안내합니다.',
		kicker: '당근 한 칸에서 체인 농장까지',
		title: '행복 농장 타이쿤',
		lead: '씨앗을 사서 심고, 다 자라면 거둬 판 돈으로 밭과 구역을 늘리는 방치형 농장 게임입니다. 당근은 2초면 자라지만 세계수는 닷새가 걸려서, 지금 화면을 보고 있을지 한참 뒤에 돌아올지에 따라 심을 작물이 달라집니다.',
		quickFacts: [
			'무료, 인앱결제 없음',
			'전면광고와 선택형 보상 광고',
			'작물 47종, 밭 최대 24칸',
			'가입 없이 기기에 저장',
			'한국어와 영어 등 8개 언어'
		],
		installCtaTitle: '첫 당근을 거둬 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'first-hour',
				title: '처음 50골드를 굴리는 법',
				paragraphs: [
					'첫 밭에는 당근이 이미 심겨 있어 수확부터 배웁니다. 당근 씨앗은 10골드이고 14골드에 팔리니 한 번에 4골드가 남습니다. 밀은 25골드에 사서 38골드에, 감자는 55골드에 사서 82골드에 팝니다. 자라는 시간까지 따지면 한 칸이 1초에 버는 돈은 당근 2골드, 밀 약 3.3골드, 감자 약 3.9골드입니다. 씨앗값을 댈 수 있는 한 비싼 작물로 빨리 옮기는 편이 낫습니다.',
					'일곱 번째 밭은 300골드이고, 그다음부터는 한 칸마다 값이 1.75배씩 오릅니다. 성장 속도 강화는 900골드, 판매 수익 강화는 1,500골드에서 시작하며 둘 다 한 단계에 10%씩 올라갑니다. 초반에 빈칸이 자주 생긴다면 밭을 더 사기 전에 씨앗 살 돈을 남겨 두세요.'
				],
				media: [
					shot(
						'01-first-field',
						'180골드와 밭 6칸으로 시작한 초반 농장. 채소 밭을 열려면 작물 네 종류 중 두 종류를 더 거둬야 한다는 안내가 보인다'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'areas',
				title: '돈만 모아서는 구역이 열리지 않습니다',
				items: [
					{
						title: '조건 세 가지',
						body: '새 구역에는 골드, 지금까지 거둔 작물의 종류 수, 강화 단계가 함께 필요합니다. 강화는 속도와 수익 중 낮은 쪽을 보므로 한쪽만 올리면 막힙니다.'
					},
					{
						title: '채소 밭과 풍요 밭',
						body: '채소 밭은 300골드에 작물 4종이면 열립니다. 풍요 밭은 9,000골드, 작물 10종, 두 강화 모두 3단계가 조건입니다.'
					},
					{
						title: '과수원부터는 장기전',
						body: '과수원은 30만 골드와 16종, 강화 8단계를 요구합니다. 그 뒤로 온실, 신비 밭, 전설 구역이 차례로 이어지고 전설 구역은 180억 골드, 26종, 24단계입니다.'
					},
					{
						title: '따로 열리는 교배 온실',
						body: '연구소에서 신품종 교배를 연구해야 나타나는 구역입니다. 두 작물을 섞어 얻는 신품종 12종을 여기에 심습니다.'
					}
				],
				media: [
					shot(
						'02-vegetable-field',
						'작물 12칸이 모두 익어 수확을 기다리고, 풍요 밭을 열 수 있게 된 농장 화면'
					),
					shot(
						'04-orchard',
						'수박과 멜론, 과일나무가 자라는 밭. 74억 골드를 모았고 전설 구역까지 106억 골드가 남았다'
					)
				]
			},
			{
				kind: 'prose',
				id: 'away',
				title: '자리를 비운 동안의 수익',
				paragraphs: [
					'앱을 닫아도 작물이 심긴 칸은 평소 순수익의 45%를 계속 벌어 둡니다. 빈칸은 한 푼도 벌지 못하니, 나가기 전에 모든 칸을 채우는 것이 가장 쉬운 요령입니다. 쌓이는 시간은 기본 24시간까지이며 연구소의 오프라인 연구로 한 단계에 두 시간씩 늘릴 수 있습니다.',
					'10분 넘게 떠났다가 돌아오면 그동안 번 골드와 다 익은 칸 수를 한 화면에 정리해 줍니다. 뒤쪽 구역으로 갈수록 오래 자라는 작물이 많아집니다. 온실의 선인장은 한 시간, 신비 밭의 보석나무는 여섯 시간, 전설 구역의 달빛꽃은 하루가 걸려 자리를 비우기 전에 심기 좋습니다.'
				],
				media: [
					shot(
						'03-welcome-back',
						'8시간 1분 만에 돌아와 21억 7천만 골드와 익은 작물 12칸을 확인하는 복귀 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'long-run',
				title: '농장이 커진 뒤에 하는 일',
				items: [
					{
						title: '숙련도와 변이',
						body: '같은 작물을 거듭 거두면 브론즈부터 프리즘까지 등급이 오르고 판매가와 성장 속도가 좋아집니다. 첫 구역 작물은 10번 거두면 브론즈이고, 뒤쪽 구역의 작물은 더 적게 거둬도 됩니다. 등급이 오를수록 5배에서 150배로 팔리는 변이 작물도 나옵니다.'
					},
					{
						title: '연구소',
						body: '작물을 파는 대신 기부하면 판매가의 5%가 연구 점수로 쌓입니다. 자동 수확은 5만 점, 같은 작물을 다시 심는 자동 파종은 25만 점입니다.'
					},
					{
						title: '요리',
						body: '정해진 조리법은 없고 넣은 재료에 따라 요리가 무작위로 나옵니다. 재료 두 가지는 90%, 세 가지는 45% 확률로 성공하고, 실패하면 재료 한 개를 돌려받습니다. 찾아낼 요리는 150가지입니다.'
					},
					{
						title: '졸업과 새 지역',
						body: '전설 작물 네 종을 모두 거두고 1,000억 골드를 내면 농장을 졸업합니다. 옛 농장은 생산력의 절반을 벌어 주는 체인 농장이 되고, 고원이나 사막처럼 성장 시간과 판매가가 다른 곳에서 다시 시작합니다.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '광고가 나오는 때와 저장 방식',
				bullets: [
					'게임은 무료이고 돈을 내고 사는 상품이 없습니다. 배너 광고도 없습니다.',
					'전면광고는 밭 전체를 한꺼번에 거두는 일을 세 번 넘게 한 뒤, 밭이나 구역을 열거나 강화를 산 뒤, 돌아와서 그동안의 수익을 받은 뒤에 나올 수 있습니다. 돌아왔을 때의 광고는 여섯 시간에 한 번까지입니다. 첫 추가 밭을 열기 전과 첫 실행 10분 동안은 나오지 않고, 이어질수록 간격이 2분, 3분, 5분으로 벌어집니다.',
					'보상 광고는 버튼을 눌렀을 때만 재생됩니다. 골드 받기, 성장 시간 줄이기, 30분 동안 수확 1.5배, 다음 밭 반값, 복귀 수익 두 배 등이 있습니다. 수확 1.5배는 30분에 한 번씩 볼 수 있고 나머지는 하루 횟수가 정해져 있습니다.',
					'골드와 밭, 도감, 졸업 기록은 휴대전화 안에만 저장합니다. 앱을 지우면 함께 사라지며, 설정에서 직접 초기화할 수도 있습니다.',
					'어느 단계에서 막히는지 보려고 Google Analytics로 플레이 통계를 모읍니다. 이름이나 연락처는 묻지 않으며, 광고는 개인 맞춤이 아닌 방식으로 요청합니다.'
				]
			}
		],
		faq: [
			{
				q: '비료를 쓰면 더 빨리 부자가 되나요?',
				a: '아닙니다. 비료값은 줄어드는 시간에 벌 돈의 1.5배로 계산되므로 쓸수록 골드는 손해입니다. 구역 조건을 채울 마지막 한 종류가 급할 때처럼 시간이 더 중요할 때만 쓰세요.'
			},
			{
				q: '졸업하면 무엇이 사라지고 무엇이 남나요?',
				a: '골드, 밭, 열어 둔 구역, 강화 단계는 처음으로 돌아갑니다. 도감과 숙련도, 연구, 업적, 장식은 그대로 가져갑니다.'
			},
			{
				q: '매일 들어와야 하는 이유가 있나요?',
				a: '날마다 바뀌는 오늘의 작물은 두 배 값에 팔리고, 날씨에 따라 성장이나 판매가가 조금 좋아집니다. 금요일부터 사흘 동안은 주말 축제가 열립니다. 하루를 걸러도 키우던 농장이 줄어들지는 않습니다.'
			},
			{
				q: '알림만 끌 수 있나요?',
				a: '네. 작물이 다 자랐다는 알림과 매일 보너스, 오늘의 작물 소식을 알리는 복귀 리마인더를 설정에서 각각 끌 수 있습니다.'
			},
			{
				q: '이 페이지의 화면과 실제 화면이 왜 다른가요?',
				a: '지금 게임에서는 상점, 미션, 생산, 요리 메뉴가 화면 아래 탭에 있습니다. 여기 실린 화면은 그 전에 찍어서 메뉴 버튼이 위쪽에 있습니다. 밭과 작물, 수치를 읽는 방법은 같습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Happy Farm Tycoon - an idle farm with 47 crops to grow',
		metaDescription:
			'An idle farm that starts with 50 gold and six plots. See what each new area asks for, how offline income is counted, and when a farm is ready to graduate.',
		kicker: 'From one carrot to a chain of farms',
		title: 'Happy Farm Tycoon',
		lead: 'Buy seeds, wait, harvest, and put the money into more land. Carrots are ready in two seconds and the World Tree takes five days, so the best crop depends on whether you are watching the screen or about to leave it.',
		quickFacts: [
			'Free, no in-app purchases',
			'Full-screen ads, plus optional reward ads',
			'47 crops, up to 24 plots',
			'No sign-up, saved on your device',
			'8 languages, including English and Korean'
		],
		installCtaTitle: 'Harvest your first carrot',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'first-hour',
				title: 'Making the first 50 gold work',
				paragraphs: [
					'A carrot is already growing when you arrive, so the first thing you learn is how to harvest. Carrot seed costs 10 gold and sells for 14. Wheat goes from 25 to 38 and potatoes from 55 to 82. Once you count growing time, a plot of carrots earns 2 gold a second, wheat about 3.3, and potatoes about 3.9. Move up as soon as you can afford the seed.',
					'The seventh plot costs 300 gold, and each one after that costs 1.75 times more. Growth speed upgrades start at 900 gold and sale profit at 1,500, with 10% added per level. If plots keep sitting empty early on, hold back some seed money before buying more land.'
				],
				media: [
					shot(
						'01-first-field',
						'An early farm with 180 gold and six plots. The goal line says two of the four crop types needed for the Vegetable Field have been harvested',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'areas',
				title: 'Gold alone will not open the next area',
				items: [
					{
						title: 'Three requirements at once',
						body: 'Each area asks for gold, a number of different crops harvested so far, and an upgrade level. The game checks the lower of your speed and profit levels, so raising only one of them gets you stuck.'
					},
					{
						title: 'Vegetable Field and Bloom Field',
						body: 'The first opens with 300 gold and four kinds of crop. The second needs 9,000 gold, ten kinds, and level 3 in both upgrades.'
					},
					{
						title: 'The Orchard and beyond',
						body: 'Plan for 300,000 gold, 16 kinds, and level 8. The Greenhouse, Mystic Field, and Legend Field follow in order, and the last of them takes 18 billion gold, 26 kinds, and level 24.'
					},
					{
						title: 'A greenhouse for hybrids',
						body: 'This one stays hidden until you research crossbreeding. It is where the 12 hybrid crops you breed from pairs are planted.'
					}
				],
				media: [
					shot(
						'02-vegetable-field',
						'Twelve ripe plots waiting to be harvested, with the Bloom Field ready to unlock',
						true
					),
					shot(
						'04-orchard',
						'Watermelons, melons, and fruit trees on a farm holding 7.4 billion gold, 10.6 billion short of the Legend Field',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'away',
				title: 'What the farm earns without you',
				paragraphs: [
					'Close the app and every planted plot keeps earning 45% of its usual net profit. Empty plots earn nothing, so filling the field before you go is the easiest gain in the game. Time away counts for up to 24 hours at first, and each level of Offline Studies in the Research Lab adds two more.',
					'Come back after ten minutes or more and one screen sums up the gold earned and the plots that are ripe. Later areas bring slower crops that suit longer breaks: an hour for the Cactus in the Greenhouse, six for the Gem Tree in the Mystic Field, and a full day for the Moonflower in the Legend Field.'
				],
				media: [
					shot(
						'03-welcome-back',
						'Welcome Back screen after 8 hours and 1 minute, showing 2.17 billion gold and 13 ripe plots',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'long-run',
				title: 'Once the farm is big',
				items: [
					{
						title: 'Mastery and mutations',
						body: 'Harvest the same crop often enough and it climbs from Bronze to Prism, selling for more and growing faster. Crops in the first field reach Bronze after 10 harvests, and later ones need fewer. Higher ranks also bring mutations worth 5 to 150 times the normal price.'
					},
					{
						title: 'Research Lab',
						body: 'Donate a harvest instead of selling it and 5% of its value becomes research points. Auto Harvest costs 50,000 points, and Auto Replant, which sows the same crop again, costs 250,000.'
					},
					{
						title: 'Cooking',
						body: 'There are no fixed recipes; the dish is drawn at random from what your ingredients allow. Two ingredients succeed 90% of the time and three succeed 45%, and a failed attempt gives one ingredient back. There are 150 dishes to find.'
					},
					{
						title: 'Graduation',
						body: 'Harvest all four legend crops and pay 100 billion gold to graduate. The old farm becomes a chain farm that earns half of what it used to, and you start over somewhere with its own growing times and prices, such as the Highlands or the Desert.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'When ads appear and where the farm is saved',
				bullets: [
					'The game is free and sells nothing. There are no banner ads either.',
					'A full-screen ad can appear after a harvest-all once you have used it three times, after you open a plot or an area or buy an upgrade, and after you collect your earnings on coming back. The one on coming back shows at most once every six hours. None appear before you open your first extra plot or in the first ten minutes of your first session, and the gap between them grows from two minutes to three and then five.',
					'Reward ads play only when you press their button. They cover things like extra gold, shorter growing time, 1.5 times harvest value for 30 minutes, half price on the next plot, and double income after a break. The harvest boost can be repeated every 30 minutes, and the others have a daily limit.',
					'Gold, plots, collection, and graduated farms are stored only on your phone. Deleting the app deletes them, and Settings has a reset if you want a fresh start.',
					'We collect play statistics through Google Analytics to see where people get stuck. The game never asks for a name or contact details, and its ad requests are non-personalised.'
				]
			}
		],
		faq: [
			{
				q: 'Does fertilizer make me rich faster?',
				a: 'No. It is priced at 1.5 times what the crop would have earned in the time you skip, so you always lose gold on it. Save it for moments when time matters more, such as the last crop type you need for a new area.'
			},
			{
				q: 'What do I keep after graduating?',
				a: 'Gold, plots, opened areas, and upgrade levels go back to the start. Your collection, mastery, research, achievements, and decorations come with you.'
			},
			{
				q: 'Do I have to play every day?',
				a: 'No, and your farm never shrinks if you skip one. Daily visitors do get a crop of the day that sells for double, small weather bonuses, and a weekend festival that runs for three days from Friday.'
			},
			{
				q: 'Can I turn off just the notifications?',
				a: 'Yes. Settings has separate switches for the alert that crops are ready and for comeback reminders about the daily bonus and the crop of the day.'
			},
			{
				q: 'Why does my screen look different from the pictures here?',
				a: 'Version 1.14.0 moved Shop, Missions, Cooking, and the other menus to a tab bar at the bottom. These pictures were taken earlier, when the buttons sat near the top. The fields, crops, and numbers read the same way.'
			}
		],
		support: landingSupport.en
	}
};
