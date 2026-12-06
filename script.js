// ==========================================
// 1. SEUS DADOS E PROJETOS (EDITE AQUI)
// ==========================================
const configuracoes = {
    whatsapp: "5521985281317", // Coloque seu número com DDD (ex: 5521999999999)
    instagram: "@tinydesksolutions",
    email: "tinydesksolutions.sa@gmail.com"
};

const meusProjetos = [
    {
        categoria: "Criação de Site",
        titulo: "Landing Page Moderna",
        descricao: "Site institucional de alta conversão desenvolvido para negócios locais e prestadores de serviço.",
        link: "https://seu-projeto-1.github.io"
    },
    {
        categoria: "Automação",
        titulo: "Bot de Atendimento Inteligente",
        descricao: "Fluxo automatizado de triagem, agendamento e captação de clientes via WhatsApp.",
        link: "https://seu-projeto-2.github.io"
    },
    {
        categoria: "Aplicação Web",
        titulo: "Painel de Gestão Financeira",
        descricao: "Sistema web interativo para controle de vendas, métricas e relatórios em tempo real.",
        link: "https://seu-projeto-3.github.io"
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
                ${meusProjetos.map(proj => `
                    <article class="card">
                        <span class="card-tag">${proj.categoria}</span>
                        <h3>${proj.titulo}</h3>
                        <p>${proj.descricao}</p>
                        <a href="${proj.link}" target="_blank" class="card-link">
                            Acessar projeto ao vivo →
                        </a>
                    </article>
                `).join('')}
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