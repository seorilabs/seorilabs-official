import { products } from '$lib/products/registry';
import type { LegalDocRef, Product, ProductVideo } from '$lib/products/types';

const byOrder = (a: Product, b: Product) => a.order - b.order;

export const liveProducts: Product[] = products
	.filter((product) => product.status === 'live')
	.sort(byOrder);

export const upcomingProducts: Product[] = products
	.filter((product) => product.status === 'upcoming')
	.sort(byOrder);

/**
 * 랜딩 페이지를 가진 제품. 목록 카드의 링크와 동적 라우트 entries()가
 * 반드시 같은 목록을 써야 한다. 어긋나면 prerender가 없는 페이지를 크롤하거나
 * entry generator mismatch로 빌드가 깨진다.
 */
export const landingProducts: Product[] = products
	.filter((product) => product.hasLanding)
	.sort(byOrder);

export const landingSlugs: Set<string> = new Set(landingProducts.map((product) => product.slug));

/** 플레이 영상이 있는 제품. 홈의 진열장과 영상 줄이 함께 쓴다. */
export type VideoProduct = Product & { video: ProductVideo };
export const videoProducts: VideoProduct[] = liveProducts.filter(
	(product): product is VideoProduct => product.video !== undefined
);

/** 최근에 출시한 게임. 같은 날 나온 게임은 목록 순서를 따른다. */
export const newGames: Product[] = liveProducts
	.filter((product) => product.category === 'game' && product.releasedOn)
	.sort((a, b) => b.releasedOn!.localeCompare(a.releasedOn!))
	.slice(0, 9);

export function productBySlug(slug: string): Product | undefined {
	return products.find((product) => product.slug === slug);
}

/** 제품별 법무 문서 전체. 전용 페이지가 없는 앵커 참조는 제외한다. */
export const productLegalDocs: Array<{ product: Product; doc: LegalDocRef }> = products.flatMap(
	(product) => product.legal.filter((doc) => !doc.legacyAnchor).map((doc) => ({ product, doc }))
);
