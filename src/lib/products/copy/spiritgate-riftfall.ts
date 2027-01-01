import { landingSupport, type AppLandingSet, type LandingMedia } from '$lib/products/landing';

const shot = (file: string, alt: string, en = false): LandingMedia => ({
	src: `/products/spiritgate-riftfall/shots/${en ? 'en/' : ''}${file}.webp`,
	alt,
	width: 540,
	height: 960
});

/** 수치는 공개 버전 0.2.3의 게임 데이터 기준이다. 디펜스인 혼문과 구분되도록 10분 시간표와 진화 조합을 축으로 쓴다. */
export const spiritgateRiftfallLanding: AppLandingSet = {
	ko: {
		metaTitle: 'Spiritgate: Riftfall - 광고 없는 10분 생존 액션',
		metaDescription:
			'몰려오는 적을 한 손으로 피하며 10분을 버티는 세로 화면 생존 액션입니다. 무기와 보조 장비의 짝을 맞춰 8가지로 진화시키고, 오프라인에서 광고와 결제 없이 플레이합니다.',
		kicker: '한 손으로 움직이는 10분 원정',
		title: 'Spiritgate: Riftfall',
		lead: '달빛이 비치는 폐허에서 영웅을 끌어 움직이면 공격은 저절로 나갑니다. 9분에 보스가 나타나고, 10분이 되기 전에 쓰러뜨리면 전장을 깹니다. 그전까지는 어떤 무기를 진화시킬지 정하며 버팁니다.',
		quickFacts: [
			'무료, 광고와 결제 없음',
			'한 판 최대 10분',
			'오프라인 플레이',
			'영웅 5명과 전장 3곳',
			'한국어와 영어'
		],
		installCtaTitle: '첫 원정 떠나기',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play 12세 이상, App Store 12+',
		pixelArt: true,
		sections: [
			{
				kind: 'prose',
				id: 'ten-minutes',
				title: '10분은 이렇게 흘러갑니다',
				paragraphs: [
					'적이 떨어뜨린 경험치 조각을 모아 레벨이 오르면 셋 중 하나를 고릅니다. 고르는 동안에는 전투 시간이 멈추므로 설명을 끝까지 읽고 정해도 됩니다.',
					'2분, 4분 30초, 7분에는 바닥에 혼문 봉인이 90초 동안 열립니다. 영웅과 적이 모두 원 안에 있을 때 12명을 쓰러뜨리면 강화를 한 번 더 받고, 가까운 적이 바깥으로 밀려납니다. 중간에 나가도 세어 둔 숫자는 남고, 그냥 지나쳐도 손해는 없습니다.'
				],
				media: [
					shot(
						'03-seal',
						'봉인 도전 안내에 12마리 중 0마리 처치와 남은 시간 56초가 표시된 전투 장면'
					),
					shot(
						'04-boss',
						'9분에 무너진 광장에서 공성 악마가 나타났다는 보스 출현 안내와 붉은 경고 범위'
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'evolutions',
				title: '무기 진화 여덟 가지의 짝',
				items: [
					{
						title: '진화하는 조건',
						body: '무기를 가장 높은 5단계까지 올리고 짝이 되는 보조 장비를 한 단계라도 가지면, 그다음 강화부터 진화가 세 선택지 가운데 하나로 나올 수 있습니다.'
					},
					{
						title: '칼과 둔기',
						body: '균열 검은 날의 돌과 만나 균열 절단자가 됩니다. 철퇴는 철의 심장과 만나 대지 파쇄자가, 그림자 단검은 까마귀 깃과 만나 밤의 난무가 됩니다.'
					},
					{
						title: '불과 번개, 서리',
						body: '불씨 구슬은 불씨 프리즘으로 태양의 불꽃이, 번개 지팡이는 폭풍 고리로 폭풍 사슬이, 서리 문양은 겨울 실로 겨울 왕관이 됩니다.'
					},
					{
						title: '달과 공허',
						body: '달의 원반과 달의 렌즈를 모으면 달빛의 고리가 되고, 공허 등불과 공허 부적을 모으면 밤의 특이점이 됩니다.'
					}
				],
				media: [
					shot('02-upgrade', '까마귀 깃, 균열 절단자 진화, 철의 심장 중 하나를 고르는 강화 화면')
				]
			},
			{
				kind: 'feature-list',
				id: 'heroes',
				title: '영웅마다 버티는 방법이 다릅니다',
				items: [
					{
						title: '검객',
						body: '체력 100에 피해가 10% 높습니다. 처음부터 고를 수 있고 균열 검을 들고 나갑니다.'
					},
					{
						title: '화염술사',
						body: '체력은 85로 낮지만 공격 범위가 15% 넓습니다. 검객과 함께 처음부터 열려 있습니다.'
					},
					{
						title: '철의 수도사',
						body: '체력 130에 적과 부딪힐 때 받는 피해가 15% 적습니다. 한 판에서 5분을 버티면 합류합니다.'
					},
					{
						title: '그림자 사냥꾼',
						body: '체력 80으로 가장 약한 대신 가장 빠르고 치명타가 10% 잘 나옵니다. 지금까지 쓰러뜨린 적이 모두 600명이 되면 열립니다.'
					},
					{
						title: '백색 현자',
						body: '경험치를 15% 더 얻어 강화를 자주 고릅니다. 봉인을 통틀어 6번 완료하면 열립니다.'
					}
				],
				media: [shot('01-prep', '검객과 화염술사의 체력과 시작 무기를 비교하는 출전 준비 화면')]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: '보스 앞에서 무너지지 않으려면',
				items: [
					{
						title: '자리 여덟 칸을 계획해서 채우세요',
						body: '무기는 네 개, 보조 장비도 네 개까지만 듭니다. 짝이 맞지 않는 장비로 칸을 채우면 진화할 자리가 사라지므로, 첫 무기의 짝부터 찾으세요.'
					},
					{
						title: '보스는 60초 안에 끝내야 합니다',
						body: '10분이 되면 보스가 살아 있어도 원정이 끝납니다. 9분 전에 진화 무기를 하나라도 만들어 두면 시간이 한결 넉넉합니다.'
					},
					{
						title: '천안 뱀의 고리에는 틈이 있습니다',
						body: '두 번째 전장 잿빛 묘지의 보스는 탄을 고리 모양으로 퍼뜨립니다. 고리마다 90도만큼 비어 있으니, 멀리 달아나기보다 빈 쪽으로 돌아 들어가세요.'
					},
					{
						title: '영혼석 투자는 되돌릴 수 있습니다',
						body: '체력, 공격, 획득 범위를 영구히 올리되 셋을 합쳐 10단계까지만 됩니다. 재분배를 누르면 쓴 영혼석을 전부 돌려받으니 이것저것 시험해 봐도 됩니다.'
					}
				],
				media: [
					shot('05-result', '9분 6초에 보스를 쓰러뜨리고 1243명 처치와 영혼석 보상을 받은 결과')
				]
			},
			{
				kind: 'prose',
				id: 'pixel-defense',
				title: '혼문: 픽셀 디펜스 RPG를 먼저 해야 하나요',
				paragraphs: [
					'이야기가 이어지는 후속편이 아니어서 순서는 상관없습니다. 두 게임은 세계와 영웅을 함께 쓸 뿐 진행도 따로 저장합니다.',
					'혼문에서는 영웅이 관문 앞을 지키고, 웨이브 사이에 상점에서 장비를 조합합니다. Riftfall에는 관문과 상점이 없고 직접 움직여 피하는 조작이 중심입니다.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: '비용, 저장, 화면 설정',
				bullets: [
					'광고도 결제 상품도 들어 있지 않습니다. 영웅과 무기, 전장은 전부 플레이로 엽니다.',
					'계정을 만들지 않으며, 플레이 기록을 밖으로 보내지 않습니다.',
					'해금과 영혼석, 설정은 기기 안에만 있습니다. 앱이나 앱 데이터를 지우면 함께 없어집니다.',
					'번쩍이는 효과를 줄이는 설정이 처음부터 켜져 있습니다. 글자 크기는 세 단계이고 움직임 줄이기, 피해 숫자, 음악과 효과음을 따로 조절합니다.'
				]
			}
		],
		faq: [
			{
				q: '쓰러지면 모은 것도 사라지나요?',
				a: '그 판의 무기와 레벨은 사라지지만 영혼석은 남습니다. 쓰러뜨린 적과 버틴 시간만큼 받고, 보스를 잡으면 100개가 더해집니다.'
			},
			{
				q: '다음 전장은 언제 열리나요?',
				a: '앞 전장의 보스를 쓰러뜨리면 열립니다. 무너진 광장, 잿빛 묘지, 갈라진 성채 순서이고, 같은 전장을 깨면 더 어려운 밤이 열리면서 영혼석도 늘어납니다.'
			},
			{
				q: '더 고를 강화가 없으면 어떻게 되나요?',
				a: '모든 장비를 끝까지 올린 뒤에는 체력 25% 회복과 영혼석 10개 중에서 고릅니다.'
			},
			{
				q: '비행기 안에서도 되나요?',
				a: '됩니다. 설치한 뒤에는 인터넷 연결 없이 모든 전장과 영웅을 쓸 수 있습니다.'
			},
			{
				q: '다른 기기로 진행을 옮길 수 있나요?',
				a: '옮기는 기능은 없습니다. 서버에 저장하지 않으므로 새 기기에서는 처음부터 시작합니다.'
			}
		],
		support: landingSupport.ko
	},
	en: {
		metaTitle: 'Spiritgate: Riftfall - Ad-Free 10-Minute Survival Action',
		metaDescription:
			'A one-handed survival action game in ten-minute runs. Dodge the horde, pair weapons with supports for eight evolutions, and play offline with no ads.',
		kicker: 'Ten-minute expeditions, one thumb',
		title: 'Spiritgate: Riftfall',
		lead: 'Drag your hero through moonlit ruins and the attacks take care of themselves. A boss arrives at nine minutes, and beating it before the ten-minute mark clears the battlefield. Everything before that is about staying alive and deciding which weapons to evolve.',
		quickFacts: [
			'Free, no ads or purchases',
			'Runs of up to 10 minutes',
			'Plays offline',
			'Five heroes, three battlefields',
			'English and Korean'
		],
		installCtaTitle: 'Start your first expedition',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Android, iOS',
		contentRating: 'Google Play Everyone 10+, App Store 12+',
		pixelArt: true,
		sections: [
			{
				kind: 'prose',
				id: 'ten-minutes',
				title: 'How the ten minutes unfold',
				paragraphs: [
					'Fallen enemies drop experience. Each level lets you take one of three upgrades, and the clock stops while you read, so there is no rush to decide.',
					'At 2:00, 4:30, and 7:00 a rift seal opens on the ground for 90 seconds. Defeat 12 enemies while both you and they are inside the circle and you earn an extra upgrade, with nearby foes pushed away. Your count is kept if you step out, and ignoring a seal costs you nothing.'
				],
				media: [
					shot(
						'03-seal',
						'A completed rift seal after twelve enemies fell inside the circle',
						true
					),
					shot(
						'04-boss',
						'Boss alert for the Siege Demon at nine minutes in the Fallen Court, with red warning circles',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'evolutions',
				title: 'All eight evolution pairs',
				items: [
					{
						title: 'What it takes',
						body: 'Raise a weapon to rank five and own at least one rank of its matching support. From then on, the evolution can appear among your three options at each upgrade.'
					},
					{
						title: 'Blades and hammers',
						body: 'Rift Blade and Edge Stone become Rift Cleaver. Iron Hammer and Iron Heart become Earthbreaker. Shadow Dagger and Raven Feather become Night Flurry.'
					},
					{
						title: 'Fire, storm, and frost',
						body: 'Ember Orb and Ember Prism become Solar Pyres. Storm Rod and Storm Coil become Tempest Chain. Frost Sigils and Winter Thread become Winter Crown.'
					},
					{
						title: 'Moon and void',
						body: 'Moon Disc and Moon Lens become Lunar Halo. Void Lantern and Void Charm become Night Singularity.'
					}
				],
				media: [
					shot(
						'02-upgrade',
						'Upgrade screen offering Raven Feather, the Rift Cleaver evolution, and Iron Heart',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'heroes',
				title: 'Five heroes, five ways to last',
				items: [
					{
						title: 'Azure Blade',
						body: 'Has 100 health and 10% more damage. Available from the start, with the Rift Blade in hand.'
					},
					{
						title: 'Flame Adept',
						body: 'Only 85 health, but attacks cover 15% more area. Also open from your first run.'
					},
					{
						title: 'Iron Monk',
						body: 'Has 130 health and takes 15% less damage from bumping into enemies. Joins once you survive five minutes in a single run.'
					},
					{
						title: 'Shadow Fang',
						body: 'The most fragile at 80 health, and also the fastest, with a 10% higher critical chance. Unlocks after 600 kills across all runs.'
					},
					{
						title: 'White Sage',
						body: 'Gains 15% more experience and therefore picks upgrades more often. Unlocks after six completed seals in total.'
					}
				],
				media: [
					shot(
						'01-prep',
						'Expedition screen comparing the health and starting weapons of two heroes',
						true
					)
				]
			},
			{
				kind: 'feature-list',
				id: 'tips',
				title: 'Getting past the nine-minute boss',
				items: [
					{
						title: 'Plan your eight slots',
						body: 'You can carry four weapons and four supports. Fill them with mismatched gear and there is no room left to evolve, so look for the partner of your first weapon early.'
					},
					{
						title: 'You have 60 seconds for the boss',
						body: 'The expedition ends at ten minutes even if the boss is still standing. One evolved weapon before nine minutes makes that window far more comfortable.'
					},
					{
						title: 'The serpent leaves a gap',
						body: 'In the Ashen Graves, the Thousand-Eye Serpent fires rings of bullets. Each ring has a 90-degree opening, so circle toward the gap instead of running straight back.'
					},
					{
						title: 'Soulstone spending can be undone',
						body: 'Permanent growth covers health, power, and pickup range, with ten ranks shared among the three. Respec refunds every stone you invested, so go ahead and experiment.'
					}
				],
				media: [
					shot(
						'05-result',
						'Victory screen at 9:05 with 1,231 kills and the soulstone reward',
						true
					)
				]
			},
			{
				kind: 'prose',
				id: 'pixel-defense',
				title: 'Do I need Spiritgate: Pixel Defense RPG first?',
				paragraphs: [
					'No. This is not a sequel, and each game keeps its own progress. They only share a world and a cast.',
					'In Pixel Defense RPG the hero holds a gate and you craft gear in a shop between waves. Riftfall drops both the gate and the shop, and puts your own movement at the center.'
				]
			},
			{
				kind: 'policy',
				id: 'pricing',
				title: 'Cost, saves, and comfort settings',
				bullets: [
					'The game contains no ads and sells nothing. Every hero, weapon, and battlefield is opened by playing.',
					'You do not create an account, and your play records are not sent anywhere.',
					'Unlocks, soulstones, and settings exist only on your device. Deleting the app or its data deletes them too.',
					'Reduced flashing is on by default. There are three text sizes, plus separate switches for motion, damage numbers, music, and sound effects.'
				]
			}
		],
		faq: [
			{
				q: 'Do I lose everything when I fall?',
				a: 'Weapons and levels from that run are gone, but soulstones stay. You are paid for kills and time survived, with 100 more for defeating the boss.'
			},
			{
				q: 'How do I open the next battlefield?',
				a: 'Beat the boss of the one before it. The order is Fallen Court, Ashen Graves, then Broken Keep. Clearing a battlefield also opens a harder night there that pays more soulstones.'
			},
			{
				q: 'What if there are no upgrades left?',
				a: 'Once all your gear is maxed, level-ups offer a choice between 25% health and ten soulstones.'
			},
			{
				q: 'Will it work on a plane?',
				a: 'Yes. After installation, every hero and battlefield works without a connection.'
			},
			{
				q: 'Can I move my progress to another phone?',
				a: 'There is no transfer feature. Nothing is stored on a server, so a new phone starts fresh.'
			}
		],
		support: landingSupport.en
	}
};
