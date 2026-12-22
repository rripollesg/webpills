import type { UI } from '../types';

export const de: UI = {
	meta: {
		title: 'Pills — Ihre Gesundheit, verschlüsselt in der Tasche',
		description:
			'Medikamentenerinnerungen, klinische Historie, Tagebuch mit Körperkarte, Zyklus und Schwangerschaft, Vitalwerte mit CGM und Schlaf, orientierende klinische Hinweise und optionale Offline-KI. Scan in 6 Ländern. Daten bleiben verschlüsselt auf dem Gerät.',
		keywords:
			'Pills, Medikamente, Pillenerinnerung, klinische Historie, Gesundheitstagebuch, Menstruationszyklus, Schwangerschaft, Vitalwerte, Offline-KI, Privatsphäre, Verschlüsselung, Android, iOS',
		copyright: '© Serefor · Pills 2026',
	},
	nav: {
		features: 'Funktionen',
		screenshots: 'Screenshots',
		platforms: 'Plattformen',
		privacy: 'Privatsphäre',
		premium: 'Premium',
		faq: 'FAQ',
		download: 'Download',
		openMenu: 'Menü öffnen',
		closeMenu: 'Menü schließen',
		language: 'Sprache',
	},
	hero: {
		badge: 'V2.0.0 · ANDROID · IOS',
		titleBefore: 'Ihre Medikation und Gesundheit,',
		titleAccent: 'verschlüsselt in Ihrer Tasche',
		description:
			'Pills erinnert an jede Einnahme und speichert Ihre klinische Historie, Ihr Tagebuch, Ihren Zyklus und Ihre Schwangerschaft. CGM, Schlaf, orientierende klinische Hinweise und optionale Offline-KI — alles verschlüsselt auf Ihrem Gerät.',
		ctaPrimary: 'Pills herunterladen',
		ctaSecondary: 'Alle Funktionen ansehen',
	},
	stats: {
		items: [
			{ value: 'TV', label: 'Erinnerungen & Pills TV' },
			{ value: '8', label: 'Oberflächensprachen' },
			{ value: '6+', label: 'Hinzufügbare Vitalwerte' },
			{ value: 'AES-256', label: 'Verschlüsselte Backups' },
		],
		ticker: [
			'CGM-GLUKOSE AUTO-SYNC',
			'SCHLAF & WEARABLES',
			'LABOR-OCR',
			'OPTIONALE OFFLINE-KI',
			'SCHWANGERSCHAFTSBEGLEITUNG',
			'ORIENTIERENDE KLINISCHE HINWEISE',
			'GEWOHNHEITEN & ERNÄHRUNG',
			'ALLERGIEN',
			'ONKOLOGIE',
			'FHIR KRANKENHAUSSTANDARD',
			'SPRACHBEFEHLE',
			'ANDROID-WIDGETS',
			'PILLS TV',
			'.PILLSBAK-BACKUPS',
			'SQLCIPHER-VERSCHLÜSSELUNG',
			'CIMA / BDPM / AIFA / BfArM / BASG / SWISSMEDIC',
			'MULTI-LAND VADEMECUM',
			'KÖRPERKARTE + VAS',
		],
	},
	features: {
		eyebrow: 'Funktionen',
		title: 'Alles, was Sie für Ihre Gesundheit brauchen',
		description:
			'Medikation, Historie, Onkologie, Allergien, Ernährung, Tagebuch, Zyklus, Schwangerschaft, Vitalwerte, FHIR-Demo für Krankenhäuser und optionale KI auf dem Gerät — damit Ihre Daten Ihr Handy nicht verlassen.',
		items: [
			{
				icon: 'calendar',
				title: 'Einnahmekalender',
				description:
					'Tages- und Wochenansicht mit ausstehenden, genommenen und übersprungenen Dosen. Markieren aus der Benachrichtigung oder mit einem Tipp. Packungsbestand: Einheiten werden beim Markieren als genommen abgezogen; die Karte zeigt Rest und geschätzte Tage, mit Nachfüllen bei 3 Tagen oder weniger.',
			},
			{
				icon: 'scan',
				title: 'Multi-Land-Scan',
				description:
					'Packung scannen in ES, FR, IT, DE, AT und CH (CIMA, BDPM, AIFA, BfArM, BASG, Swissmedic). ATC-Vademecum inklusive. Beim Hinzufügen, Bearbeiten oder Scannen eines Medikaments werden die Allergien des Profils abgeglichen.',
			},
			{
				icon: 'clipboard',
				title: 'Klinische Historie',
				description:
					'Notizen, Termine, Laborberichte mit OCR und gelernten Aliasen. Optionale Zusammenfassung vor dem PDF; einheitliche Timeline.',
			},
			{
				icon: 'oncology',
				title: 'Onkologie',
				description:
					'Diagnosen mit onkologischen Feldern, Stadium I–IV und Freitext. Statusänderungen erzeugen Ereignisse in Historie und PDF. Nur informativ.',
			},
			{
				icon: 'leaf',
				title: 'Allergien und Ernährung',
				description:
					'Allergien, Unverträglichkeiten und Ernährungsvorlieben erfassen. Produkt scannen, hinzufügen und bei Allergiekonflikt gewarnt werden. Nur informativ.',
			},
			{
				icon: 'heart',
				title: 'Vitalwerte & Schlaf',
				description:
					'Blutdruck, Glukose mit CGM-Auto-Sync, Schlaf und Ruhepuls (Health Connect), Diagramme mit Referenzlinien sowie BMI, Temperatur und SpO₂.',
			},
			{
				icon: 'droplet',
				title: 'Menstruationszyklus',
				description:
					'Kalender, täglicher Fluss, Schwangerschaftstest und verlässlichere Vorhersage bei stabilem Zyklus. Eigenes PDF kostenlos.',
			},
			{
				icon: 'baby',
				title: 'Schwangerschaftsbegleitung',
				description:
					'Hub nach Trimestern: Messwerte, Tagebücher, Wehen und pränataler Leitfaden. Eigener PDF-Bericht kostenlos.',
			},
			{
				icon: 'body',
				title: 'Körperkarten-Tagebuch',
				description:
					'Zonen markieren, VAS-Intensität 0–10 und lokale ICD-10-Hinweise (auch Becken ↔ Zyklus). Alles offline auf Ihrem Gerät.',
			},
			{
				icon: 'spark',
				title: 'Optionale Offline-KI',
				description:
					'Laden Sie ein Modell auf Ihr Gerät für Tipps, Fragen für den Arztbesuch, verständliche Dosierungshinweise und Chips der Historie. Kein freier Chat. Nur auf Tipp; keine Cloud.',
			},
			{
				icon: 'alert',
				title: 'Orientierende klinische Hinweise',
				description:
					'Lehrreiche Banner je nach Profil × Medikation, Vitalwerten oder Laborwerten (Allergie, Schwangerschaft×NSAR, Hypertonie, Diabetes, Niere…). Von Mai bis September Hinweis auf Sonnencreme und Sonnenempfindlichkeit, wenn ein gescanntes Arzneimittel photosensibilisierend ist. Sie stellen keine Diagnose.',
			},
			{
				icon: 'fhir',
				title: 'FHIR-Demo für Krankenhäuser',
				description:
					'FHIR ist der klinische Datenaustausch-Standard der Krankenhäuser. Lokale IPS/EPS-Demo (schreibgeschütztes R4-JSON), damit Kliniken und klinische IT Interoperabilität bewerten können. Keine Patientenfunktion und keine nationale Gesundheitsakte.',
			},
			{
				icon: 'mic',
				title: 'Sprachbefehle',
				description:
					'Fragen Sie nach fälligen Dosen oder markieren Sie eine Einnahme mit Siri oder Google Assistant.',
			},
			{
				icon: 'users',
				title: 'Multi-Profil',
				description:
					'Mehrere Personen auf einem Gerät. Erkrankungen, Allergien, Gewohnheiten und Ernährungsnotizen pro Profil.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Ergänzung für Android TV / Fire TV / Tablet über lokales WLAN, Kopplung per Code oder QR.',
			},
		],
	},
	showcases: {
		diary: {
			eyebrow: 'Gesundheitstagebuch',
			title: 'Körperkarte mit Zonenorientierung und Intensität',
			description:
				'Markieren Sie die Schmerzzone auf der Silhouette, geben Sie die Intensität an (VAS 0–10) und erhalten Sie lokale Hinweise mit indikativen ICD-10-Codes — alles offline auf Ihrem Gerät berechnet.',
			bullets: [
				'Vorder- / Rückansicht mit wählbaren Zonen',
				'Info-, Vorsichts- oder Dringlichkeitswarnungen je nach Zone',
				'Verfügbar in es, en, pt, fr und de',
				'100 % offline, kein medizinischer Befund',
			],
			mock: {
				zonesLabel: 'Markierte Zonen',
				zone: 'Becken',
				alertTitle: 'Plötzlicher starker Beckenschmerz',
				alertBody:
					'Bei Personen mit Schwangerschaftsmöglichkeit: starker einseitiger Schmerz mit Schwindel oder Blutung — Notaufnahme aufsuchen.',
				cieTitle: 'Dysmenorrhoe / Menstruationsschmerz',
				cieDesc: 'Krämpfe während der Periode. Neue lähmende Schmerzen: gynäkologische Beratung.',
				evaLabel: 'Intensität (VAS)',
			},
		},
		cycle: {
			eyebrow: 'Zyklus und Schwangerschaft',
			title: 'Zyklus, stabile Vorhersage und Schwangerschaftsbegleitung',
			description:
				'Erfassen Sie Fluss, Symptome und Schwangerschaftstest. Bei stabilem Zyklus nutzt die Vorhersage Ihren Durchschnitt. Aktivieren Sie den Schwangerschafts-Hub mit Trimester-Leitfaden und eigenem PDF.',
			bullets: [
				'Schwangerschaftstest im Tagesprotokoll (positiv → pränataler Leitfaden)',
				'Vorhersage mit dem Durchschnitt Ihrer Historie bei stabilem Zyklus',
				'Kostenloses PDF für Zyklus oder Schwangerschaftsverlauf',
				'Nur orientierend: ersetzt weder Verhütung noch geburtshilfliche Beratung',
			],
			mock: {
				phaseLabel: 'Aktuelle Phase',
				phase: 'Follikel- / Lutealphase',
				ovulation: 'Eisprung in 3 Tagen',
				nextPeriod: 'Nächste Periode in 17 Tagen (stabiler Zyklus)',
				button: 'Periodenende heute markieren',
			},
		},
	},
	screenshots: {
		eyebrow: 'Screenshots',
		title: 'Die App, wie Sie sie täglich nutzen',
		description:
			'Medikation, klinische Historie, Onkologie, Allergien, Ernährung, Tagebuch, Vitalwerte, Zyklus, Schwangerschaft und FHIR-Demo für Krankenhäuser.',
		gallery: [
			{
				id: 'historial',
				title: 'Klinische Historie',
				caption: 'Timeline mit Notizen, Terminen, Laborwerten und Ärzteteam.',
			},
			{
				id: 'parte-medica',
				title: 'Arztbericht',
				caption: 'Fragen an den Arzt, Notizen und Symptomverfolgung.',
			},
			{
				id: 'ciclo-informe',
				title: 'Menstruationszyklus-Bericht',
				caption: 'PDF mit durchschnittlicher Dauer, Phasen-Timeline und protokollierten Symptomen.',
			},
			{
				id: 'calendario',
				title: 'Einnahmekalender',
				caption: 'Tagesansicht mit offenen, erledigten und nächster Einnahme sowie Packungsbestand.',
			},
			{
				id: 'parte-historial',
				title: 'Historiendetail',
				caption: 'Vollständige Ansicht jedes klinischen Eintrags.',
			},
			{
				id: 'constantes',
				title: 'Vitalwerte & Schlaf',
				caption: 'CGM-Glukose, Schlaf von Wearables, Blutdruck, BMI, Temperatur, Puls und SpO₂.',
			},
			{
				id: 'ciclo-registro',
				title: 'Zyklusprotokoll',
				caption: 'Täglicher Fluss, Symptome, Schwangerschaftstest und Schnellauswahl.',
			},
			{
				id: 'perfil',
				title: 'Profil & Einstellungen',
				caption: 'Multi-Profil, Gewohnheiten, Ernährung, optionale Offline-KI und biometrische Sperre.',
			},
			{
				id: 'familia',
				title: 'Familiäre Vorbelastung',
				caption: 'Familienkarte mit vermerkten Erkrankungen je Verwandtschaft. Nur informativ.',
			},
			{
				id: 'alergias',
				title: 'Allergien und Unverträglichkeiten',
				caption: 'Arzneimittel-, Umwelt- und Lebensmittelallergien im Arztbericht. Nur informativ.',
			},
			{
				id: 'dieta',
				title: 'Ernährung',
				caption:
					'Vorlieben und Notizen. Produkt scannen, um es hinzuzufügen, und bei Allergiekonflikt gewarnt werden.',
			},
		],
	},
	voice: {
		eyebrow: 'Sprachbefehle',
		title: 'Abfragen und markieren ohne das Handy zu berühren',
		description: 'Kompatibel mit Siri und Google Assistant. Daten werden auf dem Gerät gelesen.',
		hint: 'Öffnen Sie Pills mindestens einmal, mit Medikamenten und heutigen Einnahmen im aktiven Profil.',
		assistants: [
			{
				id: 'siri',
				name: 'Siri',
				platform: 'iPhone / iPad · iOS 16+',
				steps: [
					'Pills installieren und einmal öffnen.',
					'Einstellungen → Siri & Suchen → Pills.',
					'Sagen Sie eine der Phrasen unten.',
				],
				phrases: [
					'„Welche Pillen muss ich in Pills nehmen?“',
					'„Einnahme in Pills markieren“',
					'„Einnahme in Pills überspringen“',
				],
			},
			{
				id: 'google',
				name: 'Google',
				platform: 'Android',
				steps: [
					'Pills installieren und einmal öffnen.',
					'Google als Standard-Assistent festlegen.',
					'Sagen Sie „Ok Google“ + eine der Phrasen unten.',
				],
				phrases: [
					'„Welche Pillen muss ich in Pills nehmen?“',
					'„Einnahme in Pills markieren“',
					'„Einnahme in Pills überspringen“',
				],
			}
		],
	},
	platforms: {
		eyebrow: 'Plattformen',
		title: 'Verfügbar, wo Sie es brauchen',
		description:
			'Dieselbe Medikamentenerinnerung, angepasst an jedes Gerät.',
		items: [
			{
				icon: 'phone',
				title: 'Android / iOS',
				description:
					'Verschlüsselte Datenbank und Anhänge, Startbildschirm-Widgets und Sprachbefehle.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Ergänzung für Android TV, Fire TV oder Tablet, synchronisiert über lokales WLAN.',
			},
		],
	},
	privacy: {
		eyebrow: 'Privatsphäre',
		title: 'Ihre Gesundheitsdaten verlassen Ihr Telefon nicht',
		description:
			'Kein Pflicht-Cloud-Konto. Auf Android und iOS verschlüsselt SQLCipher die Datenbank; der Schlüssel liegt in Keychain / Keystore.',
		points: [
			'Master-Schlüssel in Keychain / Keystore mit HKDF-SHA256-Ableitung',
			'Anhänge (PDFs, Laborberichte) auf dem Gerät verschlüsselt',
			'Optionale Offline-KI: Das Modell wird heruntergeladen und läuft nur auf Ihrem Handy',
			'Lokale FHIR-Demo (Krankenhausstandard IPS/EPS): synchronisiert nicht mit Krankenhäusern oder nationalen Akten',
			'Sperre mit PIN, Muster oder Biometrie',
			'Lokale .pillsbak-Backups mit PBKDF2 + AES-256-GCM',
			'Kein FCM und keine Symptom-Analytics standardmäßig',
		],
	},
	premium: {
		eyebrow: 'Pills Premium',
		title: 'Kostenlos starten, bei Bedarf erweitern',
		description: 'Keine Werbung, kein Datenverkauf. Premium schaltet nur mehr Kapazität frei.',
		recommended: 'Empfohlen',
		free: {
			name: 'Kostenlos',
			price: '0 €',
			period: 'für immer',
			cta: 'Kostenlos laden',
			features: [
				'Bis zu 2 Profile',
				'Bis zu 5 Medikamente',
				'Klinische Historie 30 Tage',
				'Bis zu 5 Einzeltermine',
				'Bis zu 3 Laborberichte',
				'Kostenloses PDF für Zyklus und Schwangerschaft',
			],
		},
		paid: {
			name: 'Premium',
			price: 'Abo',
			period: 'App Store / Google Play',
			cta: 'Premium testen',
			features: [
				'Unbegrenzte Profile und Medikamente',
				'Vollständige klinische Historie',
				'Unbegrenzte Termine und Berichte',
				'PDF-Export für Vitalwerte und vollständige Historie',
				'Widget Tagesplan',
			],
		},
	},
	faq: {
		eyebrow: 'Häufige Fragen',
		title: 'Bevor Sie starten',
		items: [
			{
				question: 'Muss ich ein Konto erstellen?',
				answer:
					'Pills ist für den Betrieb ohne Cloud-Konto konzipiert. Ihre Daten bleiben auf dem Gerät.',
			},
			{
				question: 'Ersetzt Pills meinen Arzt?',
				answer:
					'Nein. Es ist ein Informationswerkzeug zum Organisieren und Beobachten Ihrer Daten. Es ersetzt keine ärztliche, pharmazeutische oder professionelle Diagnoseberatung.',
			},
			{
				question: 'Was sind orientierende klinische Hinweise?',
				answer:
					'Das sind lehrreiche Banner, die Ihr Profil (Allergien, Erkrankungen, Schwangerschaft) mit Medikation, Vitalwerten oder Laborwerten abgleichen. Beim Hinzufügen, Bearbeiten oder Scannen eines Medikaments werden Allergien geprüft. Von Mai bis September gibt es einen Hinweis zu Sonne und Photosensibilität. Sie enthalten einen Hinweis, stellen keine Diagnose und ersetzen kein professionelles Urteil.',
			},
			{
				question: 'Ist die Offline-KI verpflichtend?',
				answer:
					'Nein. Sie ist optional: Sie können ein Modell auf Ihr Gerät laden für Tipps, Fragen für den Arztbesuch, verständliche Dosierungshinweise oder Chips der Historie. Es gibt keinen freien Chat. Die Berechnung erfolgt lokal und nur, wenn Sie tippen; ohne Modell funktioniert die App genauso.',
			},
			{
				question: 'Was ist die FHIR-Demo?',
				answer:
					'FHIR ist der internationale Standard für den Austausch klinischer Daten zwischen Krankenhaussystemen. Diese Demo erzeugt auf dem Gerät ein schreibgeschütztes R4-JSON (Patient Summary IPS/EPS), damit Krankenhäuser und klinische IT das Format sehen. Sie ist keine Patientenfunktion, keine nationale Gesundheitsakte und importiert oder synchronisiert nicht mit einem Krankenhaus.',
			},
			{
				question: 'Kann ich es für mehrere Personen nutzen?',
				answer:
					'Ja. Profile ermöglichen es mehreren Personen — z. B. einer Familie oder einer Pflegeperson — ihre Daten auf demselben Gerät getrennt zu halten (kostenlos bis zu 2; mehr mit Premium).',
			},
			{
				question: 'Auf welchen Geräten funktioniert es?',
				answer:
					'Pills ist für Android und iOS verfügbar. Datenbank und Anhänge nutzen lokale Verschlüsselung.',
			},
			{
				question: 'Sind meine Daten sicher?',
				answer:
					'Ja. Auf Android und iOS nutzt die Datenbank SQLCipher mit einem Schlüssel in Keychain/Keystore. Backups sind lokal und passwortverschlüsselt.',
			},
			{
				question: 'Welche pills://-Links nutzen Sprachbefehle?',
				answer:
					'Pills öffnet die App über sichere Deep Links. Siri und Google Assistant nutzen sie, wenn Sie die Formulierungen im Abschnitt Sprachbefehle sagen — keine manuelle Einrichtung nötig. Für einen eigenen Kurzbefehl (Kurzbefehle auf iOS oder Google-Home-Routine) können Sie diese URLs verwenden:',
				links: [
					{ label: 'Welche Pillen fällig sind', url: 'pills://dose/upcoming' },
					{ label: 'Einnahme markieren', url: 'pills://dose/taken' },
					{ label: 'Einnahme überspringen', url: 'pills://dose/skipped' },
					{ label: 'Erinnerungen öffnen', url: 'pills://reminders' },
				],
			},
		],
	},
	cta: {
		title: 'Kümmern Sie sich heute um Ihre Medikation',
		description:
			'Laden Sie Pills herunter und behalten Sie Einnahmekalender, Tagebuch, Zyklus und Schwangerschaft griffbereit — verschlüsselt auf Ihrem Gerät.',
		availableOn: 'Erhältlich bei',
		appStore: 'App Store',
		googlePlay: 'Google Play',
		pillsTv: 'Pills TV',
		pillsTvHint: 'Android TV · Fire TV',
		apkDirect: 'APK herunterladen',
		trustLine: 'Ende-zu-Ende-Verschlüsselung · Ihre Daten bleiben auf dem Gerät',
		disclaimer:
			'Pills ist ein Informationswerkzeug. Es ersetzt keine ärztliche, pharmazeutische oder professionelle Diagnoseberatung.',
	},
	toast: {
		downloadTitle: 'Pills kommt bald',
		downloadBody: 'Wir bereiten die Download-Links vor. Schon sehr bald können Sie Pills überall dabeihaben.',
	},
	footer: {
		tagline:
			'Ihre Medikation, Ihr Zyklus und Ihre klinische Historie — organisiert und verschlüsselt auf Ihrem eigenen Gerät.',
		product: 'Produkt',
		legal: 'Rechtliches',
		privacyPolicy: 'Datenschutz',
		legalNotice: 'Impressum',
		contact: 'Kontakt',
		rights: 'Alle Rechte vorbehalten.',
		disclaimer:
			'Pills ist ein informatives Organisationswerkzeug. Bei Gesundheitsfragen wenden Sie sich an Fachpersonal.',
		creditsBefore: 'Website von ',
		creditsLink: 'serefor.com',
	},
};
