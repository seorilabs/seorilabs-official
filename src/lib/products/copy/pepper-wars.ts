import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/pepper-wars/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const pepperWarsLanding: AppLandingSet = {
	ko: {
		metaTitle: '후추 전쟁 - 빚과 마감이 있는 턴제 항해 무역 게임',
		metaDescription:
			'빚을 안고 출항해 정해진 날짜 안에 순자산 목표를 채우는 턴제 무역 게임입니다. 여섯 항해의 조건, 시세가 움직이는 규칙, 해전과 항구 인수, 첫 출항 요령을 담았습니다.',
		kicker: '마감과 빚이 있는 16세기 무역',
		title: '후추 전쟁: 항해 무역 게임',
		lead: '항해마다 시작 자금과 빚, 기한, 목표가 정해져 있는 턴제 무역 게임입니다. 90일짜리 첫 출항부터 720일 동안 대양을 다투는 마지막 항해까지, 목표를 이루면 성적에 따라 인장을 받습니다.',
		quickFacts: [
			'한 번 구매하는 유료 게임',
			'광고와 추가 결제 없음',
			'인터넷 연결 없이 플레이',
			'항해 6개와 자유 항해',
			'한국어 포함 9개 언어'
		],
		installCtaTitle: '리스본 조합에 진 빚부터 갚아 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '15세 이상',
		sections: [
			{
				kind: 'prose',
				id: 'deadline',
				title: '돈이 아니라 날짜를 먼저 계산합니다',
				paragraphs: [
					'항구 안에서 사고파는 동안에는 날짜가 가지 않습니다. 시간은 바다에서 흐르고, 하루마다 선원 급료와 배 유지비가 나갑니다. 800을 남기는 일주일짜리 항로가 1,200을 남기는 보름짜리 항로보다 나을 수 있습니다.',
					'빚에는 30일마다 이자가 붙습니다. 첫 출항은 5%이고 뒤의 항해에서는 6~7%입니다. 상환 기한까지 다 갚지 못하면 소지금, 예금, 화물, 배의 순서로 가져가며 배를 모두 잃으면 파산으로 끝납니다.',
					'항해 목표로 재는 순자산은 빚을 뺀 값입니다. 돈을 빌려 화물을 늘려도 그만큼 빚이 함께 잡히므로, 빌린 돈으로 낸 이익만 성적이 됩니다.'
				],
				media: [
					shot(
						'02-chart',
						'인도양 지도에서 7일 거리 수라트의 화물 손익 398과 15일 거리 호르무즈의 8,160을 견주는 목적지 화면'
					),
					shot(
						'03-voyage',
						'캘리컷에서 호르무즈로 가는 4일째, 지금까지 든 항해 비용 678이 표시된 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'voyages',
				title: '여섯 항해는 이기는 법이 서로 다릅니다',
				items: [
					{
						title: '첫 출항, 90일',
						body: '바르카 한 척과 500두카트, 빚 1,500두카트로 시작해 순자산 4,000두카트를 만듭니다. 항구는 다섯 곳이고 해전이 없어 거래를 익히기 좋습니다.'
					},
					{
						title: '지중해의 상인, 150일',
						body: '베네치아에서 출발해 30,000두카트를 모읍니다. 이때부터 해적을 만나므로 대포와 선원에도 돈을 나눠 써야 합니다.'
					},
					{
						title: '인도 항로, 360일',
						body: '희망봉을 돌아 인도양까지 나갑니다. 목표는 70,000두카트이고, 항속 일수가 모자란 배로는 중간에 선원을 잃습니다.'
					},
					{
						title: '은과 비단, 300일',
						body: '말라카에서 정크선으로 시작해 아시아 안에서만 장사합니다. 항구에 투자할 수 있고 목표는 130,000두카트입니다.'
					},
					{
						title: '카리브의 사략선, 240일',
						body: '순자산 대신 약탈 수익 25,000두카트를 재는 항해입니다. 사략 허가장을 들고 시작합니다.'
					},
					{
						title: '대양의 패권, 720일',
						body: '순자산 600,000두카트와 함께 항구 세 곳을 손에 넣어야 합니다. 목표를 이루면 여섯 세력 중 하나로 360일을 보내는 자유 항해가 열립니다.'
					}
				],
				media: [
					shot(
						'06-result',
						'인도 항로를 300일 만에 끝내고 목표 70,000두카트의 두 배가 넘는 175,000두카트로 금 인장을 받은 결산 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'market',
				title: '한 개를 팔 때마다 값이 다시 매겨집니다',
				items: [
					{
						title: '나눠 팔기',
						body: '시세는 항구에 쌓인 재고를 따라 한 개 단위로 바뀝니다. 후추 150개를 한 항구에 쏟으면 마지막 한 개는 첫 개보다 훨씬 싸게 팔립니다. 남은 재고는 하루에 8%씩 제자리로 돌아갑니다.'
					},
					{
						title: '산지와 소비지',
						body: '산지에서는 기준가의 0.6배, 찾는 항구에서는 1.55배가 출발점입니다. 여기에 항구 재고에 따라 0.4배에서 3배까지 다시 곱해집니다.'
					},
					{
						title: '급구 소식',
						body: '어떤 항구가 물건을 급히 찾으면 보통 시세의 125~145%를 쳐줍니다. 첫 출항과 마지막 항해에서는 먼 항구의 대량 주문이 160~185%까지 오르기도 합니다. 소식은 예상 항해 일수에 사흘을 더한 날까지 살아 있으니, 바로 떠나면 보통 늦지 않습니다.'
					},
					{
						title: '관세와 평판',
						body: '팔 때 내는 관세는 10%에서 시작하고 그 세력의 평판이 오르면 낮아집니다. 내 소유가 된 항구에서는 내지 않습니다.'
					},
					{
						title: '시세 장부와 소문',
						body: '장부에는 확인한 시세와 그 뒤로 지난 날이 남습니다. 주점에서 30두카트를 내면 다른 항구의 시세 두 건을 더 알 수 있습니다.'
					}
				],
				media: [
					shot(
						'01-market',
						'45% 오른 리스본에서 후추 150개를 팔면 9,558두카트가 남고 관세는 8.5%라고 보여 주는 거래 화면'
					)
				]
			},
			{
				kind: 'prose',
				id: 'battle',
				title: '대포로 이기는 길과 돈으로 이기는 길',
				paragraphs: [
					'해전은 라운드마다 양쪽이 함께 움직입니다. 멀리서는 대포 위력이 절반이고 가까우면 온전히 나옵니다. 다가가는 라운드에는 피해를 25% 더 받지만, 배를 붙이면 백병전을 걸 수 있습니다. 상대 선원을 처음의 4분의 1 아래로 줄이면 배까지 빼앗습니다.',
					'싸우지 않는 방법도 있습니다. 첫 라운드에 소지금의 12%를 통행료로 내면 해적이 물러갑니다. 대포가 두 배 이상이면 상선에 항복을 권할 수도 있습니다. 지더라도 항해는 이어집니다. 다만 화물과 배, 소지금 절반을 잃고, 조합이 2,000두카트에 내주는 바르카 한 척으로 열흘 뒤에 다시 시작합니다. 조합에 예금해 둔 돈은 그대로 남습니다.',
					'항구를 얻는 방법 역시 둘입니다. 지분을 모두 사고 평판 50을 채워 인수하거나, 수비 함대와 요새, 수비대를 차례로 꺾습니다. 공략은 빠른 대신 평판이 40 떨어지고 수비대 유지비가 계속 듭니다.'
				],
				media: [
					shot(
						'04-battle',
						'갤리온이 낀 내 함대가 해적과 근거리에서 마주 서서 포격, 접근, 통행료를 고르는 화면'
					),
					shot('05-siege', '마닐라 요새의 성벽을 포격하는 항구 공략 2단계 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'first-run',
				title: '첫 출항 90일을 넘기는 요령',
				items: [
					{
						title: '포도주를 런던으로',
						body: '리스본의 포도주는 런던이 찾는 물건입니다. 런던에서는 양모를 실어 돌아오면 빈 배로 오가는 날이 없습니다.'
					},
					{
						title: '항해비는 남기고 사기',
						body: '첫 안내 동안에는 최대 버튼이 항해비를 빼고 수량을 정해 주지만, 안내가 끝나면 직접 남겨야 합니다. 급료가 모자라면 조합이 대신 내고 그 1.5배를 빚에 더합니다.'
					},
					{
						title: '화물칸 개조는 일찍',
						body: '배의 화물칸은 두 번까지 넓힐 수 있습니다. 남은 날이 한 달도 안 되면 개조비를 되찾기 어려우니 초반에 하거나 그만두세요.'
					},
					{
						title: '12일마다 들어오는 상단',
						body: '첫 출항에서는 다른 상단이 12일마다 들어와 수입품 값을 크게 흔듭니다. 늘 팔던 항구가 막히면 장부에서 다른 판로를 찾으세요.'
					},
					{
						title: '빚 없이 일찍 끝내기',
						body: '목표를 채우고 빚이 없으면 항구에서 바로 결산할 수 있습니다. 목표의 1.5배면 은, 2.5배면 금 인장이니 더 벌지 여기서 멈출지 정하면 됩니다.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '구매 방식과 저장',
				bullets: [
					'유료 게임이며 가격은 Google Play에서 확인할 수 있습니다. 한 번 사면 여섯 항해와 자유 항해가 모두 들어 있습니다.',
					'광고와 인앱 상품이 없습니다. 두카트와 인장은 항해에서만 얻습니다.',
					'앱이 인터넷 권한을 쓰지 않아 계정을 만들거나 이용 통계를 보내지 않습니다.',
					'진행 중인 항해와 도감, 선장 등급은 이 기기에 저장됩니다. 다른 기기로 옮기는 기능은 없습니다.'
				]
			}
		],
		faq: [
			{
				q: '다음 항해는 어떻게 열리나요?',
				a: '앞 항해의 목표를 달성하면 열립니다. 동 인장이면 충분하고, 은이나 금 인장을 노려 지난 항해를 다시 할 수도 있습니다.'
			},
			{
				q: '선장 특성은 언제부터 고를 수 있나요?',
				a: '두 번째 항해의 목표를 달성하면 첫 칸이 생기고, 선장 등급 6과 12에서 한 칸씩 늘어납니다. 사고파는 값의 차이를 30% 줄이는 흥정꾼, 함대 속도를 올리는 순풍 등 18가지가 있습니다.'
			},
			{
				q: '배는 아무 항구에서나 살 수 있나요?',
				a: '조선소마다 만드는 배가 다릅니다. 화물칸이 가장 큰 플라위트는 안트베르펜과 런던에서, 대포가 가장 많은 갤리온은 세비야, 런던, 아바나, 마닐라에서 팝니다.'
			},
			{
				q: '해적질을 하면 불이익이 있나요?',
				a: '공격한 세력의 평판이 떨어지고 악명이 쌓입니다. 평판이 영하 60보다 낮으면 그 세력의 항구에 들어가지 못하고, 악명 40부터는 해군이, 70부터는 현상금 사냥꾼이 쫓습니다.'
			},
			{
				q: '소금과 나침반과는 무엇이 다른가요?',
				a: '소금과 나침반은 끝나는 날 없이 발견과 허가로 세계를 넓히는 무료 게임입니다. 후추 전쟁은 정해진 날짜 안에 목표를 채우는 판을 하나씩 깨며, 사고 난 뒤에는 결제할 것이 없습니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Pepper Wars - Turn-Based Sea Trading With Debt and Deadlines',
		metaDescription:
			'Sail out in debt and hit a net-worth goal before time runs out. The six voyages, how prices move, battles, buying ports and first-run tips.',
		kicker: '16th-century trade against the calendar',
		title: 'Pepper Wars: Sea Trading Game',
		lead: 'Every voyage in this turn-based trading game hands you a purse, a debt, a deadline and a goal. The first lasts 90 days and the last fights over the oceans for 720. Meet the goal and your result earns a seal.',
		quickFacts: [
			'Paid game, one purchase',
			'No ads or extra purchases',
			'Plays without a connection',
			'Six voyages plus a free voyage',
			'English and 8 more languages'
		],
		installCtaTitle: 'Start by paying back the Lisbon guild',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone 10+',
		sections: [
			{
				kind: 'prose',
				id: 'deadline',
				title: 'Count the days before the ducats',
				paragraphs: [
					'Trading inside a port takes no time. Days pass at sea, and each one costs crew wages and ship upkeep. A one-week route that earns 800 can beat a two-week route that earns 1,200.',
					'Debt grows every 30 days, by 5% on the first voyage and 6 to 7% later. If you have not cleared it by its due date, the guild takes your cash, then your deposit, then cargo, then ships. Lose every ship and the voyage ends in bankruptcy.',
					'Net worth, the figure most voyages measure, is counted after debt. Borrowing buys more cargo but adds the same amount to what you owe, so only the profit you make with the loan counts.'
				],
				media: [
					shot(
						'02-chart',
						'The Indian Ocean chart comparing cargo profit before voyage costs: 398 for Surat, 7 days away, and 8,160 for Hormuz, 15 days away',
						true
					),
					shot(
						'03-voyage',
						'Day four of the passage from Calicut to Hormuz, with 678 ducats of voyage costs so far',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'voyages',
				title: 'Each of the six voyages is won differently',
				items: [
					{
						title: 'First Voyage, 90 days',
						body: 'One barca, 500 ducats and a 1,500 debt must become 4,000 in net worth. Only five ports are open and nobody attacks you, so it teaches trade alone.'
					},
					{
						title: 'The Mediterranean, 150 days',
						body: 'You leave Venice aiming for 30,000. Pirates appear from here on, so part of the money has to go to guns and crew.'
					},
					{
						title: 'The India route, 360 days',
						body: 'Round the Cape into the Indian Ocean for 70,000. A ship without enough range loses crew on the way.'
					},
					{
						title: 'Silver and silk, 300 days',
						body: 'Start in Malacca with a junk and trade entirely within Asia. You can now invest in ports, and the goal is 130,000.'
					},
					{
						title: 'The Caribbean privateer, 240 days',
						body: 'This one counts plunder instead of net worth: 25,000 ducats of it. You begin with a letter of marque.'
					},
					{
						title: 'Ruling the oceans, 720 days',
						body: 'Hold three ports and reach 600,000. Reaching the goal opens the free voyage, 360 days under any of six flags.'
					}
				],
				media: [
					shot(
						'06-result',
						'The India route finished in 300 days with 175,000 ducats against a goal of 70,000, earning a gold seal',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'market',
				title: 'The price is set again for every unit you sell',
				items: [
					{
						title: 'Split the cargo',
						body: 'Prices follow the stock in port, one unit at a time. Dump 150 pepper in a single harbor and the last sack sells for far less than the first. Stock drifts back by 8% a day.'
					},
					{
						title: 'Where it grows, where it sells',
						body: 'Goods start at 0.6 times the base price where they are produced and 1.55 times where they are wanted. Stock levels then multiply that by anything from 0.4 to 3.'
					},
					{
						title: 'Rush orders',
						body: 'A port in a hurry usually pays 125 to 145% of the market price. On the first and last voyages, bulk orders from distant ports can reach 160 to 185%. The offer lasts for the expected sailing time plus three days, so leaving right away usually gets you there.'
					},
					{
						title: 'Tariffs and standing',
						body: 'Selling is taxed at 10% to begin with, less as your standing with that power improves, and not at all in a port you own.'
					},
					{
						title: 'The ledger and the tavern',
						body: 'Your ledger keeps each price you have seen and its age. For 30 ducats a tavern rumor adds two more prices from elsewhere.'
					}
				],
				media: [
					shot(
						'01-market',
						'Selling 150 pepper in Lisbon at a price up 45%, for 9,558 profit after an 8.5% tariff',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'battle',
				title: 'Win with cannon or win with money',
				paragraphs: [
					'Battles go round by round. Guns do half damage at long range and full damage up close. The round you spend closing in costs you 25% more damage, but once alongside you can board. Cut the enemy crew below a quarter and the ship is yours.',
					'You can also avoid the fight. In the first round, 12% of your purse buys off a pirate, and a merchant may surrender if you carry at least twice the guns. Losing does not end the voyage, but it takes your cargo, your ships and half your cash. Ten days later you restart with a barca the guild sells you for 2,000 ducats. Money on deposit there stays safe.',
					'Ports change hands in two ways as well. Buy every share and raise your standing to 50, or beat the guard fleet, the fort and the garrison in turn. A siege is quicker, costs 40 standing and leaves you paying for a garrison.'
				],
				media: [
					shot(
						'04-battle',
						'A player fleet with a galleon facing pirates at close range, choosing between broadside, closing in and paying the toll',
						true
					),
					shot('05-siege', 'The second stage of a siege, bombarding the walls of Manila', true)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-run',
				title: 'Getting through the first 90 days',
				items: [
					{
						title: 'Take wine to London',
						body: 'London wants the wine that Lisbon produces. Load wool for the way back and you never sail empty.'
					},
					{
						title: 'Keep money for the trip',
						body: 'The Max button sets travel money aside only while the opening guide is running. After that you have to keep it back yourself. If wages fall short, the guild pays and adds one and a half times the amount to your debt.'
					},
					{
						title: 'Refit the hold early',
						body: 'A ship’s hold can be widened twice. With less than a month left the cost is hard to earn back, so do it early or skip it.'
					},
					{
						title: 'Convoys every 12 days',
						body: 'On this voyage a rival convoy arrives every 12 days and shakes import prices. If your usual port is flooded, look through the ledger for another buyer.'
					},
					{
						title: 'Finish early if you like',
						body: 'With the goal met and no debt, you can settle the voyage in any port. A silver seal takes 1.5 times the goal and gold takes 2.5, so decide whether to keep earning.'
					}
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Buying the game and saving',
				bullets: [
					'Pepper Wars is a paid game. See Google Play for the price. One purchase includes all six voyages and the free voyage.',
					'It has no ads and nothing else to buy. Ducats and seals come only from sailing.',
					'The app does not use the internet permission, so it creates no account and sends no usage statistics.',
					'Your current voyage, codex and captain rank are saved on this device. There is no transfer to another one.'
				]
			}
		],
		faq: [
			{
				q: 'How do I unlock the next voyage?',
				a: 'Reach the goal of the one before it. A bronze seal is enough, and you can replay earlier voyages for silver or gold.'
			},
			{
				q: 'When can I use captain traits?',
				a: 'The first slot comes with the second voyage’s goal, and captain ranks 6 and 12 add one each. There are 18 traits, such as Haggler, which narrows the gap between buying and selling by 30%, and Fair Winds, which speeds up the fleet.'
			},
			{
				q: 'Can I buy any ship in any port?',
				a: 'Each yard builds its own types. The fluyt, with the largest hold, comes from Antwerp and London. The galleon, with the most guns, is sold in Seville, London, Havana and Manila.'
			},
			{
				q: 'What happens if I turn to piracy?',
				a: 'You lose standing with your victims and gain infamy. Below minus 60 standing, that power’s ports refuse you. Navies hunt you from 40 infamy and bounty hunters from 70.'
			},
			{
				q: 'How is this different from Salt & Compass?',
				a: 'Salt & Compass is free and has no end date; you widen one world through discovery and permits. Pepper Wars is a set of separate runs with a goal and a closing day, and there is nothing to pay for after the purchase.'
			}
		],
		support: landingSupport.en
	}
};
