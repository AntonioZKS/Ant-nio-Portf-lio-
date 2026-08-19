// =========================================================
// MENU MOBILE
// =========================================================
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        menuToggle.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });

    // fecha o menu ao clicar em um link (útil no celular)
    menu.querySelectorAll('.menu-link').forEach((link) => {
        link.addEventListener('click', () => {
            menu.classList.remove('aberto');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// =========================================================
// RENDERIZAÇÃO DOS PROJETOS (a partir de projetos.js)
// =========================================================
function renderizarProjetos() {
    const grade = document.getElementById('projetos-grade');
    const vazio = document.getElementById('projetos-vazio');

    if (!grade || typeof projetos === 'undefined') return;

    if (!projetos.length) {
        if (vazio) vazio.style.display = 'block';
        return;
    }

    if (vazio) vazio.style.display = 'none';

    const fragmento = document.createDocumentFragment();

    projetos.forEach((projeto, indice) => {
        const card = document.createElement('article');
        card.className = 'projeto-card';

        const numero = String(indice + 1).padStart(2, '0');
        const tags = Array.isArray(projeto.tags) ? projeto.tags : [];

        card.innerHTML = `
            <div class="projeto-imagem-wrap">
                <img class="projeto-imagem" src="${projeto.imagem || ''}" alt="Captura de tela do projeto ${escaparHTML(projeto.titulo || '')}" loading="lazy">
                <span class="projeto-indice">// ${numero}</span>
            </div>
            <div class="projeto-corpo">
                <h3 class="projeto-titulo">${escaparHTML(projeto.titulo || 'Projeto sem título')}</h3>
                <p class="projeto-descricao">${escaparHTML(projeto.descricao || '')}</p>
                ${tags.length ? `<ul class="projeto-tags">${tags.map((tag) => `<li>${escaparHTML(tag)}</li>`).join('')}</ul>` : ''}
                ${projeto.link ? `<a class="projeto-link" href="${projeto.link}" target="_blank" rel="noopener noreferrer">Ver projeto →</a>` : ''}
            </div>
        `;

        fragmento.appendChild(card);
    });

    grade.innerHTML = '';
    grade.appendChild(fragmento);
}

// evita que texto vindo dos dados quebre o HTML
function escaparHTML(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

renderizarProjetos();

// =========================================================
// FORMULÁRIO DE CONTATO
// =========================================================
const form = document.getElementById('contato-form');
const status = document.getElementById('contato-status');

if (form && status) {
    form.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const nome = document.getElementById('campo-nome').value.trim();
        const email = document.getElementById('campo-email').value.trim();
        const mensagem = document.getElementById('campo-mensagem').value.trim();

        if (!nome || !email || !mensagem) {
            status.textContent = 'Preencha todos os campos antes de enviar.';
            status.dataset.erro = 'true';
            return;
        }

        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!emailValido) {
            status.textContent = 'Digite um e-mail válido.';
            status.dataset.erro = 'true';
            return;
        }

        // Não há backend configurado ainda: aqui é só a validação do lado do cliente.
        // Para receber as mensagens de verdade, conecte este formulário a um serviço
        // como Formspree, EmailJS ou um endpoint próprio.
        status.textContent = `Obrigado, ${nome}! Sua mensagem foi validada — falta apenas conectar o formulário a um serviço de envio.`;
        status.dataset.erro = 'false';
        form.reset();
    });
}

// =========================================================
// ANO ATUAL NO RODAPÉ
// =========================================================
const anoAtual = document.getElementById('ano-atual');
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}
