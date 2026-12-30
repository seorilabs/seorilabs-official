/**
 * 분석 동의를 먼저 물을 방문자를 시간대로 가르는 규칙을 검사한다.
 *
 * null이면 배너로 묻고, granted면 바로 수집하고, denied면 수집하지 않는다.
 * 잘못 가르면 유럽 방문자를 동의 없이 수집하게 되는데 화면으로는 드러나지 않는다.
 */
import { getAnalyticsConsent } from '../src/lib/analytics.ts';

const errors = [];
let stored = null;
let blocked = false;
globalThis.window = {
	localStorage: {
		getItem() {
			if (blocked) throw new Error('blocked');
			return stored;
		}
	}
};

const resolvedOptions = Intl.DateTimeFormat.prototype.resolvedOptions;
function expect(timeZone, expected, note = '') {
	Intl.DateTimeFormat.prototype.resolvedOptions = function () {
		return { ...resolvedOptions.call(this), timeZone };
	};
	const actual = getAnalyticsConsent();
	if (actual !== expected) errors.push(`${timeZone} ${note}: ${actual} (기대값 ${expected})`);
}

const ASK = [
	'Europe/Berlin',
	'Europe/Paris',
	'Europe/London',
	'Europe/Zurich',
	'Atlantic/Reykjavik',
	'Atlantic/Canary',
	'Atlantic/Madeira',
	'Atlantic/Azores',
	'Atlantic/Faroe',
	'Arctic/Longyearbyen',
	'Africa/Ceuta',
	'Asia/Nicosia',
	'Asia/Famagusta',
	'America/Cayenne',
	'America/Guadeloupe',
	'America/Martinique',
	'America/Marigot',
	'America/St_Barthelemy',
	'America/Miquelon',
	'Indian/Reunion',
	'Indian/Mayotte',
	'UTC',
	'Etc/GMT-1',
	'CET',
	'',
	undefined
];
const COLLECT = [
	'Asia/Seoul',
	'Asia/Tokyo',
	'Asia/Taipei',
	'America/New_York',
	'America/Argentina/Buenos_Aires',
	'Australia/Sydney',
	'Africa/Cairo',
	'Pacific/Auckland',
	'Atlantic/Bermuda',
	'Indian/Maldives'
];

for (const zone of ASK) expect(zone, null, '선택 없음');
for (const zone of COLLECT) expect(zone, 'granted', '선택 없음');

for (const decision of ['granted', 'denied']) {
	stored = decision;
	expect('Europe/Berlin', decision, `저장된 선택 ${decision}`);
	expect('Asia/Seoul', decision, `저장된 선택 ${decision}`);
}

// 거부를 저장할 수 없는 브라우저에서 바로 수집하면 거부해도 다시 켜진다.
stored = null;
blocked = true;
expect('Asia/Seoul', null, '저장소 차단');

if (errors.length > 0) {
	console.error(`분석 동의 검사 실패 (${errors.length}건)`);
	for (const error of errors) console.error(`- ${error}`);
	process.exit(1);
}
console.log(
	`분석 동의 검사 통과: 묻는 시간대 ${ASK.length}개, 바로 수집하는 시간대 ${COLLECT.length}개`
);
