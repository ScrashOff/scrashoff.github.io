const sobre = arquivosVirtuais['sobre_mim.json'];
const habilidades = arquivosVirtuais['habilidades.json'];
const contato = arquivosVirtuais['contato.json'];

const tela = document.getElementById('tela');
const tituloJanela = document.getElementById('titulo-janela');
const btnVoltar = document.getElementById('btn-voltar');

const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const temTeclado = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const banner = ` ██████  ██████  ███████ ██ ███    ██ ██
██    ██ ██   ██ ██      ██ ████   ██ ██
██    ██ ██████  ███████ ██ ██ ██  ██ ██
██    ██ ██   ██      ██ ██ ██  ██ ██ ██
 ██████  ██   ██ ███████ ██ ██   ████ ██`;

const opcoesMenu = [
	{ rota: 'projetos', nome: 'Projetos', info: 'uma seleção' },
	{ rota: 'sobre', nome: 'Sobre mim', info: 'quem sou' },
	{ rota: 'habilidades', nome: 'Habilidades', info: 'tecnologias' },
	{ rota: 'contato', nome: 'Contato', info: 'WhatsApp, e-mail' }
];

const projetos = meusProjetos.map((proj, i) => {
	const partes = proj.name.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
	return {
		...proj,
		numero: i + 1,
		titulo: partes ? partes[1] : proj.name,
		ano: partes ? partes[2] : ''
	};
});

let rotaAnterior = null;
let renderAtual = 0;
let filtroProjetos = '';
let rolagemProjetos = 0;
let numeroDigitado = '';
let timerNumero = null;

const esperar = ms => new Promise(resolve => setTimeout(resolve, ms));

function escapeHTML(texto) {
	const mapa = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
	return String(texto).replace(/[&<>"']/g, c => mapa[c]);
}

function doisDigitos(n) {
	return String(n).padStart(2, '0');
}

function lerRota() {
	const [nome = 'menu', slug = '', extra = ''] = location.hash.replace(/^#\/?/, '').split('/');
	return { nome: nome || 'menu', slug, extra };
}

function rotaPai(rota) {
	if (rota.nome === 'projetos' && rota.slug && rota.extra) return `projetos/${rota.slug}`;
	if (rota.nome === 'projetos' && rota.slug) return 'projetos';
	if (rota.nome === 'menu') return null;
	return 'menu';
}

function voltar() {
	const pai = rotaPai(lerRota());
	if (pai === null) return;

	if (rotaAnterior === `#/${pai}`) {
		history.back();
	} else {
		location.replace(`#/${pai}`);
	}
}

function linhaEntrada(pergunta, dicaToque, dicaTeclado) {
	return `
		<p class="entrada">
			${pergunta}
			<span class="suave dica-toque">(${dicaToque})</span>
			<span class="suave dica-teclado">(${dicaTeclado})</span>
			<span class="resposta"></span><span class="cursor"></span>
		</p>`;
}

function itemOpcao({ href, numero, rotulo, nome, info, resumo, externo }) {
	const alvo = externo ? ' target="_blank" rel="noopener"' : '';
	return `
		<li>
			<a href="${href}" data-num="${numero}"${alvo}>
				<span class="num">${rotulo || numero})</span>
				<span class="corpo">
					<span class="nome">${nome}</span>
					${resumo ? `<span class="resumo">${resumo}</span>` : ''}
				</span>
				${info ? `<span class="info">${info}</span>` : ''}
			</a>
		</li>`;
}

function telaMenu() {
	const itens = opcoesMenu.map((opcao, i) => itemOpcao({
		href: `#/${opcao.rota}`,
		numero: i + 1,
		nome: opcao.nome,
		info: opcao.info
	})).join('');

	return {
		caminho: '~',
		comando: './portfolio.sh',
		titulo: 'Fellipe Orsini · Desenvolvedor Full Stack',
		html: `
			<pre class="banner" aria-hidden="true">${banner}</pre>
			<div>
				<h1 tabindex="-1">${escapeHTML(sobre.nome)}</h1>
				<p class="suave">${escapeHTML(sobre.cargo)} · ${escapeHTML(sobre.localizacao)}</p>
				<p>Programando desde 2008. Sites, sistemas e automações sob medida.</p>
			</div>
			<div>
				<p class="suave">Escolha uma opção:</p>
				<ol class="opcoes">${itens}</ol>
			</div>
			${linhaEntrada('#?', 'toque numa opção', 'digite 1-4 ou use ↑ ↓')}`
	};
}

function telaProjetos() {
	if (!rotaAnterior || !rotaAnterior.startsWith('#/projetos/')) filtroProjetos = '';

	const itens = projetos.map(proj => itemOpcao({
		href: `#/projetos/${proj.slug}`,
		numero: proj.numero,
		rotulo: doisDigitos(proj.numero),
		nome: escapeHTML(proj.titulo),
		info: escapeHTML(proj.ano),
		resumo: escapeHTML(proj.description)
	})).join('');

	return {
		caminho: '~',
		comando: 'ls projetos/',
		titulo: 'Projetos · Fellipe Orsini',
		html: `
			<div>
				<h1 tabindex="-1" class="oculto">Projetos</h1>
				<p class="suave" id="total-projetos">total ${projetos.length}</p>
				<p class="suave"># outros projetos estão sob NDA e não aparecem aqui</p>
				<label class="filtro">
					<span class="destaque">grep -i</span>
					<input type="search" id="filtro" autocomplete="off" spellcheck="false" aria-label="Filtrar projetos por nome ou descrição"
						placeholder="${temTeclado ? 'filtrar (tecla /)' : 'toque para filtrar'}" value="${escapeHTML(filtroProjetos)}">
				</label>
			</div>
			<ol class="opcoes lista" id="lista-projetos">${itens}</ol>
			<p class="suave" id="sem-resultado" hidden></p>
			${linhaEntrada('#?', 'toque num projeto', 'digite o número ou use ↑ ↓')}`,
		depois: prepararFiltro
	};
}

function prepararFiltro() {
	const campo = document.getElementById('filtro');
	campo.addEventListener('input', () => {
		filtroProjetos = campo.value;
		aplicarFiltro();
	});
	aplicarFiltro();
}

function aplicarFiltro() {
	const termo = filtroProjetos.trim().toLowerCase();
	const itens = document.querySelectorAll('#lista-projetos li');
	let visiveis = 0;

	itens.forEach((li, i) => {
		const proj = projetos[i];
		const bate = !termo || `${proj.name} ${proj.description}`.toLowerCase().includes(termo);
		li.hidden = !bate;
		if (bate) visiveis++;
	});

	document.getElementById('total-projetos').textContent = termo ? `${visiveis} de ${projetos.length}` : `total ${projetos.length}`;
	const aviso = document.getElementById('sem-resultado');
	aviso.hidden = visiveis > 0;
	aviso.textContent = `grep: nenhum projeto com "${filtroProjetos.trim()}"`;
}

function midiaProjeto(proj) {
	if (proj.youtube) {
		return `<div class="video"><iframe src="${proj.youtube}" title="Vídeo do projeto ${escapeHTML(proj.titulo)}" loading="lazy" allowfullscreen></iframe></div>`;
	}

	return `
		<a class="print" href="#/projetos/${proj.slug}/pagina">
			<img src="${proj.image}" alt="Print do projeto ${escapeHTML(proj.titulo)}" loading="lazy">
			<span class="print-acao">ver página inteira ↗</span>
		</a>`;
}

function telaProjeto(rota) {
	const indice = projetos.findIndex(p => p.slug === rota.slug);
	if (indice === -1) return null;

	const proj = projetos[indice];
	const anterior = projetos[indice - 1];
	const proximo = projetos[indice + 1];

	const linkAnterior = anterior
		? `<a href="#/projetos/${anterior.slug}" id="link-anterior">‹ anterior</a>`
		: '<span aria-disabled="true">‹ anterior</span>';
	const linkProximo = proximo
		? `<a href="#/projetos/${proximo.slug}" id="link-proximo">próximo ›</a>`
		: '<span aria-disabled="true">próximo ›</span>';

	return {
		caminho: '~/projetos',
		comando: `cat ${proj.slug}.txt`,
		titulo: `${proj.titulo} · Fellipe Orsini`,
		html: `
			<div>
				<p class="regua" aria-hidden="true"></p>
				<h1 tabindex="-1" class="destaque">${escapeHTML(proj.titulo)}</h1>
				<p class="suave">${escapeHTML(proj.ano)} · projeto ${doisDigitos(proj.numero)} de ${projetos.length}</p>
				<p class="regua" aria-hidden="true"></p>
			</div>
			${midiaProjeto(proj)}
			<p class="descricao">${escapeHTML(proj.description)}</p>
			<nav class="vizinhos" aria-label="Outros projetos">${linkAnterior}${linkProximo}</nav>
			${linhaEntrada('$', 'toque em anterior ou próximo', '← → trocam de projeto')}`
	};
}

function telaPagina(rota) {
	const proj = projetos.find(p => p.slug === rota.slug);
	if (!proj || proj.youtube) return null;

	const arquivo = proj.image.split('/').pop();

	return {
		caminho: '~/projetos',
		comando: `open ${arquivo}`,
		titulo: `${proj.titulo} (página inteira) · Fellipe Orsini`,
		html: `
			<div>
				<h1 tabindex="-1" class="destaque">${escapeHTML(proj.titulo)}</h1>
				<p class="suave">página inteira · role para ver tudo</p>
			</div>
			<img class="pagina-inteira" src="${proj.image}" alt="Página inteira do projeto ${escapeHTML(proj.titulo)}">
			${linhaEntrada('$', 'toque em Voltar para sair', 'esc para sair')}`
	};
}

function telaSobre() {
	const principios = Object.entries(sobre.principios).map(([chave, texto]) => `
		<li><span class="destaque">${escapeHTML(chave)}</span> ${escapeHTML(texto)}</li>`).join('');

	return {
		caminho: '~',
		comando: 'cat sobre_mim.txt',
		titulo: 'Sobre mim · Fellipe Orsini',
		html: `
			<h1 tabindex="-1" class="oculto">Sobre mim</h1>
			<dl class="campos">
				<dt>nome</dt><dd>${escapeHTML(sobre.nome)}</dd>
				<dt>cargo</dt><dd>${escapeHTML(sobre.cargo)}</dd>
				<dt>local</dt><dd>${escapeHTML(sobre.localizacao)}</dd>
				<dt>idiomas</dt><dd>${sobre.idiomas.map(escapeHTML).join(', ')}</dd>
			</dl>
			<p>${escapeHTML(sobre.sobre)}</p>
			<div>
				<h2># princípios</h2>
				<ul class="principios">${principios}</ul>
			</div>
			${linhaEntrada('$', 'toque em Voltar', 'esc para voltar')}`
	};
}

function barraNivel(nivel) {
	const cheios = Math.round(nivel / 5);
	return `<span class="destaque">${'█'.repeat(cheios)}</span><span class="vazio">${'░'.repeat(20 - cheios)}</span> ${nivel}%`;
}

function telaHabilidades() {
	const grupos = Object.entries(habilidades).map(([grupo, itens]) => `
		<div>
			<h2># ${escapeHTML(grupo)}</h2>
			<ul class="habilidades">
				${itens.map(h => `
					<li>
						<p class="habilidade-topo"><span>${escapeHTML(h.nome)}</span><span class="suave">${escapeHTML(h.anos)}</span></p>
						<p class="barra" aria-label="Nível ${h.nivel}%">${barraNivel(h.nivel)}</p>
						<p class="suave">${escapeHTML(h.desc)}</p>
					</li>`).join('')}
			</ul>
		</div>`).join('');

	return {
		caminho: '~',
		comando: './habilidades.sh --nivel',
		titulo: 'Habilidades · Fellipe Orsini',
		html: `
			<h1 tabindex="-1" class="oculto">Habilidades</h1>
			${grupos}
			${linhaEntrada('$', 'toque em Voltar', 'esc para voltar')}`
	};
}

function telaContato() {
	const github = contato.github.replace(/^https?:\/\//, '');
	const itens = [
		itemOpcao({ href: contato.whatsapp, numero: 1, nome: 'WhatsApp', info: escapeHTML(contato.telefone), externo: true }),
		itemOpcao({ href: `mailto:${contato.email}`, numero: 2, nome: 'E-mail', info: escapeHTML(contato.email) }),
		itemOpcao({ href: contato.github, numero: 3, nome: 'GitHub', info: escapeHTML(github), externo: true })
	].join('');

	return {
		caminho: '~',
		comando: 'cat contato.txt',
		titulo: 'Contato · Fellipe Orsini',
		html: `
			<div>
				<h1 tabindex="-1" class="oculto">Contato</h1>
				<p>${escapeHTML(contato.disponibilidade)}</p>
			</div>
			<ol class="opcoes contatos">${itens}</ol>
			${linhaEntrada('#?', 'toque para falar comigo', 'digite 1-3')}`
	};
}

function montarTela(rota) {
	if (rota.nome === 'menu') return telaMenu();
	if (rota.nome === 'projetos' && rota.slug && rota.extra === 'pagina') return telaPagina(rota);
	if (rota.nome === 'projetos' && rota.slug) return telaProjeto(rota);
	if (rota.nome === 'projetos') return telaProjetos();
	if (rota.nome === 'sobre') return telaSobre();
	if (rota.nome === 'habilidades') return telaHabilidades();
	if (rota.nome === 'contato') return telaContato();
	return null;
}

async function digitar(alvo, texto, id) {
	if (semAnimacao) {
		alvo.textContent = texto;
		return;
	}

	const intervalo = Math.min(22, 300 / texto.length);
	for (let i = 1; i <= texto.length; i++) {
		if (id !== renderAtual) return;
		alvo.textContent = texto.slice(0, i);
		await esperar(intervalo);
	}
}

async function renderizar() {
	const rota = lerRota();
	const conteudo = montarTela(rota);

	if (!conteudo) {
		const pai = rotaPai(rota);
		location.replace(`#/${pai && rota.nome === 'projetos' ? 'projetos' : 'menu'}`);
		return;
	}

	const id = ++renderAtual;
	limparNumero();

	document.title = conteudo.titulo;
	tituloJanela.textContent = `visitante@orsini.work: ${conteudo.caminho}`;
	btnVoltar.setAttribute('aria-disabled', rotaPai(rota) === null ? 'true' : 'false');

	tela.innerHTML = `
		<p><span class="prompt-usuario">visitante@orsini</span>:<span class="prompt-caminho">${escapeHTML(conteudo.caminho)}</span>$ <span class="digitado"></span></p>
		<div class="saida" hidden>${conteudo.html}</div>`;
	window.scrollTo(0, 0);

	await digitar(tela.querySelector('.digitado'), conteudo.comando, id);
	if (id !== renderAtual) return;

	tela.querySelector('.saida').hidden = false;
	if (conteudo.depois) conteudo.depois();

	const voltouDeUmProjeto = rota.nome === 'projetos' && !rota.slug && rotaAnterior && rotaAnterior.startsWith('#/projetos/');
	if (voltouDeUmProjeto) {
		window.scrollTo(0, rolagemProjetos);
		const slug = rotaAnterior.split('/')[2];
		const link = tela.querySelector(`a[href="#/projetos/${slug}"]`);
		if (link) link.focus({ preventScroll: true });
		return;
	}

	const h1 = tela.querySelector('h1');
	if (h1 && rotaAnterior !== null) h1.focus({ preventScroll: true });
}

function opcoesVisiveis() {
	return [...tela.querySelectorAll('.opcoes li:not([hidden]) a')];
}

function limparNumero() {
	numeroDigitado = '';
	clearTimeout(timerNumero);
	const resposta = tela.querySelector('.resposta');
	if (resposta) resposta.textContent = '';
}

function abrirOpcao(link) {
	limparNumero();
	link.click();
}

function digitarNumero(digito) {
	const opcoes = opcoesVisiveis();
	if (!opcoes.length) return;

	numeroDigitado += digito;
	tela.querySelector('.resposta').textContent = numeroDigitado;
	clearTimeout(timerNumero);

	const numero = String(Number(numeroDigitado));
	const exata = opcoes.find(a => a.dataset.num === numero);
	const comecamIgual = opcoes.filter(a => a.dataset.num.startsWith(numero));

	if (numero === '0') {
		timerNumero = setTimeout(limparNumero, 1200);
	} else if (exata && comecamIgual.length === 1) {
		abrirOpcao(exata);
	} else if (exata) {
		timerNumero = setTimeout(() => abrirOpcao(exata), 700);
	} else if (comecamIgual.length) {
		timerNumero = setTimeout(limparNumero, 1200);
	} else {
		limparNumero();
	}
}

function moverSelecao(passo) {
	const opcoes = opcoesVisiveis();
	if (!opcoes.length) return;

	const atual = opcoes.indexOf(document.activeElement);
	const proximo = atual === -1 ? (passo > 0 ? 0 : opcoes.length - 1) : Math.min(Math.max(atual + passo, 0), opcoes.length - 1);
	opcoes[proximo].focus();
}

function teclaNoFiltro(evento, campo) {
	if (evento.key === 'Escape') {
		evento.preventDefault();
		if (campo.value) {
			campo.value = '';
			filtroProjetos = '';
			aplicarFiltro();
		} else {
			campo.blur();
		}
	} else if (evento.key === 'ArrowDown') {
		evento.preventDefault();
		moverSelecao(1);
	} else if (evento.key === 'Enter') {
		evento.preventDefault();
		const primeira = opcoesVisiveis()[0];
		if (primeira) abrirOpcao(primeira);
	}
}

document.addEventListener('keydown', evento => {
	if (evento.ctrlKey || evento.metaKey || evento.altKey) return;

	const campo = evento.target.closest('input');
	if (campo) {
		teclaNoFiltro(evento, campo);
		return;
	}

	const saida = tela.querySelector('.saida');
	if (!saida || saida.hidden) return;

	const tecla = evento.key;

	if (/^[0-9]$/.test(tecla)) {
		digitarNumero(tecla);
	} else if (tecla === 'ArrowDown' || tecla === 'ArrowUp') {
		evento.preventDefault();
		moverSelecao(tecla === 'ArrowDown' ? 1 : -1);
	} else if (tecla === 'ArrowLeft' || tecla === 'ArrowRight') {
		const link = document.getElementById(tecla === 'ArrowLeft' ? 'link-anterior' : 'link-proximo');
		if (link) link.click();
	} else if (tecla === 'Escape') {
		evento.preventDefault();
		voltar();
	} else if (tecla === '/') {
		const filtro = document.getElementById('filtro');
		if (filtro) {
			evento.preventDefault();
			filtro.focus();
		}
	} else if (tecla === 'm') {
		location.hash = '#/menu';
	} else if (tecla === 'w') {
		window.open(contato.whatsapp, '_blank', 'noopener');
	}
});

window.addEventListener('hashchange', evento => {
	rotaAnterior = new URL(evento.oldURL).hash || '#/menu';
	if (rotaAnterior === '#/projetos') rolagemProjetos = window.scrollY;
	renderizar();
});

btnVoltar.addEventListener('click', voltar);
document.getElementById('btn-whats').href = contato.whatsapp;

renderizar();
