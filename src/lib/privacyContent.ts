import { site, type PrivacyLocaleKey } from '$lib/content';

type PrivacySection = {
	id?: string;
	title: string;
	body: string[];
};

export type PrivacyContent = {
	title: string;
	description: string;
	kicker: string;
	lastUpdated: string;
	lastUpdatedLabel: string;
	backLabel: string;
	languageLabel: string;
	intro: string;
	sections: PrivacySection[];
	footerNote: string;
};

const advertisingSection: Record<PrivacyLocaleKey, PrivacySection> = {
	ko: {
		title: '광고와 Google AdMob',
		body: [
			'일부 앱은 이용자가 선택하는 보상형 광고와 전면 광고를 제공하기 위해 Google AdMob을 사용합니다. Google과 광고 파트너는 광고 제공·측정·부정 이용 방지를 위해 IP 주소와 그로부터 추정한 대략적 위치, 허용된 기기·광고 식별자, 앱 및 광고 상호작용, 진단·성능 정보를 처리할 수 있습니다.',
			'유럽경제지역, 영국, 스위스에서는 Google 인증 동의 관리 플랫폼인 User Messaging Platform(UMP)을 사용합니다. 개인화 광고는 필요한 동의를 받은 경우에만 제공하며, 동의하지 않으면 비개인화·제한 광고가 제공되거나 광고가 제공되지 않을 수 있습니다. 동의 여부는 앱의 기본 기능 이용에 영향을 주지 않습니다.',
			'UMP 화면에는 실제로 정보를 처리할 수 있는 Google 및 광고 파트너와 처리 목적이 표시됩니다. Google 서비스는 이용자의 국가 밖에서 정보를 처리할 수 있으며, 처리 장소·보관 기간·국외 이전 보호조치는 Google과 해당 파트너의 공개 정책을 따릅니다.',
			"UMP를 사용하는 앱에서는 앱 설정의 '광고 개인정보 설정'에서 언제든지 선택을 확인하거나 철회할 수 있습니다. 이 선택은 Android의 광고 개인정보 설정 및 iOS의 앱 추적 투명성(ATT) 권한과 별개입니다.",
			'iOS에서 이용자를 추적하지 않는 일부 앱(예: 행복 농장 타이쿤)은 UMP 화면을 표시하지 않고 동의 정보를 저장하지 않으며, 유럽경제지역, 영국, 스위스에서는 제한 광고만 제공합니다.'
		]
	},
	en: {
		title: 'Advertising and Google AdMob',
		body: [
			'Some apps use Google AdMob to provide optional rewarded ads and interstitial ads. For ad delivery, measurement, and fraud prevention, Google and advertising partners may process IP addresses and approximate location derived from them, permitted device or advertising identifiers, app and ad interactions, and diagnostic or performance information.',
			'In the European Economic Area, United Kingdom, and Switzerland, we use Google’s certified User Messaging Platform (UMP). Personalised ads are served only when the required consent has been obtained. If you do not consent, non-personalised or limited ads may be served, or ads may be unavailable. Your choice does not restrict the app’s core functions.',
			'The UMP form identifies the Google and advertising partners that may process information and their purposes. Google services may process information outside your country; processing locations, retention, and international-transfer safeguards are governed by Google’s and the relevant partners’ published policies.',
			'In apps that use UMP, you can review or withdraw your choice at any time through Advertising privacy choices in the app settings. This choice is separate from Android advertising privacy controls and Apple App Tracking Transparency (ATT) permission.',
			'Some iOS apps that do not track users (for example, Happy Farm Tycoon) do not show the UMP form or store consent information, and serve only limited ads in the European Economic Area, United Kingdom, and Switzerland.'
		]
	},
	ja: {
		title: '広告と Google AdMob',
		body: [
			'一部のアプリでは、任意のリワード広告およびインタースティシャル広告を提供するために Google AdMob を使用します。Google と広告パートナーは、広告配信、測定、不正防止のため、IP アドレスとそこから推定されるおおよその位置情報、許可された端末・広告識別子、アプリや広告の操作、診断・パフォーマンス情報を処理する場合があります。',
			'欧州経済領域、英国、スイスでは、Google の認定同意管理プラットフォーム User Messaging Platform（UMP）を使用します。パーソナライズ広告は必要な同意を得た場合にのみ配信されます。同意しない場合、非パーソナライズ広告・制限付き広告が配信されるか、広告を利用できない場合があります。選択によってアプリの基本機能が制限されることはありません。',
			'UMP 画面には、情報を処理する可能性のある Google と広告パートナー、および処理目的が表示されます。Google のサービスは利用者の国外で情報を処理する場合があり、処理場所、保存期間、国外移転の保護措置は Google と各パートナーの公開ポリシーに従います。',
			'UMP を使用するアプリでは、アプリ設定の「広告のプライバシー設定」から、いつでも選択を確認または撤回できます。この選択は Android の広告プライバシー設定および Apple の App Tracking Transparency（ATT）権限とは別のものです。',
			'iOS で利用者をトラッキングしない一部のアプリ（例：ハッピーファーム 大農園）は、UMP 画面を表示せず同意情報も保存しません。欧州経済領域、英国、スイスでは制限付き広告のみを配信します。'
		]
	},
	zh: {
		title: '广告与 Google AdMob',
		body: [
			'部分应用使用 Google AdMob 提供可选的激励广告和插页广告。为提供和衡量广告并防止欺诈，Google 及广告合作伙伴可能会处理 IP 地址及由此推断的大致位置、获准使用的设备或广告标识符、应用与广告互动，以及诊断和性能信息。',
			'在欧洲经济区、英国和瑞士，我们使用 Google 认证的同意管理平台 User Messaging Platform（UMP）。只有在取得必要同意后才会提供个性化广告。若您不同意，可能会提供非个性化或受限广告，也可能无法提供广告。您的选择不会限制应用的核心功能。',
			'UMP 界面会列明可能处理信息的 Google 及广告合作伙伴和处理目的。Google 服务可能在您所在国家以外处理信息；处理地点、保存期限和跨境传输保障措施遵循 Google 及相关合作伙伴公布的政策。',
			'在使用 UMP 的应用中，您可以随时通过应用设置中的“广告隐私设置”查看或撤回选择。此选择与 Android 广告隐私控制以及 Apple App Tracking Transparency（ATT）权限相互独立。',
			'在 iOS 上不跟踪用户的部分应用（例如快乐农场大亨）不会显示 UMP 界面，也不会保存同意信息，在欧洲经济区、英国和瑞士仅提供受限广告。'
		]
	},
	'zh-tw': {
		title: '廣告與 Google AdMob',
		body: [
			'部分應用程式使用 Google AdMob 提供可選的獎勵廣告與插頁廣告。為提供與衡量廣告並防止詐欺，Google 及廣告合作夥伴可能處理 IP 位址及由此推定的大致位置、獲准使用的裝置或廣告識別碼、應用程式與廣告互動，以及診斷與效能資訊。',
			'在歐洲經濟區、英國與瑞士，我們使用 Google 認證的同意管理平台 User Messaging Platform（UMP）。只有在取得必要同意後才會提供個人化廣告。若您不同意，可能會提供非個人化或受限廣告，也可能無法提供廣告。您的選擇不會限制應用程式的核心功能。',
			'UMP 畫面會列出可能處理資訊的 Google 及廣告合作夥伴與處理目的。Google 服務可能在您所在國家以外處理資訊；處理地點、保存期限與跨境傳輸保障措施依 Google 及相關合作夥伴公布的政策辦理。',
			'在使用 UMP 的應用程式中，您可以隨時透過應用程式設定中的「廣告隱私權設定」查看或撤回選擇。此選擇與 Android 廣告隱私控制及 Apple App Tracking Transparency（ATT）權限彼此獨立。',
			'在 iOS 上不追蹤使用者的部分應用程式（例如快樂農場大亨）不會顯示 UMP 畫面，也不會儲存同意資訊，在歐洲經濟區、英國與瑞士僅提供受限廣告。'
		]
	},
	de: {
		title: 'Werbung und Google AdMob',
		body: [
			'Einige Apps verwenden Google AdMob für optionale Belohnungs- und Vollbildwerbung. Für Auslieferung, Messung und Betrugsprävention können Google und Werbepartner IP-Adressen und den daraus abgeleiteten ungefähren Standort, zulässige Geräte- oder Werbekennungen, App- und Werbeinteraktionen sowie Diagnose- und Leistungsdaten verarbeiten.',
			'Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz verwenden wir Googles zertifizierte Einwilligungsplattform User Messaging Platform (UMP). Personalisierte Werbung wird nur mit der erforderlichen Einwilligung bereitgestellt. Ohne Einwilligung können nicht personalisierte oder eingeschränkte Anzeigen erscheinen oder Anzeigen nicht verfügbar sein. Die Kernfunktionen der App bleiben nutzbar.',
			'Das UMP-Formular nennt Google und die Werbepartner, die Daten verarbeiten können, sowie deren Zwecke. Google-Dienste können Daten außerhalb Ihres Landes verarbeiten; Verarbeitungsorte, Speicherdauer und Schutzmaßnahmen für internationale Übermittlungen richten sich nach den veröffentlichten Richtlinien von Google und den jeweiligen Partnern.',
			'In Apps mit UMP können Sie Ihre Auswahl jederzeit in den App-Einstellungen unter Datenschutzeinstellungen für Werbung prüfen oder widerrufen. Diese Auswahl ist von den Werbe-Datenschutzkontrollen von Android und der Apple App Tracking Transparency (ATT) getrennt.',
			'Einige iOS-Apps, die Nutzer nicht tracken (zum Beispiel Happy Farm Tycoon), zeigen das UMP-Formular nicht an, speichern keine Einwilligungsdaten und liefern im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz nur eingeschränkte Anzeigen aus.'
		]
	},
	fr: {
		title: 'Publicité et Google AdMob',
		body: [
			'Certaines applications utilisent Google AdMob pour proposer des publicités récompensées facultatives et des publicités interstitielles. Pour la diffusion, la mesure et la prévention de la fraude, Google et ses partenaires publicitaires peuvent traiter l’adresse IP et la localisation approximative qui en est déduite, les identifiants d’appareil ou publicitaires autorisés, les interactions avec l’application et les annonces, ainsi que les informations de diagnostic et de performance.',
			'Dans l’Espace économique européen, au Royaume-Uni et en Suisse, nous utilisons la plateforme de gestion du consentement certifiée de Google, User Messaging Platform (UMP). Les publicités personnalisées ne sont diffusées qu’après obtention du consentement requis. Sans consentement, des publicités non personnalisées ou limitées peuvent être diffusées, ou les publicités peuvent être indisponibles. Les fonctions essentielles de l’application restent accessibles.',
			'Le formulaire UMP indique Google et les partenaires publicitaires susceptibles de traiter des informations ainsi que leurs finalités. Les services Google peuvent traiter des informations en dehors de votre pays ; les lieux de traitement, la durée de conservation et les garanties de transfert international sont régis par les politiques publiées de Google et des partenaires concernés.',
			'Dans les applications qui utilisent UMP, vous pouvez consulter ou retirer votre choix à tout moment dans les paramètres de l’application, sous Choix de confidentialité publicitaire. Ce choix est distinct des contrôles publicitaires d’Android et de l’autorisation App Tracking Transparency (ATT) d’Apple.',
			'Certaines applications iOS qui ne suivent pas les utilisateurs (par exemple Happy Farm Tycoon) n’affichent pas le formulaire UMP, n’enregistrent pas d’informations de consentement et ne diffusent que des publicités limitées dans l’Espace économique européen, au Royaume-Uni et en Suisse.'
		]
	},
	es: {
		title: 'Publicidad y Google AdMob',
		body: [
			'Algunas aplicaciones usan Google AdMob para ofrecer anuncios recompensados opcionales y anuncios intersticiales. Para servir y medir anuncios y prevenir el fraude, Google y sus socios publicitarios pueden tratar la dirección IP y la ubicación aproximada derivada de ella, los identificadores de dispositivo o publicitarios permitidos, las interacciones con la aplicación y los anuncios, y la información de diagnóstico y rendimiento.',
			'En el Espacio Económico Europeo, el Reino Unido y Suiza usamos la plataforma de gestión del consentimiento certificada de Google, User Messaging Platform (UMP). Los anuncios personalizados solo se muestran cuando se ha obtenido el consentimiento necesario. Si no acepta, pueden mostrarse anuncios no personalizados o limitados, o los anuncios pueden no estar disponibles. Las funciones principales de la aplicación siguen disponibles.',
			'El formulario de UMP identifica a Google y a los socios publicitarios que pueden tratar información y sus finalidades. Los servicios de Google pueden tratar información fuera de su país; los lugares de tratamiento, la conservación y las salvaguardias para transferencias internacionales se rigen por las políticas publicadas de Google y de los socios correspondientes.',
			'En las aplicaciones que usan UMP, puede revisar o retirar su elección en cualquier momento desde Opciones de privacidad de anuncios en los ajustes de la aplicación. Esta elección es independiente de los controles de privacidad publicitaria de Android y del permiso App Tracking Transparency (ATT) de Apple.',
			'Algunas aplicaciones de iOS que no rastrean a los usuarios (por ejemplo, Happy Farm Tycoon) no muestran el formulario de UMP ni guardan información de consentimiento, y solo ofrecen anuncios limitados en el Espacio Económico Europeo, el Reino Unido y Suiza.'
		]
	}
};

export const privacyContent: Record<PrivacyLocaleKey, PrivacyContent> = {
	ko: {
		title: '개인정보 처리방침',
		description:
			'서리랩스 웹사이트, 앱, 서비스에 적용되는 개인정보 처리방침입니다. 앱별 데이터 처리가 다른 경우 별도 앱 정책이 우선 적용됩니다.',
		kicker: 'Privacy Policy',
		lastUpdated: '2026년 12월 30일',
		lastUpdatedLabel: '최종 수정일',
		backLabel: '홈으로',
		languageLabel: '언어',
		intro:
			'이 개인정보 처리방침은 서리랩스가 운영하는 웹사이트, 앱, 서비스 중 이 문서로 연결되는 서비스에 적용됩니다. 여기에는 Google Play에 개발자명 Seolee Apps로 등록된 오늘도 도전자(Today Challenger, Android 패키지: com.seorilabs.todaychallenger)가 포함됩니다. 특정 앱이나 서비스에서 별도 개인정보 처리방침을 제공하는 경우 해당 별도 문서가 우선합니다.',
		sections: [
			{
				title: '수집하는 정보',
				body: [
					'문의 과정에서 사용자가 직접 제공하는 이름, 이메일 주소, 문의 내용 등의 정보를 수집할 수 있습니다.',
					'서비스 안정성, 보안, 장애 분석을 위해 IP 주소, 사용자 에이전트, 요청 시간, 접속 경로 등 기본적인 기술 로그가 처리될 수 있습니다.',
					'웹사이트는 방문 페이지, 유입 경로, 스토어 링크와 문의 링크 선택 등 이용 현황을 통계로 살펴 안내를 개선하기 위해 Google Analytics를 사용합니다. Google Analytics는 임의의 식별자를 담은 쿠키를 브라우저에 최대 2년간 저장하고, 기기와 브라우저 정보, IP 주소로 추정한 대략적인 지역을 함께 처리합니다. 이 정보는 대한민국 밖의 Google 서버에서 처리될 수 있으며 광고 개인화에는 사용하지 않습니다.',
					"브라우저의 시간대가 유럽이거나 지역을 확인할 수 없으면 먼저 묻고, 허용한 경우에만 웹사이트 이용 현황을 수집합니다. 그 밖의 지역에서는 따로 묻지 않고 방문할 때부터 수집합니다. 어느 지역에서든 사이트 하단의 '개인정보 설정'에서 '거부'를 선택하면 분석 쿠키를 지우고 수집을 멈춥니다.",
					'서리랩스 앱·게임은 서비스 개선을 위해 익명 사용 데이터(앱/게임 내 이벤트·상호작용)와 익명 분석 식별자를 Google Firebase/Google Analytics 등 분석 도구로 수집할 수 있습니다. 이 데이터는 특정 개인을 식별하지 않으며 계정·연락처와 연결되지 않고, 광고·추적(ATT) 목적으로 사용되지 않습니다.',
					'일부 앱은 계정, 결제(인앱결제), 위치, 카메라, 사진, 연락처, 광고 및 광고 식별자 등 추가 데이터를 사용할 수 있으며, 그 경우 해당 앱 스토어의 데이터 안전/App Privacy 표시와 앱 내 고지를 따릅니다.',
					'오늘도 도전자 Android의 지원 버전에서는 이용자가 앱 이용 통계를 허용한 경우에만 Google Analytics for Firebase를 사용합니다. Google은 게임 개선을 위해 앱 실행과 이용 시간, 설치별 분석 식별자, 앱 버전과 기기 정보, IP 주소로 추정한 대략적인 지역을 처리합니다. 동의 여부와 관계없이 게임을 이용할 수 있으며, 앱 설정의 ‘앱 이용 통계’에서 언제든지 선택을 변경할 수 있습니다.'
				]
			},
			advertisingSection.ko,
			{
				title: '정보의 이용 목적',
				body: [
					'문의 응답, 프로젝트 상담, 고객 지원, 서비스 운영, 보안 유지, 장애 대응, 법적 의무 준수를 위해 개인정보를 이용합니다.',
					'앱별로 수집되는 데이터는 해당 앱의 핵심 기능 제공, 품질 개선, 부정 이용 방지 등 고지된 목적 범위에서만 이용합니다.'
				]
			},
			{
				title: '제3자 제공 및 처리 위탁',
				body: [
					'서리랩스는 개인정보를 판매하지 않습니다.',
					'서비스 운영에 필요한 범위에서 호스팅, 이메일, 저장소, 배포, 오류 모니터링 등 외부 서비스 제공자가 개인정보를 처리할 수 있습니다.',
					'분석을 위해 Google(Firebase/Google Analytics)이 익명 분석 데이터를 처리할 수 있습니다. 이는 개인을 식별하지 않으며 광고·추적 목적으로 사용되지 않습니다.',
					'법령상 요구가 있거나 권리 보호를 위해 필요한 경우 관련 법령에 따라 정보를 제공할 수 있습니다.'
				]
			},
			{
				title: '보관 기간',
				body: [
					'문의 기록은 응답과 후속 커뮤니케이션에 필요한 기간 동안 보관합니다.',
					'기술 로그는 보안, 장애 대응, 운영 안정성을 위해 필요한 기간 동안 보관한 뒤 삭제하거나 비식별화합니다.',
					'법령상 보관 의무가 있는 정보는 해당 법령에서 정한 기간 동안 보관합니다.'
				]
			},
			{
				title: '이용자의 권리',
				body: [
					'이용자는 본인의 개인정보에 대한 열람, 정정, 삭제, 처리 제한을 요청할 수 있습니다.',
					'개인정보 관련 요청은 아래 연락처로 보내주세요. 요청 확인을 위해 필요한 최소한의 정보를 확인할 수 있습니다.'
				]
			},
			{
				title: '아동의 개인정보',
				body: [
					'서리랩스의 일반 서비스는 만 13세 미만 아동을 대상으로 하지 않습니다.',
					'아동을 대상으로 하는 앱이나 서비스가 제공되는 경우 별도 정책과 보호자 동의 절차를 마련합니다.',
					'일부 앱은 성인 이용자가 자신이 돌보는 사람에 대한 정보(예: 아이의 이름·생년월일, 수유·기저귀·수면 등 돌봄 기록)를 입력하고 초대된 비공개 그룹 내에서 공유할 수 있습니다. 이러한 정보는 성인 양육자가 직접 입력하며, 해당 그룹 내부에서만 보이고, 광고·추적 목적으로 사용되지 않습니다. 구체적인 수집 항목은 각 앱의 스토어 데이터 안전/App Privacy 표시에 고지됩니다.'
				]
			},
			{
				title: '변경',
				body: [
					'개인정보 처리방침이 변경되는 경우 이 페이지의 최종 수정일을 갱신합니다.',
					'중요한 변경이 있는 경우 서비스 내 공지, 이메일, 또는 웹사이트 공지를 통해 알릴 수 있습니다.'
				]
			},
			{
				title: '문의',
				body: [`개인정보 관련 문의: ${site.email}`]
			}
		],
		footerNote:
			'앱스토어 제출 전에는 실제 앱의 권한, SDK, 데이터 수집 항목과 이 문서가 일치하는지 반드시 확인해야 합니다.'
	},
	en: {
		title: 'Privacy Policy',
		description:
			'Privacy Policy for Seori Labs websites, apps, and services. Product-specific notices apply first when an app handles data differently.',
		kicker: 'Privacy Policy',
		lastUpdated: 'December 30, 2026',
		lastUpdatedLabel: 'Last updated',
		backLabel: 'Back home',
		languageLabel: 'Language',
		intro:
			'This Privacy Policy applies to Seori Labs websites, apps, and services that link to this document. This includes Today Challenger (오늘도 도전자, Android package: com.seorilabs.todaychallenger), listed on Google Play under the developer name Seolee Apps. If a specific app or service provides a separate privacy notice, that product-specific notice applies first.',
		sections: [
			{
				title: 'Information We Collect',
				body: [
					'We may collect information you provide directly, such as your name, email address, and message when you contact us.',
					'We may process basic technical logs, such as IP address, user agent, request time, and referrer, to keep services reliable and secure.',
					'This website uses Google Analytics to understand aggregate use, such as visited pages, referrers, and store or contact-link selections, and to improve the site. Google Analytics stores a cookie containing a random identifier in your browser for up to two years and also processes device and browser information and an approximate region inferred from your IP address. Google may process this information on servers outside your country. We do not use it for advertising personalisation.',
					'If your browser’s time zone is in Europe, or we cannot tell your region, we ask first and collect website usage only if you allow it. In other regions, collection starts when you visit, without a prompt. Wherever you are, choosing Decline under Privacy settings in the site footer deletes the analytics cookies and stops collection.',
					'Seori Labs apps and games may collect anonymous usage data (in-app/in-game events and interactions) and an anonymous analytics identifier via analytics tools such as Google Firebase/Google Analytics to improve our services. This data does not identify individuals, is not linked to your account or contacts, and is not used for advertising or tracking (ATT).',
					'Some apps may use additional data such as accounts, payments (in-app purchases), location, camera, photos, contacts, or advertising and advertising identifiers; in those cases the app store Data safety/App Privacy labels and in-app disclosures apply.',
					'Supported Android versions of Today Challenger use Google Analytics for Firebase only if you allow usage analytics. To improve the game, Google processes app launches, time spent in the app, a per-installation analytics identifier, app version and device details, and approximate location inferred from the IP address. You can play with either choice and change it anytime under Usage analytics in the app settings.'
				]
			},
			advertisingSection.en,
			{
				title: 'How We Use Information',
				body: [
					'We use information to respond to inquiries, provide support, operate services, maintain security, troubleshoot issues, and comply with legal obligations.',
					'Product-specific data is used only for the stated purposes, such as providing core app features, improving quality, and preventing abuse.'
				]
			},
			{
				title: 'Sharing and Service Providers',
				body: [
					'We do not sell personal information.',
					'Service providers may process information for hosting, email, storage, deployment, error monitoring, and other operational needs.',
					'For analytics, Google (Firebase/Google Analytics) may process anonymous analytics data. It does not identify individuals and is not used for advertising or tracking.',
					'We may disclose information when required by law or when necessary to protect rights, safety, or service integrity.'
				]
			},
			{
				title: 'Retention',
				body: [
					'Contact records are kept for as long as needed to respond and maintain follow-up communication.',
					'Technical logs are retained only as needed for security, troubleshooting, and operational reliability, then deleted or de-identified.',
					'Information subject to legal retention requirements is kept for the required period.'
				]
			},
			{
				title: 'Your Rights',
				body: [
					'You may request access, correction, deletion, or restriction of your personal information.',
					'Send privacy requests to the contact address below. We may need minimal information to verify the request.'
				]
			},
			{
				title: 'Children',
				body: [
					'Our general services are not directed to children under 13.',
					'If we provide an app or service directed to children, we will provide an appropriate separate policy and parental consent process.',
					'Some apps let adult users record and share information about a person in their care — for example, a child’s care records such as name, date of birth, and feeding, diaper, or sleep logs — within a private, invite-only group. Such information is entered by the adult caregiver, is visible only within that group, and is not used for advertising or tracking. The specific data collected is disclosed in each app’s store Data safety / App Privacy labels.'
				]
			},
			{
				title: 'Changes',
				body: [
					'When this policy changes, we will update the last updated date on this page.',
					'For material changes, we may provide notice in the service, by email, or on our website.'
				]
			},
			{
				title: 'Contact',
				body: [`Privacy contact: ${site.email}`]
			}
		],
		footerNote:
			'Before submitting an app to an app store, verify that this policy matches the app permissions, SDKs, and actual data handling.'
	},
	ja: {
		title: 'プライバシーポリシー',
		description:
			'Seori Labs のウェブサイト、アプリ、サービスに適用されるプライバシーポリシーです。アプリごとにデータの取り扱いが異なる場合は、個別のアプリポリシーが優先して適用されます。',
		kicker: 'Privacy Policy',
		lastUpdated: '2026年12月30日',
		lastUpdatedLabel: '最終更新日',
		backLabel: 'ホームへ',
		languageLabel: '言語',
		intro:
			'このプライバシーポリシーは、Seori Labs が運営するウェブサイト、アプリ、サービスのうち、本ドキュメントにリンクされているサービスに適用されます。Google Play に開発者名 Seolee Apps で掲載されている Today Challenger（오늘도 도전자、Android パッケージ: com.seorilabs.todaychallenger）も含まれます。特定のアプリまたはサービスが個別のプライバシー通知を提供する場合は、その個別の通知が優先されます。',
		sections: [
			{
				title: '収集する情報',
				body: [
					'お問い合わせの際にお客様が直接提供される氏名、メールアドレス、お問い合わせ内容などの情報を収集する場合があります。',
					'サービスの安定性、セキュリティ、障害分析のため、IP アドレス、ユーザーエージェント、リクエスト時刻、アクセス経路などの基本的な技術ログを処理する場合があります。',
					'ウェブサイトでは、訪問ページ、参照元、ストアリンクや問い合わせリンクの選択などの利用状況を統計的に把握し、案内を改善するために Google Analytics を使用します。Google Analytics は、ランダムな識別子を含む Cookie をブラウザーに最長 2 年間保存し、端末とブラウザーの情報、IP アドレスから推定したおおよその地域もあわせて処理します。これらの情報は、お住まいの国以外にある Google のサーバーで処理されることがあります。広告のパーソナライズには使用しません。',
					'ブラウザーのタイムゾーンがヨーロッパの場合、または地域を確認できない場合は、先に確認し、許可された場合に限りウェブサイトの利用状況を収集します。その他の地域では、確認を表示せずに訪問時から収集します。どの地域でも、サイト下部の Privacy settings で「許可しない」を選ぶと、分析用 Cookie を削除して収集を停止します。',
					'Seori Labs のアプリ・ゲームは、サービス改善のため、匿名の利用データ(アプリ/ゲーム内のイベント・操作)および匿名の分析用識別子を、Google Firebase/Google Analytics などの分析ツールを通じて収集する場合があります。このデータは特定の個人を識別せず、アカウントや連絡先と紐づけられることはなく、広告・トラッキング(ATT)の目的では使用されません。',
					'一部のアプリでは、アカウント、決済(アプリ内課金)、位置情報、カメラ、写真、連絡先、広告および広告識別子などの追加データを使用する場合があり、その場合は各アプリストアのデータセーフティ/App Privacy の表示およびアプリ内の告知に従います。',
					'Android 版 Today Challenger の対応バージョンでは、利用状況の分析を許可した場合に限り、Google Analytics for Firebase を使用します。ゲームの改善のため、Google はアプリの起動、利用時間、インストールごとの分析用識別子、アプリのバージョンと端末情報、IP アドレスから推定したおおよその地域を処理します。どちらを選んでもプレイでき、アプリの設定にある Usage analytics でいつでも選択を変更できます。'
				]
			},
			advertisingSection.ja,
			{
				title: '情報の利用目的',
				body: [
					'お問い合わせへの対応、プロジェクトのご相談、カスタマーサポート、サービスの運営、セキュリティの維持、障害対応、法的義務の遵守のために個人情報を利用します。',
					'アプリごとに収集されるデータは、当該アプリの中核機能の提供、品質改善、不正利用の防止など、告知された目的の範囲内でのみ利用します。'
				]
			},
			{
				title: '第三者提供および処理の委託',
				body: [
					'Seori Labs は個人情報を販売しません。',
					'サービス運営に必要な範囲で、ホスティング、メール、ストレージ、デプロイ、エラーモニタリングなどの外部サービス提供者が個人情報を処理する場合があります。',
					'分析のため、Google(Firebase/Google Analytics)が匿名の分析データを処理する場合があります。これは個人を識別せず、広告・トラッキングの目的では使用されません。',
					'法令上の要求がある場合、または権利の保護のために必要な場合、関連法令に従って情報を提供することがあります。'
				]
			},
			{
				title: '保存期間',
				body: [
					'お問い合わせ記録は、対応および以降のやり取りに必要な期間保存します。',
					'技術ログは、セキュリティ、障害対応、運営の安定性のために必要な期間保存した後、削除または非識別化します。',
					'法令上の保存義務がある情報は、当該法令で定められた期間保存します。'
				]
			},
			{
				title: '利用者の権利',
				body: [
					'利用者は、ご自身の個人情報について、開示、訂正、削除、処理の制限を請求することができます。',
					'個人情報に関するご請求は、下記の連絡先までお送りください。ご請求内容の確認のために必要最小限の情報を確認する場合があります。'
				]
			},
			{
				title: '子どものプライバシー',
				body: [
					'Seori Labs の一般的なサービスは、13 歳未満の子どもを対象としていません。',
					'子どもを対象とするアプリまたはサービスを提供する場合は、個別のポリシーおよび保護者の同意手続きを設けます。',
					'一部のアプリでは、成人の利用者が自分の世話をする人に関する情報（例：子どもの名前・生年月日、授乳・おむつ・睡眠などのケア記録）を入力し、招待制の非公開グループ内で共有できます。こうした情報は成人の養育者が自ら入力し、そのグループ内でのみ表示され、広告や追跡の目的には使用されません。収集する具体的な項目は、各アプリのストアのデータ セーフティ／App Privacy 表示で開示されます。'
				]
			},
			{
				title: '変更',
				body: [
					'本プライバシーポリシーを変更する場合は、このページの最終更新日を更新します。',
					'重要な変更がある場合は、サービス内のお知らせ、メール、またはウェブサイトでの告知によりお知らせすることがあります。'
				]
			},
			{
				title: 'お問い合わせ',
				body: [`個人情報に関するお問い合わせ: ${site.email}`]
			}
		],
		footerNote:
			'アプリストアへの提出前に、実際のアプリの権限、SDK、データ収集項目とこのドキュメントが一致しているか必ず確認してください。'
	},
	zh: {
		title: '隐私政策',
		description:
			'本隐私政策适用于 Seori Labs 的网站、应用和服务。当某款应用对数据的处理方式不同时，将优先适用该应用的单独政策。',
		kicker: 'Privacy Policy',
		lastUpdated: '2026年12月30日',
		lastUpdatedLabel: '最后更新',
		backLabel: '返回首页',
		languageLabel: '语言',
		intro:
			'本隐私政策适用于 Seori Labs 运营并链接至本文档的网站、应用和服务。其中包括在 Google Play 以开发者名称 Seolee Apps 上架的 Today Challenger（오늘도 도전자，Android 软件包：com.seorilabs.todaychallenger）。如果某款应用或服务提供了单独的隐私声明，则以该单独声明为准。',
		sections: [
			{
				title: '我们收集的信息',
				body: [
					'当您与我们联系时，我们可能会收集您直接提供的信息，例如姓名、电子邮件地址和咨询内容。',
					'为保障服务的稳定性、安全性并进行故障分析，我们可能会处理 IP 地址、用户代理、请求时间、访问来源等基本技术日志。',
					'本网站使用 Google Analytics，以汇总方式了解访问页面、来源以及商店或联系链接的选择等使用情况，并据此改进网站。Google Analytics 会在您的浏览器中存储包含随机标识符的 Cookie，最长保存两年，同时处理设备和浏览器信息，以及根据 IP 地址推断的大致地区。Google 可能会在您所在国家或地区以外的服务器上处理这些信息。我们不会将其用于广告个性化。',
					'如果您的浏览器时区位于欧洲，或我们无法确定您所在的地区，我们会先征求您的同意，仅在您允许后才收集网站使用情况。在其他地区，我们不会另行询问，自您访问时起即开始收集。无论您身在何处，在网站页脚的 Privacy settings 中选择 Decline，即可删除分析 Cookie 并停止收集。',
					'Seori Labs 的应用和游戏可能会通过 Google Firebase/Google Analytics 等分析工具，收集匿名使用数据（应用/游戏内的事件与交互）以及匿名分析标识符，以改进我们的服务。这些数据不会识别特定个人，不会与您的账户或联系人关联，也不会用于广告或跟踪（ATT）目的。',
					'部分应用可能会使用账户、支付（应用内购买）、位置、摄像头、照片、通讯录以及广告和广告标识符等额外数据；在这种情况下，将适用相应应用商店的数据安全/App Privacy 标识以及应用内的说明。',
					'在 Today Challenger 的受支持 Android 版本中，仅当您允许使用情况分析时，应用才会使用 Google Analytics for Firebase。为改进游戏，Google 会处理应用启动、使用时长、每次安装的分析标识符、应用版本和设备信息，以及根据 IP 地址推断的大致位置。无论如何选择，您都可以继续游玩，并可随时在应用设置的 Usage analytics 中更改选择。'
				]
			},
			advertisingSection.zh,
			{
				title: '信息的使用目的',
				body: [
					'我们使用信息来回复咨询、提供支持、运营服务、维护安全、排查故障以及履行法律义务。',
					'各应用所收集的数据仅在已告知的目的范围内使用，例如提供应用的核心功能、改进质量和防止滥用。'
				]
			},
			{
				title: '第三方提供与处理委托',
				body: [
					'Seori Labs 不会出售个人信息。',
					'在服务运营所需的范围内，托管、电子邮件、存储、部署、错误监控等外部服务提供商可能会处理个人信息。',
					'出于分析目的，Google（Firebase/Google Analytics）可能会处理匿名分析数据。这些数据不会识别特定个人，也不会用于广告或跟踪目的。',
					'在法律有要求或为保护权利而有必要时，我们可能会依据相关法律提供信息。'
				]
			},
			{
				title: '保存期限',
				body: [
					'咨询记录将在回复及后续沟通所需的期间内保存。',
					'技术日志仅在安全、故障排查和运营稳定所需的期间内保存，之后予以删除或去标识化。',
					'依法负有保存义务的信息，将在相关法律规定的期间内保存。'
				]
			},
			{
				title: '用户的权利',
				body: [
					'用户可以就本人的个人信息请求查阅、更正、删除或限制处理。',
					'有关个人信息的请求请发送至下方联系方式。为核实请求，我们可能会确认必要的最少信息。'
				]
			},
			{
				title: '儿童隐私',
				body: [
					'Seori Labs 的一般服务并非面向 13 岁以下的儿童。',
					'如果我们提供面向儿童的应用或服务，将制定单独的政策和监护人同意流程。',
					'部分应用允许成年用户记录并在受邀请的私密群组内共享其所照护对象的信息（例如儿童的姓名、出生日期，以及喂养、换尿布、睡眠等照护记录）。这些信息由成年照护者本人输入，仅在该群组内可见，且不用于广告或追踪。具体收集的数据会在各应用商店的数据安全／App Privacy 标签中披露。'
				]
			},
			{
				title: '变更',
				body: [
					'当本政策发生变更时，我们会更新本页面的最后更新日期。',
					'如有重大变更，我们可能会通过服务内通知、电子邮件或网站公告予以告知。'
				]
			},
			{
				title: '联系我们',
				body: [`隐私相关咨询：${site.email}`]
			}
		],
		footerNote: '在向应用商店提交之前，务必确认本文档与应用的实际权限、SDK 和数据收集项目一致。'
	},
	'zh-tw': {
		title: '隱私權政策',
		description:
			'本隱私權政策適用於 Seori Labs 的網站、應用程式與服務。當某款應用程式對資料的處理方式不同時，將優先適用該應用程式的個別政策。',
		kicker: 'Privacy Policy',
		lastUpdated: '2026年12月30日',
		lastUpdatedLabel: '最後更新',
		backLabel: '返回首頁',
		languageLabel: '語言',
		intro:
			'本隱私權政策適用於 Seori Labs 營運並連結至本文件的網站、應用程式與服務。其中包括在 Google Play 以開發人員名稱 Seolee Apps 上架的 Today Challenger（오늘도 도전자，Android 套件：com.seorilabs.todaychallenger）。若特定應用程式或服務提供個別的隱私權聲明，則以該個別聲明為準。',
		sections: [
			{
				title: '我們收集的資訊',
				body: [
					'當您與我們聯絡時，我們可能會收集您直接提供的資訊，例如姓名、電子郵件地址與詢問內容。',
					'為維持服務的穩定性、安全性並進行故障分析，我們可能會處理 IP 位址、使用者代理、要求時間、連線來源等基本技術記錄。',
					'本網站使用 Google Analytics，以彙總方式了解瀏覽頁面、來源以及商店或聯絡連結的選擇等使用情況，並據此改善網站。Google Analytics 會在您的瀏覽器中儲存包含隨機識別碼的 Cookie，最長保存兩年，同時處理裝置和瀏覽器資訊，以及根據 IP 位址推估的大致地區。Google 可能會在您所在國家或地區以外的伺服器上處理這些資訊。我們不會將其用於廣告個人化。',
					'如果您的瀏覽器時區位於歐洲，或我們無法確認您所在的地區，我們會先徵求您的同意，僅在您允許後才收集網站使用情況。在其他地區，我們不會另行詢問，自您造訪時起即開始收集。無論您身在何處，在網站頁尾的 Privacy settings 中選擇 Decline，即可刪除分析 Cookie 並停止收集。',
					'Seori Labs 的應用程式與遊戲可能會透過 Google Firebase/Google Analytics 等分析工具，收集匿名使用資料（應用程式/遊戲內的事件與互動）以及匿名分析識別碼，以改善我們的服務。這些資料不會識別特定個人，不會與您的帳戶或聯絡人連結，也不會用於廣告或追蹤（ATT）目的。',
					'部分應用程式可能會使用帳戶、付款（應用程式內購買）、位置、相機、相片、聯絡人以及廣告與廣告識別碼等額外資料；在此情況下，將適用相應應用程式商店的資料安全/App Privacy 標示以及應用程式內的說明。',
					'在 Today Challenger 支援此功能的 Android 版本中，只有您允許使用情況分析時，應用程式才會使用 Google Analytics for Firebase。為改善遊戲，Google 會處理應用程式啟動、使用時間、每次安裝的分析識別碼、應用程式版本與裝置資訊，以及根據 IP 位址推估的大致位置。無論選擇為何，您皆可遊玩，並可隨時在應用程式設定的 Usage analytics 中變更選擇。'
				]
			},
			advertisingSection['zh-tw'],
			{
				title: '資訊的使用目的',
				body: [
					'我們使用資訊以回覆詢問、提供支援、營運服務、維護安全、排除故障並遵守法律義務。',
					'各應用程式所收集的資料僅在已告知的目的範圍內使用，例如提供應用程式的核心功能、改善品質與防止濫用。'
				]
			},
			{
				title: '第三方提供與處理委託',
				body: [
					'Seori Labs 不會出售個人資訊。',
					'在服務營運所需的範圍內，代管、電子郵件、儲存、部署、錯誤監控等外部服務供應商可能會處理個人資訊。',
					'為分析目的，Google（Firebase/Google Analytics）可能會處理匿名分析資料。這些資料不會識別特定個人，也不會用於廣告或追蹤目的。',
					'在法律有要求或為保護權利而有必要時，我們可能會依相關法律提供資訊。'
				]
			},
			{
				title: '保存期間',
				body: [
					'詢問記錄將在回覆及後續聯繫所需的期間內保存。',
					'技術記錄僅在安全、故障排除與營運穩定所需的期間內保存，之後予以刪除或去識別化。',
					'依法負有保存義務的資訊，將在相關法律規定的期間內保存。'
				]
			},
			{
				title: '使用者的權利',
				body: [
					'使用者可就本人的個人資訊請求查閱、更正、刪除或限制處理。',
					'有關個人資訊的請求請寄送至下方聯絡方式。為核實請求，我們可能會確認必要的最少資訊。'
				]
			},
			{
				title: '兒童隱私',
				body: [
					'Seori Labs 的一般服務並非以未滿 13 歲的兒童為對象。',
					'若我們提供以兒童為對象的應用程式或服務，將另訂個別政策與監護人同意程序。',
					'部分應用程式允許成年使用者記錄並於受邀請的私密群組內分享其所照顧對象的資訊（例如兒童的姓名、出生日期，以及餵食、換尿布、睡眠等照護紀錄）。這些資訊由成年照顧者本人輸入，僅於該群組內可見，且不用於廣告或追蹤。具體收集的資料會在各應用程式商店的資料安全／App Privacy 標示中揭露。'
				]
			},
			{
				title: '變更',
				body: [
					'當本政策變更時，我們會更新本頁面的最後更新日期。',
					'如有重大變更，我們可能會透過服務內通知、電子郵件或網站公告予以告知。'
				]
			},
			{
				title: '聯絡我們',
				body: [`隱私相關詢問：${site.email}`]
			}
		],
		footerNote:
			'在向應用程式商店提交之前，務必確認本文件與應用程式的實際權限、SDK 與資料收集項目一致。'
	},
	de: {
		title: 'Datenschutzerklärung',
		description:
			'Datenschutzerklärung für die Websites, Apps und Dienste von Seori Labs. Produktspezifische Hinweise gelten vorrangig, wenn eine App Daten anders verarbeitet.',
		kicker: 'Privacy Policy',
		lastUpdated: '30. Dezember 2026',
		lastUpdatedLabel: 'Zuletzt aktualisiert',
		backLabel: 'Zur Startseite',
		languageLabel: 'Sprache',
		intro:
			'Diese Datenschutzerklärung gilt für die Websites, Apps und Dienste von Seori Labs, die auf dieses Dokument verweisen. Dazu gehört Today Challenger (오늘도 도전자, Android-Paket: com.seorilabs.todaychallenger), das bei Google Play unter dem Entwicklernamen Seolee Apps aufgeführt ist. Stellt eine bestimmte App oder ein bestimmter Dienst einen eigenen Datenschutzhinweis bereit, so gilt dieser produktspezifische Hinweis vorrangig.',
		sections: [
			{
				title: 'Welche Daten wir erheben',
				body: [
					'Wir können Informationen erheben, die Sie uns direkt bereitstellen, etwa Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht, wenn Sie uns kontaktieren.',
					'Wir können grundlegende technische Protokolle wie IP-Adresse, User-Agent, Anfragezeitpunkt und Referrer verarbeiten, um die Dienste zuverlässig und sicher zu halten sowie Störungen zu analysieren.',
					'Diese Website verwendet Google Analytics, um die Nutzung zusammengefasst auszuwerten, etwa besuchte Seiten, Referrer sowie die Auswahl von Store- oder Kontaktlinks, und um die Website zu verbessern. Google Analytics speichert dafür bis zu zwei Jahre lang ein Cookie mit einer zufälligen Kennung in Ihrem Browser und verarbeitet außerdem Geräte- und Browserinformationen sowie eine ungefähre, aus der IP-Adresse abgeleitete Region. Google kann diese Informationen auf Servern außerhalb Ihres Landes verarbeiten. Wir verwenden sie nicht für personalisierte Werbung.',
					'Wenn die Zeitzone Ihres Browsers in Europa liegt oder wir Ihre Region nicht feststellen können, fragen wir zuerst und erfassen die Nutzung der Website nur, wenn Sie dies erlauben. In anderen Regionen beginnt die Erfassung ohne Abfrage mit Ihrem Besuch. Unabhängig von Ihrem Standort löscht die Auswahl von Decline unter Privacy settings in der Fußzeile die Analyse-Cookies und beendet die Erfassung.',
					'Apps und Spiele von Seori Labs können anonyme Nutzungsdaten (Ereignisse und Interaktionen in der App bzw. im Spiel) sowie eine anonyme Analyse-Kennung über Analysewerkzeuge wie Google Firebase/Google Analytics erheben, um unsere Dienste zu verbessern. Diese Daten identifizieren keine Personen, werden nicht mit Ihrem Konto oder Ihren Kontakten verknüpft und nicht für Werbung oder Tracking (ATT) verwendet.',
					'Einige Apps können zusätzliche Daten verwenden, etwa Konten, Zahlungen (In-App-Käufe), Standort, Kamera, Fotos, Kontakte sowie Werbung und Werbekennungen; in diesen Fällen gelten die Angaben zur Datensicherheit/App-Privatsphäre des jeweiligen App-Stores sowie die Hinweise in der App.',
					'Unterstützte Android-Versionen von Today Challenger verwenden Google Analytics for Firebase nur, wenn Sie der Nutzungsanalyse zustimmen. Um das Spiel zu verbessern, verarbeitet Google App-Starts, die Nutzungsdauer, eine Analysekennung pro Installation, die App-Version und Geräteinformationen sowie den ungefähren Standort, der aus der IP-Adresse abgeleitet wird. Sie können unabhängig von Ihrer Wahl spielen und Ihre Entscheidung jederzeit in den App-Einstellungen unter Usage analytics ändern.'
				]
			},
			advertisingSection.de,
			{
				title: 'Wie wir Daten verwenden',
				body: [
					'Wir verwenden Daten, um Anfragen zu beantworten, Support zu leisten, Dienste zu betreiben, die Sicherheit zu wahren, Störungen zu beheben und gesetzliche Pflichten zu erfüllen.',
					'Produktspezifische Daten werden nur für die angegebenen Zwecke verwendet, etwa zur Bereitstellung der Kernfunktionen der App, zur Qualitätsverbesserung und zur Missbrauchsverhinderung.'
				]
			},
			{
				title: 'Weitergabe und Auftragsverarbeiter',
				body: [
					'Seori Labs verkauft keine personenbezogenen Daten.',
					'Im für den Betrieb erforderlichen Umfang können Dienstleister Daten für Hosting, E-Mail, Speicherung, Bereitstellung, Fehlerüberwachung und andere betriebliche Zwecke verarbeiten.',
					'Zu Analysezwecken kann Google (Firebase/Google Analytics) anonyme Analysedaten verarbeiten. Diese identifizieren keine Personen und werden nicht für Werbung oder Tracking verwendet.',
					'Wir können Daten offenlegen, sofern dies gesetzlich vorgeschrieben oder zum Schutz von Rechten erforderlich ist.'
				]
			},
			{
				title: 'Speicherdauer',
				body: [
					'Kontaktdaten werden so lange gespeichert, wie es für die Beantwortung und die weitere Kommunikation erforderlich ist.',
					'Technische Protokolle werden nur so lange gespeichert, wie es für Sicherheit, Fehlerbehebung und Betriebsstabilität erforderlich ist, und danach gelöscht oder anonymisiert.',
					'Daten, die einer gesetzlichen Aufbewahrungspflicht unterliegen, werden für den vorgeschriebenen Zeitraum gespeichert.'
				]
			},
			{
				title: 'Ihre Rechte',
				body: [
					'Sie können Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer personenbezogenen Daten verlangen.',
					'Senden Sie Datenschutzanfragen an die unten stehende Kontaktadresse. Zur Überprüfung der Anfrage benötigen wir gegebenenfalls ein Minimum an Informationen.'
				]
			},
			{
				title: 'Daten von Kindern',
				body: [
					'Unsere allgemeinen Dienste richten sich nicht an Kinder unter 13 Jahren.',
					'Sofern wir eine App oder einen Dienst für Kinder anbieten, stellen wir eine geeignete separate Richtlinie und ein Verfahren zur Einwilligung der Erziehungsberechtigten bereit.',
					'In einigen Apps können erwachsene Nutzer Informationen über eine von ihnen betreute Person – zum Beispiel Betreuungsdaten eines Kindes wie Name, Geburtsdatum sowie Fütterungs-, Windel- oder Schlafprotokolle – erfassen und innerhalb einer privaten, nur auf Einladung zugänglichen Gruppe teilen. Diese Informationen werden von der erwachsenen Betreuungsperson selbst eingegeben, sind nur innerhalb dieser Gruppe sichtbar und werden nicht für Werbung oder Tracking verwendet. Welche Daten konkret erhoben werden, wird in den Data-Safety-/App-Privacy-Angaben der jeweiligen App im Store offengelegt.'
				]
			},
			{
				title: 'Änderungen',
				body: [
					'Bei Änderungen dieser Erklärung aktualisieren wir das Datum der letzten Aktualisierung auf dieser Seite.',
					'Bei wesentlichen Änderungen können wir im Dienst, per E-Mail oder auf unserer Website informieren.'
				]
			},
			{
				title: 'Kontakt',
				body: [`Datenschutz-Kontakt: ${site.email}`]
			}
		],
		footerNote:
			'Stellen Sie vor der Einreichung einer App in einem App-Store sicher, dass diese Erklärung mit den Berechtigungen, SDKs und der tatsächlichen Datenverarbeitung der App übereinstimmt.'
	},
	fr: {
		title: 'Politique de confidentialité',
		description:
			'Politique de confidentialité des sites web, applications et services de Seori Labs. Des mentions spécifiques à un produit s’appliquent en priorité lorsqu’une application traite les données différemment.',
		kicker: 'Privacy Policy',
		lastUpdated: '30 décembre 2026',
		lastUpdatedLabel: 'Dernière mise à jour',
		backLabel: 'Accueil',
		languageLabel: 'Langue',
		intro:
			'Cette politique de confidentialité s’applique aux sites web, applications et services de Seori Labs qui renvoient à ce document. Cela inclut Today Challenger (오늘도 도전자, package Android : com.seorilabs.todaychallenger), disponible sur Google Play sous le nom de développeur Seolee Apps. Si une application ou un service particulier fournit un avis de confidentialité distinct, cet avis spécifique au produit prévaut.',
		sections: [
			{
				title: 'Informations que nous collectons',
				body: [
					'Nous pouvons collecter les informations que vous fournissez directement, telles que votre nom, votre adresse e-mail et votre message lorsque vous nous contactez.',
					'Nous pouvons traiter des journaux techniques de base, tels que l’adresse IP, l’agent utilisateur, l’heure de la requête et le référent, afin de garantir la fiabilité et la sécurité des services et d’analyser les incidents.',
					'Ce site utilise Google Analytics pour mesurer de manière agrégée son utilisation, par exemple les pages visitées, les référents et les sélections de liens vers les boutiques ou le contact, et pour s’améliorer. Google Analytics enregistre dans votre navigateur, pendant deux ans au maximum, un cookie contenant un identifiant aléatoire et traite également des informations sur l’appareil et le navigateur, ainsi qu’une région approximative déduite de l’adresse IP. Google peut traiter ces informations sur des serveurs situés hors de votre pays. Nous ne les utilisons pas pour la personnalisation publicitaire.',
					'Si le fuseau horaire de votre navigateur se trouve en Europe ou si nous ne pouvons pas déterminer votre région, nous vous demandons d’abord votre accord et ne mesurons l’utilisation du site que si vous l’autorisez. Dans les autres régions, la mesure commence dès votre visite, sans demande préalable. Où que vous soyez, choisir Decline dans Privacy settings, en pied de page, supprime les cookies d’analyse et arrête la mesure.',
					'Les applications et jeux de Seori Labs peuvent collecter des données d’utilisation anonymes (événements et interactions dans l’application ou le jeu) ainsi qu’un identifiant d’analyse anonyme via des outils d’analyse tels que Google Firebase/Google Analytics afin d’améliorer nos services. Ces données n’identifient pas les personnes, ne sont pas liées à votre compte ni à vos contacts et ne sont pas utilisées à des fins publicitaires ou de suivi (ATT).',
					'Certaines applications peuvent utiliser des données supplémentaires telles que les comptes, les paiements (achats intégrés), la localisation, l’appareil photo, les photos, les contacts, ainsi que la publicité et les identifiants publicitaires ; dans ce cas, les libellés de sécurité des données/confidentialité de l’app de la boutique concernée et les mentions dans l’application s’appliquent.',
					'Les versions Android compatibles de Today Challenger utilisent Google Analytics for Firebase uniquement si vous autorisez les statistiques d’utilisation. Pour améliorer le jeu, Google traite les lancements de l’application, la durée d’utilisation, un identifiant d’analyse propre à chaque installation, la version de l’application et les informations sur l’appareil, ainsi que la zone géographique approximative déduite de l’adresse IP. Vous pouvez jouer quel que soit votre choix et le modifier à tout moment dans la rubrique Usage analytics des paramètres de l’application.'
				]
			},
			advertisingSection.fr,
			{
				title: 'Utilisation des informations',
				body: [
					'Nous utilisons les informations pour répondre aux demandes, fournir une assistance, exploiter les services, assurer la sécurité, résoudre les incidents et respecter nos obligations légales.',
					'Les données spécifiques à un produit ne sont utilisées qu’aux fins indiquées, telles que la fourniture des fonctionnalités essentielles de l’application, l’amélioration de la qualité et la prévention des abus.'
				]
			},
			{
				title: 'Partage et sous-traitants',
				body: [
					'Seori Labs ne vend pas de données personnelles.',
					'Dans la mesure nécessaire à l’exploitation, des prestataires peuvent traiter des données pour l’hébergement, la messagerie, le stockage, le déploiement, la surveillance des erreurs et d’autres besoins opérationnels.',
					'À des fins d’analyse, Google (Firebase/Google Analytics) peut traiter des données d’analyse anonymes. Elles n’identifient pas les personnes et ne sont pas utilisées à des fins publicitaires ou de suivi.',
					'Nous pouvons divulguer des informations lorsque la loi l’exige ou lorsque cela est nécessaire pour protéger des droits.'
				]
			},
			{
				title: 'Conservation',
				body: [
					'Les enregistrements de contact sont conservés aussi longtemps que nécessaire pour répondre et assurer le suivi de la communication.',
					'Les journaux techniques ne sont conservés que le temps nécessaire à la sécurité, au dépannage et à la stabilité opérationnelle, puis supprimés ou anonymisés.',
					'Les informations soumises à une obligation légale de conservation sont conservées pendant la durée requise.'
				]
			},
			{
				title: 'Vos droits',
				body: [
					'Vous pouvez demander l’accès, la rectification, la suppression ou la limitation du traitement de vos données personnelles.',
					'Envoyez vos demandes relatives à la confidentialité à l’adresse de contact ci-dessous. Nous pouvons avoir besoin d’un minimum d’informations pour vérifier la demande.'
				]
			},
			{
				title: 'Données des enfants',
				body: [
					'Nos services généraux ne s’adressent pas aux enfants de moins de 13 ans.',
					'Si nous proposons une application ou un service destiné aux enfants, nous mettrons en place une politique distincte appropriée et une procédure de consentement parental.',
					'Dans certaines applications, les utilisateurs adultes peuvent enregistrer et partager des informations sur une personne dont ils s’occupent — par exemple, les données de soins d’un enfant telles que le nom, la date de naissance et les journaux d’alimentation, de couches ou de sommeil — au sein d’un groupe privé accessible uniquement sur invitation. Ces informations sont saisies par l’aidant adulte lui-même, ne sont visibles qu’au sein de ce groupe et ne sont pas utilisées à des fins publicitaires ou de suivi. Les données précises collectées sont indiquées dans les étiquettes Data safety / App Privacy de chaque application sur le store.'
				]
			},
			{
				title: 'Modifications',
				body: [
					'En cas de modification de cette politique, nous mettrons à jour la date de dernière mise à jour sur cette page.',
					'En cas de modification importante, nous pouvons vous en informer dans le service, par e-mail ou sur notre site web.'
				]
			},
			{
				title: 'Contact',
				body: [`Contact confidentialité : ${site.email}`]
			}
		],
		footerNote:
			'Avant de soumettre une application à une boutique, vérifiez que cette politique correspond aux autorisations, aux SDK et au traitement réel des données de l’application.'
	},
	es: {
		title: 'Política de privacidad',
		description:
			'Política de privacidad de los sitios web, las aplicaciones y los servicios de Seori Labs. Los avisos específicos de cada producto se aplican con prioridad cuando una aplicación trata los datos de forma diferente.',
		kicker: 'Privacy Policy',
		lastUpdated: '30 de diciembre de 2026',
		lastUpdatedLabel: 'Última actualización',
		backLabel: 'Inicio',
		languageLabel: 'Idioma',
		intro:
			'Esta Política de privacidad se aplica a los sitios web, las aplicaciones y los servicios de Seori Labs que enlazan con este documento. Esto incluye Today Challenger (오늘도 도전자, paquete de Android: com.seorilabs.todaychallenger), publicado en Google Play con el nombre de desarrollador Seolee Apps. Si una aplicación o un servicio concreto proporciona un aviso de privacidad independiente, prevalecerá ese aviso específico del producto.',
		sections: [
			{
				title: 'Información que recopilamos',
				body: [
					'Podemos recopilar la información que usted nos facilita directamente, como su nombre, su dirección de correo electrónico y su mensaje cuando se pone en contacto con nosotros.',
					'Podemos tratar registros técnicos básicos, como la dirección IP, el agente de usuario, la hora de la solicitud y el referente, para mantener los servicios fiables y seguros y analizar incidencias.',
					'Este sitio usa Google Analytics para medir de forma agregada su uso, como las páginas visitadas, las fuentes de referencia y las selecciones de enlaces de tienda o contacto, y para mejorar. Google Analytics guarda en su navegador, durante un máximo de dos años, una cookie con un identificador aleatorio y también procesa información del dispositivo y del navegador, así como una región aproximada inferida de la dirección IP. Google puede procesar esta información en servidores fuera de su país. No la usamos para personalización publicitaria.',
					'Si la zona horaria de su navegador está en Europa o no podemos determinar su región, primero le preguntamos y solo recopilamos el uso del sitio si lo autoriza. En otras regiones, la recopilación comienza con su visita, sin preguntar. Esté donde esté, si elige Decline en Privacy settings, en el pie de página, se eliminan las cookies de análisis y se detiene la recopilación.',
					'Las aplicaciones y los juegos de Seori Labs pueden recopilar datos de uso anónimos (eventos e interacciones dentro de la aplicación o el juego) y un identificador de análisis anónimo mediante herramientas de análisis como Google Firebase/Google Analytics para mejorar nuestros servicios. Estos datos no identifican a personas, no se vinculan con su cuenta ni con sus contactos y no se utilizan con fines publicitarios ni de seguimiento (ATT).',
					'Algunas aplicaciones pueden utilizar datos adicionales, como cuentas, pagos (compras dentro de la aplicación), ubicación, cámara, fotos, contactos, así como publicidad e identificadores publicitarios; en esos casos se aplican las etiquetas de seguridad de los datos/privacidad de la app de la tienda correspondiente y los avisos dentro de la aplicación.',
					'Las versiones compatibles de Today Challenger para Android solo usan Google Analytics for Firebase si permite las estadísticas de uso. Para mejorar el juego, Google procesa los inicios de la aplicación, el tiempo de uso, un identificador de análisis por instalación, la versión de la aplicación y los datos del dispositivo, y la ubicación aproximada inferida de la dirección IP. Puede jugar con cualquiera de las dos opciones y cambiar su elección en cualquier momento en Usage analytics, en los ajustes de la aplicación.'
				]
			},
			advertisingSection.es,
			{
				title: 'Cómo usamos la información',
				body: [
					'Utilizamos la información para responder a las consultas, prestar asistencia, operar los servicios, mantener la seguridad, resolver incidencias y cumplir con las obligaciones legales.',
					'Los datos específicos de cada producto solo se utilizan para los fines indicados, como proporcionar las funciones principales de la aplicación, mejorar la calidad y prevenir el uso indebido.'
				]
			},
			{
				title: 'Divulgación y proveedores de servicios',
				body: [
					'Seori Labs no vende datos personales.',
					'En la medida necesaria para la operación, los proveedores de servicios pueden tratar datos para alojamiento, correo electrónico, almacenamiento, despliegue, supervisión de errores y otras necesidades operativas.',
					'Con fines de análisis, Google (Firebase/Google Analytics) puede tratar datos de análisis anónimos. No identifican a personas y no se utilizan con fines publicitarios ni de seguimiento.',
					'Podemos divulgar información cuando lo exija la ley o cuando sea necesario para proteger derechos.'
				]
			},
			{
				title: 'Conservación',
				body: [
					'Los registros de contacto se conservan durante el tiempo necesario para responder y mantener la comunicación de seguimiento.',
					'Los registros técnicos se conservan solo durante el tiempo necesario para la seguridad, la resolución de incidencias y la estabilidad operativa, y después se eliminan o se anonimizan.',
					'La información sujeta a obligaciones legales de conservación se conserva durante el periodo requerido.'
				]
			},
			{
				title: 'Sus derechos',
				body: [
					'Puede solicitar el acceso, la rectificación, la supresión o la limitación del tratamiento de sus datos personales.',
					'Envíe las solicitudes de privacidad a la dirección de contacto que figura a continuación. Es posible que necesitemos una información mínima para verificar la solicitud.'
				]
			},
			{
				title: 'Privacidad de los menores',
				body: [
					'Nuestros servicios generales no están dirigidos a menores de 13 años.',
					'Si ofrecemos una aplicación o un servicio dirigido a menores, estableceremos una política independiente adecuada y un procedimiento de consentimiento de los padres o tutores.',
					'Algunas aplicaciones permiten que los usuarios adultos registren y compartan información sobre una persona a su cuidado —por ejemplo, los registros de cuidado de un niño, como el nombre, la fecha de nacimiento y los registros de alimentación, pañales o sueño— dentro de un grupo privado al que solo se accede por invitación. Dicha información la introduce la persona cuidadora adulta, solo es visible dentro de ese grupo y no se utiliza con fines publicitarios ni de seguimiento. Los datos concretos que se recopilan se indican en las etiquetas de Data safety / App Privacy de cada aplicación en la tienda.'
				]
			},
			{
				title: 'Cambios',
				body: [
					'Cuando esta política cambie, actualizaremos la fecha de última actualización en esta página.',
					'En caso de cambios importantes, podemos informarle dentro del servicio, por correo electrónico o en nuestro sitio web.'
				]
			},
			{
				title: 'Contacto',
				body: [`Contacto de privacidad: ${site.email}`]
			}
		],
		footerNote:
			'Antes de enviar una aplicación a una tienda, verifique que esta política coincide con los permisos, los SDK y el tratamiento real de los datos de la aplicación.'
	}
};
