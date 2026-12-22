import type { UI } from '../types';

export const it: UI = {
	meta: {
		title: 'Pills — La tua salute, crittografata in tasca',
		description:
			'Promemoria farmaci, storico clinico, diario con mappa corporea, ciclo e gravidanza, costanti con CGM e sonno, avvisi clinici orientativi e IA offline opzionale. Scansione in 6 paesi. Dati crittografati sul dispositivo.',
		keywords:
			'Pills, farmaci, promemoria pillole, storico clinico, diario salute, ciclo mestruale, gravidanza, costanti vitali, IA offline, privacy, crittografia, Android, iOS',
		copyright: '© Serefor · Pills 2026',
	},
	nav: {
		features: 'Funzioni',
		screenshots: 'Screenshot',
		platforms: 'Piattaforme',
		privacy: 'Privacy',
		premium: 'Premium',
		faq: 'FAQ',
		download: 'Scarica',
		openMenu: 'Apri menu',
		closeMenu: 'Chiudi menu',
		language: 'Lingua',
	},
	hero: {
		badge: 'V2.0.0 · ANDROID · IOS',
		titleBefore: 'I tuoi farmaci e la tua salute,',
		titleAccent: 'crittografati in tasca',
		description:
			'Pills ricorda ogni assunzione, conserva storico clinico, diario, ciclo e gravidanza. CGM, sonno, avvisi clinici orientativi e IA offline opzionale — tutto crittografato sul dispositivo.',
		ctaPrimary: 'Scarica Pills',
		ctaSecondary: 'Vedi tutte le funzioni',
	},
	stats: {
		items: [
			{ value: 'TV', label: 'Notifiche e Pills TV' },
			{ value: '8', label: 'Lingue interfaccia' },
			{ value: '6+', label: 'Costanti aggiungibili' },
			{ value: 'AES-256', label: 'Backup crittografati' },
		],
		ticker: [
			'GLUCOSIO CGM AUTO-SYNC',
			'SONNO E WEARABLE',
			'OCR ANALISI',
			'IA OFFLINE OPZIONALE',
			'CONTROLLO GRAVIDANZA',
			'AVVISI CLINICI ORIENTATIVI',
			'ABITUDINI E DIETA',
			'ALLERGIE',
			'ONCOLOGIA',
			'FHIR STANDARD OSPEDALIERO',
			'COMANDI VOCALI',
			'WIDGET ANDROID',
			'PILLS TV',
			'BACKUP .PILLSBAK',
			'CIFRATURA SQLCIPHER',
			'CIMA / BDPM / AIFA / BfArM / BASG / SWISSMEDIC',
			'VADEMECUM MULTI-PAESE',
			'MAPPA CORPOREA + EVA',
		],
	},
	features: {
		eyebrow: 'Funzioni',
		title: 'Tutto ciò che serve per la tua salute',
		description:
			'Farmaci, storico, oncologia, allergie, dieta, diario, ciclo, gravidanza, costanti, demo FHIR per ospedali e IA opzionale sul dispositivo — pensata perché le informazioni non escano dal telefono.',
		items: [
			{
				icon: 'calendar',
				title: 'Calendario assunzioni',
				description:
					'Vista giornaliera e settimanale con dose in sospeso, assunte e saltate. Segna dalla notifica o con un tocco. Scorte della confezione: le unità si scalano alla presa; la scheda mostra il rimanente e i giorni stimati, con rifornimento se restano ≤ 3 giorni.',
			},
			{
				icon: 'scan',
				title: 'Scansione multi-paese',
				description:
					'Scansiona la confezione in ES, FR, IT, DE, AT e CH (CIMA, BDPM, AIFA, BfArM, BASG, Swissmedic). Vademecum ATC incluso. All’aggiunta, modifica o scansione di un farmaco si incrociano le allergie del profilo.',
			},
			{
				icon: 'clipboard',
				title: 'Storico clinico',
				description:
					'Note, appuntamenti, analisi con OCR e alias appresi. Riepilogo narrativo opzionale prima del PDF; timeline unificata.',
			},
			{
				icon: 'oncology',
				title: 'Oncologia',
				description:
					'Diagnosi con campi oncologici, stadio I–IV e dettaglio libero. I cambi di stato creano eventi nello storico e nel PDF. Solo informativo.',
			},
			{
				icon: 'leaf',
				title: 'Allergie e dieta',
				description:
					'Annota allergie, intolleranze e preferenze di dieta. Scansiona un prodotto per aggiungerlo e ricevere un avviso in caso di allergia. Solo informativo.',
			},
			{
				icon: 'heart',
				title: 'Costanti e sonno',
				description:
					'Pressione, glucosio con auto-sync CGM, sonno e FC a riposo (Health Connect), grafici con linee di riferimento e IMC, temperatura e SpO₂.',
			},
			{
				icon: 'droplet',
				title: 'Ciclo mestruale',
				description:
					'Calendario, flusso giornaliero, test di gravidanza e previsione più affidabile se il ciclo è stabile. PDF dedicato gratis.',
			},
			{
				icon: 'baby',
				title: 'Controllo gravidanza',
				description:
					'Hub per trimestri: misure, diari, contrazioni e guida prenatale. Report PDF dedicato gratis.',
			},
			{
				icon: 'body',
				title: 'Diario con mappa corporea',
				description:
					'Segna zone, intensità EVA 0–10 e orientamento locale CIE-10 (anche pelvi ↔ ciclo). Tutto offline sul dispositivo.',
			},
			{
				icon: 'spark',
				title: 'IA offline opzionale',
				description:
					'Scarica un modello sul dispositivo per consigli, domande per la visita, posologia chiara e chip dello storico. Nessuna chat libera. Solo al tocco; senza cloud.',
			},
			{
				icon: 'alert',
				title: 'Avvisi clinici orientativi',
				description:
					'Banner educativi in base a profilo × farmaci, costanti o analisi (allergia, gravidanza×FANS, ipertensione, diabete, renale…). Da maggio a settembre, promemoria di crema solare e avviso di sensibilità al sole se un farmaco scansionato è fotosensibile. Non diagnosticano.',
			},
			{
				icon: 'fhir',
				title: 'Demo FHIR per ospedali',
				description:
					'FHIR è lo standard di scambio clinico usato dagli ospedali. Demo locale IPS/EPS (JSON R4 in sola lettura) perché strutture e IT cliniche valutino l’interoperabilità. Non è una funzione per pazienti né una cartella sanitaria nazionale.',
			},
			{
				icon: 'mic',
				title: 'Comandi vocali',
				description:
					'Chiedi quali farmaci assumere o segna un\'assunzione con Siri o Google Assistant.',
			},
			{
				icon: 'users',
				title: 'Multi-profilo',
				description:
					'Più persone sullo stesso dispositivo. Condizioni, allergie, abitudini e note sulla dieta per profilo.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Complemento per Android TV / Fire TV / tablet in Wi‑Fi locale, abbinamento con codice o QR.',
			},
		],
	},
	showcases: {
		diary: {
			eyebrow: 'Diario di salute',
			title: 'Mappa corporea con orientamento per zona e intensità',
			description:
				'Segna la zona del dolore sulla sagoma, indica l\'intensità (EVA 0–10) e ricevi orientamento locale con codici CIE-10 indicativi — tutto calcolato offline sul dispositivo.',
			bullets: [
				'Sagoma fronte / retro con zone selezionabili',
				'Avvisi informativi, di precauzione o urgenza per zona',
				'Disponibile in es, en, pt, fr e de',
				'100% offline, non è una diagnosi medica',
			],
			mock: {
				zonesLabel: 'Zone segnate',
				zone: 'Bacino',
				alertTitle: 'Dolore pelvico improvviso intenso',
				alertBody:
					'In persone con possibilità di gravidanza, dolore unilaterale intenso con capogiro o sanguinamento: pronto soccorso.',
				cieTitle: 'Dismenorrea / dolore mestruale',
				cieDesc: 'Crampi con le mestruazioni. Dolore invalidante nuovo: consultare un ginecologo.',
				evaLabel: 'Intensità (EVA)',
			},
		},
		cycle: {
			eyebrow: 'Ciclo e gravidanza',
			title: 'Ciclo, previsione stabile e controllo della gravidanza',
			description:
				'Registra flusso, sintomi e test di gravidanza. Se il ciclo è stabile, la previsione usa la tua media. Attiva l\'hub gravidanza con guida per trimestri e PDF dedicato.',
			bullets: [
				'Test di gravidanza nel registro giornaliero (positivo → guida prenatale)',
				'Previsione con la media dello storico quando il ciclo è stabile',
				'PDF gratis del ciclo o del monitoraggio della gravidanza',
				'Orientativo: non sostituisce contraccezione né parere ostetrico',
			],
			mock: {
				phaseLabel: 'Fase attuale',
				phase: 'Follicolare / luteale',
				ovulation: 'Ovulazione tra 3 giorni',
				nextPeriod: 'Prossima mestruazione tra 17 giorni (ciclo stabile)',
				button: 'Segna fine mestruazione oggi',
			},
		},
	},
	screenshots: {
		eyebrow: 'Screenshot',
		title: "L'app come la usi ogni giorno",
		description:
			'Farmaci, storico clinico, oncologia, allergie, dieta, diario, costanti, ciclo, gravidanza e demo FHIR per ospedali.',
		gallery: [
			{
				id: 'historial',
				title: 'Storico clinico',
				caption: 'Timeline con note, appuntamenti, analisi ed équipe medica.',
			},
			{
				id: 'parte-medica',
				title: 'Scheda medica',
				caption: 'Domande al medico, note e monitoraggio dei sintomi.',
			},
			{
				id: 'ciclo-informe',
				title: 'Report del ciclo mestruale',
				caption: 'PDF con durata media, timeline delle fasi e sintomi registrati.',
			},
			{
				id: 'calendario',
				title: 'Calendario assunzioni',
				caption: 'Vista giornaliera con dose in sospeso, assunte, prossima e scorte della confezione.',
			},
			{
				id: 'parte-historial',
				title: 'Dettaglio storico',
				caption: 'Vista completa di ogni voce clinica.',
			},
			{
				id: 'constantes',
				title: 'Costanti e sonno',
				caption: 'Glucosio CGM, sonno da wearable, pressione, IMC, temperatura, FC e SpO₂.',
			},
			{
				id: 'ciclo-registro',
				title: 'Registro del ciclo',
				caption: 'Flusso giornaliero, sintomi, test di gravidanza e chip rapidi.',
			},
			{
				id: 'perfil',
				title: 'Profilo e impostazioni',
				caption: 'Multi-profilo, abitudini, dieta, IA offline opzionale e blocco biometrico.',
			},
			{
				id: 'familia',
				title: 'Anamnesi familiare',
				caption: 'Mappa familiare con condizioni annotate per parentela. Solo informativo.',
			},
			{
				id: 'alergias',
				title: 'Allergie e intolleranze',
				caption: 'Farmaci, ambientali e alimentari annotate nella scheda medica. Solo informativo.',
			},
			{
				id: 'dieta',
				title: 'Dieta',
				caption:
					'Preferenze e note. Scansiona un prodotto per aggiungerlo e ricevere un avviso in caso di allergia.',
			},
		],
	},
	voice: {
		eyebrow: 'Comandi vocali',
		title: 'Chiedi e segna le assunzioni senza toccare il telefono',
		description: 'Compatibile con Siri e Google Assistant. I dati si leggono sul dispositivo.',
		hint: 'Apri Pills almeno una volta, con farmaci e assunzioni di oggi sul profilo attivo.',
		assistants: [
			{
				id: 'siri',
				name: 'Siri',
				platform: 'iPhone / iPad · iOS 16+',
				steps: [
					'Installa Pills e aprila una volta.',
					'Impostazioni → Siri e ricerca → Pills.',
					'Dì la frase o fissala in Comandi.',
				],
				phrases: [
					'«Quali farmaci devo prendere in Pills»',
					'«Segna assunzione in Pills»',
					'«Salta assunzione in Pills»',
				],
			},
			{
				id: 'google',
				name: 'Google',
				platform: 'Android',
				steps: [
					'Installa Pills e aprila una volta.',
					'Usa Google come assistente predefinito.',
					'Dì «Ok Google» + la frase (indicizzazione in alcune ore).',
				],
				phrases: [
					'«Quali farmaci devo prendere in Pills»',
					'«Segna assunzione in Pills»',
					'«Salta assunzione in Pills»',
				],
			}
		],
	},
	platforms: {
		eyebrow: 'Piattaforme',
		title: 'Disponibile dove ti serve',
		description:
			'La stessa esperienza di promemoria farmaci, adattata a ogni dispositivo.',
		items: [
			{
				icon: 'phone',
				title: 'Android / iOS',
				description:
					'Database e allegati crittografati, widget sulla schermata home e comandi vocali.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Complemento per Android TV, Fire TV o tablet, sincronizzato in Wi‑Fi locale.',
			},
		],
	},
	privacy: {
		eyebrow: 'Privacy',
		title: 'I tuoi dati sanitari non lasciano il telefono',
		description:
			'Nessun account cloud obbligatorio. Su Android e iOS SQLCipher cifra il database; la chiave resta in Keychain / Keystore.',
		points: [
			'Chiave master in Keychain / Keystore con derivazione HKDF-SHA256',
			'Allegati (PDF, analisi) cifrati sul dispositivo',
			'IA offline opzionale: il modello si scarica e funziona solo sul tuo telefono',
			'Demo FHIR locale (standard ospedaliero IPS/EPS): non sincronizza con ospedali né cartelle nazionali',
			'Blocco con PIN, schema o biometria',
			'Backup locali .pillsbak con PBKDF2 + AES-256-GCM',
			'Niente FCM né analytics dei sintomi di default',
		],
	},
	premium: {
		eyebrow: 'Pills Premium',
		title: 'Inizia gratis, amplia quando serve',
		description: 'Niente pubblicità né vendita di dati. Premium sblocca solo più capacità.',
		recommended: 'Consigliato',
		free: {
			name: 'Gratis',
			price: '0 €',
			period: 'per sempre',
			cta: 'Scarica gratis',
			features: [
				'Fino a 2 profili',
				'Fino a 5 farmaci',
				'Storico clinico 30 giorni',
				'Fino a 5 appuntamenti singoli',
				'Fino a 3 referti di laboratorio',
				'PDF gratis di ciclo e gravidanza',
			],
		},
		paid: {
			name: 'Premium',
			price: 'Abbonamento',
			period: 'App Store / Google Play',
			cta: 'Prova Premium',
			features: [
				'Profili e farmaci illimitati',
				'Storico clinico completo',
				'Appuntamenti e referti illimitati',
				'Export PDF di costanti e storico completo',
				'Widget programmazione di oggi',
			],
		},
	},
	faq: {
		eyebrow: 'Domande frequenti',
		title: 'Prima di iniziare',
		items: [
			{
				question: 'Devo creare un account?',
				answer:
					'Pills è pensata per funzionare senza un account cloud. I dati restano sul dispositivo.',
			},
			{
				question: 'Pills sostituisce il mio medico?',
				answer:
					'No. È uno strumento informativo per organizzare e osservare i tuoi dati. Non sostituisce il parere medico, farmaceutico né una diagnosi professionale.',
			},
			{
				question: 'Cosa sono gli avvisi clinici orientativi?',
				answer:
					'Sono banner educativi che incrociano il tuo profilo (allergie, condizioni, gravidanza) con farmaci, costanti o analisi. All’aggiunta, modifica o scansione di un farmaco si controllano le allergie. Da maggio a settembre c’è un avviso su sole e fotosensibilità. Includono un disclaimer e non diagnosticano né sostituiscono il giudizio professionale.',
			},
			{
				question: 'L\'IA offline è obbligatoria?',
				answer:
					'No. È opzionale: puoi scaricare un modello sul dispositivo per consigli, domande per la visita, posologia chiara o chip dello storico. Non c’è chat libera. L\'inferenza è locale e viene usata solo quando tocchi; senza modello l\'app funziona comunque.',
			},
			{
				question: 'Cos\'è la demo FHIR?',
				answer:
					'FHIR è lo standard internazionale di scambio di dati clinici tra sistemi ospedalieri. Questa demo genera sul dispositivo un JSON R4 in sola lettura (Patient Summary IPS/EPS) perché ospedali e IT cliniche vedano il formato. Non è pensata come funzione per pazienti, non è una cartella sanitaria nazionale e non importa né sincronizza con un ospedale.',
			},
			{
				question: 'Posso usarla per più persone?',
				answer:
					'Sì. I profili permettono a più persone — ad esempio una famiglia o un caregiver — di tenere i dati isolati sullo stesso dispositivo (gratis fino a 2; di più con Premium).',
			},
			{
				question: 'Su quali dispositivi funziona?',
				answer:
					'Pills è disponibile per Android e iOS. Database e allegati usano crittografia locale.',
			},
			{
				question: 'I miei dati sono al sicuro?',
				answer:
					'Sì. Su Android e iOS il database usa SQLCipher con chiave in Keychain/Keystore. I backup sono locali e cifrati con password.',
			},
			{
				question: 'Quali link pills:// usano i comandi vocali?',
				answer:
					'Pills apre l’app tramite deep link sicuri. Siri e Google Assistant li usano quando dici le frasi nella sezione Comandi vocali — nessuna configurazione manuale. Per un comando personalizzato (Comandi su iOS o routine Google Home), puoi usare questi URL:',
				links: [
					{ label: 'Quali farmaci assumere', url: 'pills://dose/upcoming' },
					{ label: 'Segna assunzione', url: 'pills://dose/taken' },
					{ label: 'Salta assunzione', url: 'pills://dose/skipped' },
					{ label: 'Apri promemoria', url: 'pills://reminders' },
				],
			},
		],
	},
	cta: {
		title: 'Inizia a curare le tue assunzioni oggi',
		description:
			'Scarica Pills e tieni a portata di mano calendario assunzioni, diario, ciclo e gravidanza — crittografati sul dispositivo.',
		availableOn: 'Scarica su',
		appStore: 'App Store',
		googlePlay: 'Google Play',
		pillsTv: 'Pills TV',
		pillsTvHint: 'Android TV · Fire TV',
		apkDirect: 'Scarica APK',
		trustLine: 'Crittografia end-to-end · I tuoi dati restano sul dispositivo',
		disclaimer:
			'Pills è uno strumento informativo. Non sostituisce il parere medico, farmaceutico né una diagnosi professionale.',
	},
	toast: {
		downloadTitle: 'Pills in arrivo',
		downloadBody: 'Stiamo preparando i link per il download. Molto presto potrai portare Pills con te.',
	},
	footer: {
		tagline:
			'I tuoi farmaci, il tuo ciclo e il tuo storico clinico — organizzati e crittografati sul tuo dispositivo.',
		product: 'Prodotto',
		legal: 'Legale',
		privacyPolicy: 'Informativa privacy',
		legalNotice: 'Note legali',
		contact: 'Contatto',
		rights: 'Tutti i diritti riservati.',
		disclaimer:
			'Pills è uno strumento informativo e di organizzazione personale. Per dubbi sulla salute, consulta un professionista.',
		creditsBefore: 'Sito sviluppato da ',
		creditsLink: 'serefor.com',
	},
};
