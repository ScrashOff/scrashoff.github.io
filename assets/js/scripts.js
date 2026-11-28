const meusProjetos = [
	{
		'name': 'Kaíru Leather Craft (2026)',
		'slug': 'kairu_leather_craft_2026',
		'image': 'assets/images/screencapture-kairu-leathercraft-2026-11-28.jpg',
		'description': 'Site editorial escuro e animado por rolagem para ateliê de couro e selaria artesanal. Bilíngue (PT/EN), com painel administrativo próprio, SEO e conteúdo 100% gerenciável.'
	},
	{
		'name': 'Iara Jardini - Portfólio Artístico (2026)',
		'slug': 'iara_jardini_2026',
		'image': 'assets/images/screencapture-iarajardini-2026-11-28.jpg',
		'description': 'Portfólio bilíngue (PT/EN) para artista do fogo, produtora e figurinista. Home de rolagem longa, blog, página de orçamento/booking e painel administrativo em português que controla todos os textos e imagens do site, com traduções por campo.'
	},
	{
		'name': 'Eterna Viajante - Passaporte Regional (2026)',
		'slug': 'eterna_viajante_2026',
		'image': 'assets/images/screencapture-eternaviajante-2026-11-28.jpg',
		'description': 'Site e loja virtual com home animada por rolagem, catálogo sincronizado de hora em hora com a YouDraw, personalização de arte, venda via WhatsApp com captura de leads e painel administrativo. Para o mesmo cliente também foi desenvolvido um app em React Native/Expo (App Viajantes) com API própria em PHP.'
	},
	{
		'name': 'CAZA - Sistema Clínico (2026)',
		'slug': 'caza_sistema_clinico_2026',
		'image': 'assets/images/screencapture-caza-sistema-clinico-2026-11-28.jpg',
		'description': 'ERP completo para clínica de quiropraxia: agenda por doutor e relatório de assiduidade, triagem/anamnese e evolução por sessão, cadastro de pacientes, contratos e planos de sessões, vendas parceladas, contas a pagar e a receber, cortesias e indicações, campanhas de marketing, multi-filial com grupos de permissão e chat interno da equipe.'
	},
	{
		'name': 'RevisaHub Contábil - Painel & Automações (2026)',
		'slug': 'revisahub_2026',
		'image': 'assets/images/screencapture-revisahub-painel-2026-11-28.jpg',
		'description': 'Painel interno e central de automações para escritório de contabilidade. Integra Acessórias, Digisac, Questor e HubCount via API e webhooks, com rotinas agendadas que rodam sem intervenção humana: conferência da folha de pagamento com IA (OpenAI) e geração automática de relatório em PDF, análise das conversas de atendimento para identificar risco de churn, malha fiscal, detecção de quebra de sequência de notas fiscais, verificação de IBS/CBS, faturamento diário, importação automática de notas DegustOne → Questor Zen, avisos de vencimento de contrato de experiência por fila de e-mail, NPS/CSAT via webhook e exportações em Excel. Arquitetura híbrida: o painel roda em nuvem e um worker roda na máquina do escritório para acessar o sistema contábil local. Também conta com um gateway MCP do Questor para uso com agentes de IA.'
	},
	{
		'name': 'Lumimedia (2026)',
		'slug': 'lumimedia_2026',
		'image': 'assets/images/screencapture-lumimedia-br-2026-05-26-10_39_10.png',
		'description': 'Painel de gestão para empresa de marketing em toldos e telas. O sistema conta com gerenciamento de contratos, telas, relatórios de visualizações, além de lembretes de pagamentos e vencimentos.'
	},
	{
		'name': 'RDL Planilha para Sistema (2026)',
		'slug': 'rdl_planilha_2026',
		'image': 'assets/images/screencapture-rdl-orlocreative-br-controle-balcao-2026-05-26-10_32_13.png',
		'description': 'O sistema existia em excel e foi migrado para uma aplicação web com painel administrativo para gerenciamento de balcões, matrizes globais, resultado final para precificação de blends, e venda de café.'
	},
	{
		'name': 'New Life Licitação App (2025)',
		'slug': 'new_life_2025',
		'image': 'assets/images/screencapture-licitacao-orlocreative-br-controle-agenda-2026-05-26-10_25_10.png',
		'description': 'Releitura completa do sistema de gerenciamento de licitações da empresa New Life. O sistema conta com painel administrativo para gerenciamento de licitações, propostas, arquivos, equipes e muito mais.'
	},
	{
		'name': 'Psicóloga Gabriela Mesquita (2025)',
		'slug': 'gabriela_mesquita_2025',
		'image': 'assets/images/screencapture-psigabrielamesquita-br-2026-05-26-10_27_10.png',
		'description': 'Site institucional para psicóloga, com foco em apresentar seus serviços, especialidades e como trabalha. Possui agendamento online via whatsapp.'
	},
	{
		'name': 'AdSafras (2025)',
		'slug': 'adsafras_2025',
		'image': 'assets/images/screencapture-adsafras-br-2026-05-26-10_21_18.png',
		'description': 'Site institucional com foco em alta conversão.'
	},
	{
		'name': 'Benguella & Bispo Landing Page (2024)',
		'slug': 'benguella_bispo_2024',
		'image': 'assets/images/screencapture-benguellaadv-br-lp-2024-2024-05-17-21_35_09.png',
		'description': 'Landing page customizada com foco em alta conversão.'
	},
	{
		'name': 'CDMF.com.br (2024)',
		'slug': 'cdmf_2024',
		'image': 'assets/images/screencapture-cdmf-br-2024-05-17-20_34_24.png',
		'description': 'Site totalmente customizado com painel administrativo próprio para gerenciamento de textos, posts, planos, banners, com área de membros gratuitos e pagos, painel interativo com indices financeiros importantes retirados da API websocket da investing.com, sistema de recomendação de carteiras, aulas e opiniões de especialistas no mercado financeiro. O sistema conta também com otimização com Redis para carregamento dos paineis interativos dentro do site.'
	},
	{
		'name': 'Clínicas Ajustar (2023~2026)',
		'slug': 'clinicas_ajustar_sistema',
		'image': 'assets/images/clinicasajustar-sistema.png',
		'description': 'Sistema de gerenciamento completo para uma clínica com tratamento em sessões. Conta com Integração com Conta Azul, Facebook Lead Ads, CRM próprio, visão geral de marketing, métricas essenciais para análise dos sócios e administrativo da empresa, sistema de agendamento, gerenciamento de contrato em sessões e sessões individuais e muito mais.'
	},
	{
		'name': 'Clínica Ajustar (2023)',
		'slug': 'clinica_ajustar_site',
		'image': 'assets/images/screencapture-clinicasajustar-br-2023-07-02-14_19_48.png',
		'description': 'Site institucional para a rede de Clínicas Ajustar.'
	},
	{
		'name': 'Termômetro Social V1 (oportaldeideais) (2023)',
		'slug': 'termometro_social_2023',
		'image': 'assets/images/screencapture-termometro-frontend-rc-candidate-vercel-app-2023-07-02-14_34_58.png',
		'description': 'Frontend em React com MaterialUI da primeira versão da ferramenta de termômetro social do https://oportal.app. Em parceria diretamente com Alyf Mendonça desenvolvedor responsável pelo time de tecnologia da ASUPERNOVA e Investidor Sardinha.'
	},
	{
		'name': 'OnBeef App (2023)',
		'slug': 'onbeef_2023',
		'image': 'assets/images/screencapture-onbeefapp-br-2023-07-02-14_06_43.png',
		'description': 'Site institucional da plataforma para açougues OnBeef App.'
	},
	{
		'name': 'Benguella Advocacia do Agronegócio (2023)',
		'slug': 'benguella_agro_2023',
		'image': 'assets/images/screencapture-benguellaadv-br-2023-07-02-14_07_36.png',
		'description': 'Site institucional do grupo de advogados Benguella.'
	},
	{
		'name': 'Cartório índio Artiaga (2022)',
		'slug': 'cartorio_indio_artiaga',
		'image': 'assets/images/screencapture-cartorioindioartiaga-br-2023-07-02-14_08_01.png',
		'description': 'Site institucional do 4° tabelionato de Notas de Goiânia.'
	},
	{
		'name': 'Taurus Elegância (2022)',
		'slug': 'taurus_elegancia_2022',
		'image': 'assets/images/screencapture-tauruselegancia-br-2023-07-02-14_07_18.png',
		'description': 'Plataforma e-commerce de desenvolvimento próprio, com painel administrativo para gerenciamento de pprodutos, categorias, focado na conversão de vendas e experiência do usuário.'
	},
	{
		'name': 'Sistema para Apostas Automáticas na Blaze (2022)',
		'slug': 'robo_blaze_2022',
		'image': 'assets/images/screencapture-seurobo-app-megablazebot-inicio-2023-07-02-14_06_19.png',
		'description': 'Plataforma de desenvolvimento próprio com foco na realização de entradas automáticas na Blaze nos Jogos Crash e Double, possui frontend em React e backend em NodeJS, com suporte de até 500 apostadores simultaneamente, este sistema é usado tanto para venda para clientes de nossos clientes no MeuBot.io quanto para entusiastas realizando testes na casa de apostas Blaze.'
	},
	{
		'name': 'MeuBot.io (2022)',
		'slug': 'meubot_io_2022',
		'image': 'assets/images/screencapture-app-meublazebot-br-2023-07-02-14_06_59.png',
		'description': 'Plataforma de desenvolvimento próprio com foco em ser uma ferramenta para pessoas que querem vender sala de sinais de múltiplas casas de apostas no Telegram, atualmente (07/2023) possui cerca de 500 robôs da Blaze + 600 das casa de apostas SmashUp/Brabet/EstrelaBet/1Win/20bet/PopLottery/PopBra/LuckSpinBet. Este sistema possui configuração do robô, mensagens personalizadas, configuração única de estratégias, configuração de stickers e gifs, painel administrativo para gerenciamento de usuários e pagamentos.'
	},
	{
		'name': 'Histórico Blaze (2022)',
		'slug': 'historico_blaze_2022',
		'image': 'assets/images/screencapture-historicoblaze-br-double-2023-07-02-14_09_29.png',
		'description': 'Plataforma de desenvolvimento próprio com foco em mostrar o Histórico dos jogos Double e Crash do site de apostas Blaze, com SEO conseguimos o 2°lugar de buscas no Google, atualmente possui cerca de 80 mil acessos mensais e anúncios da Clever Advertising, o site tem cerca de 100 cadastros por dia de forma orgânica, sem anúncios ou divulgação, com cerca de 60 usuários acessando simultaneamente.'
	},
	{
		'name': 'Converte.io (2022)',
		'slug': 'converte_io_2022',
		'image': 'assets/images/clore.com.br.png',
		'description': 'Plataforma de desenvolvimento próprio com foco de aumentar a retenção e conversão de VSLs, com um player de vídeos próprio que tinha várias funcionalidades personalizáveis pelos próprios usuários em cada um de seus VSL, como Smart Autoplay (inicio do vídeo automaticamente ao acessar), CTA (botões de CTA configurados pelo usuário), Thumbnails de saída e entrada, Resume play (para usuários que saiam e voltavam para o site, o vídeo estava no mesmo lugar), painel para cadastro, edição, visualização de relatórios de VSLs.'
	},
	{
		'name': 'Clorê (2021)',
		'slug': 'clore_2021',
		'image': 'assets/images/clore.com.br.png',
		'description': 'Plataforma e-commerce de desenvolvimento próprio, com painel administrativo para gerenciamento de pprodutos, categorias, focado na conversão de vendas e experiência do usuário.'
	},
	{
		'name': 'UNIPAN Distribuição (2021)',
		'slug': 'unipan_distribuicao_2021',
		'image': 'assets/images/unipandistribuicao.com.br.png',
		'description': 'Landing page institucional para fábrica de insumos para panificação.'
	},
	{
		'name': 'Edifica Construtora (2021)',
		'slug': 'edifica_construtora_2021',
		'image': 'assets/images/edificaec.com.br.png',
		'description': 'Landing page institucional para construtora Edifica.'
	},
	{
		'name': 'BBW Advogados (2020)',
		'slug': 'bbw_advogados_2020',
		'image': 'assets/images/bbwadvogados.com.br.png',
		'description': 'Landing page institucional para grupo de advogados. A página conta com um blog de desenvolvimento próprio para postagem de notícias e gerenciamento de conteúdo.'
	},
	{
		'name': 'TudoLog (2020)',
		'slug': 'tudolog_2020',
		'image': 'assets/images/flow.tudolog.com.br.png',
		'description': 'Landing page institucional exclusiva para transportadora. O site possui sistema de rastreio e foi utilizado a API interna para consultas no site.'
	},
	{
		'name': 'Beneditto Restaurante (2020)',
		'slug': 'beneditto_restaurante_2020',
		'image': 'assets/images/flow.beneditto.com.br.png',
		'description': 'Landing page institucional para restaurante, oferecendo um menu online disponível via QRCode nas mesas.'
	},
	{
		'name': 'SGNE - Sistema de gerenciamento de negócios especializado (2020)',
		'slug': 'sgne_2020',
		'image': 'assets/images/painel.domma.store.png',
		'description': 'Plataforma para gestão empresarial de desenvolvimento próprio, inclui cadastro de clientes, transportadoras, colaboradores, produtos com ou sem variações, controle de estoque completo, geração de código de barras, controle financeiro, integração com ecommerce, relatórios DRE e muito mais.'
	},
	{
		'name': 'DOMMA - Ecommerce (2020)',
		'slug': 'domma_ecommerce_2020',
		'image': 'assets/images/dommastore.com.br.png',
		'description': 'Plataforma e-commerce de desenvolvimento próprio que permite estilização, gerenciamento de categorias/produtos (descrição etc)/usuários, termos de pesquisa. Integrado com PayPal, PagSeguro, MercadoPago e Pagar.me'
	},
	{
		'name': 'Potatos Roleplay (2018-2020)',
		'slug': 'potatos_roleplay',
		'image': 'assets/images/followinsta.big.png',
		'youtube': 'https://www.youtube.com/embed/ppox7kbFa_o',
		'description': 'A primeira comunidade de Roleplay no GTA 5 na plataforma fiveM. Entrei no projeto como segundo programador com intuito de expandir a comunidade para um novo mod do GTA 5 (RAGE-MP). Durante 2018 fizemos um MVP do que seria o servidor dentro do RAGE-MP, alcançado cerca de 100 usuários+ online, e lives com mais de 10k de visualizações, comunidade no discord com cerca de 5k usuários. Em 2019 foi necessário reestrutura todo código, onde chegamos a bater 300 usuários simultaneamente online durante os últimos meses do ano de 2019 e o início de 2020, onde sai do projeto e toda empresa Potatos foi reestrutura a partir dai, com novos sócios e programadores.'
	},
	{
		'name': 'CurtidasTT (2019)',
		'slug': 'curtidas_tt_2019',
		'image': 'assets/images/curtidastt.big.png',
		'description': 'Plataforma de desenvolvimento próprio que permitia os usuários ganhassem curtidas em seus posts no twitter, e com painel administrativo para gerencimento de usuários, assinaturas, pagamentos e pacotes.'
	},
	{
		'name': 'FollowInsta (2017-2019)',
		'slug': 'followinsta_2017',
		'image': 'assets/images/followinsta.big.png',
		'description': 'Uma plataforma de desenvolvimento próprio que permitia que os usuários ganhassem seguidores no instagram. Inicialmente entrei em 2017 durante a segunda versão do site, e então cuidei do desenvolvimento da nova versão do site, aumentando o faturamento mensal de R$20.000,00 para R$80.000,00 (aumento de 300%). Foi desenvolvimento um novo frontend e backend, também com um painel exclusivo para gerenciamento das contas, resolução de problemas, assinaturas, pacotes e possui integração de pagamentos com o PagSeguro.'
	},
	{
		'name': 'Encurta me (2016)',
		'slug': 'encurta_me_2016',
		'image': 'assets/images/encurtame.big.png',
		'description': 'Uma plataforma de desenvolvimento próprio que permitia com que os usuários que encurtassem as suas urls no site ganhem dinheiro a cada 1000 acessos no link. O sistema possuia painel administrativo, painel do anunciante e painel do usuário, possuindo duas frentes diferentes, espaço para anunciar nas URLs encurtadas e o espaço para pessoas ganharem dinheiro encurtando os links na plataforma.'
	},
	{
		'name': 'Alcance Social (2016)',
		'slug': 'alcance_social_2016',
		'image': 'assets/images/alcancesocial.min.png',
		'description': 'Uma plataforma de desenvolvimento próprio, onde donos de páginas no facebook podiam lucrar com seus seguidores, impulsionando suas postagens e gerando lucro com seus curtidores, nesse projeto cuidei do design e desenvolvimento do backend.'
	},
	{
		'name': 'Legendado (2015)',
		'slug': 'legendado_2015',
		'image': 'assets/images/legendado.min.png',
		'description': 'Plataforma de desenvolvimento próprio que disponibilizava legenda para vários filmes, séries e documentários nacionais e internacionais. No projeto, cuidei do design e programação do backend, incluindo painel administrativo para as necessidades do site, como adição de filmes, legendas, moderação de comentários etc.'
	},
	{
		'name': 'Troia Games (2011)',
		'slug': 'troia_games_2011',
		'image': 'assets/images/troia-games.big.png',
		'description': 'Um site de venda de chaves para jogos online, na epóca trabalhei com mais um designer. Cuidei de todo desenvolvimento do backend e frontend e design.'
	}
];

const arquivosVirtuais = {
	'sobre_mim.json': {
		"nome": "Fellipe R. Orsini",
		"idade": 28,
		"cargo": "Desenvolvedor Full Stack Sênior",
		"localizacao": "Goiânia, Goiás, Brasil",
		"idiomas": ["Português (Nativo)", "Inglês (Avançado)"],
		"sobre": "Comecei a programar em 2008 movido pela curiosidade de saber como a internet funcionava. Ao longo de mais de 15 anos, acumulei vasta vivência desenvolvendo e otimizando sistemas de alta performance. Atuo em todo o ciclo do software, modelando bancos de dados escaláveis, arquitetando backends eficientes e entregando interfaces ricas e acessíveis. Minha filosofia é simples: focar na legibilidade do código e no valor gerado para o usuário final.",
		"principios": {
			"codigo": "Códigos limpos, modularizados, altamente reutilizáveis e fáceis de manter por qualquer time.",
			"usuario": "A usabilidade e o desempenho do produto final ditam o sucesso real do projeto.",
			"design": "Interface polida, limpa, objetiva e livre de distrações desnecessárias.",
			"responsividade": "Acessibilidade total e impecável, do menor smartphone ao monitor 4K."
		}
	},
	'habilidades.json': {
		"Linguagens & Frameworks": [
			{ "nome": "PHP", "anos": "10y+", "nivel": 95, "desc": "Micro-frameworks customizados, APIs REST robustas e otimização geral." },
			{ "nome": "JavaScript (ES6+)", "anos": "10y+", "nivel": 95, "desc": "Lógica pura assíncrona, manipulação avançada de DOM e integrações de alta performance." },
			{ "nome": "React", "anos": "4y+", "nivel": 85, "desc": "Criação de SPAs otimizadas." },
			{ "nome": "React Native", "anos": "4y+", "nivel": 85, "desc": "Criação de aplicativos híbridos fluidos para iOS e Android." },
			{ "nome": "Node.js", "anos": "6y+", "nivel": 90, "desc": "Servidores robustos, microsserviços, WebSockets (Socket.io) e automações em larga escala." },
			{ "nome": "C# (.NET)", "anos": "3y+", "nivel": 70, "desc": "Desenvolvimento corporativo e automações robustas." }
		],
		"Banco de Dados & Infraestrutura": [
			{ "nome": "MySQL", "anos": "10y+", "nivel": 90, "desc": "Modelagem relacional complexa, otimização de queries lentas and indexação precisa." },
			{ "nome": "Redis", "anos": "2y", "nivel": 80, "desc": "Cache de alta velocidade, filas distribuídas e redução de carga em bancos relacionais." },
			{ "nome": "Apache Kafka", "anos": "2y", "nivel": 75, "desc": "Arquiteturas orientadas a eventos e processamento de dados em tempo real." },
			{ "nome": "Servidores & DevOps", "anos": "6y+", "nivel": 80, "desc": "Configuração de servidores Ubuntu/CentOS/Windows, proxies Nginx/Apache e segurança básica." }
		]
	},
	'contato.json': {
		"email": "fellipeorsini@gmail.com",
		"telefone": "+55 (62) 99612-3849",
		"whatsapp": "https://api.whatsapp.com/send?phone=5562996123849",
		"github": "https://github.com/ScrashOff",
		"disponibilidade": "Disponível para projetos freelance e propostas CLT/PJ de impacto.",
		"status": "Codificando soluções elegantes diariamente."
	}
};

meusProjetos.forEach(proj => {
	arquivosVirtuais[`projetos/${proj.slug}.json`] = {
		"nome": proj.name,
		"slug": proj.slug,
		"descricao": proj.description,
		"midia": proj.youtube ? { "tipo": "youtube", "url": proj.youtube } : { "tipo": "imagem", "url": proj.image },
		"github": "https://github.com/ScrashOff",
		"status": "Projeto Concluído com Sucesso"
	};
});

let openTabs = ['sobre_mim.json'];
let activeTab = 'sobre_mim.json';
let bootFinished = false;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function runSystemBoot() {
	const logContainer = document.getElementById('boot-log');
	const progressBar = document.getElementById('progress-bar');
	
	const bootLogs = [
		{ text: 'Iniciando portfólio de Fellipe Orsini...', type: 'info', delay: 100 },
		{ text: 'Carregando dados do perfil... OK.', type: 'ok', delay: 120 },
		{ text: 'Buscando histórico de desenvolvimento... OK.', type: 'ok', delay: 120 },
		{ text: 'Mapeando habilidades e especialidades... OK.', type: 'ok', delay: 100 },
		{ text: 'Montando o catálogo de projetos...', type: 'info', delay: 100 },
		{ text: 'Conectando à base de dados de projetos (33 itens carregados)... OK.', type: 'ok', delay: 180 },
		{ text: 'Aplicando design minimalista e layout responsivo... OK.', type: 'ok', delay: 100 },
		{ text: 'Tudo pronto! Carregando painel de controle...', type: 'ok', delay: 150 }
	];

	let currentProgress = 0;
	progressBar.style.width = '0%';

	for (let i = 0; i < bootLogs.length; i++) {
		if (bootFinished) return;

		const log = bootLogs[i];
		await sleep(log.delay);
		
		const line = document.createElement('div');
		line.className = `boot-line ${log.type}`;
		line.textContent = `[SISTEMA] ${log.text}`;
		logContainer.appendChild(line);
		logContainer.scrollTop = logContainer.scrollHeight;

		currentProgress = Math.floor(((i + 1) / bootLogs.length) * 100);
		progressBar.style.width = `${currentProgress}%`;
	}

	await sleep(200);
	finishBootSequence();
}

function finishBootSequence() {
	if (bootFinished) return;
	bootFinished = true;

	const bootScreen = document.getElementById('boot-screen');
	const ideContainer = document.getElementById('ide-container');

	bootScreen.classList.add('fade-out');
	ideContainer.classList.remove('hidden');

	renderExplorerTree();
	updateTabsDOM();
	openFile(activeTab);
}

function escapeHTML(str) {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

function highlightJSON(obj) {
	let json = JSON.stringify(obj, null, 2);
	json = escapeHTML(json);
	
	return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g, function (match) {
		let cls = 'syn-num';
		if (/^"/.test(match)) {
			if (/:$/.test(match)) {
				cls = 'syn-key';
			} else {
				cls = 'syn-string';
			}
		} else if (/true|false/.test(match)) {
			cls = 'syn-bool';
		} else if (/null/.test(match)) {
			cls = 'syn-null';
		}
		
		if (cls === 'syn-key') {
			return `<span class="${cls}">${match.replace(/:$/, '')}</span>:`;
		}
		return `<span class="${cls}">${match}</span>`;
	});
}

function renderExplorerTree() {
	const projListContainer = document.getElementById('projects-tree-list');
	let html = '';
	
	meusProjetos.forEach(proj => {
		const fileName = `projetos/${proj.slug}.json`;
		const activeClass = activeTab === fileName ? 'active' : '';
		html += `
			<div class="tree-node file ${activeClass}" data-file="${fileName}">
				<span class="file-title"><i class="far fa-file-code" style="color: #4fc1ff;"></i> ${proj.slug}.json</span>
			</div>
		`;
	});
	
	projListContainer.innerHTML = html;
	bindFileClicks();
}

function openFile(fileName) {
	if (!arquivosVirtuais[fileName]) return;
	
	activeTab = fileName;
	if (!openTabs.includes(fileName)) {
		openTabs.push(fileName);
	}
	
	document.querySelectorAll('.tree-node.file').forEach(el => {
		if (el.getAttribute('data-file') === fileName) {
			el.classList.add('active');
		} else {
			el.classList.remove('active');
		}
	});

	updateTabsDOM();
	renderCodePane(fileName);
	renderPreviewPane(fileName);
}

function updateTabsDOM() {
	const tabsBar = document.getElementById('tabs-bar');
	let html = '';
	
	openTabs.forEach(tab => {
		const activeClass = tab === activeTab ? 'active' : '';
		const displayName = tab.includes('/') ? tab.split('/')[1] : tab;
		const icon = tab.includes('projetos/') 
			? '<i class="far fa-file-code" style="color: #4fc1ff;"></i>' 
			: '<i class="fab fa-js-square" style="color: #f7df1e;"></i>';
			
		html += `
			<div class="editor-tab ${activeClass}" data-file="${tab}">
				${icon}
				<span>${displayName}</span>
				<span class="tab-close" data-close="${tab}">&times;</span>
			</div>
		`;
	});
	
	tabsBar.innerHTML = html;
	bindTabActions();
}

function bindTabActions() {
	document.querySelectorAll('.editor-tab').forEach(tabEl => {
		tabEl.addEventListener('click', (e) => {
			if (e.target.classList.contains('tab-close')) return;
			const file = tabEl.getAttribute('data-file');
			openFile(file);
		});
	});

	document.querySelectorAll('.tab-close').forEach(closeEl => {
		closeEl.addEventListener('click', (e) => {
			e.stopPropagation();
			const fileToClose = closeEl.getAttribute('data-close');
			closeTab(fileToClose);
		});
	});
}

function closeTab(fileName) {
	openTabs = openTabs.filter(tab => tab !== fileName);
	
	if (openTabs.length === 0) {
		openTabs = ['sobre_mim.json'];
		openFile('sobre_mim.json');
	} else if (activeTab === fileName) {
		openFile(openTabs[openTabs.length - 1]);
	} else {
		updateTabsDOM();
	}
}

function renderCodePane(fileName) {
	const codeElement = document.getElementById('code-content');
	const linesElement = document.getElementById('line-numbers');
	const fileData = arquivosVirtuais[fileName];
	
	const highlighted = highlightJSON(fileData);
	codeElement.innerHTML = highlighted;

	const linesCount = highlighted.split('\n').length;
	let linesHTML = '';
	for (let i = 1; i <= linesCount; i++) {
		linesHTML += `<div>${i}</div>`;
	}
	linesElement.innerHTML = linesHTML;

	updateEditorLineCol(1, 1);
}

function updateEditorLineCol(line, col) {
	document.getElementById('editor-position').textContent = `Ln ${line}, Col ${col}`;
}

function bindFileClicks() {
	document.querySelectorAll('.tree-node.file').forEach(el => {
		el.replaceWith(el.cloneNode(true));
	});

	document.querySelectorAll('.tree-node.file').forEach(el => {
		el.addEventListener('click', () => {
			const file = el.getAttribute('data-file');
			openFile(file);
			
			if (window.innerWidth <= 820) {
				document.getElementById('ide-container').classList.remove('sidebar-open');
			}
		});
	});
}

document.querySelectorAll('.tree-node.folder > .folder-title').forEach(folderEl => {
	folderEl.addEventListener('click', () => {
		const parent = folderEl.parentElement;
		parent.classList.toggle('collapsed');
		parent.classList.toggle('expanded');
		
		const icon = folderEl.querySelector('.toggle-icon');
		const folderIcon = folderEl.querySelector('.fa-folder, .fa-folder-open');
		
		if (parent.classList.contains('collapsed')) {
			if (folderIcon) {
				folderIcon.className = 'far fa-folder';
			}
		} else {
			if (folderIcon) {
				folderIcon.className = 'far fa-folder-open';
			}
		}
	});
});

function renderPreviewPane(fileName) {
	const previewContainer = document.getElementById('preview-content');
	const data = arquivosVirtuais[fileName];
	
	if (fileName === 'sobre_mim.json') {
		previewContainer.innerHTML = `
			<div class="profile-preview">
				<div class="profile-card">
					<div class="profile-header">
						<img src="me.jpg" class="profile-avatar" alt="Fellipe Orsini" onerror="this.src='assets/images/usuario.png'">
						<div class="profile-title-group">
							<h1>${data.nome}</h1>
							<h2>${data.cargo}</h2>
						</div>
					</div>
					<ul class="profile-meta-list">
						<li><i class="fas fa-map-marker-alt"></i> <a href="https://www.google.nl/maps/@-16.6956997,-49.3743073,12z" target="_blank">${data.localizacao}</a></li>
						<li><i class="fas fa-comments"></i> <span>Português (nativo) e Inglês (avançado)</span></li>
					</ul>
					<div class="profile-bio">
						<p>${data.sobre}</p>
						<br>
						<p><strong>Princípios de Desenvolvimento:</strong></p>
						<p>🛠️ <strong>Código:</strong> ${data.principios.codigo}</p>
						<p>👥 <strong>Experiência:</strong> ${data.principios.usuario}</p>
						<p>🎨 <strong>Design:</strong> ${data.principios.design}</p>
						<p>📱 <strong>Responsividade:</strong> ${data.principios.responsividade}</p>
					</div>
					<div class="profile-social-actions">
						<a href="${arquivosVirtuais['contato.json'].whatsapp}" target="_blank" class="btn-social whatsapp">
							<i class="fab fa-whatsapp"></i> Conversar no WhatsApp
						</a>
						<a href="${arquivosVirtuais['contato.json'].github}" target="_blank" class="btn-social github">
							<i class="fab fa-github"></i> GitHub
						</a>
					</div>
				</div>
			</div>
		`;
	} else if (fileName === 'habilidades.json') {
		let sectionsHtml = '';
		for (const sectionTitle in data) {
			const skills = data[sectionTitle];
			let skillsCardsHtml = '';
			
			skills.forEach(skill => {
				skillsCardsHtml += `
					<div class="skill-card">
						<div class="skill-card-header">
							<span class="skill-name">${skill.nome}</span>
							<span class="skill-years">${skill.anos}</span>
						</div>
						<div class="skill-meter">
							<div class="skill-progress" data-level="${skill.nivel}"></div>
						</div>
						<p class="skill-desc">${skill.desc}</p>
					</div>
				`;
			});
			
			sectionsHtml += `
				<div style="margin-bottom: 35px;">
					<h1 style="border-bottom:1px solid var(--border-color); padding-bottom: 10px; margin-bottom: 20px;">${sectionTitle}</h1>
					<div class="skills-grid">${skillsCardsHtml}</div>
				</div>
			`;
		}
		
		previewContainer.innerHTML = `
			<div class="skills-preview">
				${sectionsHtml}
			</div>
		`;

		setTimeout(() => {
			document.querySelectorAll('.skill-progress').forEach(bar => {
				const lvl = bar.getAttribute('data-level');
				bar.style.width = `${lvl}%`;
			});
		}, 100);

	} else if (fileName === 'contato.json') {
		previewContainer.innerHTML = `
			<div class="contact-preview">
				<div class="contact-card">
					<h1>Vamos conversar?</h1>
					<p>${data.disponibilidade}</p>
					<div class="contact-options">
						<a href="${data.whatsapp}" target="_blank" class="contact-row-btn">
							<div class="contact-icon-wrapper">
								<i class="fab fa-whatsapp"></i>
							</div>
							<div class="contact-row-details">
								<span class="contact-row-label">WhatsApp (Chat Direto)</span>
								<span class="contact-row-value">${data.telefone}</span>
							</div>
						</a>
						<a href="mailto:${data.email}" class="contact-row-btn">
							<div class="contact-icon-wrapper">
								<i class="far fa-envelope"></i>
							</div>
							<div class="contact-row-details">
								<span class="contact-row-label">E-mail Comercial</span>
								<span class="contact-row-value">${data.email}</span>
							</div>
						</a>
						<a href="${data.github}" target="_blank" class="contact-row-btn">
							<div class="contact-icon-wrapper">
								<i class="fab fa-github"></i>
							</div>
							<div class="contact-row-details">
								<span class="contact-row-label">Repositório de Códigos</span>
								<span class="contact-row-value">github.com/ScrashOff</span>
							</div>
						</a>
					</div>
					<div style="margin-top: 30px; padding-top: 20px; border-top:1px solid var(--border-color); text-align:center; font-size:12px; color:var(--text-muted);">
						<i class="fas fa-circle" style="color: #25d366; font-size: 8px; margin-right: 6px;"></i> ${data.status}
					</div>
				</div>
			</div>
		`;
	} else if (fileName.includes('projetos/')) {
		const projectSlug = fileName.split('/')[1].replace('.json', '');
		const proj = meusProjetos.find(p => p.slug === projectSlug);
		
		if (proj) {
			const mediaContent = proj.youtube 
				? `<iframe class="project-detail-video" src="${proj.youtube}" allowfullscreen></iframe>`
				: `<img class="project-detail-img" src="${proj.image}" alt="${proj.name}" id="trigger-zoom">`;
				
			previewContainer.innerHTML = `
				<div class="project-detail-view">
					<div class="project-detail-card">
						<div class="project-detail-media">
							${mediaContent}
						</div>
						<div class="project-detail-content">
							<h1 class="project-detail-title">${proj.name}</h1>
							<p class="project-detail-desc">${proj.description}</p>
							<div class="project-tech-tags">
								<span class="tech-tag">Full Stack Development</span>
								<span class="tech-tag">Custom UI</span>
								<span class="tech-tag">Optimized Core</span>
							</div>
						</div>
					</div>
				</div>
			`;

			const zoomImg = document.getElementById('trigger-zoom');
			if (zoomImg) {
				zoomImg.addEventListener('click', () => {
					showImageModal(proj.image);
				});
			}
		}
	}
}

function showImageModal(src) {
	const modal = document.getElementById('custom-modal');
	const modalImg = document.getElementById('modal-img');
	modal.classList.add('show');
	modalImg.src = src;
}

function hideImageModal() {
	const modal = document.getElementById('custom-modal');
	modal.classList.remove('show');
}

document.querySelector('.close-modal').addEventListener('click', hideImageModal);
document.getElementById('custom-modal').addEventListener('click', (e) => {
	if (e.target.id === 'custom-modal') hideImageModal();
});

document.querySelectorAll('.activity-btn').forEach(btn => {
	btn.addEventListener('click', () => {
		const targetPanel = btn.getAttribute('data-panel');
		if (!targetPanel) return;

		const container = document.getElementById('ide-container');
		
		document.querySelectorAll('.activity-btn').forEach(b => b.classList.remove('active'));
		btn.classList.add('active');

		document.querySelectorAll('.sidebar-panel').forEach(p => p.classList.remove('active'));
		const selectedPanel = document.getElementById(`panel-${targetPanel}`);
		
		if (selectedPanel) {
			selectedPanel.classList.add('active');
			container.classList.add('sidebar-open');
		}
	});
});

const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

searchInput.addEventListener('input', () => {
	const query = searchInput.value.trim().toLowerCase();
	
	if (query.length === 0) {
		searchResults.innerHTML = '<div class="search-empty">Digite algo para pesquisar na base de dados de projetos...</div>';
		return;
	}

	const matches = meusProjetos.filter(proj => 
		proj.name.toLowerCase().includes(query) || 
		proj.description.toLowerCase().includes(query)
	);

	if (matches.length === 0) {
		searchResults.innerHTML = '<div class="search-empty">Nenhum resultado encontrado para a busca.</div>';
		return;
	}

	let html = '';
	matches.forEach(proj => {
		html += `
			<div class="search-item" data-file="projetos/${proj.slug}.json">
				<div class="search-item-title">${proj.name}</div>
				<div class="search-item-desc">${proj.description}</div>
			</div>
		`;
	});
	
	searchResults.innerHTML = html;
	bindSearchItemClicks();
});

function bindSearchItemClicks() {
	document.querySelectorAll('.search-item').forEach(item => {
		item.addEventListener('click', () => {
			const file = item.getAttribute('data-file');
			openFile(file);
			
			document.querySelectorAll('.activity-btn').forEach(b => b.classList.remove('active'));
			document.querySelector('[data-panel="explorer"]').classList.add('active');
			document.querySelectorAll('.sidebar-panel').forEach(p => p.classList.remove('active'));
			document.getElementById('panel-explorer').classList.add('active');
		});
	});
}

const togglePreviewBtn = document.getElementById('toggle-preview-btn');
const toggleCodeBtn = document.getElementById('toggle-code-btn');
const container = document.getElementById('ide-container');

togglePreviewBtn.addEventListener('click', () => {
	togglePreviewBtn.classList.add('active');
	toggleCodeBtn.classList.remove('active');
	container.classList.remove('show-code');
});

toggleCodeBtn.addEventListener('click', () => {
	toggleCodeBtn.classList.add('active');
	togglePreviewBtn.classList.remove('active');
	container.classList.add('show-code');
});

document.getElementById('skip-boot-btn').addEventListener('click', finishBootSequence);
window.addEventListener('keydown', (e) => {
	if (e.key === 'Escape' && !bootFinished) {
		finishBootSequence();
	}
});

window.addEventListener('DOMContentLoaded', () => {
	runSystemBoot();
});