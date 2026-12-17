import { redirect } from '@sveltejs/kit';

// 2026-07-19까지 쓰던 주소. 검색 결과와 외부 링크에 남아 있어 새 주소로 잇는다.
export const load = () => redirect(308, '/apps/babycare/privacy/');
