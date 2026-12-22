import type { UI } from '../types';

export const en: UI = {
	meta: {
		title: 'Pills — Your health, encrypted in your pocket',
		description:
			'Medication reminders, clinical history, body-map diary, cycle and pregnancy, vitals with CGM and sleep, indicative clinical alerts and optional offline AI. 6-country scan. Data stays encrypted on your device.',
		keywords:
			'Pills, medication reminder, pill tracker, clinical history, health diary, menstrual cycle, pregnancy, vitals, offline AI, privacy, encryption, Android, iOS',
		copyright: '© Serefor · Pills 2026',
	},
	nav: {
		features: 'Features',
		screenshots: 'Screenshots',
		platforms: 'Platforms',
		privacy: 'Privacy',
		premium: 'Premium',
		faq: 'FAQ',
		download: 'Download',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		language: 'Language',
	},
	hero: {
		badge: 'V2.0.0 · ANDROID · IOS',
		titleBefore: 'Your medication and your health,',
		titleAccent: 'encrypted in your pocket',
		description:
			'Pills remembers every dose and stores your clinical history, diary, cycle and pregnancy. CGM, sleep, indicative clinical alerts and optional offline AI — all encrypted on your device.',
		ctaPrimary: 'Download Pills',
		ctaSecondary: 'See all features',
	},
	stats: {
		items: [
			{ value: 'TV', label: 'Alerts & Pills TV' },
			{ value: '8', label: 'Interface languages' },
			{ value: '6+', label: 'Addable vitals' },
			{ value: 'AES-256', label: 'Encrypted backups' },
		],
		ticker: [
			'CGM GLUCOSE AUTO-SYNC',
			'SLEEP & WEARABLES',
			'LAB OCR',
			'OPTIONAL OFFLINE AI',
			'PREGNANCY TRACKING',
			'INDICATIVE CLINICAL ALERTS',
			'HABITS & DIET',
			'ALLERGIES',
			'ONCOLOGY',
			'FHIR HOSPITAL STANDARD',
			'VOICE COMMANDS',
			'ANDROID WIDGETS',
			'PILLS TV',
			'.PILLSBAK BACKUPS',
			'SQLCIPHER ENCRYPTION',
			'CIMA / BDPM / AIFA / BfArM / BASG / SWISSMEDIC',
			'MULTI-COUNTRY VADEMECUM',
			'BODY MAP + VAS',
		],
	},
	features: {
		eyebrow: 'Features',
		title: 'Everything you need to look after your health',
		description:
			'Medication, history, oncology, allergies, diet, diary, cycle, pregnancy, vitals, FHIR demo for hospitals and optional on-device AI — designed so your information stays on your phone.',
		items: [
			{
				icon: 'calendar',
				title: 'Dose calendar',
				description:
					'Daily and weekly views with pending, taken and skipped doses. Mark from the notification or with a tap. Box stock: units are deducted when a dose is marked taken; the card shows what remains and estimated days, with restock when 3 days or fewer remain.',
			},
			{
				icon: 'scan',
				title: 'Multi-country scan',
				description:
					'Scan packages in ES, FR, IT, DE, AT and CH (CIMA, BDPM, AIFA, BfArM, BASG, Swissmedic). ATC vademecum included. Adding, editing or scanning a medicine cross-checks the profile allergies.',
			},
			{
				icon: 'clipboard',
				title: 'Clinical history',
				description:
					'Notes, appointments, lab reports with OCR and learned aliases. Optional narrative summary before the PDF; unified timeline.',
			},
			{
				icon: 'oncology',
				title: 'Oncology',
				description:
					'Diagnoses with oncology fields, stage I–IV and free-text detail. Status changes create events in the history and PDF. Informational only.',
			},
			{
				icon: 'leaf',
				title: 'Allergies and diet',
				description:
					'Log allergies, intolerances and diet preferences. Scan a product to add it and get a warning if it conflicts with an allergy. Informational only.',
			},
			{
				icon: 'heart',
				title: 'Vitals & sleep',
				description:
					'Blood pressure, CGM auto-sync glucose, sleep and resting HR (Health Connect), charts with reference lines and BMI, temperature and SpO₂.',
			},
			{
				icon: 'droplet',
				title: 'Menstrual cycle',
				description:
					'Calendar, daily flow, pregnancy test and more reliable prediction when your cycle is stable. Dedicated PDF free.',
			},
			{
				icon: 'baby',
				title: 'Pregnancy tracking',
				description:
					'Trimester hub: measurements, diaries, contractions and prenatal guide. Dedicated PDF report free.',
			},
			{
				icon: 'body',
				title: 'Body-map diary',
				description:
					'Mark zones, VAS intensity 0–10 and local ICD-10 guidance (including pelvis ↔ cycle). All offline on your device.',
			},
			{
				icon: 'spark',
				title: 'Optional offline AI',
				description:
					'Download a model onto your device for tips, visit questions, clear dosing wording and history chips. No free-form chat. Only when you tap; no cloud.',
			},
			{
				icon: 'alert',
				title: 'Indicative clinical alerts',
				description:
					'Educational banners based on profile × medication, vitals or labs (allergy, pregnancy×NSAIDs, hypertension, diabetes, kidney…). From May to September, a sunscreen reminder and a sun-sensitivity alert if a scanned medicine is photosensitive. They do not diagnose.',
			},
			{
				icon: 'fhir',
				title: 'FHIR demo for hospitals',
				description:
					'FHIR is the clinical data-exchange standard hospitals use. Local IPS/EPS demo (read-only R4 JSON) so hospitals and clinical IT can evaluate interoperability. Not a patient feature and not a national health record.',
			},
			{
				icon: 'mic',
				title: 'Voice commands',
				description:
					'Ask which pills are due or mark a dose with Siri or Google Assistant.',
			},
			{
				icon: 'users',
				title: 'Multi-profile',
				description:
					'Several people on the same device. Conditions, allergies, habits and diet notes per profile.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Add-on on Android TV / Fire TV / tablet over local Wi‑Fi, paired with code or QR.',
			},
		],
	},
	showcases: {
		diary: {
			eyebrow: 'Health diary',
			title: 'Body map with zone guidance and intensity',
			description:
				'Mark the pain zone on the silhouette, set intensity (VAS 0–10) and get local guidance with indicative ICD-10 codes — all computed offline on your device.',
			bullets: [
				'Front / back silhouette with selectable zones',
				'Info, caution or urgency alerts by zone',
				'Available in es, en, pt, fr and de',
				'100% offline, not a medical diagnosis',
			],
			mock: {
				zonesLabel: 'Marked zones',
				zone: 'Pelvis',
				alertTitle: 'Sudden intense pelvic pain',
				alertBody:
					'In people who may be pregnant, intense unilateral pain with dizziness or bleeding: seek emergency care.',
				cieTitle: 'Dysmenorrhoea / menstrual pain',
				cieDesc: 'Cramps with menstruation. New incapacitating pain: see a gynaecologist.',
				evaLabel: 'Intensity (VAS)',
			},
		},
		cycle: {
			eyebrow: 'Cycle & pregnancy',
			title: 'Cycle, stable prediction and pregnancy tracking',
			description:
				'Log flow, symptoms and pregnancy test. When your cycle is stable, prediction uses your average. Turn on the pregnancy hub with trimester guidance and a dedicated PDF.',
			bullets: [
				'Pregnancy test in the daily log (positive → prenatal guide)',
				'Prediction based on your history average when the cycle is stable',
				'Free PDF for cycle or pregnancy follow-up',
				'Indicative only: does not replace contraception or obstetric advice',
			],
			mock: {
				phaseLabel: 'Current phase',
				phase: 'Follicular / luteal',
				ovulation: 'Ovulation in 3 days',
				nextPeriod: 'Next period in 17 days (stable cycle)',
				button: 'Mark period end today',
			},
		},
	},
	screenshots: {
		eyebrow: 'Screenshots',
		title: 'The app as you use it every day',
		description:
			'Medication, clinical history, oncology, allergies, diet, diary, vitals, cycle, pregnancy and FHIR demo for hospitals.',
		gallery: [
			{
				id: 'historial',
				title: 'Clinical history',
				caption: 'Timeline with notes, appointments, labs and care team.',
			},
			{
				id: 'parte-medica',
				title: 'Medical record',
				caption: 'Questions for your doctor, notes and symptom tracking.',
			},
			{
				id: 'ciclo-informe',
				title: 'Menstrual cycle report',
				caption: 'PDF with average length, phase timeline and logged symptoms.',
			},
			{
				id: 'calendario',
				title: 'Dose calendar',
				caption: 'Daily view with pending, taken doses, next reminder and box stock.',
			},
			{
				id: 'parte-historial',
				title: 'History detail',
				caption: 'Full view of each clinical entry.',
			},
			{
				id: 'constantes',
				title: 'Vitals & sleep',
				caption: 'CGM glucose, sleep from wearables, blood pressure, BMI, temperature, HR and SpO₂.',
			},
			{
				id: 'ciclo-registro',
				title: 'Cycle log',
				caption: 'Daily flow, symptoms, pregnancy test and quick chips.',
			},
			{
				id: 'perfil',
				title: 'Profile & settings',
				caption: 'Multi-profile, habits, diet, optional offline AI and biometric lock.',
			},
			{
				id: 'familia',
				title: 'Family history',
				caption: 'Family map with conditions noted by relative. Informational only.',
			},
			{
				id: 'alergias',
				title: 'Allergies and intolerances',
				caption: 'Drug, environmental and food allergies noted in the medical record. Informational only.',
			},
			{
				id: 'dieta',
				title: 'Diet',
				caption:
					'Preferences and notes. Scan a product to add it and get a warning if it conflicts with an allergy.',
			},
		],
	},
	voice: {
		eyebrow: 'Voice commands',
		title: 'Ask and mark doses without touching your phone',
		description: 'Works with Siri and Google Assistant. Data is read on your device.',
		hint: 'Open Pills at least once, with medication and today’s doses on the active profile.',
		assistants: [
			{
				id: 'siri',
				name: 'Siri',
				platform: 'iPhone / iPad · iOS 16+',
				steps: [
					'Install Pills and open it once.',
					'Settings → Siri & Search → Pills.',
					'Say one of the phrases below.',
				],
				phrases: [
					'"What pills do I need in Pills"',
					'"Mark dose taken in Pills"',
					'"Skip dose in Pills"',
				],
			},
			{
				id: 'google',
				name: 'Google',
				platform: 'Android',
				steps: [
					'Install Pills and open it once.',
					'Set Google as the default assistant.',
					'Say “Ok Google” + one of the phrases below.',
				],
				phrases: [
					'"What pills do I need in Pills"',
					'"Mark dose in Pills"',
					'"Skip dose in Pills"',
				],
			}
		],
	},
	platforms: {
		eyebrow: 'Platforms',
		title: 'Available wherever you need it',
		description:
			'The same medication reminder experience, adapted to each device.',
		items: [
			{
				icon: 'phone',
				title: 'Android / iOS',
				description:
					'Encrypted database and attachments, home-screen widgets and voice commands.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Add-on for Android TV, Fire TV or tablet, synced over local Wi‑Fi.',
			},
		],
	},
	privacy: {
		eyebrow: 'Privacy',
		title: 'Your health data never leaves your phone',
		description:
			'No mandatory cloud account. On Android and iOS, SQLCipher encrypts the database; the key lives in Keychain / Keystore.',
		points: [
			'Master key in Keychain / Keystore with HKDF-SHA256 derivation',
			'Attachments (PDFs, lab reports) encrypted on device',
			'Optional offline AI: the model is downloaded and runs only on your phone',
			'Local FHIR demo (hospital IPS/EPS standard): does not sync with hospitals or national records',
			'Lock with PIN, pattern or biometrics',
			'Local .pillsbak backups with PBKDF2 + AES-256-GCM',
			'No FCM or symptom analytics by default',
		],
	},
	premium: {
		eyebrow: 'Pills Premium',
		title: 'Start free, expand when you need to',
		description: 'No ads or data selling. Premium only unlocks more capacity.',
		recommended: 'Recommended',
		free: {
			name: 'Free',
			price: '€0',
			period: 'forever',
			cta: 'Download free',
			features: [
				'Up to 2 profiles',
				'Up to 5 medications',
				'30-day clinical history',
				'Up to 5 one-off appointments',
				'Up to 3 lab reports',
				'Free cycle and pregnancy PDF',
			],
		},
		paid: {
			name: 'Premium',
			price: 'Subscription',
			period: 'App Store / Google Play',
			cta: 'Try Premium',
			features: [
				'Unlimited profiles and medications',
				'Full clinical history',
				'Unlimited appointments and reports',
				'PDF export for vitals and full history',
				"Today's schedule widget",
			],
		},
	},
	faq: {
		eyebrow: 'FAQ',
		title: 'Before you start',
		items: [
			{
				question: 'Do I need to create an account?',
				answer:
					'Pills is designed to work without a cloud account. Your data is stored on your device.',
			},
			{
				question: 'Does Pills replace my doctor?',
				answer:
					'No. It is an informational tool to organise and observe your data. It does not replace medical, pharmacy or professional diagnosis advice.',
			},
			{
				question: 'What are indicative clinical alerts?',
				answer:
					'They are educational banners that cross-check your profile (allergies, conditions, pregnancy) with medication, vitals or lab reports. Adding, editing or scanning a medicine checks allergies. From May to September there is a sun and photosensitivity reminder. They include a disclaimer and do not diagnose or replace professional judgement.',
			},
			{
				question: 'Is offline AI mandatory?',
				answer:
					'No. It is optional: you can download a model onto your device for tips, visit questions, clear dosing wording or history chips. There is no free-form chat. Inference is local and only runs when you tap; without a model, the app works the same.',
			},
			{
				question: 'What is the FHIR demo?',
				answer:
					'FHIR is the international standard for exchanging clinical data between hospital systems. This demo builds on-device a read-only R4 JSON (IPS/EPS Patient Summary) so hospitals and clinical IT can see the format. It is not meant as a patient feature, is not a national health summary, and does not import or sync with a hospital.',
			},
			{
				question: 'Can I use it for several people?',
				answer:
					'Yes. Profiles let several people — for example a family or caregiver — keep their data isolated on the same device (free up to 2; more with Premium).',
			},
			{
				question: 'Which devices does it work on?',
				answer:
					'Pills is available for Android and iOS. The database and attachments use local encryption.',
			},
			{
				question: 'Is my data secure?',
				answer:
					'Yes. On Android and iOS the database uses SQLCipher with a key in Keychain/Keystore. Backups are local and password-encrypted.',
			},
			{
				question: 'What pills:// links do voice commands use?',
				answer:
					'Pills opens the app via secure deep links. Siri and Google Assistant use them when you say the phrases in the Voice commands section — no manual setup needed. For a custom shortcut (Shortcuts on iOS or a Google Home routine), you can use these URLs:',
				links: [
					{ label: 'What pills are due', url: 'pills://dose/upcoming' },
					{ label: 'Mark dose taken', url: 'pills://dose/taken' },
					{ label: 'Skip dose', url: 'pills://dose/skipped' },
					{ label: 'Open reminders', url: 'pills://reminders' },
				],
			},
		],
	},
	cta: {
		title: 'Start managing your medication today',
		description:
			'Download Pills and keep your dose calendar, diary, cycle and pregnancy at hand — encrypted on your device.',
		availableOn: 'Get it on',
		appStore: 'App Store',
		googlePlay: 'Google Play',
		pillsTv: 'Pills TV',
		pillsTvHint: 'Android TV · Fire TV',
		apkDirect: 'Download APK',
		trustLine: 'End-to-end encryption · Your data stays on your device',
		disclaimer:
			'Pills is an informational tool. It does not replace medical, pharmacy or professional diagnosis advice.',
	},
	toast: {
		downloadTitle: 'Pills coming soon',
		downloadBody: 'We are preparing download links. You will be able to take Pills with you very soon.',
	},
	footer: {
		tagline:
			'Your medication, cycle and clinical history — organised and encrypted on your own device.',
		product: 'Product',
		legal: 'Legal',
		privacyPolicy: 'Privacy policy',
		legalNotice: 'Legal notice',
		contact: 'Contact',
		rights: 'All rights reserved.',
		disclaimer:
			'Pills is an informational and personal organisation tool. For any health concerns, consult a professional.',
		creditsBefore: 'Site by ',
		creditsLink: 'serefor.com',
	},
};
