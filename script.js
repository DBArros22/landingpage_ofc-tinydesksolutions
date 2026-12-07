const configuracoes = {
    whatsapp: "5521985281317", // Número atualizado com DDD
    instagram: "@tinydesksolutions",
    email: "tinydesksolutions.sa@gmail.com"
};

const projetos = [
    {
        titulo: "Landing page (Cartão de visita) - Sania Modas",
        categoria: "Criação de Site",
        descricao: "Landing page, conhecido como cartão de visita, apresentando os principais fortes e objetivos do seu comércio além de facilitar o início do contato com o cliente.",
        tipoMidia: "video", // Pode ser 'video' ou 'imagem'
        urlMidia: "archive_midia/LPsaniamodas.mp4", // Caminho do vídeo ou link do YouTube/Loom
        linkExterno: "" // Deixe vazio se não puder expor o link público
    },

    {
        titulo: "Gerenciamento de estoque e de serviço MC MOTOS",
        categoria: "Automação & Web",
        descricao: "Este sistema foi desenvolvido para um comércio de autos onde vende-se peças e também fornece o serviço de mecânica para motos, o sistema desenvolvido faz o controle de estoque e gerenciamento de Ordem de Serviços, gerando o documento e controlando o estoque e mais importante ajudando na organização de levantamento de peças que entram e sai e na logística de trabalho além do rendimento da empresa !",
        tipoMidia: "imagem",
        urlMidia: "archive_midia/dashboardmcmotos.png", // Caminho da imagem de preview
        linkExterno: ""
    }
];

// ==========================================
// 2. PÁGINAS DA SPA (TEMPLATES SEPARADOS)
// ==========================================
const paginas = {
    inicio: () => `
        <div class="fade-in">
            <h1 class="hero-title">Transformamos ideias em <span>código e automação</span></h1>
            <p class="hero-subtitle">
                Criação de sites profissionais, automações inteligentes e aplicações web sob medida para escalar o seu negócio.
            </p>
            <div class="btn-group">
                <button class="btn-primary" onclick="navegarPara('projetos')">
                    🚀 Ver Projetos Prontos
                </button>
                <a href="https://wa.me/${configuracoes.whatsapp}?text=Olá!%20Vim%20pelo%20Instagram%20e%20gostaria%20de%20um%20orçamento." target="_blank" class="btn-secondary">
                    💬 Solicitar Orçamento no WhatsApp
                </a>
                <button class="btn-secondary" onclick="navegarPara('servicos')">
                    ⚡ Conhecer Nossos Serviços
                </button>
            </div>
        </div>
    `,

    projetos: () => `
        <div class="fade-in">
            <h2 class="section-title">Projetos em Destaque</h2>
            <div class="card-list">
                ${projetos.map(proj => {
                    // Monta o elemento visual (vídeo ou imagem)
                    let conteudoVisual = "";
                    if (proj.tipoMidia === "video") {
                        conteudoVisual = `
                            <video controls class="projeto-midia">
                                <source src="${proj.urlMidia}" type="video/mp4">
                                Seu navegador não suporta vídeos.
                            </video>
                        `;
                    } else {
                        conteudoVisual = `
                            <img src="${proj.urlMidia}" alt="${proj.titulo}" class="projeto-midia">
                        `;
                    }

                    // Define o rodapé do card (link externo ou aviso de confidencialidade)
                    let rodapeCard = proj.linkExterno 
                        ? `<a href="${proj.linkExterno}" target="_blank" class="card-link">Acessar projeto ao vivo →</a>`
                        : `<span class="badge-privado">🔒 Projeto Confidencial (Demonstração Visual)</span>`;

                    return `
                        <article class="card">
                            <div class="midia-wrapper">
                                ${conteudoVisual}
                            </div>
                            <div class="card-content" style="padding: 1.2rem;">
                                <span class="card-tag">${proj.categoria}</span>
                                <h3>${proj.titulo}</h3>
                                <p>${proj.descricao}</p>
                                ${rodapeCard}
                            </div>
                        </article>
                    `;
                }).join('')}
            </div>
        </div>
    `,

    servicos: () => `
        <div class="fade-in">
            <h2 class="section-title">O que desenvolvemos</h2>
            <div class="card-list">
                <div class="card">
                    <span class="card-tag">Web Design & Dev</span>
                    <h3>Criação de Sites e Landing Pages</h3>
                    <p>Páginas rápidas, responsivas (acessível em qualquer dispostivo) e otimizadas para converter visitantes do Instagram e Google em clientes.</p>
                </div>
                <div class="card">
                    <span class="card-tag">Eficiência</span>
                    <h3>Automação de Processos</h3>
                    <p>Integrações entre ferramentas, disparo automático de mensagens e eliminação de tarefas manuais repetitivas.</p>
                </div>
                <div class="card">
                    <span class="card-tag">Sistemas Sob Medida</span>
                    <h3>Aplicações Digitais para Web</h3>
                    <p>Dashboards, sistemas de agendamento, áreas de membros e ferramentas web personalizadas.</p>
                </div>
            </div>
        </div>
    `,

    contato: () => `
        <div class="fade-in">
            <h2 class="section-title">Vamos tirar seu projeto do papel?</h2>
            <p class="hero-subtitle" style="text-align: left; margin-bottom: 1.5rem;">
                Escolha o melhor canal para conversar diretamente com a Tiny Desk Solutions:
            </p>
            <div class="btn-group">
                <a href="https://wa.me/${configuracoes.whatsapp}?text=Olá!%20Gostaria%20de%20falar%20sobre%20um%20projeto." target="_blank" class="btn-primary">
                    💬 Chamar no WhatsApp
                </a>
                <a href="mailto:${configuracoes.email}" class="btn-secondary">
                    ✉️ Enviar E-mail (${configuracoes.email})
                </a>
            </div>
        </div>
    `
};

// ==========================================
// 3. CONTROLE DE NAVEGAÇÃO SPA
// ==========================================
function navegarPara(rota) {
    const app = document.getElementById('app');
    const renderizar = paginas[rota] || paginas.inicio;
    
    // Atualiza o conteúdo na tela
    app.innerHTML = renderizar();

    // Atualiza o botão ativo no menu
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === rota);
    });

    // Atualiza a URL com hash (#projetos, #servicos) sem recarregar
    window.history.pushState({ rota }, "", `#${rota}`);
}

// Suporta os botões Voltar/Avançar do navegador e links diretos com #
window.addEventListener('popstate', () => {
    const rotaAtual = window.location.hash.replace('#', '') || 'inicio';
    navegarPara(rotaAtual);
});

document.addEventListener('DOMContentLoaded', () => {
    const rotaInicial = window.location.hash.replace('#', '') || 'inicio';
    navegarPara(rotaInicial);
});