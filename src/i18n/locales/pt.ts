import type { UI } from '../types';

export const pt: UI = {
	meta: {
		title: 'Pills — Sua saúde, criptografada no bolso',
		description:
			'Lembretes de medicação, histórico clínico, diário com mapa corporal, ciclo e gravidez, sinais vitais com CGM e sono, avisos clínicos orientativos e IA offline opcional. Escaneamento em 6 países. Dados criptografados no dispositivo.',
		keywords:
			'Pills, medicamentos, lembrete de remédios, histórico clínico, diário de saúde, ciclo menstrual, gravidez, sinais vitais, IA offline, privacidade, criptografia, Android, iOS',
		copyright: '© Serefor · Pills 2026',
	},
	nav: {
		features: 'Funções',
		screenshots: 'Capturas',
		platforms: 'Plataformas',
		privacy: 'Privacidade',
		premium: 'Premium',
		faq: 'FAQ',
		download: 'Baixar',
		openMenu: 'Abrir menu',
		closeMenu: 'Fechar menu',
		language: 'Idioma',
	},
	hero: {
		badge: 'V2.0.0 · ANDROID · IOS',
		titleBefore: 'Sua medicação e sua saúde,',
		titleAccent: 'criptografadas no bolso',
		description:
			'Pills lembra cada dose, guarda seu histórico clínico, diário, ciclo e gravidez. CGM, sono, avisos clínicos orientativos e IA offline opcional — tudo criptografado no dispositivo.',
		ctaPrimary: 'Baixar Pills',
		ctaSecondary: 'Ver todas as funções',
	},
	stats: {
		items: [
			{ value: 'TV', label: 'Notificações e Pills TV' },
			{ value: '8', label: 'Idiomas da interface' },
			{ value: '6+', label: 'Constantes adicionáveis' },
			{ value: 'AES-256', label: 'Backups criptografados' },
		],
		ticker: [
			'GLICOSE CGM AUTO-SYNC',
			'SONO E WEARABLES',
			'OCR DE EXAMES',
			'IA OFFLINE OPCIONAL',
			'CONTROLE DA GRAVIDEZ',
			'AVISOS CLÍNICOS ORIENTATIVOS',
			'HÁBITOS E DIETA',
			'ALERGIAS',
			'ONCOLOGIA',
			'FHIR PADRÃO HOSPITALAR',
			'COMANDOS DE VOZ',
			'WIDGETS ANDROID',
			'PILLS TV',
			'BACKUPS .PILLSBAK',
			'CRIPTOGRAFIA SQLCIPHER',
			'CIMA / BDPM / AIFA / BfArM / BASG / SWISSMEDIC',
			'VADEMECUM MULTI-PAÍS',
			'MAPA CORPORAL + EVA',
		],
	},
	features: {
		eyebrow: 'Funções',
		title: 'Tudo o que você precisa para cuidar da saúde',
		description:
			'Medicação, histórico, oncologia, alergias, dieta, diário, ciclo, gravidez, sinais vitais, demo FHIR para hospitais e IA opcional no dispositivo — pensado para que as informações não saiam do seu celular.',
		items: [
			{
				icon: 'calendar',
				title: 'Calendário de doses',
				description:
					'Visão diária e semanal com pendentes, tomadas e omitidas. Marque pela notificação ou com um toque. Estoque da caixa: as unidades são descontadas ao marcar a tomada; o cartão mostra o que resta e os dias estimados, com reposição se restarem ≤ 3 dias.',
			},
			{
				icon: 'scan',
				title: 'Escaneamento multi-país',
				description:
					'Escaneie a embalagem em ES, FR, IT, DE, AT e CH (CIMA, BDPM, AIFA, BfArM, BASG, Swissmedic). Vademecum ATC incluído. Ao adicionar, editar ou escanear um medicamento, cruzam-se as alergias do perfil.',
			},
			{
				icon: 'clipboard',
				title: 'Histórico clínico',
				description:
					'Notas, consultas, exames com OCR e aliases aprendidos. Resumo narrativo opcional antes do PDF; linha do tempo unificada.',
			},
			{
				icon: 'oncology',
				title: 'Oncologia',
				description:
					'Diagnósticos com campos oncológicos, estágio I–IV e detalhe livre. Mudanças de status criam eventos no histórico e no PDF. Apenas informativo.',
			},
			{
				icon: 'leaf',
				title: 'Alergias e dieta',
				description:
					'Anote alergias, intolerâncias e preferências de dieta. Escaneie um produto para adicioná-lo e receber aviso em caso de alergia. Apenas informativo.',
			},
			{
				icon: 'heart',
				title: 'Sinais vitais e sono',
				description:
					'Pressão, glicose com auto-sync CGM, sono e FC em repouso (Health Connect), gráficos com linhas de referência e IMC, temperatura e SpO₂.',
			},
			{
				icon: 'droplet',
				title: 'Ciclo menstrual',
				description:
					'Calendário, fluxo diário, teste de gravidez e previsão mais confiável se o ciclo é estável. PDF dedicado grátis.',
			},
			{
				icon: 'baby',
				title: 'Controle da gravidez',
				description:
					'Hub por trimestres: medidas, diários, contrações e guia pré-natal. Relatório PDF dedicado grátis.',
			},
			{
				icon: 'body',
				title: 'Diário com mapa corporal',
				description:
					'Marque zonas, intensidade EVA 0–10 e orientação local CIE-10 (também pelve ↔ ciclo). Tudo offline no dispositivo.',
			},
			{
				icon: 'spark',
				title: 'IA offline opcional',
				description:
					'Baixe um modelo no dispositivo para dicas, perguntas para a consulta, posologia clara e chips do histórico. Sem chat livre. Só ao tocar; sem nuvem.',
			},
			{
				icon: 'alert',
				title: 'Avisos clínicos orientativos',
				description:
					'Banners educativos conforme perfil × medicação, sinais vitais ou exames (alergia, gravidez×AINE, hipertensão, diabetes, renal…). De maio a setembro, lembrete de protetor solar e aviso de sensibilidade ao sol se um medicamento escaneado for fotossensível. Não diagnosticam.',
			},
			{
				icon: 'fhir',
				title: 'Demo FHIR para hospitais',
				description:
					'FHIR é o padrão de troca clínica usado pelos hospitais. Demo local IPS/EPS (JSON R4 somente leitura) para que centros e TI clínica avaliem interoperabilidade. Não é uma função para pacientes nem um prontuário nacional.',
			},
			{
				icon: 'mic',
				title: 'Comandos de voz',
				description:
					'Pergunte quais remédios tomar ou marque uma dose com Siri ou Google Assistant.',
			},
			{
				icon: 'users',
				title: 'Multi-perfil',
				description:
					'Várias pessoas no mesmo dispositivo. Condições, alergias, hábitos e notas de dieta por perfil.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Complemento para Android TV / Fire TV / tablet via Wi‑Fi local, pareamento por código ou QR.',
			},
		],
	},
	showcases: {
		diary: {
			eyebrow: 'Diário de saúde',
			title: 'Mapa corporal com orientação por zona e intensidade',
			description:
				'Marque a zona da dor na silhueta, indique a intensidade (EVA 0–10) e receba orientação local com códigos CIE-10 indicativos — tudo calculado offline no dispositivo.',
			bullets: [
				'Silhueta frente / costas com zonas selecionáveis',
				'Alertas de informação, precaução ou urgência por zona',
				'Disponível em es, en, pt, fr e de',
				'100% offline, não é um diagnóstico médico',
			],
			mock: {
				zonesLabel: 'Zonas marcadas',
				zone: 'Pelve',
				alertTitle: 'Dor pélvica súbita intensa',
				alertBody:
					'Em pessoas com possibilidade de gravidez, dor unilateral intensa com tontura ou sangramento: procure emergência.',
				cieTitle: 'Dismenorreia / dor menstrual',
				cieDesc: 'Cólicas com a menstruação. Dor incapacitante nova: consulte um ginecologista.',
				evaLabel: 'Intensidade (EVA)',
			},
		},
		cycle: {
			eyebrow: 'Ciclo e gravidez',
			title: 'Ciclo, previsão estável e controle da gravidez',
			description:
				'Registre fluxo, sintomas e teste de gravidez. Se o ciclo é estável, a previsão usa sua média. Ative o hub de gravidez com guia por trimestres e PDF dedicado.',
			bullets: [
				'Teste de gravidez no registro diário (positivo → guia pré-natal)',
				'Previsão com a média do histórico quando o ciclo é estável',
				'PDF grátis do ciclo ou do acompanhamento da gravidez',
				'Orientativo: não substitui anticoncepção nem aconselhamento obstétrico',
			],
			mock: {
				phaseLabel: 'Fase atual',
				phase: 'Folicular / lútea',
				ovulation: 'Ovulação em 3 dias',
				nextPeriod: 'Próxima menstruação em 17 dias (ciclo estável)',
				button: 'Marcar fim da menstruação hoje',
			},
		},
	},
	screenshots: {
		eyebrow: 'Capturas',
		title: 'O app como você usa todo dia',
		description:
			'Medicação, histórico clínico, oncologia, alergias, dieta, diário, sinais vitais, ciclo, gravidez e demo FHIR para hospitais.',
		gallery: [
			{
				id: 'historial',
				title: 'Histórico clínico',
				caption: 'Linha do tempo com notas, consultas, exames e equipe médica.',
			},
			{
				id: 'parte-medica',
				title: 'Prontuário médico',
				caption: 'Perguntas ao médico, notas e acompanhamento de sintomas.',
			},
			{
				id: 'ciclo-informe',
				title: 'Relatório do ciclo menstrual',
				caption: 'PDF com duração média, timeline de fases e sintomas registrados.',
			},
			{
				id: 'calendario',
				title: 'Calendário de doses',
				caption: 'Visão diária com pendentes, tomadas, próxima dose e estoque da caixa.',
			},
			{
				id: 'parte-historial',
				title: 'Detalhe do histórico',
				caption: 'Visualização completa de cada entrada clínica.',
			},
			{
				id: 'constantes',
				title: 'Sinais vitais e sono',
				caption: 'Glicose CGM, sono de wearables, pressão, IMC, temperatura, FC e SpO₂.',
			},
			{
				id: 'ciclo-registro',
				title: 'Registro do ciclo',
				caption: 'Fluxo diário, sintomas, teste de gravidez e chips rápidos.',
			},
			{
				id: 'perfil',
				title: 'Perfil e ajustes',
				caption: 'Multi-perfil, hábitos, dieta, IA offline opcional e bloqueio biométrico.',
			},
			{
				id: 'familia',
				title: 'Antecedentes familiares',
				caption: 'Mapa familiar com condições anotadas por parentesco. Apenas informativo.',
			},
			{
				id: 'alergias',
				title: 'Alergias e intolerâncias',
				caption: 'Medicamentos, ambientais e alimentares anotadas no prontuário. Apenas informativo.',
			},
			{
				id: 'dieta',
				title: 'Dieta',
				caption:
					'Preferências e notas. Escaneie um produto para adicioná-lo e receber aviso em caso de alergia.',
			},
		],
	},
	voice: {
		eyebrow: 'Comandos de voz',
		title: 'Pergunte e marque doses sem tocar no celular',
		description: 'Compatível com Siri e Google Assistant. Os dados são lidos no dispositivo.',
		hint: 'Abra o Pills pelo menos uma vez, com medicamentos e doses de hoje no perfil ativo.',
		assistants: [
			{
				id: 'siri',
				name: 'Siri',
				platform: 'iPhone / iPad · iOS 16+',
				steps: [
					'Instale o Pills e abra uma vez.',
					'Ajustes → Siri e busca → Pills.',
					'Diga uma das frases abaixo.',
				],
				phrases: [
					'«Quais remédios devo tomar no Pills»',
					'«Marcar dose no Pills»',
					'«Pular dose no Pills»',
				],
			},
			{
				id: 'google',
				name: 'Google',
				platform: 'Android',
				steps: [
					'Instale o Pills e abra uma vez.',
					'Use o Google como assistente padrão.',
					'Diga «Ok Google» + uma das frases abaixo.',
				],
				phrases: [
					'«Quais remédios devo tomar no Pills»',
					'«Marcar dose no Pills»',
					'«Pular dose no Pills»',
				],
			}
		],
	},
	platforms: {
		eyebrow: 'Plataformas',
		title: 'Disponível onde você precisar',
		description:
			'A mesma experiência de lembrete de medicação, adaptada a cada dispositivo.',
		items: [
			{
				icon: 'phone',
				title: 'Android / iOS',
				description:
					'Banco de dados e anexos criptografados, widgets na tela inicial e comandos de voz.',
			},
			{
				icon: 'tv',
				title: 'Pills TV',
				description:
					'Complemento para Android TV, Fire TV ou tablet, sincronizado por Wi‑Fi local.',
			},
		],
	},
	privacy: {
		eyebrow: 'Privacidade',
		title: 'Seus dados de saúde não saem do celular',
		description:
			'Sem conta na nuvem obrigatória. No Android e iOS, o SQLCipher criptografa o banco; a chave fica no Keychain / Keystore.',
		points: [
			'Chave mestra no Keychain / Keystore com derivação HKDF-SHA256',
			'Anexos (PDFs, exames) criptografados no dispositivo',
			'IA offline opcional: o modelo é baixado e roda apenas no seu celular',
			'Demo FHIR local (padrão hospitalar IPS/EPS): não sincroniza com hospitais nem prontuários nacionais',
			'Bloqueio com PIN, padrão ou biometria',
			'Backups locais .pillsbak com PBKDF2 + AES-256-GCM',
			'Sem FCM nem analytics de sintomas por padrão',
		],
	},
	premium: {
		eyebrow: 'Pills Premium',
		title: 'Comece grátis, amplie quando precisar',
		description: 'Sem anúncios nem venda de dados. O Premium só libera mais capacidade.',
		recommended: 'Recomendado',
		free: {
			name: 'Grátis',
			price: '0 €',
			period: 'para sempre',
			cta: 'Baixar grátis',
			features: [
				'Até 2 perfis',
				'Até 5 medicamentos',
				'Histórico clínico 30 dias',
				'Até 5 consultas pontuais',
				'Até 3 laudos de laboratório',
				'PDF grátis de ciclo e gravidez',
			],
		},
		paid: {
			name: 'Premium',
			price: 'Assinatura',
			period: 'App Store / Google Play',
			cta: 'Experimentar Premium',
			features: [
				'Perfis e medicamentos ilimitados',
				'Histórico clínico completo',
				'Consultas e laudos ilimitados',
				'Exportação PDF de vitais e histórico completo',
				'Widget da programação de hoje',
			],
		},
	},
	faq: {
		eyebrow: 'Perguntas frequentes',
		title: 'Antes de começar',
		items: [
			{
				question: 'Preciso criar uma conta?',
				answer:
					'O Pills foi pensado para funcionar sem conta na nuvem. Seus dados ficam no dispositivo.',
			},
			{
				question: 'O Pills substitui meu médico?',
				answer:
					'Não. É uma ferramenta informativa para organizar e observar seus dados. Não substitui orientação médica, farmacêutica nem diagnóstico profissional.',
			},
			{
				question: 'O que são os avisos clínicos orientativos?',
				answer:
					'São banners educativos que cruzam seu perfil (alergias, condições, gravidez) com medicação, sinais vitais ou exames. Ao adicionar, editar ou escanear um medicamento, as alergias são verificadas. De maio a setembro há aviso de sol e fotossensibilidade. Incluem aviso legal e não diagnosticam nem substituem o critério profissional.',
			},
			{
				question: 'A IA offline é obrigatória?',
				answer:
					'Não. É opcional: você pode baixar um modelo no dispositivo para dicas, perguntas para a consulta, posologia clara ou chips do histórico. Não há chat livre. A inferência é local e só é usada quando você toca; sem modelo, o app funciona normalmente.',
			},
			{
				question: 'O que é a demo FHIR?',
				answer:
					'FHIR é o padrão internacional de troca de dados clínicos entre sistemas hospitalares. Esta demo gera no dispositivo um JSON R4 somente leitura (Patient Summary IPS/EPS) para que hospitais e TI clínica vejam o formato. Não é pensada como função para pacientes, não é um prontuário nacional e não importa nem sincroniza com um hospital.',
			},
			{
				question: 'Posso usar para várias pessoas?',
				answer:
					'Sim. Os perfis permitem que várias pessoas — por exemplo uma família ou um cuidador — mantenham os dados isolados no mesmo dispositivo (grátis até 2; mais com Premium).',
			},
			{
				question: 'Em quais dispositivos funciona?',
				answer:
					'O Pills está disponível para Android e iOS. Banco de dados e anexos usam criptografia local.',
			},
			{
				question: 'Meus dados estão seguros?',
				answer:
					'Sim. No Android e iOS o banco usa SQLCipher com chave no Keychain/Keystore. Os backups são locais e criptografados com senha.',
			},
			{
				question: 'Quais links pills:// os comandos de voz usam?',
				answer:
					'O Pills abre o app por deep links seguros. Siri e Google Assistant usam-nos quando você diz as frases na seção Comandos de voz — sem configuração manual. Para um atalho personalizado (Atalhos no iOS ou rotina no Google Home), use estas URLs:',
				links: [
					{ label: 'Quais remédios tomar', url: 'pills://dose/upcoming' },
					{ label: 'Marcar dose', url: 'pills://dose/taken' },
					{ label: 'Pular dose', url: 'pills://dose/skipped' },
					{ label: 'Abrir lembretes', url: 'pills://reminders' },
				],
			},
		],
	},
	cta: {
		title: 'Comece a cuidar da sua medicação hoje',
		description:
			'Baixe o Pills e tenha calendário de doses, diário, ciclo e gravidez sempre à mão — criptografados no dispositivo.',
		availableOn: 'Disponível no',
		appStore: 'App Store',
		googlePlay: 'Google Play',
		pillsTv: 'Pills TV',
		pillsTvHint: 'Android TV · Fire TV',
		apkDirect: 'Baixar APK',
		trustLine: 'Criptografia de ponta a ponta · Seus dados ficam no dispositivo',
		disclaimer:
			'Pills é uma ferramenta informativa. Não substitui orientação médica, farmacêutica nem diagnóstico profissional.',
	},
	toast: {
		downloadTitle: 'Pills chega em breve',
		downloadBody: 'Estamos preparando os links de download. Em breve você poderá levar o Pills com você.',
	},
	footer: {
		tagline:
			'Sua medicação, ciclo e histórico clínico — organizados e criptografados no seu próprio dispositivo.',
		product: 'Produto',
		legal: 'Legal',
		privacyPolicy: 'Política de privacidade',
		legalNotice: 'Aviso legal',
		contact: 'Contato',
		rights: 'Todos os direitos reservados.',
		disclaimer:
			'Pills é uma ferramenta informativa e de organização pessoal. Em caso de dúvida sobre a saúde, consulte um profissional.',
		creditsBefore: 'Site desenvolvido por ',
		creditsLink: 'serefor.com',
	},
};
