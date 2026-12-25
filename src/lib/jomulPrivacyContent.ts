import type { PrivacyLocaleKey } from '$lib/content';
import type { PrivacyContent } from '$lib/privacyContent';

export const jomulPrivacyPaths: Array<{ key: PrivacyLocaleKey; path: string }> = [
	{ key: 'ko', path: '/apps/jomul/privacy/' },
	{ key: 'en', path: '/en/apps/jomul/privacy/' },
	{ key: 'ja', path: '/ja/apps/jomul/privacy/' }
];

export const jomulPrivacyContent: Record<'ko' | 'en' | 'ja', PrivacyContent> = {
	ko: {
		title: '조물조물 개인정보처리방침',
		description: '조물조물 만물 합치기의 아동 대상 개인정보 처리 안내',
		kicker: 'Jomul Privacy Policy',
		lastUpdated: '2026-09-27',
		lastUpdatedLabel: '최종 수정일',
		backLabel: '서리랩스 홈으로',
		languageLabel: '언어',
		intro: 'Seori Labs의 조물조물 만물 합치기(com.seorilabs.jomul) Android·iOS에 적용합니다.',
		sections: [
			{
				title: '아동을 위한 게임과 수집하지 않는 정보',
				body: [
					'조물조물은 아동이 이용하는 퍼즐 게임입니다. 일반 서비스 방침의 만 13세 미만 대상 제외 문구는 이 게임에 적용되지 않습니다. 이 앱별 방침이 우선합니다.',
					'앱은 아동의 이름, 생년월일, 이메일, 전화번호, 사진, 연락처 및 정확한 위치를 입력받거나 수집하지 않습니다. 계정 가입 화면과 채팅, 사용자 게시물, 인앱결제가 없습니다.',
					'이름을 입력받지 않는다고 모든 데이터가 미수집인 것은 아닙니다. 온라인 기능은 아래의 무작위 식별자와 기술 정보를 처리합니다.'
				]
			},
			{
				title: '인증, 진행 백업과 게임 이벤트',
				body: [
					'Android와 iOS는 온라인 기능을 위해 무작위 Platform 사용자 식별자, Firebase UID와 지원 코드를 사용합니다. 이름이나 연락처를 입력하는 회원 가입이나 로그인을 요구하지 않습니다.',
					'발견한 원소와 조합, 챕터 진행, 힌트 잔량과 일일 보상 기록을 기기에 저장하며, 온라인 기능이 연결되면 Firebase Firestore에 백업합니다. 기본 게임 콘텐츠는 기기에 포함되어 있어 인터넷 없이 플레이할 수 있습니다.',
					'게임 시작, 조합 시도·발견, 챕터 진행, 힌트 사용, 화면 이용 등 허용된 게임 이벤트를 Google Analytics for Firebase(Android·iOS 앱)와 Google Analytics(AppsInToss 웹)로 전송합니다. 게임 기능과 사용 흐름을 확인하기 위한 내부 운영 목적의 데이터이며 자유 입력 텍스트를 전송하지 않습니다. 이 분석 SDK는 앱 인스턴스 식별자, 기기·OS 정보, 앱 버전, IP 주소로 추정한 국가 수준의 위치를 함께 처리합니다. 광고 저장·광고 개인화 동의는 거부로 고정하고 Android 광고 ID와 iOS IDFA·IDFV는 수집하지 않으며, 분석 데이터를 광고 프로필이나 교차 앱 추적에 쓰지 않습니다. 무작위 식별자와 연결될 수 있으므로 개인을 입력받지 않는다는 이유로 완전한 익명 데이터라고 취급하지 않습니다.'
				]
			},
			{
				title: '힌트 리워드와 발견 전면광고',
				body: [
					'힌트 화면에서 이용자가 선택하는 리워드 광고와 새 조합 발견 결과를 닫은 뒤 표시되는 전면광고를 사용합니다. 전면광고는 초반 플레이를 보호하고, 발견 수와 플레이 시간에 따른 간격 및 하루 횟수 제한을 적용합니다. 배너와 앱 시작 광고는 없습니다. 개인화 광고를 요청하지 않으며, 아동 대상 처리와 최대 광고 콘텐츠 등급 G를 SDK 초기화 전에 적용합니다.',
					'광고 기능은 Google AdMob을 사용합니다. Google Mobile Ads SDK는 IP 주소와 그로부터 추정되는 대략적 위치, 앱·기기 범위 식별자, 광고 시청 및 상호작용, 성능·진단 정보를 광고 제공, 측정 및 부정 이용 방지를 위해 처리하고 공유할 수 있습니다. iOS SDK는 충돌 정보도 처리할 수 있습니다.',
					'앱은 Android 광고 ID 권한과 iOS IDFA·ATT를 사용하지 않습니다. 이것이 IP 주소나 다른 앱·기기 식별자의 처리가 없다는 뜻은 아닙니다. 광고 보상 검증에는 무작위 사용자 ID, 보상 요청 식별자 및 광고 검증 결과가 사용됩니다.'
				]
			},
			{
				title: '서비스 제공자와 전송',
				body: [
					'Seori Labs의 Platform과 Google Firebase·Google Cloud는 인증, 백업과 서비스 운영을 담당하고, Google Analytics for Firebase와 Google Analytics는 게임 이벤트 분석을 담당합니다. Google AdMob은 힌트 리워드와 발견 전면광고를 제공합니다. 네트워크 요청은 HTTPS/TLS를 사용하며 서비스 제공자 위치에 따라 국외에서 처리될 수 있습니다.',
					'Google의 데이터 처리 안내: https://policies.google.com/privacy 및 https://developers.google.com/admob/ios/privacy/data-disclosure 및 https://developers.google.com/admob/android/privacy/play-data-disclosure',
					'개인정보를 판매하지 않습니다. 앱별 수집 항목은 각 마켓의 Data safety 및 App Privacy에도 표시합니다.'
				]
			},
			{
				id: 'delete-data',
				title: '계정·데이터 삭제 요청과 보관 안내',
				body: [
					'진행 백업과 온라인 식별자는 게임 기능을 제공하는 동안 보관하며 아래 삭제 기능이나 보호자 요청으로 삭제할 수 있습니다. 문의 기록은 답변과 후속 연락에 필요한 기간, 기술 로그는 보안·장애 대응·운영 안정성에 필요한 기간 동안 보관한 뒤 삭제하거나 비식별화합니다. 법령상 보관 의무가 있는 정보는 해당 법령의 기간을 적용합니다.',
					'기기의 진행·설정은 앱 내 진행 삭제 또는 앱 제거 시 삭제됩니다. 앱 제거만으로 서버 데이터가 삭제되지는 않습니다. 설정의 진행 지우기는 부모 게이트 뒤에서 백업, Platform 사용자 매핑과 Firebase 사용자 삭제를 요청하고 분석 SDK의 앱 인스턴스 식별자를 새로 만듭니다. 연결 실패 시 온라인 삭제가 완료되지 않았음을 표시하며 다시 시도할 수 있습니다.',
					'보호자는 cs@seorilabs.com으로 데이터 열람·정정·삭제 및 처리 중단을 요청할 수 있습니다. 확인에 필요한 경우 앱에 표시되는 지원 코드를 요청할 수 있으며 비밀번호나 인증 토큰을 보내지 마세요. 광고 제공자가 처리하는 데이터는 해당 제공자의 보관·삭제 정책도 적용됩니다.',
					'진행 삭제가 이미 전송된 모든 분석·광고·보안 기록을 즉시 삭제한다는 뜻은 아닙니다. 해당 기록에 대한 요청은 위 연락처로 접수합니다.'
				]
			},
			{
				title: '보호자 안내와 문의',
				body: [
					'앱의 개인정보 안내와 외부 방침 링크, 진행 삭제는 보호자 확인 뒤에 사용할 수 있습니다. 이 확인은 실수로 외부 페이지를 열거나 진행을 삭제하지 않도록 하는 장치이며, 데이터 처리에 대한 법정대리인 동의를 대신하지 않습니다.',
					'개인정보 및 앱 지원 문의: Seori Labs, cs@seorilabs.com. 보호자 문의 과정에서 제공하는 이메일과 문의 내용은 답변과 요청 처리에 사용됩니다.',
					'데이터 처리 방식이 바뀌면 이 페이지와 스토어의 개인정보 표시를 갱신합니다.'
				]
			}
		],
		footerNote: '보호자 문의: cs@seorilabs.com'
	},
	en: {
		title: 'Little Wonders: Merge Puzzle Privacy Policy',
		description: 'Data practices for the child-directed game Little Wonders: Merge Puzzle.',
		kicker: 'Privacy Policy',
		lastUpdated: '2026-09-27',
		lastUpdatedLabel: 'Last updated',
		backLabel: 'Back home',
		languageLabel: 'Language',
		intro:
			'This notice covers Little Wonders: Merge Puzzle (com.seorilabs.jomul) by Seori Labs on Android and iOS.',
		sections: [
			{
				title: 'A game for children and information we do not collect',
				body: [
					'Little Wonders: Merge Puzzle is a puzzle game used by children. The general service policy excluding children under 13 does not apply to this game. This app-specific notice takes precedence.',
					'The app does not request or collect a child’s name, date of birth, email, phone number, photos, contacts or precise location. It has no registration form, chat, user posts or in-app purchases.',
					'Online features do process the random identifiers and technical information described below. Not requesting a name does not mean that no data is collected.'
				]
			},
			{
				title: 'Authentication, progress backup and game events',
				body: [
					'Android and iOS use random Platform identifiers, Firebase UIDs and support codes for online features without a registration or sign-in form.',
					'Discovered elements and recipes, chapter progress, hint balances and daily reward records are stored on the device and backed up to Firebase Firestore when online features are connected. All core game content is bundled for offline play.',
					'Allowlisted events about sessions, combinations, discoveries, chapter progress, hints and screen interactions are sent to Google Analytics for Firebase (Android and iOS apps) and Google Analytics (AppsInToss web) to understand game operation and usage for internal operations only. No free-form text is sent. The analytics SDK also processes an app instance identifier, device and OS information, the app version and a country-level location inferred from the IP address. Advertising storage and personalization consent are fixed to denied, the Android advertising ID and iOS IDFA/IDFV are not collected, and analytics data is not used for ad profiling or cross-app tracking. These records may be linked to a random identifier and are not treated as fully anonymous.'
				]
			},
			{
				title: 'Hint rewards and discovery interstitial ads',
				body: [
					'The app offers user-initiated rewarded ads on the hint screen and interstitial ads after the player closes a new discovery result. Interstitial ads protect early play and use discovery-count intervals, active-play-time intervals and a daily limit. There are no banner or app-open ads. Requests are non-personalized, with child-directed treatment and a maximum G content rating applied before SDK initialization.',
					'Google AdMob provides ads. Its SDK may process and share IP addresses and inferred approximate location, app- or device-scoped identifiers, ad views and interactions, performance and diagnostic information for advertising, measurement and fraud prevention. The iOS SDK may also process crash information.',
					'The app does not use the Android advertising ID permission, iOS IDFA or ATT. Other identifiers and IP processing can still occur. Reward verification uses random user IDs, claim identifiers and ad verification results.'
				]
			},
			{
				title: 'Providers and transmission',
				body: [
					'Seori Labs Platform and Google Firebase/Google Cloud support authentication, backups and operations, and Google Analytics for Firebase and Google Analytics process game event analytics. Google AdMob provides hint rewards and discovery interstitial ads. Requests use HTTPS/TLS. Data may be processed outside your country depending on provider server locations.',
					'Google disclosures: https://policies.google.com/privacy, https://developers.google.com/admob/ios/privacy/data-disclosure and https://developers.google.com/admob/android/privacy/play-data-disclosure',
					'We do not sell personal information. App data types are also disclosed in store Data safety and App Privacy labels.'
				]
			},
			{
				id: 'delete-data',
				title: 'Request account and data deletion; retention information',
				body: [
					'Progress backups and online identifiers are retained while providing game functionality and can be deleted using the reset function or a parental request. Contact records are kept as needed for responses and follow-up. Technical logs are kept as needed for security, troubleshooting and operational reliability, then deleted or de-identified. Legally required records are retained for the period required by law.',
					'Local progress and settings are removed by resetting progress or uninstalling the app. Uninstalling alone does not delete server data. Reset progress, behind the parental gate, requests deletion of the backup, Platform identity mapping and Firebase user, and resets the analytics app instance identifier. Online deletion failures are shown and can be retried.',
					'Parents can request access, correction, deletion or cessation of processing at cs@seorilabs.com. We may request the app support code to locate records. Do not send passwords or authentication tokens. Ad provider data is also subject to its retention and deletion policies.',
					'Resetting progress does not imply immediate deletion of all previously sent analytics, advertising or security records. Contact us for requests concerning those records.'
				]
			},
			{
				title: 'Parental notice and contact',
				body: [
					'The privacy notice, external policy link and reset action require a parental gate. This prevents accidental navigation or deletion; it does not replace legally required parental consent.',
					'Privacy and support contact: Seori Labs, cs@seorilabs.com. Parent-provided email addresses and support messages are used to respond and process requests.',
					'We update this page and store disclosures when data practices change.'
				]
			}
		],
		footerNote: 'Parents: contact cs@seorilabs.com'
	},
	ja: {
		title: 'こねこね ふしぎずかん プライバシーポリシー',
		description:
			'子ども向けパズルゲーム「こねこね ふしぎずかん」における個人情報の取り扱いについてのご案内です。',
		kicker: 'Privacy Policy',
		lastUpdated: '2026-09-27',
		lastUpdatedLabel: '最終更新日',
		backLabel: 'ホームへ',
		languageLabel: '言語',
		intro:
			'このプライバシーポリシーは、Seori Labs が提供する「こねこね ふしぎずかん」（com.seorilabs.jomul）の Android 版と iOS 版に適用されます。',
		sections: [
			{
				title: '子ども向けのゲームであることと、収集しない情報',
				body: [
					'「こねこね ふしぎずかん」は、子どもが利用するパズルゲームです。Seori Labs の一般的なサービスのプライバシーポリシーにある、13 歳未満の子どもを対象としないという記載は、このゲームには適用されません。このアプリ専用のポリシーが優先されます。',
					'アプリは、子どもの氏名、生年月日、メールアドレス、電話番号、写真、連絡先、正確な位置情報の入力を求めず、収集もしません。会員登録の画面、チャット、ユーザーによる投稿、アプリ内課金はありません。',
					'氏名の入力を求めないことは、データをまったく収集しないという意味ではありません。オンライン機能では、以下に記載するランダムな識別子と技術情報を取り扱います。'
				]
			},
			{
				title: '認証、進行データのバックアップ、ゲームイベント',
				body: [
					'Android 版と iOS 版では、オンライン機能のために、ランダムな Platform ユーザー識別子、Firebase UID、サポートコードを使用します。氏名や連絡先を入力する会員登録やログインは必要ありません。',
					'発見したものと組み合わせ、章の進行状況、ヒントの残数、毎日の報酬の記録を端末に保存し、オンライン機能に接続すると Firebase Firestore にバックアップします。基本のゲームコンテンツは端末に含まれているため、インターネットに接続しなくても遊べます。',
					'ゲームの開始、組み合わせの試行と発見、章の進行、ヒントの使用、画面の利用など、あらかじめ定めたゲームイベントを、Google Analytics for Firebase（Android 版と iOS 版）および Google Analytics（AppsInToss のウェブ版）に送信します。これはゲームの動作と利用の流れを確認するための、社内の運営を目的としたデータであり、自由に入力された文章は送信しません。この分析 SDK は、アプリインスタンス識別子、端末と OS の情報、アプリのバージョン、IP アドレスから推定した国単位の位置情報もあわせて処理します。広告用の保存と広告のパーソナライズに関する同意は「拒否」に固定し、Android の広告 ID と iOS の IDFA および IDFV は収集しません。分析データを広告用のプロファイル作成やアプリをまたぐトラッキングに使用することもありません。これらの記録はランダムな識別子と結び付く可能性があるため、完全な匿名データとしては扱いません。'
				]
			},
			{
				title: 'ヒントのリワード広告と、発見後の全画面広告',
				body: [
					'ヒント画面で利用者が選んで見るリワード広告と、新しい組み合わせの発見結果を閉じた後に表示される全画面広告を使用します。全画面広告は遊び始めの時間帯には表示せず、発見数とプレイ時間に応じた間隔と、1 日あたりの回数制限を設けています。バナー広告とアプリ起動時の広告はありません。パーソナライズ広告はリクエストせず、子ども向けの取り扱いと、広告コンテンツの上限レーティング G を、SDK の初期化前に適用します。',
					'広告の配信には Google AdMob を使用します。Google Mobile Ads SDK は、広告の配信、測定、不正利用の防止のため、IP アドレスとそこから推定されるおおよその位置情報、アプリまたは端末単位の識別子、広告の視聴と操作、パフォーマンスと診断の情報を処理し、共有する場合があります。iOS 版の SDK は、クラッシュ情報も処理する場合があります。',
					'アプリは、Android の広告 ID の権限と、iOS の IDFA および ATT を使用しません。ただし、IP アドレスやその他のアプリまたは端末の識別子が処理されないという意味ではありません。広告報酬の確認には、ランダムなユーザー ID、報酬リクエストの識別子、広告の検証結果を使用します。'
				]
			},
			{
				title: 'サービス提供者とデータの送信',
				body: [
					'Seori Labs の Platform と Google Firebase および Google Cloud は、認証、バックアップ、サービスの運営を担います。Google Analytics for Firebase と Google Analytics は、ゲームイベントの分析を担います。Google AdMob は、ヒントのリワード広告と発見後の全画面広告を配信します。通信には HTTPS/TLS を使用します。サービス提供者のサーバーの所在地によっては、お住まいの国の外でデータが処理される場合があります。',
					'Google によるデータの取り扱い: https://policies.google.com/privacy 、https://developers.google.com/admob/ios/privacy/data-disclosure 、https://developers.google.com/admob/android/privacy/play-data-disclosure',
					'個人情報を販売することはありません。アプリが収集する項目は、各ストアの「データ セーフティ」と「App のプライバシー」にも表示しています。'
				]
			},
			{
				id: 'delete-data',
				title: 'アカウントとデータの削除依頼、保存期間',
				body: [
					'進行データのバックアップとオンラインの識別子は、ゲームの機能を提供する間保存し、以下の削除機能または保護者の方からのご依頼によって削除できます。お問い合わせの記録は回答とその後の連絡に必要な期間、技術ログはセキュリティ、障害対応、安定した運営に必要な期間保存した後、削除または非識別化します。法令により保存が義務付けられている情報には、その法令が定める期間を適用します。',
					'端末に保存された進行データと設定は、アプリ内で進行データをリセットするか、アプリをアンインストールすると削除されます。アンインストールするだけでは、サーバー上のデータは削除されません。設定の「きろくをリセット」は、保護者の確認を経たうえで、バックアップ、Platform のユーザー紐付け情報、Firebase ユーザーの削除を依頼し、分析 SDK のアプリインスタンス識別子を新しいものに変更します。接続に失敗した場合は、オンラインのデータの削除が完了していないことを表示し、もう一度試すことができます。',
					'保護者の方は、cs@seorilabs.com 宛てに、データの開示、訂正、削除、取り扱いの停止を依頼できます。確認に必要な場合、アプリに表示されるサポートコードをお尋ねすることがあります。パスワードや認証トークンは送らないでください。広告の提供者が処理するデータには、その提供者の保存と削除に関するポリシーも適用されます。',
					'進行データをリセットしても、すでに送信された分析、広告、セキュリティの記録がすべてただちに削除されるわけではありません。これらの記録に関するご依頼は、上記の連絡先で受け付けます。'
				]
			},
			{
				title: '保護者の方へのご案内とお問い合わせ',
				body: [
					'アプリ内のプライバシーの案内、外部のポリシーへのリンク、進行データのリセットは、保護者の確認を経てから利用できます。この確認は、誤って外部のページを開いたり進行データを削除したりすることを防ぐためのものであり、データの取り扱いに関する法定代理人の同意に代わるものではありません。',
					'個人情報とアプリのサポートに関するお問い合わせ: Seori Labs、cs@seorilabs.com。お問い合わせの際に保護者の方からご提供いただくメールアドレスとお問い合わせ内容は、回答とご依頼への対応に使用します。',
					'データの取り扱い方法が変わった場合は、このページとストアのプライバシーに関する表示を更新します。'
				]
			}
		],
		footerNote: '保護者の方のお問い合わせ先: cs@seorilabs.com'
	}
};
