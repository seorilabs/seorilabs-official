import { landingProducts } from '$lib/products/derive';
import { appLandings } from '$lib/products/landings';
import type { PageServerLoad } from './$types';

// 매처와 반드시 같은 목록을 써야 한다. 어긋나면 handleEntryGeneratorMismatch로 빌드가 깨진다.
export const entries = () => landingProducts.map((product) => ({ slug: product.slug }));

// 서버에서만 읽어 이 제품의 문구만 페이지에 담는다. 브라우저로 모든 제품의 문구를 보내지 않는다.
export const load: PageServerLoad = ({ params }) => ({ landing: appLandings[params.slug] });
