// Script para funcionalidade Dark/Light Mode
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.themeIcon = this.themeToggle.querySelector('.theme-icon');
        this.themeText = this.themeToggle.querySelector('.theme-text');
        this.body = document.body;

        // Verificar se há tema salvo no localStorage
        this.currentTheme = localStorage.getItem('theme') || 'dark';

        // Aplicar tema inicial
        this.applyTheme(this.currentTheme);

        // Adicionar event listener
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    applyTheme(theme) {
        if (theme === 'light') {
            this.body.classList.add('light-mode');
            this.themeIcon.textContent = '☀️';
            this.themeText.textContent = 'Modo Claro';
            this.themeToggle.setAttribute('aria-label', 'Alternar para modo escuro');
        } else {
            this.body.classList.remove('light-mode');
            this.themeIcon.textContent = '🌙';
            this.themeText.textContent = 'Modo Escuro';
            this.themeToggle.setAttribute('aria-label', 'Alternar para modo claro');
        }

        // Salvar preferência no localStorage
        localStorage.setItem('theme', theme);
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.currentTheme);

        // Animação suave do botão
        this.themeToggle.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.themeToggle.style.transform = 'scale(1)';
        }, 150);
    }
}

// Verificar preferência do sistema
function getSystemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Inicializar quando DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Se não há tema salvo, usar preferência do sistema
    if (!localStorage.getItem('theme')) {
        const systemTheme = getSystemTheme();
        localStorage.setItem('theme', systemTheme);
    }

    // Inicializar gerenciador de tema
    new ThemeManager();

    // Escutar mudanças na preferência do sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            localStorage.setItem('theme', newTheme);
            new ThemeManager().applyTheme(newTheme);
        }
    });

    bindProfileSelection();
});

function bindProfileSelection() {
    const profileItems = document.querySelectorAll('.profile[data-name][data-img]');

    profileItems.forEach((item) => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            const perfilNome = item.dataset.name;
            const perfilImagem = item.dataset.img;

            localStorage.setItem('perfilAtivoNome', perfilNome);
            localStorage.setItem('perfilAtivoImagem', perfilImagem);

            window.location.href = 'catalogo/catalogo.html';
        });
    });
}