import { babyFeedingLoggerLanding } from '$lib/products/copy/baby-feeding-logger';
import { bloomhandLanding } from '$lib/products/copy/bloomhand';
import { crosswordPuzzleLanding } from '$lib/products/copy/crossword-puzzle';
import { lizardTycoonLanding } from '$lib/products/copy/lizard-tycoon';
import { lucidReversiLanding } from '$lib/products/copy/lucid-reversi';
import { malangLanding } from '$lib/products/copy/malang';
import { matchPictureLanding } from '$lib/products/copy/match-picture';
import { mergeArmadaLanding } from '$lib/products/copy/merge-armada';
import { odomarkLanding } from '$lib/products/copy/odomark';
import { vernhaldLanding } from '$lib/products/copy/vernhald';
import type { AppLandingSet } from '$lib/products/landing';

/** 랜딩 문구를 slug로 찾는다. hasLanding: true인 제품은 여기에 항목이 있어야 한다. */
export const appLandings: Record<string, AppLandingSet> = {
	'baby-feeding-logger': babyFeedingLoggerLanding,
	bloomhand: bloomhandLanding,
	'crossword-puzzle': crosswordPuzzleLanding,
	'lizard-tycoon': lizardTycoonLanding,
	'lucid-reversi': lucidReversiLanding,
	malang: malangLanding,
	'match-picture': matchPictureLanding,
	'merge-armada': mergeArmadaLanding,
	odomark: odomarkLanding,
	vernhald: vernhaldLanding
};
