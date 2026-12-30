/**
 * 빌드 산출물을 검사한다. head 태그와, 모든 페이지가 지켜야 하는 불변식.
 *
 * prerender 크롤러는 루트 상대 링크만 따라가고 절대 URL은 큐에 넣지 않는다.
 * 따라서 canonical, hreflang, og:image가 404를 가리켜도 빌드는 조용히 통과한다.
 * 이 스크립트가 그 사각지대를 메운다.
 */
import './check-analytics.mjs';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { arcadeGames } from '../src/lib/arcade.ts';
import { products } from '../src/lib/products/registry.ts';
import { join, relative } from 'node:path';

const buildDir = process.argv[2] ?? 'build';
const SITE = 'https://www.seorilabs.com';

function htmlFiles(dir) {
	const out = [];
	for (const entry of readdirSync(dir)) {
		const full = join(dir, entry);
		if (statSync(full).isDirectory()) {
			if (entry === '_app') continue;
			out.push(...htmlFiles(full));
		} else if (entry.endsWith('.html')) {
			out.push(full);
		}
	}
	return out;
}

/** 사이트 내부 절대 URL이 실제 산출물을 가리키는지 확인한다. */
function resolvesInBuild(url) {
	if (!url.startsWith(SITE)) return true; // 외부 링크는 검사 대상이 아니다
	const path = url.slice(SITE.length) || '/';
	if (path.endsWith('/')) return existsSync(join(buildDir, path, 'index.html'));
	return existsSync(join(buildDir, path));
}

/**
 * 색인되는 모든 페이지에 있어야 하는 링크.
 * 임프린트 사이트는 별도 도메인이라 자체 링크로는 크롤러가 도달하지 못한다.
 * 푸터를 손보다 링크가 빠지면 화면상 티가 나지 않으므로 여기서 막는다.
 * noindex 페이지(정적 404 등)는 크롤러 발견에 기여하지 않아 제외한다.
 */
const REQUIRED_ON_EVERY_PAGE = [{ name: 'Seori Tales', href: 'https://seoritales.com/' }];

const sharedTerms = [
	{ path: '/terms/', title: '서리랩스 공통 이용약관', purchaseHeading: '구매와 구독', prefix: '' },
	{
		path: '/en/terms/',
		title: 'Seori Labs Terms of Service',
		purchaseHeading: 'Purchases and subscriptions',
		prefix: '/en'
	}
];

const BOOKS_LINK = 'href="https://seoritales.com/"';
/** 푸터에도 같은 링크가 있으므로 본문만 떼어 검사한다. */
const mainOf = (html) => /<main\b[\s\S]*<\/main>/.exec(html)?.[0] ?? '';

const WEB_SERVICES = [
	'https://apt.seorilabs.com/',
	'https://firmdex.seorilabs.com/',
	'https://franchise.seorilabs.com/',
	'https://ungeul.com/',
	'https://www.txtwizard.net/',
	'https://game.seorilabs.com/'
];

const errors = [];
for (const prefix of ['', '/en']) {
	const home = readFileSync(join(buildDir, prefix, 'index.html'), 'utf8');
	if (
		!home.includes('type="search"') ||
		!home.includes('href="' + prefix + '/games/"') ||
		home.indexOf('id="web"') < 0 ||
		home.indexOf('id="web"') > home.indexOf('id="apps"')
	)
		errors.push('Portal navigation or search missing ' + prefix);
	const homeMain = mainOf(home);
	const section = (id) =>
		new RegExp(`<section\\b[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`).exec(homeMain)?.[1] ?? '';
	const count = (html, pattern) => (html.match(pattern) ?? []).length;
	const web = section('web');
	const links = Array.from(web.matchAll(/<a\b[^>]*href="([^"]+)"/g), (m) => m[1]);
	if (links.join() !== WEB_SERVICES.join())
		errors.push(`${prefix}/: 웹 서비스 링크가 다릅니다 -> ${links.join(' ')}`);
	// 영어 화면에서는 한국어만 제공하는 서비스에만 안내를 붙인다.
	if (count(web, /Korean only/g) !== (prefix ? 4 : 0))
		errors.push(`${prefix}/: 웹 서비스의 언어 안내가 다릅니다`);

	// 자바스크립트 없이도 진열장 기본 조합에 웹게임, 사주, 영상이 모두 있어야 한다.
	const showcase = section('showcase');
	for (const [kind, expected] of [
		['video', 3],
		['web-game', 3],
		['saju', 1]
	])
		if (count(showcase, new RegExp(`data-kind="${kind}"`, 'g')) !== expected)
			errors.push(`${prefix}/: 진열장의 ${kind} 칸이 ${expected}개가 아닙니다`);

	const lang = prefix ? 'en' : 'ko';
	const videos = Array.from(section('videos').matchAll(/data-youtube="([\w-]{11})"/g), (m) => m[1]);
	const expectedVideos = products
		.filter((p) => p.status === 'live' && p.video)
		.map((p) => p.video.youtube[lang].id);
	if (!videos.length || [...videos].sort().join() !== [...expectedVideos].sort().join())
		errors.push(`${prefix}/: 플레이 영상이 원장과 다릅니다 -> ${videos.length}편`);
	// 영상은 누른 뒤에만 불러온다. 정적 HTML에 유튜브 주소로 가는 요청이 있으면 안 된다.
	if (/<(?:iframe|img|video|source|link)\b[^>]*(?:youtube|ytimg)/.test(home))
		errors.push(`${prefix}/: 누르기 전에 유튜브를 불러옵니다`);

	const play = `https://game.seorilabs.com${prefix ? '' : '/ko'}/play/`;
	const webGames = Array.from(
		section('arcade').matchAll(/href="([^"]+\/play\/[^"]+)"/g),
		(m) => m[1]
	);
	if (webGames.join() !== arcadeGames.map(({ id }) => `${play}${id}/`).join())
		errors.push(`${prefix}/: 웹게임 링크가 목록과 다릅니다 -> ${webGames.length}개`);
	for (const [, src] of homeMain.matchAll(/(?:src|poster)="(\/[^"]+)"/g))
		if (!existsSync(join(buildDir, src))) errors.push(`${prefix}/: 파일이 없습니다 -> ${src}`);

	const fresh = Array.from(section('new').matchAll(/data-product="([^"]+)"/g), (m) => m[1]);
	const newest = products
		.filter((p) => p.status === 'live' && p.category === 'game' && p.releasedOn)
		.sort((a, b) => b.releasedOn.localeCompare(a.releasedOn) || a.order - b.order)
		.slice(0, 9)
		.map((p) => p.slug);
	if (fresh.length !== 9 || fresh.join() !== newest.join())
		errors.push(`${prefix}/: 새로 나온 게임이 출시일 순서와 다릅니다 -> ${fresh.join()}`);
	const books = /<section\b[^>]*id="books"[^>]*>([\s\S]*?)<\/section>/.exec(homeMain)?.[1] ?? '';
	if (
		homeMain.split(BOOKS_LINK).length !== 2 ||
		!books.includes(BOOKS_LINK) ||
		homeMain.indexOf('id="books"') < homeMain.indexOf('id="games"')
	)
		errors.push('Missing or misplaced picture books on ' + prefix + '/');
	for (const [, src] of books.matchAll(/<img[^>]*src="([^"]+)"/g))
		if (!existsSync(join(buildDir, src))) errors.push('Missing book cover ' + src);
	for (const category of ['app', 'game']) {
		const path = join(buildDir, prefix, category + 's', 'index.html');
		if (!existsSync(path)) {
			errors.push('Missing catalog ' + path);
			continue;
		}
		const html = readFileSync(path, 'utf8');
		if (mainOf(html).includes('href="https://game.seorilabs.com/') !== (category === 'game'))
			errors.push(`Seori Arcade link is missing or misplaced in ${path}`);
		if (mainOf(html).includes(BOOKS_LINK)) errors.push('Picture books leaked into ' + path);
		const artwork = `/og/${category}s${prefix ? '-en' : ''}-1200x630.png`;
		if (!html.includes('property="og:image" content="' + SITE + artwork + '"'))
			errors.push('Incorrect catalog artwork ' + path);
		const expected = products
			.filter((p) => p.category === category && p.status === 'live')
			.sort((a, b) => a.order - b.order)
			.map((p) => p.slug);
		const actual = Array.from(html.matchAll(/data-product="([^"]+)"/g), (m) => m[1]);
		if (actual.join() !== expected.join())
			errors.push('Public products differ from registry ' + path);
	}
}
// 짧은 영상은 정적 HTML에 나오지 않으므로 원장에서 경로를 만들어 확인한다.
const CLIP_LIMIT = 300_000;
for (const { slug, video, hasLanding } of products.filter((p) => p.video)) {
	for (const lang of ['ko', 'en']) {
		const base = join(buildDir, 'products', slug, 'video', lang);
		if (!existsSync(`${base}.webp`)) errors.push(`영상 정지 그림이 없습니다 -> ${base}.webp`);
		if (!existsSync(`${base}.mp4`)) errors.push(`짧은 영상이 없습니다 -> ${base}.mp4`);
		else if (statSync(`${base}.mp4`).size > CLIP_LIMIT)
			errors.push(`짧은 영상이 ${CLIP_LIMIT}바이트를 넘습니다 -> ${base}.mp4`);
		if (!hasLanding) continue;
		const page = join(buildDir, lang === 'en' ? 'en' : '', 'apps', slug, 'index.html');
		const html = readFileSync(page, 'utf8');
		if (
			!html.includes(`data-youtube="${video.youtube[lang].id}"`) ||
			!html.includes('"@type":"VideoObject"')
		)
			errors.push(`${page}: 영상이나 VideoObject 정보가 없습니다`);
		if (/<iframe\b[^>]*youtube/.test(html)) errors.push(`${page}: 누르기 전에 유튜브를 불러옵니다`);
	}
}
const pages = htmlFiles(buildDir);
/** 색인 대상 페이지의 루트 상대 경로. sitemap 누락 검사에 쓴다. */
const indexablePaths = new Set();

for (const file of pages) {
	const rel = '/' + relative(buildDir, file);
	// 이 페이지가 스스로 가져야 할 주소. trailingSlash: 'always'라 디렉터리는 '/'로 끝난다.
	const ownPath = rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
	const html = readFileSync(file, 'utf8');
	// Search Console 소유권 검증 파일처럼 문서가 아닌 정적 파일은 건너뛴다.
	if (!html.includes('<html')) continue;
	// noindex 페이지는 색인 대상이 아니라 canonical과 공유 이미지를 요구하지 않는다.
	const noindex = /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html);
	const head = /<head>([\s\S]*?)<\/head>/.exec(html)?.[1] ?? '';

	if (html.includes('%lang%')) {
		errors.push(`${rel}: %lang% 자리표시자가 치환되지 않았습니다 (hooks.server.ts 확인)`);
	}

	const lang = /<html lang="([^"]*)"/.exec(html)?.[1];
	if (!lang) errors.push(`${rel}: <html lang> 이 없습니다`);

	if (!noindex) indexablePaths.add(ownPath);

	const canonical = /<link[^>]*rel="canonical"[^>]*href="([^"]*)"/.exec(head)?.[1];
	if (!canonical) {
		if (!noindex) errors.push(`${rel}: canonical 링크가 없습니다`);
	} else if (!resolvesInBuild(canonical)) {
		errors.push(`${rel}: canonical이 빌드에 없는 주소를 가리킵니다 -> ${canonical}`);
	} else if (canonical !== SITE + ownPath) {
		// 이 사이트는 URL 하나에 페이지 하나를 prerender한다. canonical이 남을 가리키면
		// 구글은 그 페이지를 색인에서 지우고 지목된 주소로 합친다. 다른 주소가 실재하므로
		// 위의 resolvesInBuild는 통과한다. 자기 참조 여부를 따로 확인해야 하는 이유다.
		errors.push(`${rel}: canonical이 자기 자신이 아닙니다 -> ${canonical}`);
	}

	for (const [, href] of head.matchAll(/<link[^>]*rel="alternate"[^>]*href="([^"]*)"/g)) {
		if (!resolvesInBuild(href)) {
			errors.push(`${rel}: hreflang이 빌드에 없는 주소를 가리킵니다 -> ${href}`);
		}
	}

	for (const link of REQUIRED_ON_EVERY_PAGE) {
		if (noindex) continue;
		if (!html.includes(`href="${link.href}"`)) {
			errors.push(`${rel}: ${link.name} 링크가 없습니다 -> ${link.href}`);
		}
	}

	const ogImage = /<meta[^>]*property="og:image"[^>]*content="([^"]*)"/.exec(head)?.[1];
	if (!ogImage) {
		if (!noindex) errors.push(`${rel}: og:image가 없습니다`);
	} else if (!resolvesInBuild(ogImage)) {
		errors.push(`${rel}: og:image 파일이 없습니다 -> ${ogImage}`);
	}
}

// Play에는 한 주소를 등록하므로 앱 이름, 패키지 ID, 별도 약관 링크가 정적 HTML에 있어야 한다.
for (const { path, title, purchaseHeading, prefix } of sharedTerms) {
	const file = join(buildDir, path, 'index.html');
	if (!existsSync(file)) {
		errors.push(`${path}: 공통 이용약관 페이지가 빌드에 없습니다`);
		continue;
	}
	const html = readFileSync(file, 'utf8');
	const coveredApps = /<article id="covered-apps"[^>]*>([\s\S]*?)<\/article>/.exec(html)?.[1] ?? '';
	const heading = /<h1\b[^>]*>([^<]*)<\/h1>/.exec(html)?.[1];
	const subheadings = [...html.matchAll(/<h2\b[^>]*>([^<]*)<\/h2>/g)];
	if (heading !== title) errors.push(`${path}: 공통 이용약관 제목이 없습니다`);
	if (!subheadings.some(([, text]) => text === purchaseHeading)) {
		errors.push(`${path}: 구매와 구독 조항이 없습니다`);
	}
	for (const packageName of ['com.seorilabs.reascend', 'com.seoleeapps.fouralike']) {
		if (!coveredApps.includes(packageName)) {
			errors.push(`${path}: 적용 앱 목록에서 ${packageName}을 찾을 수 없습니다`);
		}
	}
	for (const app of ['lizard-tycoon', 'ungeul']) {
		const termsPath = `${prefix}/apps/${app}/terms/`;
		if (!coveredApps.includes(`href="${termsPath}"`) || !resolvesInBuild(SITE + termsPath)) {
			errors.push(`${path}: 적용 앱 목록에서 ${app} 앱별 약관을 열 수 없습니다`);
		}
	}
}

// sitemap의 lastmod가 전부 오늘로 찍히는 회귀를 감지한다.
const sitemapPath = join(buildDir, 'sitemap.xml');
if (existsSync(sitemapPath)) {
	const sitemap = readFileSync(sitemapPath, 'utf8');
	const lastmods = [...sitemap.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)].map((m) => m[1]);
	// 여기서 찾는 것은 빌드 시각이 lastmod로 새는 회귀다. 그 값은 러너 시계의 UTC로
	// 찍히므로 원장 날짜와 달리 KST가 아니라 UTC 오늘과 비교하는 것이 맞다.
	const today = new Date().toISOString().slice(0, 10);
	const todayCount = lastmods.filter((value) => value.startsWith(today)).length;
	if (lastmods.length > 0 && todayCount === lastmods.length) {
		errors.push(
			`sitemap.xml: lastmod ${lastmods.length}개가 전부 오늘(${today})입니다. ` +
				'빌드 시각을 쓰고 있지 않은지 확인하세요.'
		);
	}
	const listed = new Set();
	for (const [, loc] of sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)) {
		listed.add(loc);
		if (!resolvesInBuild(loc)) errors.push(`sitemap.xml: 없는 주소를 등재했습니다 -> ${loc}`);
	}
	// 반대 방향. sitemap은 원장에서 파생되므로, 원장을 거치지 않고 추가한 라우트는
	// 여기서만 드러난다. 사이트 안에서 링크되지 않는 고아 페이지도 같이 걸린다.
	for (const path of indexablePaths) {
		if (!listed.has(SITE + path)) {
			errors.push(`sitemap.xml: 색인 대상 페이지가 빠졌습니다 -> ${path}`);
		}
	}
}

// 2026-12-23-product-landings에서 추가한 제품 상세. 화면, 질문, 광고와 결제 안내를 갖추고
// 제품끼리 같은 문단을 쓰지 않아야 한다.
const LANDING_SLUGS = [
	'baby-feeding-logger',
	'match-picture',
	'lucid-reversi',
	'crossword-puzzle',
	'bloomhand',
	'malang',
	'vernhald',
	'odomark'
];

/** WebP 파일 머리에서 실제 가로와 세로를 읽는다. 손실 압축(VP8)만 쓴다. */
function webpSize(file) {
	const bytes = readFileSync(file);
	if (bytes.toString('latin1', 12, 16) !== 'VP8 ') return null;
	return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
}

const sitemapText = existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf8') : '';
for (const prefix of ['', '/en']) {
	const seen = new Map();
	for (const slug of LANDING_SLUGS) {
		const path = `${prefix}/apps/${slug}/`;
		const file = join(buildDir, path, 'index.html');
		if (!existsSync(file)) {
			errors.push(`${path}: 제품 상세가 없습니다`);
			continue;
		}
		const html = readFileSync(file, 'utf8');
		const main = mainOf(html);
		if (!sitemapText.includes(`<loc>${SITE}${path}</loc>`))
			errors.push(`${path}: sitemap에 없습니다`);
		for (const [lang, href] of [
			['ko-KR', `/apps/${slug}/`],
			['en', `/en/apps/${slug}/`]
		])
			if (!new RegExp(`hreflang="${lang}"[^>]*href="${SITE}${href}"`).test(html))
				errors.push(`${path}: ${lang} 언어 연결이 없습니다`);
		const product = products.find((item) => item.slug === slug);
		const catalog = readFileSync(
			join(buildDir, prefix, `${product.category}s`, 'index.html'),
			'utf8'
		);
		if (!catalog.includes(`href="${path}"`)) errors.push(`${path}: 제품 카드에서 열 수 없습니다`);

		const shots = [...main.matchAll(/<img[^>]*src="(\/products\/[^"]*\/shots\/[^"]*)"[^>]*>/g)];
		if (shots.length < 3) errors.push(`${path}: 제품 화면이 ${shots.length}장입니다`);
		for (const [tag, src] of shots) {
			const alt = /alt="([^"]*)"/.exec(tag)?.[1] ?? '';
			const size = ['width', 'height'].map((name) =>
				Number(new RegExp(` ${name}="(\\d+)"`).exec(tag)?.[1])
			);
			if (alt.length < 10) errors.push(`${path}: 대체 글이 부족합니다 -> ${src}`);
			if (!existsSync(join(buildDir, src))) errors.push(`${path}: 화면 파일이 없습니다 -> ${src}`);
			else if (webpSize(join(buildDir, src))?.join() !== size.join())
				errors.push(`${path}: 화면 크기가 파일과 다릅니다 -> ${src}`);
		}
		if ((main.match(/<dt\b/g) ?? []).length < 3) errors.push(`${path}: 질문이 3개보다 적습니다`);
		if (!main.includes('id="pricing"')) errors.push(`${path}: 광고와 결제 안내가 없습니다`);
		if (!main.includes('/privacy/"')) errors.push(`${path}: 처리방침 링크가 없습니다`);
		for (const doc of product.legal) {
			const docPath = doc.path[prefix ? 'en' : 'ko'];
			const anchor = doc.legacyAnchor?.id;
			if (!main.includes(`href="${docPath}${anchor ? `#${anchor}` : ''}"`))
				errors.push(`${path}: 제품 문서 링크가 없습니다 -> ${doc.kind}`);
			if (
				anchor &&
				!readFileSync(join(buildDir, docPath, 'index.html'), 'utf8').includes(`id="${anchor}"`)
			)
				errors.push(`${path}: 제품 문서에 이동할 위치가 없습니다 -> ${docPath}#${anchor}`);
		}

		for (const [, , text] of main.matchAll(/<(p|span|dd|li)\b[^>]*>([^<]{30,})<\/\1>/g)) {
			const other = seen.get(text);
			if (other && other !== slug) errors.push(`${path}: ${other}와 같은 문단입니다 -> ${text}`);
			seen.set(text, slug);
		}
	}
}

// 특정 마켓 전용 방침과 지원 문서는 제품 카드에 나오지 않아 법적 고지 목록이 유일한 진입 경로다.
// 원장에서 빠지면 sitemap 검사만으로는 이유를 알기 어려우므로 주소를 그대로 적어 확인한다.
for (const indexPath of ['/legal/', '/en/legal/']) {
	const html = readFileSync(join(buildDir, indexPath, 'index.html'), 'utf8');
	for (const path of [
		'/apps/match-picture/privacy/',
		'/apps/jangi/apps-in-toss/privacy/',
		'/apps/memorize-all/support/'
	]) {
		for (const href of [path, `/en${path}`]) {
			if (!html.includes(`href="${href}"`)) {
				errors.push(`${indexPath}: 제품 문서 링크가 없습니다 -> ${href}`);
			}
		}
	}
}

// Brand downloads are part of the public Studio page contract.
const studioPath = join(buildDir, 'en/studio/index.html');
const studioPage = existsSync(studioPath) ? readFileSync(studioPath, 'utf8') : '';
const homePage = readFileSync(join(buildDir, 'en/index.html'), 'utf8');
if (!homePage.includes('href="/en/studio/"'))
	errors.push('The English home page is missing the studio link');
for (const asset of ['/brand/seori-labs-logo.svg', '/brand/seori-labs-logo-stacked-reverse.svg']) {
	if (!studioPage.includes(`href="${asset}"`) || !existsSync(join(buildDir, asset))) {
		errors.push(`Studio asset is missing from the public downloads: ${asset}`);
	}
}

if (/first-light-(?:landscape|portrait)\.webp/.test(studioPage)) {
	errors.push('The Studio page must use the transparent splash logo in both orientations');
}

if (errors.length > 0) {
	console.error(`check-build: 오류 ${errors.length}건`);
	for (const error of errors.slice(0, 40)) console.error(`  ${error}`);
	if (errors.length > 40) console.error(`  ... 외 ${errors.length - 40}건`);
	process.exit(1);
}

console.log(`check-build: 페이지 ${pages.length}개 통과`);
