import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/we-moor/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 1280,
	height: 720
});

/** Android 공개판 기준이다. 친구 마을과 클라우드 저장은 코드에만 있고 공개판에서 꺼져 있어 쓰지 않는다. */
export const weMoorLanding: AppLandingSet = {
	ko: {
		metaTitle: '위 무어 - 배로 교역하며 키우는 3D 항구 마을 게임',
		metaDescription:
			'재목장 하나로 시작해 작업장을 짓고, 만든 물건을 배에 실어 여섯 교역항으로 보내는 3D 항구 마을 운영 게임입니다. 여섯 장의 이야기와 자유 경영까지 무료이며 로그인이 필요 없습니다.',
		kicker: '가로 화면 3D 항구 마을 운영',
		title: '위 무어',
		lead: '텅 빈 장부와 재목장 하나가 전부인 항구를 맡습니다. 나무를 켜고 빵을 구워 배에 실어 보내면 그 대금으로 다음 작업장을 짓고, 일터가 생길 때마다 그곳에서 일할 이웃이 찾아옵니다.',
		quickFacts: [
			'무료, 앱 내 구매 없음',
			'이야기 여섯 장',
			'주민 24명, 생산품 60종',
			'가로 화면 3D',
			'한국어 / English'
		],
		installCtaTitle: '항구 다시 열기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'first-boat',
				title: '첫 배를 띄우기까지',
				paragraphs: [
					'동전 1,200개와 항구 사무소, 아직 자리를 잡지 않은 재목장을 들고 시작합니다. 재목장을 땅에 놓고 재목 두 개를 모으면 20초 만에 널빤지 하나가 나옵니다. 이것이 모든 생산의 기본 모양입니다. 원재료를 먼저 모으고, 그것으로 값이 더 나가는 물건을 만듭니다.',
					'첫 이야기 주문은 빵 두 개와 생선 수프 두 개입니다. 밭과 빵집, 어부의 부엌을 지어 물건을 채운 뒤 항구에서 싣고 보내면 배가 1분 만에 잔물결 만을 다녀와 동전 145개를 가져옵니다. 이 페이지의 화면은 영어로 찍은 것입니다. 실제 게임은 기기 언어를 따르고, 설정에서 한국어를 직접 고를 수도 있습니다.'
				],
				media: [
					shot('01-harbor', '첫 장 목표로 재목장을 지으라는 안내가 떠 있는 항구 전경, 영어 화면'),
					shot('02-timber-yard', '재목 10초와 널빤지 20초를 예약하는 재목장 창, 영어 화면'),
					shot(
						'03-harbor-board',
						'빵과 생선 수프를 모두 채운 잔물결 만 주문과 동전 145개 표시, 영어 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'chapters',
				title: '장마다 새 항로와 새 일거리',
				items: [
					{
						title: '1장 항구 재개장, 2장 시장 형성',
						body: '재목, 빵, 벽돌, 생선, 밧줄로 기본을 다진 뒤 양모와 유리, 잼과 절인 생선을 다룹니다. 버드나무 기슭까지는 2분이 걸립니다.'
					},
					{
						title: '3장 장인 정착, 4장 교역망 확대',
						body: '등불과 밀랍초, 허브차를 만드는 장인들이 들어오고, 이어서 가구와 돛, 렌즈가 필요해집니다. 공공 부두를 지으면 배를 두 척 동시에 보낼 수 있습니다.'
					},
					{
						title: '5장 항만 완성, 6장 항구 축제',
						body: '항만 종과 향수, 해도를 거쳐 축제 깃발과 조각상, 축제 요리를 준비합니다. 5장을 마치면 배를 댈 자리가 셋으로 늘어납니다.'
					},
					{
						title: '그다음은 자유 경영',
						body: '이야기를 끝내면 한 채씩만 지을 수 있던 건물을 여러 채 놓을 수 있습니다. 마을 배치를 바꾸고 열어 둔 모든 항로와 교역을 이어 갑니다.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'trade-tips',
				title: '동전이 모자랄 때 살펴볼 것',
				items: [
					{
						title: '원재료보다 완성품을 파세요',
						body: '재목 두 개를 그대로 팔면 동전 12개지만 널빤지로 켜면 26개입니다. 모든 완성품이 들어간 재료의 값보다 비쌉니다.'
					},
					{
						title: '창고 판매보다 배로 보내세요',
						body: '항구 주문은 기본 판매가의 1.4배를 쳐줍니다. 반복 주문은 세 건이 나란히 걸리고, 마음에 들지 않으면 비용 없이 다른 주문으로 바꿀 수 있습니다.'
					},
					{
						title: '유리와 직물은 남겨 두세요',
						body: '유리는 등불과 렌즈, 프리즘에, 직물은 꽃다발과 여행 가방, 항구 연대기에 다시 들어갑니다. 2장에서 보이는 대로 팔아 버리면 뒤 장에서 처음부터 다시 만들어야 합니다.'
					},
					{
						title: '자리를 비우기 전에 줄을 세우세요',
						body: '작업장마다 일감을 12개까지 예약할 수 있습니다. 앱을 닫아도 예약한 생산과 떠난 배는 제시간에 끝나지만, 예약이 비면 저절로 이어서 만들지는 않습니다.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'neighbors',
				title: '일터가 생기면 이웃이 옵니다',
				paragraphs: [
					'주민 24명은 저마다 맞는 일터가 있습니다. 어부의 부엌을 지으면 어부 델라가, 밭과 빵집을 지으면 제빵사 오린이 정착할 집을 기다립니다. 집 한 채에는 네 명이 살 수 있으니 장이 바뀔 때마다 새집도 챙겨야 합니다.',
					'정착한 주민에게는 세 단계로 이어지는 개인 이야기가 있습니다. 중간에 물건 하나를 부탁하는데, 들어주지 않아도 본 이야기는 막히지 않습니다. 장식 120종도 마찬가지로 생산량을 올려 주지 않으니 마음에 드는 자리에 놓으면 됩니다.'
				],
				media: [
					shot(
						'04-evening-resident',
						'저녁 마을을 배경으로 항구 관리인 마라의 정보와 이야기가 열린 영어 화면'
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '무료 범위와 광고가 나오는 곳',
				bullets: [
					'Android 버전은 여섯 장과 자유 경영을 모두 무료로 엽니다. 구매 상품은 없습니다.',
					'보상형 광고는 2장부터 항구 사무소에서 직접 고를 수 있고, 한 편에 동전 60개를 줍니다. 하루 네 번까지입니다.',
					'전면 광고는 2장 이후 반복 교역의 대금을 받은 다음에만 나올 수 있습니다. 동전이 먼저 저장되며, 처음 두 번의 플레이와 이야기 주문에는 나오지 않습니다.',
					'광고를 불러오지 못해도 생산과 교역, 다음 장 진행은 그대로입니다.',
					'마을은 기기에만 저장되고 서버에 사본이 없습니다. 앱을 지우면 마을도 지워집니다.',
					'광고에는 Google AdMob을 쓰며, 동의가 필요한 지역에서는 설정에서 광고 개인정보 선택을 다시 열 수 있습니다. 어린이용 게임이 아니며 만 13세부터 이용하도록 만들었습니다.'
				]
			}
		],
		faq: [
			{
				q: '며칠 동안 접속하지 않으면 마을이 망가지나요?',
				a: '아닙니다. 물건이 상하거나 주민이 떠나는 일이 없습니다. 예약해 둔 일이 끝난 상태로 기다립니다.'
			},
			{
				q: '건물을 잘못 놓으면 돈을 잃나요?',
				a: '다 지은 건물은 무료로 옮기거나 보관했다가 다시 놓을 수 있습니다. 짓는 도중에 취소하면 들어간 동전을 돌려받습니다.'
			},
			{
				q: '동전을 다 써 버리면 어떻게 하나요?',
				a: '재목처럼 재료가 필요 없는 물건은 만드는 데 동전이 들지 않습니다. 그것을 만들어 팔면 다시 일어설 수 있습니다.'
			},
			{
				q: '세로로 들고 할 수 있나요?',
				a: '가로 화면 전용입니다. 글자가 작게 느껴지면 설정에서 글자 크기를 키우세요.'
			},
			{
				q: '다음에 무엇을 해야 할지 모르겠어요.',
				a: '화면 위쪽의 목표와 고리 표시가 다음 할 일을 가리킵니다. 안내를 껐다면 장부에서 다시 켤 수 있습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'We Moor - 3D harbor town builder with sea trade',
		metaDescription:
			'Start with one timber yard, build workshops and ship goods to six ports in this 3D harbor town game. All six chapters and free play cost nothing, no sign-in.',
		kicker: 'Landscape 3D harbor management',
		title: 'We Moor',
		lead: 'You take over a harbor with an empty ledger and a single timber yard. Saw planks, bake bread and load a boat, and the payment builds the next workshop. Each new workplace brings the neighbor who will run it.',
		quickFacts: [
			'Free, no in-app purchases',
			'Six story chapters',
			'24 residents, 60 goods',
			'Landscape 3D',
			'한국어 / English'
		],
		installCtaTitle: 'Reopen the harbor',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'prose',
				id: 'first-boat',
				title: 'Getting the first boat out',
				paragraphs: [
					'You begin with 1,200 coins, a harbor office and a timber yard waiting for a spot. Set the yard down, collect two timber, and 20 seconds later you have a plank. Every workshop follows that pattern of gathering a raw material and turning it into something worth more.',
					'The first story order asks for two loaves of bread and two bowls of fish soup. Build the Field Bakery and the Fisher Kitchen, fill the order and press Load and send. The boat reaches Ripple Bay and returns within a minute, carrying 145 coins.'
				],
				media: [
					shot('01-harbor', 'Harbor view with the chapter 1 goal to build the Timber Yard', true),
					shot(
						'02-timber-yard',
						'Timber Yard window queuing timber for 10 seconds and planks for 20',
						true
					),
					shot(
						'03-harbor-board',
						'Harbor board with a filled Ripple Bay order of bread and fish soup worth 145 coins',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'chapters',
				title: 'Each chapter adds a sea route',
				items: [
					{
						title: 'Chapters 1 and 2: reopening and market',
						body: 'Timber, bread, bricks, fish and rope come first, followed by wool, glass, jam and cured fish. The trip to Willow Reach takes two minutes.'
					},
					{
						title: 'Chapters 3 and 4: artisans and distant ports',
						body: 'Lantern, candle and tea makers settle in, and then you need furniture, sails and lenses. Building the Civic Quay lets two boats sail at once.'
					},
					{
						title: 'Chapters 5 and 6: full harbor and festival',
						body: 'Harbor bells, perfume and charts lead to banners, sculptures and a festival supper. Finishing chapter 5 opens a third berth.'
					},
					{
						title: 'Free play afterward',
						body: 'Until the story ends you can own one of each building. After that you may place as many as you like, rearrange the town and trade on every open route.'
					}
				]
			},
			{
				kind: 'feature-list',
				id: 'trade-tips',
				title: 'When coins run short',
				items: [
					{
						title: 'Sell what you made, not what you dug up',
						body: 'Two timber sell for 12 coins, while the plank they become sells for 26. Every finished good is worth more than its ingredients.'
					},
					{
						title: 'Ship it instead of selling from storage',
						body: 'Port orders pay 1.4 times the base price. Three repeat orders are posted at a time, and you can swap one for another at no cost.'
					},
					{
						title: 'Keep some glass and cloth back',
						body: 'Glass returns in lanterns, lenses and prisms, and cloth in bouquets, satchels and the harbor chronicle. Sell it all in chapter 2 and later chapters make you start over.'
					},
					{
						title: 'Fill the queues before you leave',
						body: 'A workshop holds up to 12 jobs. Queued work and boats at sea finish on time with the app closed, but nothing restarts itself once a queue is empty.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'neighbors',
				title: 'Build a workplace and someone comes to work there',
				paragraphs: [
					'Each of the 24 residents belongs to one workplace. A finished Fisher Kitchen brings Della the fisher, and the bakery brings Orin. They still need somewhere to live, and a house fits four, so plan for new housing in every chapter.',
					'Once settled, a resident has a personal story in three steps, with a small delivery in the middle. Skipping it never blocks the main story. The 120 decorations are just as relaxed: they add no production bonus, so put them wherever they look right.'
				],
				media: [
					shot(
						'04-evening-resident',
						'Evening town with a panel about Mara the harbor keeper and her story',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'What is free and where ads appear',
				bullets: [
					'On Android, all six chapters and free play are open at no charge, and nothing is sold in the app.',
					'From chapter 2 you can choose a rewarded ad in the harbor office for 60 coins, up to four times a day.',
					'A full-screen ad may follow only after you collect payment for a repeat trade from chapter 2 on. The coins are saved first. Your first two play sessions and all story orders are free of them.',
					'If an ad fails to load, production, trade and the next chapter carry on as usual.',
					'The town is saved on your device with no server copy, and deleting the app deletes it.',
					'Ads come from Google AdMob. Where consent is required, Settings lets you reopen your ad privacy choices. We Moor is meant for players who are at least 13.'
				]
			}
		],
		faq: [
			{
				q: 'Will the town suffer if I stay away for a few days?',
				a: 'No. Goods do not spoil and residents do not leave. You return to find the queued work finished.'
			},
			{
				q: 'Do I lose coins if I put a building in the wrong place?',
				a: 'Finished buildings can be moved or stored for free. Cancel one during construction and the coins come back.'
			},
			{
				q: 'What if I spend everything?',
				a: 'Raw materials such as timber cost nothing to produce. Make a batch, sell it and you are moving again.'
			},
			{
				q: 'Can I play in portrait?',
				a: 'No, the game is landscape only. If the text feels small, enlarge it in Settings.'
			},
			{
				q: 'How do I find out what to do next?',
				a: 'The goal at the top and a ring on the screen point to the next step. If you hid the guide, the Ledger turns it back on.'
			}
		],
		support: landingSupport.en
	}
};
