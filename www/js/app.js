/**
 * ShooterTrack CTA - Main App Module
 * Inicialização e controle principal da aplicação
 */

const App = {
    initialized: false,

    /**
     * Inicializar aplicação
     */
    async init() {
        console.log('🚀 ShooterTrack CTA iniciando...');

        try {
            // Esperar Capacitor estar pronto
            await this.waitForCapacitor();

            // Inicializar dados de exemplo (primeira vez)
            await Storage.initializeSampleData();

            // Configurar navegação
            this.setupNavigation();

            // Configurar menu
            this.setupMenu();

            // Renderizar view inicial
            await Views.render('home');

            // Esconder loading e mostrar app
            document.getElementById('loadingScreen').style.display = 'none';
            document.getElementById('app').classList.remove('hidden');

            this.initialized = true;
            console.log('✅ ShooterTrack CTA pronto!');

            // Mostrar toast de boas-vindas
            this.showToast('Bem-vindo ao ShooterTrack CTA!', 'success');

        } catch (error) {
            console.error('❌ Erro ao inicializar:', error);
            this.showError('Erro ao inicializar aplicação: ' + error.message);
        }
    },

    /**
     * Esperar Capacitor estar pronto
     */
    async waitForCapacitor() {
        return new Promise((resolve) => {
            if (window.Capacitor) {
                console.log('📱 Capacitor detectado - Modo Nativo');
                resolve();
            } else {
                console.log('🌐 Capacitor não detectado - Modo Web');
                // No modo web, resolver imediatamente
                setTimeout(resolve, 100);
            }
        });
    },

    /**
     * Configurar navegação inferior
     */
    setupNavigation() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', async () => {
                const view = btn.dataset.view;
                await Views.render(view);
            });
        });
    },

    /**
     * Configurar menu lateral
     */
    setupMenu() {
        const menuBtn = document.getElementById('menuBtn');
        const sideMenu = document.getElementById('sideMenu');
        const menuPanel = document.getElementById('menuPanel');
        const closeMenuBtn = document.getElementById('closeMenuBtn');

        // Abrir menu
        menuBtn?.addEventListener('click', () => {
            sideMenu.classList.remove('hidden');
            setTimeout(() => {
                menuPanel.classList.remove('translate-x-full');
            }, 10);
        });

        // Fechar menu
        const closeMenu = () => {
            menuPanel.classList.add('translate-x-full');
            setTimeout(() => {
                sideMenu.classList.add('hidden');
            }, 300);
        };

        closeMenuBtn?.addEventListener('click', closeMenu);
        sideMenu?.addEventListener('click', (e) => {
            if (e.target === sideMenu) {
                closeMenu();
            }
        });

        // Menu items
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', async () => {
                const view = item.dataset.view;
                closeMenu();
                setTimeout(async () => {
                    await Views.render(view);
                }, 300);
            });
        });

        // Botão exportar dados
        document.getElementById('exportDataBtn')?.addEventListener('click', async () => {
            closeMenu();
            const data = await Storage.exportData();
            const dataStr = JSON.stringify(data, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `shootertrack-backup-${Date.now()}.json`;
            link.click();
            this.showToast('Dados exportados com sucesso!', 'success');
        });
    },

    /**
     * Mostrar modal
     */
    showModal({ title, content, buttons = [] }) {
        const modalContainer = document.getElementById('modalContainer');
        
        const buttonsHTML = buttons.map(btn => `
            <button class="${btn.class}" data-action="${btn.text}">
                ${btn.text}
            </button>
        `).join('');

        modalContainer.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-content" style="width: 90%; max-width: 500px;">
                <div class="bg-white rounded-t-2xl p-6 border-b border-gray-200">
                    <h2 class="text-xl font-bold text-gray-800">${title}</h2>
                </div>
                <div class="bg-white max-h-96 overflow-y-auto">
                    ${content}
                </div>
                <div class="bg-white rounded-b-2xl p-6 border-t border-gray-200 flex gap-3">
                    ${buttonsHTML}
                </div>
            </div>
        `;

        // Adicionar event listeners aos botões
        buttons.forEach(btn => {
            const element = modalContainer.querySelector(`[data-action="${btn.text}"]`);
            if (element && btn.action) {
                element.addEventListener('click', btn.action);
            }
        });

        // Fechar ao clicar fora
        const backdrop = modalContainer.querySelector('.modal-backdrop');
        backdrop?.addEventListener('click', () => {
            // Não fechar automaticamente - usuário deve usar botões
        });
    },

    /**
     * Fechar modal
     */
    closeModal() {
        const modalContainer = document.getElementById('modalContainer');
        const modalContent = modalContainer.querySelector('.modal-content');
        const backdrop = modalContainer.querySelector('.modal-backdrop');

        if (modalContent) {
            modalContent.style.animation = 'slideDown 0.2s ease-out';
        }
        if (backdrop) {
            backdrop.style.animation = 'fadeOut 0.2s ease-out';
        }

        setTimeout(() => {
            modalContainer.innerHTML = '';
        }, 200);
    },

    /**
     * Mostrar toast notification
     */
    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        const id = 'toast-' + Date.now();

        const icons = {
            success: 'fa-check-circle text-green-500',
            error: 'fa-exclamation-circle text-red-500',
            warning: 'fa-exclamation-triangle text-yellow-500',
            info: 'fa-info-circle text-blue-500'
        };

        const toast = document.createElement('div');
        toast.id = id;
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas ${icons[type]} text-xl mr-3"></i>
            <span class="flex-1">${message}</span>
            <button onclick="App.removeToast('${id}')" class="ml-3 text-gray-400 hover:text-gray-600">
                <i class="fas fa-times"></i>
            </button>
        `;

        toastContainer.appendChild(toast);

        // Auto-remover após 4 segundos
        setTimeout(() => {
            this.removeToast(id);
        }, 4000);
    },

    /**
     * Remover toast
     */
    removeToast(id) {
        const toast = document.getElementById(id);
        if (toast) {
            toast.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }
    },

    /**
     * Mostrar erro crítico
     */
    showError(message) {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.innerHTML = `
            <div class="text-center px-6">
                <i class="fas fa-exclamation-triangle text-6xl text-red-500 mb-4"></i>
                <h1 class="text-2xl font-bold text-white mb-2">Erro</h1>
                <p class="text-gray-400 mb-6">${message}</p>
                <button onclick="location.reload()" class="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold">
                    Recarregar App
                </button>
            </div>
        `;
    }
};

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}

// Registrar Service Worker para PWA (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('✅ Service Worker registrado'))
            .catch(err => console.log('❌ Service Worker falhou:', err));
    });
}

// Adicionar animações CSS faltantes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translate(-50%, -50%);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -40%);
            opacity: 0;
        }
    }

    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
