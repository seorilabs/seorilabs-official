import { alleyMarketMatchLanding } from '$lib/products/copy/alley-market-match';
import { babyFeedingLoggerLanding } from '$lib/products/copy/baby-feeding-logger';
import { bakehandLanding } from '$lib/products/copy/bakehand';
import { bettaRaisingLanding } from '$lib/products/copy/betta-raising';
import { bloomhandLanding } from '$lib/products/copy/bloomhand';
import { cosmicSlimeLanding } from '$lib/products/copy/cosmic-slime';
import { crosswordPuzzleLanding } from '$lib/products/copy/crossword-puzzle';
import { dungeonBrokerLanding } from '$lib/products/copy/dungeon-broker';
import { foamPartyLanding } from '$lib/products/copy/foam-party';
import { fourAlikeLanding } from '$lib/products/copy/four-alike';
import { gatherPuzzleLanding } from '$lib/products/copy/gather-puzzle';
import { happyFarmLanding } from '$lib/products/copy/happy-farm';
import { infectEverythingLanding } from '$lib/products/copy/infect-everything';
import { jangiLanding } from '$lib/products/copy/jangi';
import { jomulLanding } from '$lib/products/copy/jomul';
import { keeumLanding } from '$lib/products/copy/keeum';
import { lizardTycoonLanding } from '$lib/products/copy/lizard-tycoon';
import { lordLedgerLanding } from '$lib/products/copy/lord-ledger';
import { lucidChessLanding } from '$lib/products/copy/lucid-chess';
import { lucidReversiLanding } from '$lib/products/copy/lucid-reversi';
import { malangLanding } from '$lib/products/copy/malang';
import { matchPictureLanding } from '$lib/products/copy/match-picture';
import { mergeArmadaLanding } from '$lib/products/copy/merge-armada';
import { momentAtlasLanding } from '$lib/products/copy/moment-atlas';
import { monsterPartyLanding } from '$lib/products/copy/monster-party';
import { myLittleParasiteLanding } from '$lib/products/copy/my-little-parasite';
import { odomarkLanding } from '$lib/products/copy/odomark';
import { pepperWarsLanding } from '$lib/products/copy/pepper-wars';
import { moonToSunLanding } from '$lib/products/copy/planet-merge';
import { plantAndGrowLanding } from '$lib/products/copy/plant-and-grow';
import { reascendLanding } from '$lib/products/copy/reascend';
import { royalAcademyLanding } from '$lib/products/copy/royal-academy';
import { saltCompassLanding } from '$lib/products/copy/salt-compass';
import { slotDefenseLanding } from '$lib/products/copy/slot-defense';
import { spiritgateDefendersLanding } from '$lib/products/copy/spiritgate-defenders';
import { spiritgateRiftfallLanding } from '$lib/products/copy/spiritgate-riftfall';
import { stargapLanding } from '$lib/products/copy/stargap';
import { titanstrideLanding } from '$lib/products/copy/titanstride';
import { todayChallengerLanding } from '$lib/products/copy/today-challenger';
import { toyboxDispatchLanding } from '$lib/products/copy/toybox-dispatch';
import { vernhaldLanding } from '$lib/products/copy/vernhald';
import { weMoorLanding } from '$lib/products/copy/we-moor';
import type { AppLandingSet } from '$lib/products/landing';

/** 랜딩 문구를 slug로 찾는다. hasLanding: true인 제품은 여기에 항목이 있어야 한다. */
export const appLandings: Record<string, AppLandingSet> = {
	'alley-market-match': alleyMarketMatchLanding,
	'baby-feeding-logger': babyFeedingLoggerLanding,
	bakehand: bakehandLanding,
	'betta-raising': bettaRaisingLanding,
	bloomhand: bloomhandLanding,
	'cosmic-slime': cosmicSlimeLanding,
	'crossword-puzzle': crosswordPuzzleLanding,
	'dungeon-broker': dungeonBrokerLanding,
	'foam-party': foamPartyLanding,
	'four-alike': fourAlikeLanding,
	'gather-puzzle': gatherPuzzleLanding,
	'happy-farm': happyFarmLanding,
	'infect-everything': infectEverythingLanding,
	jangi: jangiLanding,
	jomul: jomulLanding,
	keeum: keeumLanding,
	'lizard-tycoon': lizardTycoonLanding,
	'lord-ledger': lordLedgerLanding,
	'lucid-chess': lucidChessLanding,
	'lucid-reversi': lucidReversiLanding,
	malang: malangLanding,
	'match-picture': matchPictureLanding,
	'merge-armada': mergeArmadaLanding,
	'moment-atlas': momentAtlasLanding,
	'monster-party': monsterPartyLanding,
	'my-little-parasite': myLittleParasiteLanding,
	odomark: odomarkLanding,
	'pepper-wars': pepperWarsLanding,
	'planet-merge': moonToSunLanding,
	'plant-and-grow': plantAndGrowLanding,
	reascend: reascendLanding,
	'royal-academy': royalAcademyLanding,
	'salt-compass': saltCompassLanding,
	'slot-defense': slotDefenseLanding,
	'spiritgate-defenders': spiritgateDefendersLanding,
	'spiritgate-riftfall': spiritgateRiftfallLanding,
	stargap: stargapLanding,
	titanstride: titanstrideLanding,
	'today-challenger': todayChallengerLanding,
	'toybox-dispatch': toyboxDispatchLanding,
	vernhald: vernhaldLanding,
	'we-moor': weMoorLanding
};
