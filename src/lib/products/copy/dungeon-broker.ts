import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/dungeon-broker/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const dungeonBrokerLanding: AppLandingSet = {
	ko: {
		metaTitle: '던전 암상인 - 30일 안에 빚을 갚는 판타지 거래 게임',
		metaDescription:
			'하루 10% 복리로 불어나는 1만 골드 빚을 30일 안에 갚는 판타지 거래 게임입니다. 여섯 구역의 시세, 금수품 검문의 확률, 가방과 용병을 사는 순서, 결말의 조건을 정리했습니다.',
		kicker: '30일짜리 암시장 장사',
		title: '던전 암상인',
		lead: '3,000골드를 들고 빚 10,000골드를 진 채 시작합니다. 여섯 구역을 오가며 싸게 사서 비싸게 팔고, 30일째에 남은 돈으로 결말이 정해집니다. 한 판이 짧은 대신 이자가 매우 빠르게 붙습니다.',
		quickFacts: [
			'한 번 구매하는 유료 게임',
			'광고와 추가 결제 없음',
			'한 판은 게임 속 30일',
			'결말 6가지와 품목 도감',
			'한국어 포함 9개 언어'
		],
		installCtaTitle: '첫 이자가 붙기 전에 장사를 시작하세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'prose',
				id: 'debt',
				title: '이동할 때만 하루가 가고, 그때마다 빚이 늘어납니다',
				paragraphs: [
					'한 구역 안에서는 몇 번을 사고팔아도 시간이 멈춰 있습니다. 다른 구역으로 옮기는 순간 하루가 지나고, 남은 빚의 10%가 이자로 더해집니다. 이자에도 다시 이자가 붙어서, 한 푼도 갚지 않고 30일째를 맞으면 10,000골드가 158,706골드가 됩니다.',
					'빚은 어느 구역에서든 갚을 수 있지만 수수료가 5% 붙습니다. 드워프 광산촌에 직접 가면 수수료가 없고, 모자란 밑천을 더 빌릴 수도 있습니다. 빚의 한도는 50,000골드입니다.',
					'물건으로 하루에 10%보다 더 벌 수 있으면 갚지 않고 굴리는 편이 낫고, 그렇지 못하면 바로 갚는 편이 낫습니다. 가방이 작은 초반에는 살 수 있는 양이 금방 차므로 남는 돈으로 빚을 줄이기 좋습니다.'
				],
				media: [
					shot(
						'01-debt',
						'저울과 차용증 그림 아래에 10,000골드, 매일 10% 복리, 기한 30일이라는 자막이 나오는 시작 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'districts',
				title: '여섯 구역은 싼 물건과 위험이 다릅니다',
				items: [
					{
						title: '슬럼가',
						body: '슬라임 젤과 단검, 버섯처럼 싼 물건을 기준가의 80~84%에 팝니다. 가방이 작을 때 들르기 좋습니다. 위험도, 곧 도착할 때 사건이 날 확률은 42%입니다.'
					},
					{
						title: '던전 입구 캠프',
						body: '슬라임 젤이 가장 싼 곳입니다. 만드라고라는 32%, 버섯은 25% 비싸게 쳐주니 밀림에서 사 온 약초를 팔 수 있습니다.'
					},
					{
						title: '엘프의 밀림',
						body: '만드라고라와 버섯, 향수가 쌉니다. 거꾸로 단검은 기준가보다 28% 비싸서 광산촌이나 캠프에서 가져오면 남습니다.'
					},
					{
						title: '드워프 광산촌',
						body: '위험도 28%로 가장 안전합니다. 수수료 없는 상환과 대출이 여기서만 되고, 드래곤의 심장 파편도 기준가보다 싸게 나옵니다.'
					},
					{
						title: '마법탑',
						body: '흑마법 스크롤과 주사위가 싸고, 값의 출렁임은 다른 곳의 1.35배입니다. 전날 시세가 그대로 이어지리라 믿기 어렵습니다.'
					},
					{
						title: '왕도 귀족 지구',
						body: '모든 품목을 28% 비싸게 쳐줍니다. 그만큼 사는 값도 비싸고 위험도는 56%로 가장 높으니, 팔 것을 모아 들르는 곳입니다.'
					}
				],
				media: [
					shot(
						'03-map',
						'구역마다 위험도와 시세 특징, 이동하면 붙을 이자 940골드와 용병 유지비 250골드를 알려 주는 지도'
					),
					shot(
						'02-market',
						'귀족 지구에서 값이 뛴 흑마법 스크롤을 8,674골드에 팔아 산 값의 여섯 배가 넘는 이익을 보는 화면'
					)
				]
			},
			{
				kind: 'prose',
				id: 'inspection',
				title: '검문은 금수품을 들고 있을 때만 걸립니다',
				paragraphs: [
					'품목 열 가지 가운데 여섯 가지가 금수품입니다. 가장 비싼 드래곤의 심장 파편과 값이 크게 뛰는 흑마법 스크롤이 여기에 들어갑니다. 금수품이 하나도 없으면 성기사단의 검문은 일어나지 않고, 하나를 더 들 때마다 이동 중 사건이 날 확률이 0.8%포인트씩 최대 16%포인트까지 오릅니다.',
					'검문에 걸리면 셋 중 하나를 고릅니다. 뇌물은 현금의 18%를 내고 반드시 통과합니다. 도주는 기본 45%, 싸움은 35%의 확률로 성공하고 용병이 확률을 올려 줍니다. 도주에 실패하면 금수품 40%와 벌금을, 싸움에서 지면 금수품 절반과 더 큰 벌금을 잃습니다.',
					'뇌물은 가진 현금을 기준으로 매기므로, 돈을 물건으로 바꿔 둔 직후라면 적게 듭니다. 다만 최소 150골드이고, 그만큼도 없으면 뇌물을 고를 수 없습니다. 사건이 두 번 이어지면 다음 이동은 조용하다는 점도 기억해 두세요.'
				],
				media: [
					shot(
						'04-inspection',
						'성기사단 검문에서 뇌물 2,555골드는 100%, 도망은 78%, 싸움은 50%의 성공 확률을 보여 주는 선택 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'gear',
				title: '번 돈을 어디에 먼저 쓸까요',
				items: [
					{
						title: '가방 40칸, 2,500골드',
						body: '처음 가방은 20칸입니다. 값싼 물건으로 시작하므로 칸 수가 곧 하루 이익의 한도가 됩니다. 첫 이익으로 가장 먼저 살 만합니다.'
					},
					{
						title: '가방 75칸과 130칸',
						body: '각각 9,500골드와 28,000골드입니다. 비싼 물건은 한 곳의 재고가 몇 개뿐이라, 다루는 품목이 늘어난 뒤에야 칸이 모자랍니다.'
					},
					{
						title: '도적',
						body: '고용비 1,500골드에 하루 100골드입니다. 도주 확률을 28%포인트 올려, 금수품을 들고 다닐 때 뇌물 대신 달아날 수 있게 합니다.'
					},
					{
						title: '마법사',
						body: '사는 값을 7% 깎고 뇌물도 줄여 줍니다. 고용비 2,200골드에 하루 150골드가 드니, 매일 2,200골드어치 넘게 사야 유지비를 뽑습니다.'
					},
					{
						title: '전사',
						body: '싸움의 승률을 30%포인트, 전리품을 40% 늘립니다. 산적이나 몬스터를 만났을 때 쓸모가 큽니다.'
					}
				],
				media: [
					shot('05-gear', '빚 장부 10,340골드와 75칸 가방 9,500골드, 용병 두 명을 고용한 장비 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'first-days',
				title: '첫 판에서 자주 막히는 곳',
				items: [
					{
						title: '처음 며칠은 금수품 없이',
						body: '단검과 만드라고라, 버섯, 슬라임 젤은 금수품이 아닙니다. 캠프와 밀림, 광산촌을 돌면 검문 걱정 없이 밑천을 늘릴 수 있습니다.'
					},
					{
						title: '호외는 사는 날과 파는 날이 다릅니다',
						body: '이동할 때마다 72%의 확률로 호외가 나옵니다. 값이 내린 물건은 재고도 늘어나니 그날 사 두고, 오른 물건은 가방에 있을 때만 팔면 됩니다. 구역을 옮기면 시세가 새로 정해지므로, 오른 값에 사서 내일을 기대하는 것은 손해 보기 쉽습니다.'
					},
					{
						title: '가방을 비우고 끝내기',
						body: '30일째에 남은 물건은 그때 있는 구역의 시세로 팔린 것으로 칩니다. 마지막 이동은 귀족 지구처럼 비싸게 쳐주는 곳으로 잡으세요.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'endings',
				title: '결말은 마지막 현금과 장사한 방법으로 갈립니다',
				paragraphs: [
					'빚을 다 갚지 못하면 광산의 채무 노예가 됩니다. 갚고 남은 돈이 20,000골드에 못 미치면 자유로운 빈털터리, 그 이상이면 길거리 상인이고, 100,000골드부터는 암시장의 지배자가 됩니다.',
					'마왕의 자금줄은 350,000골드를 모으거나, 220,000골드를 모으면서 사고판 물건 개수의 절반 이상을 금수품으로 채우면 나옵니다. 1,000,000골드를 넘기면 왕국의 숨은 실세로 끝납니다. 이 결말에는 금수품 비중 조건이 없습니다.'
				],
				media: [
					shot('06-ending', '순자산 130만 골드로 왕국의 숨은 실세 결말에 오른 마지막 결산 화면')
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '가격과 데이터',
				bullets: [
					'유료 게임이고 가격은 Google Play 상품 페이지에 나옵니다. 구매 뒤에 따로 살 것은 없습니다.',
					'광고를 보여 주지 않습니다. 게임 안의 골드도 현금으로 팔지 않습니다.',
					'인터넷 권한이 없는 앱이라 회원 가입이나 이용 통계 전송이 없고, 비행기 모드에서도 똑같이 돌아갑니다.',
					'진행 중인 장사와 결말 기록, 도감은 휴대전화 안에만 저장합니다. 앱을 지우면 함께 지워질 수 있습니다.'
				]
			}
		],
		faq: [
			{
				q: '빚이 한도를 넘으면 바로 끝나나요?',
				a: '아니요. 도중에 파산으로 끝나는 일은 없고 30일째에 한 번 결산합니다. 한도는 새로 빌릴 때만 적용됩니다.'
			},
			{
				q: '용병은 같은 직업을 여러 명 쓸 수 있나요?',
				a: '네. 세 자리를 같은 직업으로 채워도 됩니다. 마법사 세 명이면 사는 값이 21% 내려가지만 유지비가 하루 450골드입니다.'
			},
			{
				q: '수상한 비약은 마셔도 되나요?',
				a: '기본 성공 확률은 55%입니다. 성공하면 가방이 8칸 늘고 실패하면 4칸 줄어듭니다. 마법사가 있으면 확률이 15%포인트씩 올라갑니다.'
			},
			{
				q: '확률을 모르고 골라야 하나요?',
				a: '사건마다 선택지 옆에 성공 확률과 드는 돈이 표시됩니다. 용병의 도움까지 더한 값이므로 그대로 믿고 비교하면 됩니다.'
			},
			{
				q: '서리랩스의 항해 무역 게임과 어떻게 다른가요?',
				a: '배와 항로 대신 가방 칸과 여섯 구역만 다룹니다. 후추 전쟁의 첫 항해가 90일인 데 비해 이쪽은 30일이고, 매일 붙는 이자와 이동 중의 사건이 승부를 가릅니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Dungeon Broker - A 30-Day Fantasy Black Market Trading Game',
		metaDescription:
			'Clear a 10,000 gold debt that grows 10% a day before day 30. District prices, inspection odds, what to buy first and how each ending is reached.',
		kicker: 'Thirty days on the black market',
		title: 'Dungeon Broker',
		lead: 'You start with 3,000 gold and owe 10,000. Move between six districts, buy low, sell high, and on day 30 whatever is left decides your ending. A run is short, and the interest is brutal.',
		quickFacts: [
			'Paid game, one purchase',
			'No ads, nothing else to buy',
			'One run is 30 in-game days',
			'Six endings and an item codex',
			'English and 8 more languages'
		],
		installCtaTitle: 'Open for business before the interest lands',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone 10+',
		sections: [
			{
				kind: 'prose',
				id: 'debt',
				title: 'Only travel uses up a day, and every day feeds the debt',
				paragraphs: [
					'Inside a district you can trade as often as you like while the clock stands still. Moving to another one ends the day and adds 10% of your remaining debt. Interest earns interest: pay nothing, and 10,000 gold becomes 158,706 by day 30.',
					'You can repay from anywhere for a 5% fee. The Dwarven Mine takes payment without the fee and will also lend you more, up to a total debt of 50,000.',
					'If your goods earn more than 10% a day, keep the money working. If they do not, repay. Early on a small bag fills quickly, so spare cash is best used against the debt.'
				],
				media: [
					shot(
						'01-debt',
						'The opening scene of a scale and a loan note, captioned 10,000 gold at 10% daily interest, 30 days to pay',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'districts',
				title: 'Six districts, each with its bargains and dangers',
				items: [
					{
						title: 'The slums',
						body: 'Slime gel, daggers and mushrooms sell for 80 to 84% of the base price. Handy while your bag is small. Its risk, the chance of an event as you arrive, is 42%.'
					},
					{
						title: 'The dungeon camp',
						body: 'The cheapest slime gel anywhere. It pays 32% extra for mandrake and 25% extra for mushrooms, so bring herbs from the jungle.'
					},
					{
						title: 'The elven jungle',
						body: 'Mandrake, mushrooms and perfume are cheap. Daggers fetch 28% over base, which makes them worth carrying in from the mine or the camp.'
					},
					{
						title: 'The dwarven mine',
						body: 'The safest stop at 28% risk, and the only place for loans and fee-free repayment. Dragon heart shards also sell below base here.'
					},
					{
						title: 'The mage tower',
						body: 'Forbidden scrolls and dice are cheap, and prices swing 1.35 times as hard as elsewhere. Do not count on yesterday’s price.'
					},
					{
						title: 'The noble quarter',
						body: 'Everything costs 28% more, for you as well as for the nobles. Risk is the highest at 56%, so come here to sell a full bag.'
					}
				],
				media: [
					shot(
						'03-map',
						'The district map with risk levels and price notes, warning that travel adds 940 gold of interest and 250 of upkeep',
						true
					),
					shot(
						'02-market',
						'Selling forbidden scrolls in the noble quarter at a surging 8,674 gold, more than seven times what they cost',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'inspection',
				title: 'Inspections only happen when you carry contraband',
				paragraphs: [
					'Six of the ten goods are contraband, including the dragon heart shard, the most expensive item, and the forbidden scroll. Carry none and the paladins never stop you. Each piece you add raises the chance of an event on the road by 0.8 points, up to 16.',
					'When they do stop you, there are three answers. A bribe costs 18% of your cash and always works. Running succeeds 45% of the time and fighting 35%, before mercenaries help. Fail to run and you lose 40% of the contraband plus a fine. Lose the fight and it is half, with a larger fine.',
					'The bribe is based on cash in hand, so it is cheap right after you have turned your money into goods. The minimum is 150 gold, though, and with less than that you cannot bribe at all. And once two events happen in a row, the next trip is always quiet.'
				],
				media: [
					shot(
						'04-inspection',
						'A paladin inspection offering a 2,555 gold bribe at 100%, running at 78% and fighting at 50%',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'gear',
				title: 'What to spend the first profits on',
				items: [
					{
						title: 'The 40-slot bag, 2,500 gold',
						body: 'You begin with 20 slots and cheap goods, so slots cap what a day can earn. This is usually the first thing to buy.'
					},
					{
						title: 'The 75 and 130-slot bags',
						body: 'They cost 9,500 and 28,000. Expensive goods come only a few at a time, so you run out of room later, once you deal in many kinds.'
					},
					{
						title: 'Rogue',
						body: 'Costs 1,500 to hire and 100 a day. Adds 28 points to your chance of escape, so you can run with contraband instead of paying.'
					},
					{
						title: 'Mage',
						body: 'Takes 7% off what you buy and lowers bribes. A mage costs 2,200 to hire and 150 a day, so the upkeep is covered only when you buy more than about 2,200 gold of goods daily.'
					},
					{
						title: 'Warrior',
						body: 'Adds 30 points to fights and 40% to loot, which matters most against bandits and monsters.'
					}
				],
				media: [
					shot(
						'05-gear',
						'The gear screen with a 10,340 gold debt ledger, a 75-slot bag for 9,500 and two mercenaries hired',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'first-days',
				title: 'Where first runs go wrong',
				items: [
					{
						title: 'Skip contraband for a few days',
						body: 'Daggers, mandrake, mushrooms and slime gel are all legal. A loop of camp, jungle and mine builds your stake with no inspections.'
					},
					{
						title: 'Headlines are for buying low or selling stock',
						body: 'Each trip has a 72% chance of news. A crash also brings extra stock, so buy that day. A surge helps only if the item is already in your bag, because prices are rolled again as soon as you move.'
					},
					{
						title: 'End in the right place',
						body: 'Goods left on day 30 are sold at the price of the district you are standing in. Make the last trip to one that pays well, such as the noble quarter.'
					}
				]
			},
			{
				kind: 'prose',
				id: 'endings',
				title: 'Your last balance and your methods pick the ending',
				paragraphs: [
					'Leave any debt unpaid and you finish as a slave in the mine. Clear it with less than 20,000 gold and you are free but penniless; above that you are a street peddler, and from 100,000 you rule the shadow market.',
					'The Demon Lord’s financier takes 350,000 gold, or 220,000 if at least half of the units you traded were contraband. Past 1,000,000 you become the hidden sovereign of the kingdom. That last one does not care what you traded in.'
				],
				media: [
					shot(
						'06-ending',
						'The final settlement with 1.3 million gold and the hidden sovereign ending',
						true
					)
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Price and data',
				bullets: [
					'This is a paid game; its Google Play page shows the price. There is nothing further to buy afterwards.',
					'No ads appear, and in-game gold is never sold for money.',
					'The app has no internet permission. It has no sign-up, sends no statistics, and runs the same in airplane mode.',
					'Your current run, endings and codex stay on the phone. Removing the app may erase them.'
				]
			}
		],
		faq: [
			{
				q: 'Does the run end if my debt passes the limit?',
				a: 'No. There is no bankruptcy midway; accounts are settled once, on day 30. The limit applies only to new loans.'
			},
			{
				q: 'Can I hire the same mercenary twice?',
				a: 'Yes, all three places can go to one class. Three mages cut buying prices by 21% and cost 450 gold a day.'
			},
			{
				q: 'Should I drink the strange potion?',
				a: 'It works 55% of the time. Success adds 8 bag slots and failure removes 4. Each mage improves the odds by 15 points.'
			},
			{
				q: 'Do I have to guess the odds?',
				a: 'No. Every event shows the success chance and the cost beside each choice, with your mercenaries already counted.'
			},
			{
				q: 'How does it compare with your sailing games?',
				a: 'There are no ships or sea routes, only bag slots and six districts. The first voyage in Pepper Wars lasts 90 days and a run here lasts 30, decided by daily interest and trouble on the road.'
			}
		],
		support: landingSupport.en
	}
};
