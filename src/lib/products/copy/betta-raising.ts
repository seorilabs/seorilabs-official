import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/betta-raising/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

export const bettaRaisingLanding: AppLandingSet = {
	ko: {
		metaTitle: '베타 아틀리에 - 베타 물고기 돌봄과 번식 수조 게임',
		metaDescription:
			'베타를 돌보고 짝지어 20품종 도감을 채우는 수조 게임입니다. 번식 조건과 걸리는 시간, 새끼가 물려받는 모습, 소환 확률과 보장, 인앱 상품의 내용을 그대로 적었습니다.',
		kicker: '돌보고 짝짓고 기록하는 수조',
		title: '베타 아틀리에',
		lead: '첫 베타 한 마리를 골라 먹이를 주고 물을 갈며 수조를 꾸려 가는 게임입니다. 사이가 좋아진 암수는 새끼를 낳고, 새끼는 부모의 꼬리와 색을 나눠 물려받습니다.',
		quickFacts: [
			'무료, 인앱 구매 있음',
			'광고 없음',
			'확률형 소환 있음, 확률 공개',
			'꼬리 모양 4가지, 20품종',
			'한국어 포함 8개 언어'
		],
		installCtaTitle: '첫 베타를 골라 수조를 열어 보세요',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: '전체이용가',
		sections: [
			{
				kind: 'feature-list',
				id: 'first-day',
				title: '첫날은 이 순서로 시작하면 됩니다',
				items: [
					{
						title: '첫 베타 고르기',
						body: '푸른 하프문, 붉은 크라운테일, 초록 플라캇 가운데 한 마리를 고릅니다. 세 마리는 꼬리와 색, 헤엄치는 모습이 다를 뿐 등급이 같으니 오래 보고 싶은 쪽을 고르세요. 첫 베타는 수컷입니다.'
					},
					{
						title: '먹이와 환수 마치기',
						body: '그날 먹이 주기와 물 갈기를 모두 끝내면 무료 소환 한 번이 열립니다. 처음 소환한 베타는 암컷으로 나오므로 바로 짝을 지을 수 있습니다.'
					},
					{
						title: '같은 수조에 두기',
						body: '두 마리를 한 수조에 넣고 물을 깨끗하게 지키면 5분마다 친밀도가 오릅니다. 첫 번식만은 친밀도를 따지지 않아서 기다릴 필요가 없습니다.'
					},
					{
						title: '번식 먹이 준비',
						body: '돌봄 코인 100개로 번식 먹이를 마련합니다. 첫 번식은 구애 5분, 알 5분이면 치어가 나옵니다.'
					}
				],
				media: [
					shot(
						'01-aquarium',
						'하프문과 크라운테일을 비롯한 베타 네 마리가 수초 사이를 헤엄치는 기본 수조 화면'
					),
					shot('02-care', '먹이, 환수, 관찰 버튼으로 베타의 상태를 돌보는 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'breeding',
				title: '번식이 안 될 때 확인할 것',
				items: [
					{
						title: '부모의 상태',
						body: '두 마리 모두 성체여야 하고 활력은 70 이상, 포만감은 40 이상, 스트레스는 40 이하여야 합니다. 어느 조건이 모자란지는 번식 화면의 표시로 확인할 수 있습니다.'
					},
					{
						title: '물과 사이',
						body: '수질 70 이상, 친밀도 60 이상이 필요합니다. 수질은 15분에 1씩 떨어지고 먹이를 주면 2가 더 떨어지며, 물을 갈면 100으로 돌아옵니다.'
					},
					{
						title: '수컷끼리 둔 수조',
						body: '아직 친하지 않은 수컷 둘이 한 수조에 있으면 다투면서 스트레스가 쌓입니다. 아누비아스, 미크로소리움, 유목 가운데 하나를 놓으면 스트레스가 두 배로 빨리 풀립니다.'
					},
					{
						title: '기다리는 시간',
						body: '두 번째 번식부터는 구애 1시간, 알 30분이 기본이고 부모의 별이 높으면 조금 짧아집니다. 치어가 성체가 되기까지는 4시간이 걸리며, 앱을 꺼 두어도 시간이 흐릅니다.'
					}
				],
				media: [
					shot(
						'04-breeding',
						'부모 한 쌍의 구애가 5분 남았고 알, 치어, 어린 개체, 성체 단계가 이어지는 번식 화면'
					)
				]
			},
			{
				kind: 'prose',
				id: 'heredity',
				title: '새끼는 부모를 이렇게 닮습니다',
				paragraphs: [
					'꼬리 모양은 부모 둘 중 하나를 그대로 따릅니다. 몸의 바탕색은 한쪽 부모에게서, 둘째 색은 다른 쪽에게서 오고 무늬는 둘 중 하나입니다. 그래서 같은 품종이라도 어떤 부모에게서 태어났는지에 따라 모습이 달라집니다.',
					'부모의 별이 높을수록 한 등급 위의 새끼가 나올 가능성이 커지고, 유료 상품인 인큐베이터를 사면 더 올라갑니다. 원하는 색이 있다면 그 색을 가진 베타를 부모로 남겨 두고, 보호 표시를 해 실수로 재료로 쓰지 않게 하세요.',
					'20품종 가운데 네 품종은 번식으로 나오지 않고 소환으로만 만날 수 있습니다. 도감에서 아직 못 본 품종을 누르면 어떤 부모가 필요한지, 아니면 그 품종이 속한 등급의 소환 확률이 얼마인지 알려 줍니다. 품종 하나의 확률은 소환 화면의 확률 버튼에서 확인하세요.'
				],
				media: [
					shot('06-book', '20품종 가운데 16종을 찾았고 하프문은 6종 중 5종이 채워진 도감 화면')
				]
			},
			{
				kind: 'prose',
				id: 'summon',
				title: '소환은 확률형이고, 확률은 이렇습니다',
				paragraphs: [
					'베타 만나기는 무작위로 베타가 나오는 확률형 소환입니다. 한 번에 진주 100개, 열 번에 900개를 씁니다. 진주는 놀면서도 모으지만 현금으로도 팔기 때문에, 돈을 내고 무작위 결과를 얻는 결제가 될 수 있습니다.',
					'한 번 소환할 때의 확률은 별 하나 55%, 별 둘 30%, 별 셋 12%, 별 넷 3%입니다. 열 번을 한꺼번에 하면 50%, 32%, 14%, 4%로 바뀌고 별 셋 이상이 적어도 한 마리 나옵니다. 같은 별 안에서는 품종마다 확률이 같습니다.',
					'별 넷이 나오지 않은 채 이어지면 30번째에는 반드시 나오고, 그때 아직 도감에 없는 품종이 먼저 나옵니다. 별 하나만 아홉 번 이어지면 열 번째는 별 둘 이상입니다. 품종별 확률은 소환 화면의 확률 버튼에서 볼 수 있습니다. 시작할 때 받는 진주 1,000개로 10회 소환을 한 번 해 볼 수 있습니다.'
				],
				media: [
					shot(
						'03-summon',
						'무료 하루 1회, 1회 진주 100, 10회 진주 900 버튼과 별 셋 이상 보장 문구가 있는 소환 화면'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'decor',
				title: '수조 분위기를 바꾸는 방법',
				items: [
					{
						title: '조명 다섯 가지',
						body: '보타니컬 조명으로 시작해 새벽, 낮, 노을, 밤을 하나씩 엽니다. 수조 여정이라는 목표 네 장을 마칠 때마다 한 가지가 늘어납니다.'
					},
					{
						title: '출석으로 받는 소품',
						body: '소품 여섯 가지 중 셋은 처음부터 있고, 나머지는 출석 도장 3개, 5개, 7개째에 받습니다.'
					},
					{
						title: '헤엄칠 자리 남기기',
						body: '장식을 너무 많이 놓을 수 없습니다. 수조의 65%는 베타가 헤엄칠 공간으로 비워 두어야 합니다.'
					}
				],
				media: [
					shot(
						'05-lighting',
						'보타니컬, 새벽, 낮, 노을, 밤 가운데 조명을 고르며 수조를 꾸미는 화면'
					)
				]
			},
			{
				kind: 'prose',
				id: 'real-betta',
				title: '실제 베타와 다른 점',
				paragraphs: [
					'게임에서는 수컷 여러 마리도 친해지면 함께 지냅니다. 실제 베타는 공격성이 강해 합사가 제한되며, 게임 안에도 같은 안내가 나옵니다. 여기 나오는 합사와 번식 시간은 놀이를 위한 규칙이니 실제 사육의 기준으로 삼지 마세요.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '인앱 상품과 기록',
				bullets: [
					'광고는 나오지 않습니다. 설치와 기본 플레이는 무료입니다.',
					'인앱 상품은 진주 묶음 네 가지, 진주와 코인을 담은 입문 패키지, 30일 동안 진주를 나눠 받는 보급서, 구애와 알 시간을 절반으로 줄이고 한 등급 위의 새끼가 나올 확률을 높이는 인큐베이터, 추가 수조입니다. 진주로 하는 소환은 결과가 무작위입니다.',
					'30일 보급서는 자동으로 갱신되지 않습니다. 하루치 진주는 그날 직접 받아야 하고, 받지 않은 날의 몫은 사라집니다.',
					'베타와 도감은 이 기기에 저장됩니다. 계정을 연결해도 옮겨지는 것은 구매 내역뿐이라, 앱을 지우면 키우던 베타를 잃을 수 있습니다.',
					'이용 통계를 수집합니다. 설정에서 데이터 분석 허용을 끄면 보내지 않습니다.'
				]
			}
		],
		faq: [
			{
				q: '돈을 쓰지 않고도 도감을 채울 수 있나요?',
				a: '16품종은 번식으로 얻을 수 있습니다. 소환으로만 나오는 네 품종도 돌봄을 마친 날마다 열리는 무료 소환과 미션, 도감 보상으로 모은 진주로 노릴 수 있지만, 무작위라서 언제 나올지는 정해져 있지 않습니다.'
			},
			{
				q: '며칠 접속하지 않으면 베타가 죽나요?',
				a: '죽지 않습니다. 수질은 자리를 비운 뒤 8시간까지만 떨어지고 40 아래로 내려가지 않습니다. 돌아와서 물을 갈고 먹이를 주면 다시 좋아집니다.'
			},
			{
				q: '합성 강화를 하면 재료 베타는 어떻게 되나요?',
				a: '같은 품종의 성체 한 마리가 재료로 쓰여 사라지고 되돌릴 수 없습니다. 보호했거나 전시 중인 베타, 번식 중인 부모는 재료로 고를 수 없습니다.'
			},
			{
				q: '무료 소환은 언제 다시 열리나요?',
				a: '협정 세계시 자정, 한국 시각으로 오전 9시에 날짜가 바뀝니다. 그 뒤 먹이와 환수를 다시 마치면 열립니다.'
			},
			{
				q: '계정을 연결하지 않고 구매해도 되나요?',
				a: '됩니다. 다만 그 구매는 이 기기에서만 쓸 수 있으니, 기기를 바꿀 계획이 있다면 설정에서 Google 계정을 연결해 두세요.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Betta Atelier - Betta Fish Care, Breeding and Aquarium Game',
		metaDescription:
			'Care for bettas, pair them and fill a book of 20 varieties. Breeding conditions, wait times, what fry inherit, and the exact summon odds.',
		kicker: 'An aquarium of care, pairs and records',
		title: 'Betta Atelier',
		lead: 'Choose one betta, feed it, keep its water clean and build an aquarium around it. Once a male and a female get along they breed, and the young share out their parents’ tails and colors.',
		quickFacts: [
			'Free, with in-app purchases',
			'No ads',
			'Random summons, with odds shown',
			'Four tail types, 20 varieties',
			'English and 7 more languages'
		],
		installCtaTitle: 'Pick a first betta and fill the tank',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android',
		contentRating: 'Everyone',
		sections: [
			{
				kind: 'feature-list',
				id: 'first-day',
				title: 'A good order for day one',
				items: [
					{
						title: 'Choose your first betta',
						body: 'A blue halfmoon, a red crowntail or a green plakat. They differ in tail, color and the way they swim but share the same rarity, so take the one you want to look at. Your first betta is male.'
					},
					{
						title: 'Feed and change the water',
						body: 'Finish both for the day and one free summon opens. The first betta you summon is female, so you have a pair right away.'
					},
					{
						title: 'Share one tank',
						body: 'Keep the two together in clean water and their affinity rises every five minutes. Your very first breeding skips the affinity check, so there is no need to wait.'
					},
					{
						title: 'Prepare breeding food',
						body: 'It costs 100 care coins. The first time, courtship takes five minutes and the eggs take five more.'
					}
				],
				media: [
					shot(
						'01-aquarium',
						'Four bettas, including a halfmoon and a crowntail, swimming among plants in the main tank',
						true
					),
					shot(
						'02-care',
						'The care screen with buttons to feed, change water and observe a betta',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'breeding',
				title: 'If a pair will not breed, check these',
				items: [
					{
						title: 'The parents',
						body: 'Both must be adults with vitality of 70 or more, fullness of 40 or more and stress of 40 or less. The breeding screen marks each condition you have met.'
					},
					{
						title: 'The water and the bond',
						body: 'You need water quality of 70 and affinity of 60. Quality drops by 1 every 15 minutes and by 2 with each feeding. A water change brings it back to 100.'
					},
					{
						title: 'Males in one tank',
						body: 'Two males who are not yet close will quarrel and build up stress. Anubias, java fern or driftwood lets stress fade twice as fast.'
					},
					{
						title: 'The wait',
						body: 'From the second time on, courtship takes an hour and eggs half an hour, a little less with high-star parents. Fry need four hours to become adults. Time passes while the app is closed.'
					}
				],
				media: [
					shot(
						'04-breeding',
						'A pair with five minutes of courtship left, followed by egg, fry, juvenile and adult stages',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'heredity',
				title: 'What the young take from each parent',
				paragraphs: [
					'The tail comes whole from one parent or the other. The main body color comes from one and the second color from the other, while the pattern follows either. Two bettas of the same variety can therefore look different depending on their parents.',
					'Parents with more stars have a better chance of young one rarity higher, and the paid incubator raises that chance further. If you are after a color, keep a betta that has it and mark it as protected so you do not use it up by mistake.',
					'Four of the 20 varieties never come from breeding and appear only in summons. Tap a missing entry in the species book to see which parents it needs, or the summon odds for its whole rarity. For the odds of a single variety, use the Odds button on the summon screen.'
				],
				media: [
					shot(
						'06-book',
						'The species book with 16 of 20 varieties found, including five of six halfmoons',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'summon',
				title: 'Summons are random, and these are the odds',
				paragraphs: [
					'Meet a Betta is a random draw. One summon costs 100 pearls and ten cost 900. You earn pearls by playing, but they are also sold for real money, so paying can mean buying a random result.',
					'A single summon gives one star 55% of the time, two stars 30%, three stars 12% and four stars 3%. In a set of ten the odds are 50, 32, 14 and 4%, with at least one betta of three stars or more. Varieties with the same stars are equally likely.',
					'If no four-star betta has appeared, the 30th summon always brings one, starting with varieties missing from your book. After nine one-star results in a row, the next has two stars or more. The Odds button lists every variety. The 1,000 pearls you start with cover one set of ten.'
				],
				media: [
					shot(
						'03-summon',
						'The summon screen with one free draw a day, 100 pearls for one and 900 for ten, and the three-star guarantee',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'decor',
				title: 'Changing the mood of the tank',
				items: [
					{
						title: 'Five kinds of light',
						body: 'You start with Botanical and open dawn, day, sunset and night, one for each of the four chapters of the aquarium journey.'
					},
					{
						title: 'Decor from check-ins',
						body: 'Three of the six pieces are yours from the start. The others come with your third, fifth and seventh attendance stamps.'
					},
					{
						title: 'Leave room to swim',
						body: 'You cannot fill the tank completely. At least 65% has to stay open for the bettas.'
					}
				],
				media: [
					shot(
						'05-lighting',
						'Decorating the tank while choosing between botanical, dawn, day, sunset and night light',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'real-betta',
				title: 'How this differs from real bettas',
				paragraphs: [
					'In the game even several males can live together once they are close. Real bettas are aggressive and should not simply be housed together, and the game says so too. The tank sharing and breeding times here are rules for play, not advice for keeping live fish.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'In-app items and your records',
				bullets: [
					'There are no ads. Installing and playing the main game is free.',
					'The shop sells four pearl bundles, a starter pack of pearls and coins, a 30-day pearl supply, an incubator that halves courtship and egg time and raises the chance of young one rarity higher, and an extra tank. What you get from spending pearls on summons is random.',
					'The 30-day supply does not renew by itself. Collect each day’s pearls on that day, because missed days are lost.',
					'Your bettas and species book are saved on this device. Linking an account carries over purchases only, so removing the app can lose the fish you raised.',
					'The game collects usage statistics. Switch off Allow analytics in Settings and it stops sending them.'
				]
			}
		],
		faq: [
			{
				q: 'Can I fill the book without paying?',
				a: 'Sixteen varieties can be bred. You can try for the four summon-only ones with the free draw that opens on each day of care and with pearls from missions and book rewards, but the draw is random and there is no fixed date.'
			},
			{
				q: 'Will my bettas die if I stay away?',
				a: 'No. Water quality falls for the first eight hours at most and never below 40. Change the water and feed them when you return and they recover.'
			},
			{
				q: 'What happens to the other betta in a fusion?',
				a: 'One adult of the same variety is used up and cannot be brought back. Protected bettas, those on display and breeding parents cannot be chosen.'
			},
			{
				q: 'When does the free summon come back?',
				a: 'A new day begins at midnight UTC. Feed and change the water again after that to open it.'
			},
			{
				q: 'Can I buy something without linking an account?',
				a: 'Yes, but that purchase works on this device only. If you plan to change phones, link a Google account in Settings.'
			}
		],
		support: landingSupport.en
	}
};
