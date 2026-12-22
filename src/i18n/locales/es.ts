import type { UI } from '../types';

export const es: UI = {
	meta: {
		title: 'Pills — Tu salud, cifrada en tu bolsillo',
		description:
			'Recordatorio de medicación, historial clínico, diario con mapa corporal, ciclo y embarazo, vitales con CGM y sueño, avisos clínicos orientativos e IA offline opcional. Escaneo en 6 países. Datos cifrados en tu dispositivo.',
		keywords:
			'Pills, medicación, recordatorio de pastillas, historial clínico, diario de salud, ciclo menstrual, embarazo, constantes vitales, IA offline, privacidad, cifrado, Android, iOS',
		copyright: '© Serefor · Pills 2026',
	},
	nav: {
		features: 'Funciones',
		screenshots: 'Capturas',
		platforms: 'Plataformas',
		privacy: 'Privacidad',
		premium: 'Premium',
		faq: 'FAQ',
		download: 'Descargar',
		openMenu: 'Abrir menú',
		closeMenu: 'Cerrar menú',
		language: 'Idioma',
	},
	hero: {
		badge: 'V2.0.0 · ANDROID · IOS',
		titleBefore: 'Tu medicación y tu salud,',
		titleAccent: 'cifradas en tu bolsillo',
		description:
			'Pills recuerda cada toma, guarda tu historial, tu diario, tu ciclo y el embarazo. CGM, sueño, avisos clínicos orientativos e IA offline opcional — todo cifrado en tu dispositivo.',
		ctaPrimary: 'Descargar Pills',
		ctaSecondary: 'Ver todas las funciones',
	},
	stats: {
		items: [
			{ value: 'TV', label: 'Notificaciones y Pills TV' },
			{ value: '8', label: 'Idiomas de interfaz' },
			{ value: '6+', label: 'Constantes añadibles' },
			{ value: 'AES-256', label: 'Backups cifrados' },
		],
		ticker: [
			'GLUCOSA CGM AUTO-SYNC',
			'SUEÑO Y PULSERA',
			'OCR DE ANALÍTICAS',
			'IA OFFLINE OPCIONAL',
			'CONTROL DE EMBARAZO',
			'AVISOS CLÍNICOS ORIENTATIVOS',
			'HÁBITOS Y DIETA',
			'ALERGIAS',
			'ONCOLOGÍA',
			'FHIR ESTÁNDAR HOSPITALARIO',
			'COMANDOS DE VOZ',
			'WIDGETS ANDROID',
			'PILLS TV',
			'BACKUPS .PILLSBAK',
			'CIFRADO SQLCIPHER',
			'CIMA / BDPM / AIFA / BfArM / BASG / SWISSMEDIC',
			'VADEMECUM MULTI-PAÍS',
			'MAPA CORPORAL + EVA',
		],
	},
	features: {
		eyebrow: 'Funciones',
		title: 'Todo lo que necesitas para cuidar tu salud',
		description:
			'Medicación, historial, oncología, alergias, dieta, diario, ciclo, embarazo, vitales, demo FHIR para hospitales e IA opcional — pensada para que la información no salga de tu móvil.',
		items: [
			{
				icon: 'calendar',
				title: 'Calendario de tomas',
				description:
					'Vista diaria y semanal con pendientes, tomadas y omitidas. Marca la dosis desde la notificación o con un toque. Existencias de la caja: se descuentan al marcar tomada; ves lo que queda y los días estimados, y Reponer si quedan ≤ 3 días.',
			},
			{
				icon: 'scan',
				title: 'Escaneo multi-país',
				description:
					'Escanea el envase en ES, FR, IT, DE, AT y CH (CIMA, BDPM, AIFA, BfArM, BASG, Swissmedic). Vademecum ATC incluido. Al añadir, editar o escanear un medicamento se cruzan las alergias del perfil.',
			},
			{
				icon: 'clipboard',
				title: 'Historial clínico',
				description:
					'Notas, citas, analíticas con OCR y aliases aprendidos. Resumen narrativo opcional antes del PDF; línea de tiempo unificada.',
			},
			{
				icon: 'oncology',
				title: 'Oncología',
				description:
					'Diagnósticos con campos oncológicos, estadio I–IV y detalle libre. Los cambios de estado generan eventos en el historial y el PDF. Solo informativo.',
			},
			{
				icon: 'leaf',
				title: 'Alergias y dieta',
				description:
					'Anota alergias e intolerancias y preferencias de dieta. Escanea un producto para añadirlo y recibir aviso si hay conflicto con una alergia. Solo informativo.',
			},
			{
				icon: 'heart',
				title: 'Vitales y sueño',
				description:
					'Tensión, glucosa con auto-sync CGM, sueño y FC en reposo (Health Connect), gráficas con líneas de referencia e IMC, temperatura y SpO₂.',
			},
			{
				icon: 'droplet',
				title: 'Ciclo menstrual',
				description:
					'Calendario, flujo diario, prueba de embarazo y predicción más fiable si el ciclo es estable. PDF dedicado gratis.',
			},
			{
				icon: 'baby',
				title: 'Control de embarazo',
				description:
					'Hub por trimestres: medidas, diarios, contracciones y guía prenatal. Informe PDF dedicado gratis.',
			},
			{
				icon: 'body',
				title: 'Diario con mapa corporal',
				description:
					'Marca zonas, intensidad EVA 0–10 y orientación local CIE-10 (también pelvis ↔ ciclo). Todo offline en tu dispositivo.',
			},
			{
				icon: 'spark',
				title: 'IA offline opcional',
				description:
					'Descarga un modelo en el dispositivo para tips, preguntas de visita, posología clara y chips del historial. Sin chat libre. Solo al pulsar; sin nube.',
			},
			{
				icon: 'alert',
				title: 'Avisos clínicos orientativos',
				description:
					'Banners educativos según perfil × medicación, vitales o labs (alergia, embarazo×AINE, HTA, diabetes, renal…). De mayo a septiembre, aviso de crema solar y sensibilidad al sol si hay un fármaco fotosensible escaneado. No diagnostican.',
			},
			{
				icon: 'fhir',
				title: 'Demo FHIR para hospitales',
				description:
					'FHIR es el estándar de intercambio clínico que usan los hospitales. Demo local IPS/EPS (JSON R4 de solo lectura) para que centros e IT clínica evalúen interoperabilidad. No es una función para pacientes ni la HCR del SNS.',
			},
			{
				icon: 'mic',
				title: 'Comandos de voz',
				description:
					'Pregunta qué pastillas te tocan o marca una toma con Siri o Google Assistant.',
			},
			{
				icon: 'users',
				title: 'Multi-perfil',
				description:
					'Varias personas en el mismo dispositivo. Condiciones, alergias, hábitos y notas de dieta por perfil.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Complemento en Android TV / Fire TV / tablet por Wi‑Fi local, emparejado con código o QR.',
			},
		],
	},
	showcases: {
		diary: {
			eyebrow: 'Diario de salud',
			title: 'Mapa corporal con orientación por zona e intensidad',
			description:
				'Marca la zona del dolor sobre la silueta, indica su intensidad (EVA 0–10) y recibe orientación local con códigos CIE-10 orientativos — todo calculado offline en tu dispositivo.',
			bullets: [
				'Silueta delante / detrás con zonas seleccionables',
				'Alertas de info, precaución o urgencia según la zona',
				'Disponible en es, en, pt, fr y de',
				'100% offline, no es un diagnóstico médico',
			],
			mock: {
				zonesLabel: 'Zonas marcadas',
				zone: 'Pelvis',
				alertTitle: 'Dolor pélvico súbito intenso',
				alertBody:
					'En personas con posibilidad de embarazo, dolor unilateral intenso con mareo o sangrado: urgencias.',
				cieTitle: 'Dismenorrea / dolor menstrual',
				cieDesc: 'Cólicos con la menstruación. Dolor incapacitante nuevo: consulta ginecológica.',
				evaLabel: 'Intensidad (EVA)',
			},
		},
		cycle: {
			eyebrow: 'Ciclo y embarazo',
			title: 'Ciclo, predicción estable y control de embarazo',
			description:
				'Registra flujo, síntomas y prueba de embarazo. Si el ciclo es estable, la predicción usa tu media. Activa el hub de embarazo con guía por trimestres y PDF dedicado.',
			bullets: [
				'Prueba de embarazo en el registro diario (positiva → guía prenatal)',
				'Predicción con media del historial cuando el ciclo es estable',
				'PDF gratis del ciclo o del seguimiento de embarazo',
				'Orientativo: no sustituye anticoncepción ni consejo obstétrico',
			],
			mock: {
				phaseLabel: 'Fase actual',
				phase: 'Folicular / lútea',
				ovulation: 'Ovulación en 3 días',
				nextPeriod: 'Próxima regla en 17 días (ciclo estable)',
				button: 'Marcar fin de regla hoy',
			},
		},
	},
	screenshots: {
		eyebrow: 'Capturas',
		title: 'La app, tal como la usas cada día',
		description:
			'Medicación, historial clínico, oncología, alergias, dieta, diario, vitales, ciclo, embarazo y demo FHIR para hospitales.',
		gallery: [
			{
				id: 'historial',
				title: 'Historial clínico',
				caption: 'Línea de tiempo con notas, citas, analíticas y equipo médico.',
			},
			{
				id: 'parte-medica',
				title: 'Parte médico',
				caption: 'Preguntas al médico, notas y seguimiento de síntomas.',
			},
			{
				id: 'ciclo-informe',
				title: 'Informe del ciclo menstrual',
				caption: 'PDF con duración media, timeline de fases y síntomas registrados.',
			},
			{
				id: 'calendario',
				title: 'Calendario de tomas',
				caption: 'Vista diaria con pendientes, tomadas, próxima dosis y existencias de la caja.',
			},
			{
				id: 'parte-historial',
				title: 'Detalle del historial',
				caption: 'Consulta completa de cada entrada clínica.',
			},
			{
				id: 'constantes',
				title: 'Vitales y sueño',
				caption: 'Glucosa CGM, sueño desde pulsera, tensión, IMC, temperatura, FC y SpO₂.',
			},
			{
				id: 'ciclo-registro',
				title: 'Registro del ciclo',
				caption: 'Flujo diario, síntomas, prueba de embarazo y chips rápidos.',
			},
			{
				id: 'perfil',
				title: 'Perfil y ajustes',
				caption: 'Multi-perfil, hábitos, dieta, IA offline opcional y bloqueo biométrico.',
			},
			{
				id: 'familia',
				title: 'Antecedentes familiares',
				caption: 'Mapa familiar con condiciones anotadas por parentesco. Solo informativo.',
			},
			{
				id: 'alergias',
				title: 'Alergias e intolerancias',
				caption: 'Fármacos, ambientales y alimentarias anotadas en el parte médico. Solo informativo.',
			},
			{
				id: 'dieta',
				title: 'Dieta',
				caption:
					'Preferencias y notas. Escanea un producto para añadirlo y avisa si hay conflicto con una alergia.',
			},
		],
	},
	voice: {
		eyebrow: 'Comandos de voz',
		title: 'Pregunta y marca tus tomas sin tocar el móvil',
		description: 'Compatible con Siri y Google Assistant. Los datos se leen en tu dispositivo.',
		hint: 'Abre Pills al menos una vez, con medicación y tomas de hoy en el perfil activo.',
		assistants: [
			{
				id: 'siri',
				name: 'Siri',
				platform: 'iPhone / iPad · iOS 16+',
				steps: [
					'Instala Pills y ábrela una vez.',
					'Ajustes → Siri y búsqueda → Pills.',
					'Di una de las frases de abajo.',
				],
				phrases: [
					'«Qué pastillas me tocan en Pills»',
					'«Marcar toma en Pills»',
					'«Omitir toma en Pills»',
				],
			},
			{
				id: 'google',
				name: 'Google',
				platform: 'Android',
				steps: [
					'Instala Pills y ábrela una vez.',
					'Usa Google como asistente por defecto.',
					'Di «Ok Google» + una de las frases de abajo.',
				],
				phrases: [
					'«Qué pastillas me tocan en Pills»',
					'«Marcar toma en Pills»',
					'«Omitir toma en Pills»',
				],
			}
		],
	},
	platforms: {
		eyebrow: 'Plataformas',
		title: 'Disponible donde lo necesites',
		description:
			'La misma experiencia de recordatorio de medicación, adaptada a cada dispositivo.',
		items: [
			{
				icon: 'phone',
				title: 'Android / iOS',
				description:
					'Base de datos y adjuntos cifrados, widgets de pantalla de inicio y comandos de voz.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Complemento para Android TV, Fire TV o tablet, sincronizado por Wi‑Fi local.',
			},
		],
	},
	privacy: {
		eyebrow: 'Privacidad',
		title: 'Tus datos de salud no salen de tu teléfono',
		description:
			'Sin cuenta en la nube obligatoria. En Android e iOS, SQLCipher cifra la base de datos; la clave vive en Keychain / Keystore.',
		points: [
			'Clave maestra en Keychain / Keystore con derivación HKDF-SHA256',
			'Adjuntos (PDFs, analíticas) cifrados en el dispositivo',
			'IA offline opcional: el modelo se descarga y corre solo en tu móvil',
			'Demo FHIR local (estándar hospitalario IPS/EPS): no sincroniza con hospitales ni con el SNS',
			'Bloqueo con PIN, patrón o biometría',
			'Backups locales .pillsbak con PBKDF2 + AES-256-GCM',
			'Sin FCM ni analítica de síntomas por defecto',
		],
	},
	premium: {
		eyebrow: 'Pills Premium',
		title: 'Empieza gratis, amplía cuando lo necesites',
		description: 'Sin publicidad ni venta de datos. Premium solo desbloquea más capacidad.',
		recommended: 'Recomendado',
		free: {
			name: 'Gratis',
			price: '0 €',
			period: 'para siempre',
			cta: 'Descargar gratis',
			features: [
				'Hasta 2 perfiles',
				'Hasta 5 medicamentos',
				'Historial clínico 30 días',
				'Hasta 5 citas puntuales',
				'Hasta 3 informes de laboratorio',
				'PDF gratis de ciclo y embarazo',
			],
		},
		paid: {
			name: 'Premium',
			price: 'Suscripción',
			period: 'App Store / Google Play',
			cta: 'Probar Premium',
			features: [
				'Perfiles y medicamentos ilimitados',
				'Historial clínico completo',
				'Citas e informes ilimitados',
				'Export PDF de vitales e historial completo',
				'Widget de programación de hoy',
			],
		},
	},
	faq: {
		eyebrow: 'Preguntas frecuentes',
		title: 'Antes de empezar',
		items: [
			{
				question: '¿Necesito crear una cuenta?',
				answer:
					'Pills está pensada para funcionar sin una cuenta en la nube. Tus datos se guardan en el dispositivo.',
			},
			{
				question: '¿Pills sustituye a mi médico?',
				answer:
					'No. Es una herramienta informativa para organizar y observar tus datos. No sustituye el consejo médico, farmacéutico ni un diagnóstico profesional.',
			},
			{
				question: '¿Qué son los avisos clínicos orientativos?',
				answer:
					'Son banners educativos que cruzan tu perfil (alergias, condiciones, embarazo) con medicación, vitales o analíticas. Al añadir, editar o escanear un fármaco se comprueban las alergias. De mayo a septiembre hay aviso de sol y fotosensibilidad. Incluyen disclaimer y no diagnostican ni sustituyen criterio profesional.',
			},
			{
				question: '¿La IA offline es obligatoria?',
				answer:
					'No. Es opcional: puedes descargar un modelo en el dispositivo para tips, preguntas de visita, posología clara o chips del historial. No hay chat libre. La inferencia es local y solo se usa cuando pulsas; sin modelo, la app funciona igual.',
			},
			{
				question: '¿Qué es la demo FHIR?',
				answer:
					'FHIR es el estándar internacional de intercambio de datos clínicos entre sistemas hospitalarios. Esta demo genera en el dispositivo un JSON R4 de solo lectura (Patient Summary IPS/EPS) para que hospitales e IT clínica vean el formato. No está pensada como función para pacientes, no es la HCR del SNS y no importa ni sincroniza con un hospital.',
			},
			{
				question: '¿Puedo usarla para varias personas?',
				answer:
					'Sí. Los perfiles permiten que varias personas, por ejemplo una familia o un cuidador, mantengan sus datos aislados en el mismo dispositivo (gratis hasta 2; más con Premium).',
			},
			{
				question: '¿En qué dispositivos funciona?',
				answer:
					'Pills está disponible para Android e iOS. La base de datos y los adjuntos usan cifrado local.',
			},
			{
				question: '¿Mis datos están seguros?',
				answer:
					'Sí. En Android e iOS la base de datos usa SQLCipher con clave en Keychain/Keystore. Los backups son locales y cifrados con contraseña.',
			},
			{
				question: '¿Qué enlaces pills:// usan los comandos de voz?',
				answer:
					'Pills abre la app con enlaces profundos seguros. Siri y Google Assistant los usan al decir las frases de la sección Comandos de voz; no hace falta configurarlos a mano. Si quieres un atajo personalizado (app Atajos en iOS o rutina en Google Home), puedes usar estas URLs:',
				links: [
					{ label: 'Qué pastillas me tocan', url: 'pills://dose/upcoming' },
					{ label: 'Marcar toma', url: 'pills://dose/taken' },
					{ label: 'Omitir toma', url: 'pills://dose/skipped' },
					{ label: 'Abrir recordatorios', url: 'pills://reminders' },
				],
			},
		],
	},
	cta: {
		title: 'Empieza a cuidar tu medicación hoy',
		description:
			'Descarga Pills y ten tu calendario de tomas, diario, ciclo y embarazo siempre a mano — cifrados en tu dispositivo.',
		availableOn: 'Disponible en',
		appStore: 'App Store',
		googlePlay: 'Google Play',
		pillsTv: 'Pills TV',
		pillsTvHint: 'Android TV · Fire TV',
		apkDirect: 'Descargar APK',
		trustLine: 'Cifrado de extremo a extremo · Tus datos se quedan en tu dispositivo',
		disclaimer:
			'Pills es una herramienta informativa. No sustituye el consejo médico, farmacéutico ni el diagnóstico profesional.',
	},
	toast: {
		downloadTitle: 'Pills llega pronto',
		downloadBody: 'Estamos preparando los enlaces de descarga. Muy pronto podrás llevar Pills contigo.',
	},
	footer: {
		tagline:
			'Tu medicación, tu ciclo y tu historial clínico, organizados y cifrados en tu propio dispositivo.',
		product: 'Producto',
		legal: 'Legal',
		privacyPolicy: 'Política de privacidad',
		legalNotice: 'Aviso legal',
		contact: 'Contacto',
		rights: 'Todos los derechos reservados.',
		disclaimer:
			'Pills es una herramienta informativa y de organización personal. Ante cualquier duda sobre tu salud, consulta con un profesional.',
		creditsBefore: 'Sitio desarrollado por ',
		creditsLink: 'serefor.com',
	},
};
