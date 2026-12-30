import type { Locale } from '$lib/content';

type ArcadeGame = {
	/** game.seorilabs.com의 게임 주소이자 static/arcade의 그림 이름. */
	id: string;
	name: Record<Locale, string>;
	description: Record<Locale, string>;
};

const ARCADE_URL = 'https://game.seorilabs.com';

export const arcadeHome = (locale: Locale) => `${ARCADE_URL}${locale === 'ko' ? '/ko' : ''}/`;
export const arcadeGameUrl = (locale: Locale, id: string) => `${arcadeHome(locale)}play/${id}/`;
export const arcadeArt = (id: string) => `/arcade/${id}.webp`;

/** 홈에 보여 주는 웹게임. 전체 목록은 game.seorilabs.com에 있다. */
export const arcadeGames: ArcadeGame[] = [
	{
		id: 'cat-atelier',
		name: { ko: '고양이 의상실', en: 'Cat Atelier' },
		description: { ko: '털 무늬를 섞고 옷 입히기', en: 'Mix a coat and dress your cat' }
	},
	{
		id: 'three-kingdoms',
		name: { ko: '삼국지 오토체스', en: 'Three Kingdoms' },
		description: { ko: '장수를 배치하는 자동 전투', en: 'Auto battles with your generals' }
	},
	{
		id: 'duckling-crossing',
		name: { ko: '엄마한테 가자', en: 'Duckling Crossing' },
		description: { ko: '매일 바뀌는 연못 퍼즐', en: 'New pond puzzles every day' }
	},
	{
		id: 'lizard-closet',
		name: { ko: '도마뱀 옷장', en: 'Lizard Closet' },
		description: { ko: '도마뱀 가족 꾸미기', en: 'Style a family of lizards' }
	},
	{
		id: 'amberwatch',
		name: { ko: '앰버워치', en: 'Amberwatch' },
		description: { ko: '곤충으로 막는 타워 디펜스', en: 'Tower defense with insect allies' }
	},
	{
		id: 'life-ladder',
		name: { ko: '생명 사다리', en: 'Life Ladder' },
		description: { ko: '숫자 대신 생물로 하는 2048', en: '2048 with living things' }
	},
	{
		id: 'debut-closet',
		name: { ko: '데뷔 옷장', en: 'Debut Closet' },
		description: { ko: '솔로부터 5인조까지 무대 의상 코디', en: 'Style solo artists and groups' }
	},
	{
		id: 'solitaire',
		name: { ko: '카드놀이', en: 'Solitaire' },
		description: { ko: '무늬별로 모으는 솔리테어', en: 'Build each suit from ace to king' }
	},
	{
		id: 'sky-ray',
		name: { ko: '구름 가오리', en: 'Cloud Ray' },
		description: { ko: '눌러서 구름 사이 지나기', en: 'Tap to fly through the clouds' }
	},
	{
		id: 'snake',
		name: { ko: '과일 스네이크', en: 'Berry Snake' },
		description: { ko: '딸기를 먹고 길어지는 뱀', en: 'Eat berries and avoid your tail' }
	}
];
