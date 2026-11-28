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