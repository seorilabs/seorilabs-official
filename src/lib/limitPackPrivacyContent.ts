import type { PrivacyLocaleKey } from '$lib/content';
import type { LegalDocContent } from '$lib/legal/types';

export const limitPackPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
	{ key: 'ko', path: '/apps/limitpack/privacy/' },
	{ key: 'en', path: '/en/apps/limitpack/privacy/' }
];

export const limitPackPrivacyContent: Record<'ko' | 'en', LegalDocContent> = {
	"ko": {
		"title": "LimitPack 개인정보 처리방침",
		"description": "LimitPack의 기기 내 사진 처리와 Google AdMob 데이터 이용 방식입니다.",
		"kicker": "LimitPack",
		"lastUpdated": "2026년 12월 4일",
		"intro": "이 방침은 Seori Labs가 제공하고 Seori Apps가 Google Play에 게시하는 LimitPack(Android 앱 ID com.seorilabs.limitpack)에 적용됩니다.",
		"sections": [
			{
				"title": "사진과 PDF",
				"body": [
					"앱은 사용자가 선택한 사진을 기기에서 처리합니다. 사진 사본, 파일명, 용량 제한, 편집 설정과 만든 PDF는 초안 복원과 저장을 위해 앱 내부에 보관합니다. Seori Labs는 이 자료를 서버로 전송하거나 앱 계정을 만들지 않습니다.",
					"설정에서 초안을 삭제하면 앱이 보관한 사본도 삭제 대상이 됩니다. 앱 외부의 원본과 사용자가 폴더에 저장한 PDF는 해당 위치에서 직접 관리할 수 있습니다. 시스템 공유 또는 폴더 저장을 선택하면 해당 대상에 PDF를 전달합니다."
				]
			},
			{
				"title": "광고와 개인정보 선택",
				"body": [
					"첫 PDF를 저장한 뒤 제출 목록에 Google AdMob 배너가 표시될 수 있습니다. Google Mobile Ads SDK는 광고 제공과 측정, 분석, 부정 이용 방지를 위해 IP 주소, 앱 및 광고 상호작용, 진단·성능 정보와 기기 및 광고 식별자를 수집하고 공유할 수 있습니다. IP 주소는 대략적인 위치 추정에 쓰일 수 있습니다. SDK의 데이터 전송에는 암호화가 적용됩니다.",
					"지역에 따라 Google User Messaging Platform의 동의 화면이 표시됩니다. 앱 설정에 광고 개인정보 선택 항목이 표시되면 동의 선택을 변경하거나 철회할 수 있습니다. Android 개인정보 설정에서도 광고 ID를 관리할 수 있습니다. 광고 응답과 관계없이 PDF를 만들고 저장할 수 있습니다.",
					"Google의 처리 방식과 선택지는 https://policies.google.com/technologies/partner-sites 에서 확인할 수 있습니다."
				]
			},
			{
				"title": "문의",
				"body": [
					"개인정보 문의는 cs@seorilabs.com으로 보내 주세요. 문의자의 이메일 주소와 메시지는 요청을 처리하는 데 필요한 기간에 보관합니다."
				]
			}
		],
		"footerNote": "개인정보 문의 및 지원은 cs@seorilabs.com으로 보내 주세요."
	},
	"en": {
		"title": "LimitPack Privacy Policy",
		"description": "How LimitPack processes photos on your device and how Google AdMob handles data.",
		"kicker": "LimitPack",
		"lastUpdated": "December 4, 2026",
		"intro": "This policy applies to LimitPack (Android app ID com.seorilabs.limitpack), provided by Seori Labs and published on Google Play by Seori Apps.",
		"sections": [
			{
				"title": "Your photos and PDFs",
				"body": [
					"LimitPack processes the photos you select on your device. The app keeps a copy of selected photos, file names, size limits, page edits, and generated PDFs in app storage so you can resume and save your draft. Seori Labs does not send those documents to a server or create a LimitPack account.",
					"Clearing the draft in Settings removes the associated copies from app storage. You can manage originals and exported PDFs where you keep them. When you choose a folder or a sharing destination, the app passes the PDFs to that destination."
				]
			},
			{
				"title": "Advertising and privacy options",
				"body": [
					"A Google AdMob banner can appear on the submission screen after the first PDF is saved. The Google Mobile Ads SDK may collect and share IP addresses, app and ad activity, diagnostics, and device or advertising identifiers for advertising, measurement, analytics, and fraud prevention. An IP address may be used to estimate approximate location. Google encrypts SDK data in transit.",
					"Depending on your region, Google User Messaging Platform may ask for consent. If ad privacy options appear in Settings, you can change or withdraw your choices. Android also provides controls for the advertising ID. You can make and save PDFs when ads are unavailable.",
					"See https://policies.google.com/technologies/partner-sites for Google's practices and privacy controls."
				]
			},
			{
				"title": "Contact",
				"body": [
					"For privacy requests, email cs@seorilabs.com. We keep your email address and message as long as needed to answer and resolve your request."
				]
			}
		],
		"footerNote": "Privacy and support contact is cs@seorilabs.com."
	}
};
