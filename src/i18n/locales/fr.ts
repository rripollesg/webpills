import type { UI } from '../types';

export const fr: UI = {
	meta: {
		title: 'Pills — Votre santé, chiffrée dans votre poche',
		description:
			'Rappels de médicaments, historique clinique, journal avec carte corporelle, cycle et grossesse, constantes avec CGM et sommeil, alertes cliniques indicatives et IA hors ligne optionnelle. Scan dans 6 pays. Données chiffrées sur votre appareil.',
		keywords:
			'Pills, médicaments, rappel de pilules, historique clinique, journal de santé, cycle menstruel, grossesse, constantes vitales, IA hors ligne, confidentialité, chiffrement, Android, iOS',
		copyright: '© Serefor · Pills 2026',
	},
	nav: {
		features: 'Fonctions',
		screenshots: 'Captures',
		platforms: 'Plateformes',
		privacy: 'Confidentialité',
		premium: 'Premium',
		faq: 'FAQ',
		download: 'Télécharger',
		openMenu: 'Ouvrir le menu',
		closeMenu: 'Fermer le menu',
		language: 'Langue',
	},
	hero: {
		badge: 'V2.0.0 · ANDROID · IOS',
		titleBefore: 'Vos médicaments et votre santé,',
		titleAccent: 'chiffrés dans votre poche',
		description:
			'Pills se souvient de chaque prise et conserve votre historique clinique, votre journal, votre cycle et votre grossesse. CGM, sommeil, alertes cliniques indicatives et IA hors ligne optionnelle — tout chiffré sur votre appareil.',
		ctaPrimary: 'Télécharger Pills',
		ctaSecondary: 'Voir toutes les fonctions',
	},
	stats: {
		items: [
			{ value: 'TV', label: 'Notifications et Pills TV' },
			{ value: '8', label: "Langues d'interface" },
			{ value: '6+', label: 'Constantes ajoutables' },
			{ value: 'AES-256', label: 'Sauvegardes chiffrées' },
		],
		ticker: [
			'GLUCOSE CGM AUTO-SYNC',
			'SOMMEIL ET MONTRE CONNECTÉE',
			"OCR D'ANALYSES",
			'IA HORS LIGNE OPTIONNELLE',
			'SUIVI DE GROSSESSE',
			'ALERTES CLINIQUES INDICATIVES',
			'HABITUDES ET ALIMENTATION',
			'ALLERGIES',
			'ONCOLOGIE',
			'FHIR STANDARD HOSPITALIER',
			'COMMANDES VOCALES',
			'WIDGETS ANDROID',
			'PILLS TV',
			'SAUVEGARDES .PILLSBAK',
			'CHIFFREMENT SQLCIPHER',
			'CIMA / BDPM / AIFA / BfArM / BASG / SWISSMEDIC',
			'VADEMECUM MULTI-PAYS',
			'CARTE CORPORELLE + EVA',
		],
	},
	features: {
		eyebrow: 'Fonctions',
		title: "Tout ce qu'il faut pour prendre soin de votre santé",
		description:
			'Médicaments, historique, oncologie, allergies, alimentation, journal, cycle, grossesse, constantes, démo FHIR pour hôpitaux et IA optionnelle sur l’appareil — conçue pour que vos informations ne quittent pas votre téléphone.',
		items: [
			{
				icon: 'calendar',
				title: 'Calendrier des prises',
				description:
					'Vues jour et semaine avec prises en attente, prises et omises. Marquez depuis la notification ou en un geste. Stock de la boîte : les unités se déduisent à la prise ; la carte montre le reste et les jours estimés, avec réassort s’il reste 3 jours ou moins.',
			},
			{
				icon: 'scan',
				title: 'Scan multi-pays',
				description:
					'Scannez la boîte en ES, FR, IT, DE, AT et CH (CIMA, BDPM, AIFA, BfArM, BASG, Swissmedic). Vademecum ATC inclus. À l’ajout, la modification ou le scan d’un médicament, les allergies du profil sont croisées.',
			},
			{
				icon: 'clipboard',
				title: 'Historique clinique',
				description:
					"Notes, rendez-vous, analyses avec OCR et alias appris. Résumé narratif optionnel avant le PDF ; chronologie unifiée.",
			},
			{
				icon: 'oncology',
				title: 'Oncologie',
				description:
					'Diagnostics avec champs oncologiques, stade I–IV et détail libre. Les changements de statut créent des événements dans l’historique et le PDF. Uniquement informatif.',
			},
			{
				icon: 'leaf',
				title: 'Allergies et alimentation',
				description:
					'Notez allergies, intolérances et préférences alimentaires. Scannez un produit pour l’ajouter et être averti en cas d’allergie. Uniquement informatif.',
			},
			{
				icon: 'heart',
				title: 'Constantes et sommeil',
				description:
					'Tension, glucose avec auto-sync CGM, sommeil et FC au repos (Health Connect), graphiques avec lignes de référence, IMC, température et SpO₂.',
			},
			{
				icon: 'droplet',
				title: 'Cycle menstruel',
				description:
					'Calendrier, flux quotidien, test de grossesse et prédiction plus fiable si le cycle est stable. PDF dédié gratuit.',
			},
			{
				icon: 'baby',
				title: 'Suivi de grossesse',
				description:
					'Hub par trimestres : mesures, journaux, contractions et guide prénatal. Rapport PDF dédié gratuit.',
			},
			{
				icon: 'body',
				title: 'Journal avec carte corporelle',
				description:
					"Marquez les zones, l'intensité EVA 0–10 et l'orientation locale CIE-10 (aussi bassin ↔ cycle). Tout hors ligne sur votre appareil.",
			},
			{
				icon: 'spark',
				title: 'IA hors ligne optionnelle',
				description:
					"Téléchargez un modèle sur l'appareil pour des conseils, des questions de consultation, une posologie claire et des puces de l’historique. Pas de chat libre. Uniquement sur appui ; sans cloud.",
			},
			{
				icon: 'alert',
				title: 'Alertes cliniques indicatives',
				description:
					'Bandeaux éducatifs selon profil × médicaments, constantes ou analyses (allergie, grossesse×AINS, HTA, diabète, rénal…). De mai à septembre, rappel de crème solaire et alerte de sensibilité au soleil si un médicament scanné est photosensible. Ils ne posent pas de diagnostic.',
			},
			{
				icon: 'fhir',
				title: 'Démo FHIR pour hôpitaux',
				description:
					'FHIR est le standard d’échange clinique utilisé par les hôpitaux. Démo locale IPS/EPS (JSON R4 en lecture seule) pour que les établissements et l’IT clinique évaluent l’interopérabilité. Ce n’est pas une fonction patient ni un dossier de santé national.',
			},
			{
				icon: 'mic',
				title: 'Commandes vocales',
				description:
					'Demandez quels médicaments prendre ou validez une prise avec Siri ou Google Assistant.',
			},
			{
				icon: 'users',
				title: 'Multi-profil',
				description:
					'Plusieurs personnes sur le même appareil. Pathologies, allergies, habitudes et notes alimentaires par profil.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Complément sur Android TV / Fire TV / tablette en Wi‑Fi local, appairage par code ou QR.',
			},
		],
	},
	showcases: {
		diary: {
			eyebrow: 'Journal de santé',
			title: 'Carte corporelle avec orientation par zone et intensité',
			description:
				'Marquez la zone de douleur sur la silhouette, indiquez son intensité (EVA 0–10) et recevez une orientation locale avec codes CIE-10 indicatifs — tout calculé hors ligne sur votre appareil.',
			bullets: [
				'Silhouette face / dos avec zones sélectionnables',
				'Alertes info, précaution ou urgence selon la zone',
				'Disponible en es, en, pt, fr et de',
				"100 % hors ligne, ce n'est pas un diagnostic médical",
			],
			mock: {
				zonesLabel: 'Zones marquées',
				zone: 'Bassin',
				alertTitle: 'Douleur pelvienne soudaine intense',
				alertBody:
					'Chez les personnes pouvant être enceintes, douleur unilatérale intense avec vertiges ou saignement : urgences.',
				cieTitle: 'Dysménorrhée / douleur menstruelle',
				cieDesc: 'Crampes pendant les règles. Douleur invalidante nouvelle : consultez un gynécologue.',
				evaLabel: 'Intensité (EVA)',
			},
		},
		cycle: {
			eyebrow: 'Cycle et grossesse',
			title: 'Cycle, prédiction stable et suivi de grossesse',
			description:
				'Enregistrez flux, symptômes et test de grossesse. Si le cycle est stable, la prédiction utilise votre moyenne. Activez le hub grossesse avec guide par trimestres et PDF dédié.',
			bullets: [
				'Test de grossesse dans le journal quotidien (positif → guide prénatal)',
				"Prédiction basée sur la moyenne de l'historique quand le cycle est stable",
				'PDF gratuit du cycle ou du suivi de grossesse',
				'Indicatif : ne remplace ni contraception ni avis obstétrical',
			],
			mock: {
				phaseLabel: 'Phase actuelle',
				phase: 'Folliculaire / lutéale',
				ovulation: 'Ovulation dans 3 jours',
				nextPeriod: 'Prochaines règles dans 17 jours (cycle stable)',
				button: "Marquer la fin des règles aujourd'hui",
			},
		},
	},
	screenshots: {
		eyebrow: 'Captures',
		title: "L'app telle que vous l'utilisez chaque jour",
		description:
			'Médicaments, historique clinique, oncologie, allergies, alimentation, journal, constantes, cycle, grossesse et démo FHIR pour hôpitaux.',
		gallery: [
			{
				id: 'historial',
				title: 'Historique clinique',
				caption: 'Chronologie avec notes, rendez-vous, analyses et équipe soignante.',
			},
			{
				id: 'parte-medica',
				title: 'Dossier médical',
				caption: 'Questions au médecin, notes et suivi des symptômes.',
			},
			{
				id: 'ciclo-informe',
				title: 'Rapport du cycle menstruel',
				caption: 'PDF avec durée moyenne, timeline des phases et symptômes enregistrés.',
			},
			{
				id: 'calendario',
				title: 'Calendrier des prises',
				caption: 'Vue quotidienne avec prises en attente, prises, prochaine dose et stock de la boîte.',
			},
			{
				id: 'parte-historial',
				title: "Détail de l'historique",
				caption: 'Vue complète de chaque entrée clinique.',
			},
			{
				id: 'constantes',
				title: 'Constantes et sommeil',
				caption: 'Glucose CGM, sommeil depuis montre connectée, tension, IMC, température, FC et SpO₂.',
			},
			{
				id: 'ciclo-registro',
				title: 'Journal du cycle',
				caption: 'Flux du jour, symptômes, test de grossesse et sélection rapide.',
			},
			{
				id: 'perfil',
				title: 'Profil et réglages',
				caption: 'Multi-profil, habitudes, alimentation, IA hors ligne optionnelle et verrouillage biométrique.',
			},
			{
				id: 'familia',
				title: 'Antécédents familiaux',
				caption: 'Arbre familial avec les affections notées par parenté. Uniquement informatif.',
			},
			{
				id: 'alergias',
				title: 'Allergies et intolérances',
				caption: 'Médicaments, environnement et aliments notés dans le dossier médical. Uniquement informatif.',
			},
			{
				id: 'dieta',
				title: 'Alimentation',
				caption:
					'Préférences et notes. Scannez un produit pour l’ajouter et être averti en cas d’allergie.',
			},
		],
	},
	voice: {
		eyebrow: 'Commandes vocales',
		title: 'Interrogez et validez vos prises sans toucher le téléphone',
		description: 'Compatible avec Siri et Google Assistant. Les données sont lues sur votre appareil.',
		hint: 'Ouvrez Pills au moins une fois, avec médicaments et prises du jour sur le profil actif.',
		assistants: [
			{
				id: 'siri',
				name: 'Siri',
				platform: 'iPhone / iPad · iOS 16+',
				steps: [
					'Installez Pills et ouvrez-la une fois.',
					'Réglages → Siri et recherche → Pills.',
					"Dites l'une des phrases ci-dessous.",
				],
				phrases: [
					'« Quels médicaments dois-je prendre dans Pills »',
					'« Marquer une prise dans Pills »',
					'« Omettre une prise dans Pills »',
				],
			},
			{
				id: 'google',
				name: 'Google',
				platform: 'Android',
				steps: [
					'Installez Pills et ouvrez-la une fois.',
					'Utilisez Google comme assistant par défaut.',
					"Dites « Ok Google » + l'une des phrases ci-dessous.",
				],
				phrases: [
					'« Quels médicaments dois-je prendre dans Pills »',
					'« Marquer une prise dans Pills »',
					'« Omettre une prise dans Pills »',
				],
			}
		],
	},
	platforms: {
		eyebrow: 'Plateformes',
		title: 'Disponible là où vous en avez besoin',
		description:
			'La même expérience de rappel de médicaments, adaptée à chaque appareil.',
		items: [
			{
				icon: 'phone',
				title: 'Android / iOS',
				description:
					"Base de données et pièces jointes chiffrées, widgets d'écran d'accueil et commandes vocales.",
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Complément pour Android TV, Fire TV ou tablette, synchronisé en Wi‑Fi local.',
			},
		],
	},
	privacy: {
		eyebrow: 'Confidentialité',
		title: 'Vos données de santé ne quittent pas votre téléphone',
		description:
			'Pas de compte cloud obligatoire. Sur Android et iOS, SQLCipher chiffre la base de données ; la clé reste dans Keychain / Keystore.',
		points: [
			'Clé maître dans Keychain / Keystore avec dérivation HKDF-SHA256',
			"Pièces jointes (PDF, analyses) chiffrées sur l'appareil",
			'IA hors ligne optionnelle : le modèle est téléchargé et ne tourne que sur votre téléphone',
			'Démo FHIR locale (standard hospitalier IPS/EPS) : ne synchronise pas avec les hôpitaux ni un dossier national',
			'Verrouillage par code PIN, schéma ou biométrie',
			'Sauvegardes locales .pillsbak avec PBKDF2 + AES-256-GCM',
			"Pas de FCM ni d'analytics de symptômes par défaut",
		],
	},
	premium: {
		eyebrow: 'Pills Premium',
		title: 'Commencez gratuitement, évoluez quand vous en avez besoin',
		description: 'Sans publicité ni revente de données. Premium débloque uniquement plus de capacité.',
		recommended: 'Recommandé',
		free: {
			name: 'Gratuit',
			price: '0 €',
			period: 'pour toujours',
			cta: 'Télécharger gratuitement',
			features: [
				"Jusqu'à 2 profils",
				"Jusqu'à 5 médicaments",
				'Historique clinique 30 jours',
				"Jusqu'à 5 rendez-vous ponctuels",
				"Jusqu'à 3 comptes-rendus de laboratoire",
				'PDF gratuit du cycle et de la grossesse',
			],
		},
		paid: {
			name: 'Premium',
			price: 'Abonnement',
			period: 'App Store / Google Play',
			cta: 'Essayer Premium',
			features: [
				'Profils et médicaments illimités',
				'Historique clinique complet',
				'Rendez-vous et comptes-rendus illimités',
				"Export PDF des constantes et de l'historique complet",
				'Widget du planning du jour',
			],
		},
	},
	faq: {
		eyebrow: 'Questions fréquentes',
		title: 'Avant de commencer',
		items: [
			{
				question: 'Dois-je créer un compte ?',
				answer:
					"Pills est conçue pour fonctionner sans compte cloud. Vos données restent sur l'appareil.",
			},
			{
				question: 'Pills remplace-t-elle mon médecin ?',
				answer:
					"Non. C'est un outil informatif pour organiser et observer vos données. Il ne remplace pas un avis médical, pharmaceutique ni un diagnostic professionnel.",
			},
			{
				question: 'Que sont les alertes cliniques indicatives ?',
				answer:
					"Ce sont des bandeaux éducatifs qui croisent votre profil (allergies, pathologies, grossesse) avec médicaments, constantes ou analyses. À l’ajout, la modification ou le scan d’un médicament, les allergies sont vérifiées. De mai à septembre, un rappel de soleil et de photosensibilité s’affiche. Ils incluent un avertissement, ne posent pas de diagnostic et ne remplacent pas l'avis d'un professionnel.",
			},
			{
				question: "L'IA hors ligne est-elle obligatoire ?",
				answer:
					"Non. Elle est optionnelle : vous pouvez télécharger un modèle sur l'appareil pour des conseils, des questions de consultation, une posologie claire ou des puces de l’historique. Il n’y a pas de chat libre. L'inférence est locale et n'a lieu que lorsque vous appuyez ; sans modèle, l'app fonctionne de la même façon.",
			},
			{
				question: "Qu'est-ce que la démo FHIR ?",
				answer:
					"FHIR est le standard international d'échange de données cliniques entre systèmes hospitaliers. Cette démo génère sur l'appareil un JSON R4 en lecture seule (Patient Summary IPS/EPS) pour que les hôpitaux et l'IT clinique voient le format. Ce n'est pas une fonction destinée aux patients, ce n'est pas un résumé de santé national, et elle n'importe ni ne synchronise avec un hôpital.",
			},
			{
				question: "Puis-je l'utiliser pour plusieurs personnes ?",
				answer:
					'Oui. Les profils permettent à plusieurs personnes — par exemple une famille ou un aidant — de garder leurs données isolées sur le même appareil (gratuit jusqu’à 2 ; davantage avec Premium).',
			},
			{
				question: 'Sur quels appareils fonctionne-t-elle ?',
				answer:
					'Pills est disponible sur Android et iOS. La base de données et les pièces jointes utilisent un chiffrement local.',
			},
			{
				question: 'Mes données sont-elles en sécurité ?',
				answer:
					'Oui. Sur Android et iOS, la base utilise SQLCipher avec une clé dans Keychain/Keystore. Les sauvegardes sont locales et chiffrées par mot de passe.',
			},
			{
				question: 'Quels liens pills:// utilisent les commandes vocales ?',
				answer:
					'Pills ouvre l’app via des liens profonds sécurisés. Siri et Google Assistant les utilisent quand vous dites les phrases de la section Commandes vocales — aucune configuration manuelle requise. Pour un raccourci personnalisé (Raccourcis sur iOS ou routine Google Home), vous pouvez utiliser ces URL :',
				links: [
					{ label: 'Quels médicaments prendre', url: 'pills://dose/upcoming' },
					{ label: 'Marquer une prise', url: 'pills://dose/taken' },
					{ label: 'Omettre une prise', url: 'pills://dose/skipped' },
					{ label: 'Ouvrir les rappels', url: 'pills://reminders' },
				],
			},
		],
	},
	cta: {
		title: "Prenez soin de vos prises dès aujourd'hui",
		description:
			'Téléchargez Pills et gardez votre calendrier de prises, journal, cycle et grossesse à portée de main — chiffrés sur votre appareil.',
		availableOn: 'Disponible sur',
		appStore: 'App Store',
		googlePlay: 'Google Play',
		pillsTv: 'Pills TV',
		pillsTvHint: 'Android TV · Fire TV',
		apkDirect: "Télécharger l'APK",
		trustLine: 'Chiffrement de bout en bout · Vos données restent sur votre appareil',
		disclaimer:
			'Pills est un outil informatif. Il ne remplace pas un avis médical, pharmaceutique ni un diagnostic professionnel.',
	},
	toast: {
		downloadTitle: 'Pills arrive bientôt',
		downloadBody: 'Nous préparons les liens de téléchargement. Vous pourrez bientôt emporter Pills avec vous.',
	},
	footer: {
		tagline:
			'Vos médicaments, votre cycle et votre historique clinique — organisés et chiffrés sur votre propre appareil.',
		product: 'Produit',
		legal: 'Mentions',
		privacyPolicy: 'Politique de confidentialité',
		legalNotice: 'Mentions légales',
		contact: 'Contact',
		rights: 'Tous droits réservés.',
		disclaimer:
			"Pills est un outil informatif et d'organisation personnelle. En cas de doute sur votre santé, consultez un professionnel.",
		creditsBefore: 'Site développé par ',
		creditsLink: 'serefor.com',
	},
};
