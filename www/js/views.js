/**
 * ShooterTrack CTA - Views Module
 * Gerenciamento de todas as telas do aplicativo
 */

const Views = {
    currentView: 'home',

    /**
     * Renderizar view
     */
    async render(viewName) {
        this.currentView = viewName;
        const contentArea = document.getElementById('contentArea');
        
        // Atualizar navegação ativa
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.view === viewName) {
                btn.classList.add('active');
            }
        });

        // Renderizar conteúdo baseado na view
        switch (viewName) {
            case 'home':
                contentArea.innerHTML = await this.renderHome();
                break;
            case 'scan':
                contentArea.innerHTML = await this.renderScan();
                this.initScanView();
                break;
            case 'items':
                contentArea.innerHTML = await this.renderItems();
                this.initItemsView();
                break;
            case 'collaborators':
                contentArea.innerHTML = await this.renderCollaborators();
                this.initCollaboratorsView();
                break;
            case 'loans':
                contentArea.innerHTML = await this.renderLoans();
                this.initLoansView();
                break;
            case 'history':
                contentArea.innerHTML = await this.renderHistory();
                break;
            case 'settings':
                contentArea.innerHTML = await this.renderSettings();
                this.initSettingsView();
                break;
            default:
                contentArea.innerHTML = '<p class="text-center text-gray-500">View não encontrada</p>';
        }

        // Scroll para o topo
        window.scrollTo(0, 0);
    },

    /**
     * HOME VIEW
     */
    async renderHome() {
        const items = await Storage.getItems();
        const collaborators = await Storage.getCollaborators();
        const activeLoans = await Storage.getActiveLoans();
        
        const availableItems = items.filter(i => i.status === 'available').length;
        const loanedItems = items.filter(i => i.status === 'loaned').length;

        return `
            <div class="space-y-6">
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h2 class="text-2xl font-bold text-gray-800 mb-2">
                        <i class="fas fa-crosshairs text-blue-500 mr-2"></i>
                        ShooterTrack CTA
                    </h2>
                    <p class="text-gray-600">Sistema de Controle de Estoque</p>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                        <div class="flex items-center justify-between mb-2">
                            <i class="fas fa-box text-3xl opacity-80"></i>
                            <span class="text-3xl font-bold">${items.length}</span>
                        </div>
                        <p class="text-sm opacity-90">Total de Itens</p>
                    </div>

                    <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                        <div class="flex items-center justify-between mb-2">
                            <i class="fas fa-check-circle text-3xl opacity-80"></i>
                            <span class="text-3xl font-bold">${availableItems}</span>
                        </div>
                        <p class="text-sm opacity-90">Disponíveis</p>
                    </div>

                    <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
                        <div class="flex items-center justify-between mb-2">
                            <i class="fas fa-exchange-alt text-3xl opacity-80"></i>
                            <span class="text-3xl font-bold">${loanedItems}</span>
                        </div>
                        <p class="text-sm opacity-90">Em Empréstimo</p>
                    </div>

                    <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                        <div class="flex items-center justify-between mb-2">
                            <i class="fas fa-users text-3xl opacity-80"></i>
                            <span class="text-3xl font-bold">${collaborators.length}</span>
                        </div>
                        <p class="text-sm opacity-90">Colaboradores</p>
                    </div>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4">
                        <i class="fas fa-bolt text-yellow-500 mr-2"></i>
                        Ações Rápidas
                    </h3>
                    <div class="space-y-3">
                        <button onclick="Views.render('scan')" class="w-full bg-blue-500 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 active:bg-blue-600">
                            <i class="fas fa-qrcode text-xl"></i>
                            <span>Escanear QR Code</span>
                        </button>
                        <button onclick="Views.quickAddItem()" class="w-full bg-green-500 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 active:bg-green-600">
                            <i class="fas fa-plus-circle text-xl"></i>
                            <span>Adicionar Item</span>
                        </button>
                        <button onclick="Views.quickAddCollaborator()" class="w-full bg-purple-500 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 active:bg-purple-600">
                            <i class="fas fa-user-plus text-xl"></i>
                            <span>Adicionar Colaborador</span>
                        </button>
                    </div>
                </div>

                ${activeLoans.length > 0 ? `
                    <div class="bg-white rounded-xl shadow-lg p-6">
                        <h3 class="text-lg font-bold text-gray-800 mb-4">
                            <i class="fas fa-clock text-orange-500 mr-2"></i>
                            Empréstimos Ativos (${activeLoans.length})
                        </h3>
                        <button onclick="Views.render('loans')" class="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold active:bg-orange-600">
                            Ver Todos os Empréstimos
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    },

    /**
     * SCAN VIEW
     */
    async renderScan() {
        return `
            <div class="space-y-6">
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h2 class="text-2xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-qrcode text-blue-500 mr-2"></i>
                        Escanear QR Code
                    </h2>
                    <p class="text-gray-600 mb-6">Escolha o tipo de operação:</p>
                    
                    <div class="space-y-3">
                        <button id="scanItemBtn" class="w-full bg-blue-500 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 active:bg-blue-600">
                            <i class="fas fa-box text-xl"></i>
                            <span>Escanear Item</span>
                        </button>
                        <button id="scanCollaboratorBtn" class="w-full bg-purple-500 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 active:bg-purple-600">
                            <i class="fas fa-user text-xl"></i>
                            <span>Escanear Colaborador</span>
                        </button>
                        <button id="scanLoanBtn" class="w-full bg-green-500 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 active:bg-green-600">
                            <i class="fas fa-exchange-alt text-xl"></i>
                            <span>Criar Empréstimo (Scan)</span>
                        </button>
                    </div>
                </div>

                <div class="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                    <div class="flex items-start space-x-3">
                        <i class="fas fa-info-circle text-blue-500 text-xl mt-1"></i>
                        <div class="text-sm text-blue-800">
                            <p class="font-semibold mb-1">Como usar:</p>
                            <ul class="list-disc list-inside space-y-1">
                                <li>Aponte a câmera para o QR Code</li>
                                <li>Aguarde o reconhecimento automático</li>
                                <li>Confirme as informações</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    initScanView() {
        document.getElementById('scanItemBtn')?.addEventListener('click', () => {
            Scanner.startScan(async (qrCode) => {
                const item = await Storage.findItemByQRCode(qrCode);
                if (item) {
                    this.showItemDetails(item);
                } else {
                    this.promptAddNewItem(qrCode);
                }
            });
        });

        document.getElementById('scanCollaboratorBtn')?.addEventListener('click', () => {
            Scanner.startScan(async (qrCode) => {
                const collaborator = await Storage.findCollaboratorByQRCode(qrCode);
                if (collaborator) {
                    this.showCollaboratorDetails(collaborator);
                } else {
                    this.promptAddNewCollaborator(qrCode);
                }
            });
        });

        document.getElementById('scanLoanBtn')?.addEventListener('click', () => {
            this.startLoanWorkflow();
        });
    },

    /**
     * ITEMS VIEW
     */
    async renderItems() {
        const items = await Storage.getItems();
        
        if (items.length === 0) {
            return `
                <div class="empty-state">
                    <i class="fas fa-box"></i>
                    <h3 class="text-xl font-bold text-gray-700 mt-4 mb-2">Nenhum Item Cadastrado</h3>
                    <p class="text-gray-500 mb-6">Adicione seu primeiro item para começar</p>
                    <button onclick="Views.quickAddItem()" class="btn-primary">
                        <i class="fas fa-plus mr-2"></i>
                        Adicionar Item
                    </button>
                </div>
            `;
        }

        const itemsHTML = items.map(item => `
            <div class="list-item" onclick="Views.showItemDetails(${JSON.stringify(item).replace(/"/g, '&quot;')})">
                <div class="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <i class="fas fa-box text-blue-600 text-xl"></i>
                </div>
                <div class="flex-1">
                    <h3 class="font-semibold text-gray-800">${item.name}</h3>
                    <p class="text-sm text-gray-500">${item.category}</p>
                </div>
                <div class="text-right">
                    ${item.status === 'available' 
                        ? '<span class="badge badge-success">Disponível</span>'
                        : '<span class="badge badge-warning">Emprestado</span>'
                    }
                </div>
            </div>
        `).join('');

        return `
            <div class="mb-4 flex items-center justify-between">
                <h2 class="text-2xl font-bold text-gray-800">
                    <i class="fas fa-box text-blue-500 mr-2"></i>
                    Itens (${items.length})
                </h2>
                <button onclick="Views.quickAddItem()" class="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold active:bg-blue-600">
                    <i class="fas fa-plus mr-1"></i>
                    Novo
                </button>
            </div>
            <div class="space-y-2">
                ${itemsHTML}
            </div>
        `;
    },

    initItemsView() {
        // View já inicializada com onclick inline
    },

    /**
     * COLLABORATORS VIEW
     */
    async renderCollaborators() {
        const collaborators = await Storage.getCollaborators();
        
        if (collaborators.length === 0) {
            return `
                <div class="empty-state">
                    <i class="fas fa-users"></i>
                    <h3 class="text-xl font-bold text-gray-700 mt-4 mb-2">Nenhum Colaborador</h3>
                    <p class="text-gray-500 mb-6">Adicione colaboradores para gerenciar empréstimos</p>
                    <button onclick="Views.quickAddCollaborator()" class="btn-primary">
                        <i class="fas fa-user-plus mr-2"></i>
                        Adicionar Colaborador
                    </button>
                </div>
            `;
        }

        const collaboratorsHTML = collaborators.map(collab => `
            <div class="list-item" onclick="Views.showCollaboratorDetails(${JSON.stringify(collab).replace(/"/g, '&quot;')})">
                <div class="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <i class="fas fa-user text-purple-600 text-xl"></i>
                </div>
                <div class="flex-1">
                    <h3 class="font-semibold text-gray-800">${collab.name}</h3>
                    <p class="text-sm text-gray-500">${collab.department || 'Sem departamento'}</p>
                </div>
                <div>
                    ${collab.active 
                        ? '<span class="badge badge-success">Ativo</span>'
                        : '<span class="badge badge-danger">Inativo</span>'
                    }
                </div>
            </div>
        `).join('');

        return `
            <div class="mb-4 flex items-center justify-between">
                <h2 class="text-2xl font-bold text-gray-800">
                    <i class="fas fa-users text-purple-500 mr-2"></i>
                    Colaboradores (${collaborators.length})
                </h2>
                <button onclick="Views.quickAddCollaborator()" class="bg-purple-500 text-white px-4 py-2 rounded-lg font-semibold active:bg-purple-600">
                    <i class="fas fa-user-plus mr-1"></i>
                    Novo
                </button>
            </div>
            <div class="space-y-2">
                ${collaboratorsHTML}
            </div>
        `;
    },

    initCollaboratorsView() {
        // View já inicializada com onclick inline
    },

    /**
     * LOANS VIEW
     */
    async renderLoans() {
        const activeLoans = await Storage.getActiveLoans();
        const items = await Storage.getItems();
        const collaborators = await Storage.getCollaborators();

        if (activeLoans.length === 0) {
            return `
                <div class="empty-state">
                    <i class="fas fa-exchange-alt"></i>
                    <h3 class="text-xl font-bold text-gray-700 mt-4 mb-2">Nenhum Empréstimo Ativo</h3>
                    <p class="text-gray-500 mb-6">Todos os itens estão disponíveis</p>
                    <button onclick="Views.startLoanWorkflow()" class="btn-primary">
                        <i class="fas fa-plus mr-2"></i>
                        Novo Empréstimo
                    </button>
                </div>
            `;
        }

        const loansHTML = activeLoans.map(loan => {
            const item = items.find(i => i.id === loan.itemId);
            const collaborator = collaborators.find(c => c.id === loan.collaboratorId);
            const loanDate = new Date(loan.loanDate);
            const daysAgo = Math.floor((Date.now() - loanDate.getTime()) / (1000 * 60 * 60 * 24));

            return `
                <div class="card">
                    <div class="flex items-start justify-between mb-3">
                        <div class="flex-1">
                            <h3 class="font-bold text-gray-800 text-lg">${item?.name || 'Item não encontrado'}</h3>
                            <p class="text-sm text-gray-500">${item?.category || ''}</p>
                        </div>
                        <span class="badge badge-warning">Em uso</span>
                    </div>
                    <div class="border-t border-gray-200 pt-3 mb-3">
                        <div class="flex items-center text-sm text-gray-600 mb-2">
                            <i class="fas fa-user w-6 text-purple-500"></i>
                            <span>${collaborator?.name || 'Colaborador não encontrado'}</span>
                        </div>
                        <div class="flex items-center text-sm text-gray-600">
                            <i class="fas fa-calendar w-6 text-blue-500"></i>
                            <span>${loanDate.toLocaleDateString('pt-BR')} (${daysAgo} ${daysAgo === 1 ? 'dia' : 'dias'})</span>
                        </div>
                    </div>
                    <button onclick="Views.confirmReturnLoan('${loan.id}')" class="w-full btn-success">
                        <i class="fas fa-check-circle mr-2"></i>
                        Registrar Devolução
                    </button>
                </div>
            `;
        }).join('');

        return `
            <div class="mb-4 flex items-center justify-between">
                <h2 class="text-2xl font-bold text-gray-800">
                    <i class="fas fa-exchange-alt text-orange-500 mr-2"></i>
                    Empréstimos Ativos (${activeLoans.length})
                </h2>
                <button onclick="Views.startLoanWorkflow()" class="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold active:bg-green-600">
                    <i class="fas fa-plus mr-1"></i>
                    Novo
                </button>
            </div>
            <div class="space-y-4">
                ${loansHTML}
            </div>
        `;
    },

    initLoansView() {
        // View já inicializada com onclick inline
    },

    /**
     * HISTORY VIEW
     */
    async renderHistory() {
        const history = await Storage.getHistory();
        const items = await Storage.getItems();
        const collaborators = await Storage.getCollaborators();

        if (history.length === 0) {
            return `
                <div class="empty-state">
                    <i class="fas fa-history"></i>
                    <h3 class="text-xl font-bold text-gray-700 mt-4 mb-2">Nenhum Histórico</h3>
                    <p class="text-gray-500">O histórico de empréstimos aparecerá aqui</p>
                </div>
            `;
        }

        const historyHTML = history.slice(0, 50).map(loan => {
            const item = items.find(i => i.id === loan.itemId);
            const collaborator = collaborators.find(c => c.id === loan.collaboratorId);
            const loanDate = new Date(loan.loanDate);
            const returnDate = new Date(loan.returnDate);
            const duration = Math.floor((returnDate - loanDate) / (1000 * 60 * 60 * 24));

            return `
                <div class="card">
                    <div class="flex items-start justify-between mb-2">
                        <h3 class="font-semibold text-gray-800">${item?.name || 'Item removido'}</h3>
                        <span class="badge badge-success">Devolvido</span>
                    </div>
                    <div class="text-sm text-gray-600 space-y-1">
                        <div class="flex items-center">
                            <i class="fas fa-user w-6 text-purple-500"></i>
                            <span>${collaborator?.name || 'Colaborador removido'}</span>
                        </div>
                        <div class="flex items-center">
                            <i class="fas fa-calendar w-6 text-blue-500"></i>
                            <span>${loanDate.toLocaleDateString('pt-BR')} - ${returnDate.toLocaleDateString('pt-BR')}</span>
                        </div>
                        <div class="flex items-center">
                            <i class="fas fa-clock w-6 text-orange-500"></i>
                            <span>${duration} ${duration === 1 ? 'dia' : 'dias'} de empréstimo</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="mb-4">
                <h2 class="text-2xl font-bold text-gray-800">
                    <i class="fas fa-history text-green-500 mr-2"></i>
                    Histórico (${history.length})
                </h2>
                <p class="text-sm text-gray-500 mt-1">Mostrando últimos 50 registros</p>
            </div>
            <div class="space-y-3">
                ${historyHTML}
            </div>
        `;
    },

    /**
     * SETTINGS VIEW
     */
    async renderSettings() {
        const settings = await Storage.getSettings();
        
        return `
            <div class="space-y-6">
                <h2 class="text-2xl font-bold text-gray-800">
                    <i class="fas fa-cog text-gray-600 mr-2"></i>
                    Configurações
                </h2>

                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="font-bold text-gray-800 mb-4">Dados</h3>
                    <div class="space-y-3">
                        <button id="exportBtn" class="w-full btn-primary">
                            <i class="fas fa-download mr-2"></i>
                            Exportar Dados (JSON)
                        </button>
                        <button id="importBtn" class="w-full btn-secondary">
                            <i class="fas fa-upload mr-2"></i>
                            Importar Dados
                        </button>
                        <button id="clearDataBtn" class="w-full btn-danger">
                            <i class="fas fa-trash mr-2"></i>
                            Limpar Todos os Dados
                        </button>
                    </div>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="font-bold text-gray-800 mb-4">Sobre</h3>
                    <div class="text-sm text-gray-600 space-y-2">
                        <p><strong>Versão:</strong> 1.0.0 MVP</p>
                        <p><strong>Build:</strong> Sprint 1</p>
                        <p><strong>Plataforma:</strong> PWA + Capacitor</p>
                    </div>
                </div>
            </div>
        `;
    },

    initSettingsView() {
        document.getElementById('exportBtn')?.addEventListener('click', async () => {
            const data = await Storage.exportData();
            const dataStr = JSON.stringify(data, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `shootertrack-backup-${Date.now()}.json`;
            link.click();
            App.showToast('Dados exportados com sucesso!', 'success');
        });

        document.getElementById('importBtn')?.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'application/json';
            input.onchange = async (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = async (event) => {
                        try {
                            const data = JSON.parse(event.target.result);
                            await Storage.importData(data);
                            App.showToast('Dados importados com sucesso!', 'success');
                            Views.render('home');
                        } catch (error) {
                            App.showToast('Erro ao importar dados', 'error');
                        }
                    };
                    reader.readAsText(file);
                }
            };
            input.click();
        });

        document.getElementById('clearDataBtn')?.addEventListener('click', () => {
            App.showModal({
                title: 'Limpar Dados',
                content: '<p class="text-center p-4">Tem certeza que deseja limpar TODOS os dados? Esta ação não pode ser desfeita!</p>',
                buttons: [
                    { text: 'Cancelar', class: 'btn-secondary', action: () => App.closeModal() },
                    {
                        text: 'Sim, Limpar Tudo',
                        class: 'btn-danger',
                        action: async () => {
                            await Storage.clear();
                            App.closeModal();
                            App.showToast('Todos os dados foram removidos', 'success');
                            Views.render('home');
                        }
                    }
                ]
            });
        });
    },

    // ============ HELPER METHODS ============

    async quickAddItem() {
        App.showModal({
            title: 'Novo Item',
            content: `
                <form id="addItemForm" class="p-4 space-y-4">
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Código QR</label>
                        <input type="text" id="itemQRCode" required placeholder="Ex: ITEM001" class="w-full">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Nome</label>
                        <input type="text" id="itemName" required placeholder="Ex: Glock 17">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Categoria</label>
                        <select id="itemCategory">
                            <option>Pistola</option>
                            <option>Rifle</option>
                            <option>Munição</option>
                            <option>Equipamento</option>
                            <option>Outros</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Descrição</label>
                        <textarea id="itemDescription" rows="3" placeholder="Descrição opcional"></textarea>
                    </div>
                </form>
            `,
            buttons: [
                { text: 'Cancelar', class: 'btn-secondary', action: () => App.closeModal() },
                {
                    text: 'Salvar',
                    class: 'btn-primary',
                    action: async () => {
                        const qrCode = document.getElementById('itemQRCode').value.trim();
                        const name = document.getElementById('itemName').value.trim();
                        const category = document.getElementById('itemCategory').value;
                        const description = document.getElementById('itemDescription').value.trim();

                        if (!qrCode || !name) {
                            App.showToast('Preencha os campos obrigatórios', 'warning');
                            return;
                        }

                        const existing = await Storage.findItemByQRCode(qrCode);
                        if (existing) {
                            App.showToast('Código QR já cadastrado', 'error');
                            return;
                        }

                        await Storage.addItem({ qrCode, name, category, description });
                        App.closeModal();
                        App.showToast('Item adicionado com sucesso!', 'success');
                        if (this.currentView === 'items') {
                            this.render('items');
                        }
                    }
                }
            ]
        });
    },

    async quickAddCollaborator() {
        App.showModal({
            title: 'Novo Colaborador',
            content: `
                <form id="addCollaboratorForm" class="p-4 space-y-4">
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Código QR</label>
                        <input type="text" id="collabQRCode" required placeholder="Ex: USER001">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Nome</label>
                        <input type="text" id="collabName" required placeholder="Ex: João Silva">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                        <input type="email" id="collabEmail" placeholder="joao@exemplo.com">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Telefone</label>
                        <input type="tel" id="collabPhone" placeholder="(11) 99999-9999">
                    </div>
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-2">Departamento</label>
                        <input type="text" id="collabDepartment" placeholder="Ex: Operações">
                    </div>
                </form>
            `,
            buttons: [
                { text: 'Cancelar', class: 'btn-secondary', action: () => App.closeModal() },
                {
                    text: 'Salvar',
                    class: 'btn-primary',
                    action: async () => {
                        const qrCode = document.getElementById('collabQRCode').value.trim();
                        const name = document.getElementById('collabName').value.trim();
                        const email = document.getElementById('collabEmail').value.trim();
                        const phone = document.getElementById('collabPhone').value.trim();
                        const department = document.getElementById('collabDepartment').value.trim();

                        if (!qrCode || !name) {
                            App.showToast('Preencha os campos obrigatórios', 'warning');
                            return;
                        }

                        const existing = await Storage.findCollaboratorByQRCode(qrCode);
                        if (existing) {
                            App.showToast('Código QR já cadastrado', 'error');
                            return;
                        }

                        await Storage.addCollaborator({ qrCode, name, email, phone, department });
                        App.closeModal();
                        App.showToast('Colaborador adicionado com sucesso!', 'success');
                        if (this.currentView === 'collaborators') {
                            this.render('collaborators');
                        }
                    }
                }
            ]
        });
    },

    showItemDetails(item) {
        App.showModal({
            title: 'Detalhes do Item',
            content: `
                <div class="p-6 space-y-4">
                    <div class="text-center mb-4">
                        <div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <i class="fas fa-box text-blue-600 text-3xl"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800">${item.name}</h3>
                        <p class="text-gray-500">${item.category}</p>
                        ${item.status === 'available' 
                            ? '<span class="badge badge-success mt-2">Disponível</span>'
                            : '<span class="badge badge-warning mt-2">Emprestado</span>'
                        }
                    </div>
                    <div class="border-t border-gray-200 pt-4 space-y-3 text-sm">
                        <div class="flex items-center">
                            <i class="fas fa-qrcode w-8 text-gray-400"></i>
                            <span class="font-mono">${item.qrCode}</span>
                        </div>
                        ${item.description ? `
                            <div class="flex items-start">
                                <i class="fas fa-info-circle w-8 text-gray-400 mt-1"></i>
                                <span class="text-gray-600">${item.description}</span>
                            </div>
                        ` : ''}
                        <div class="flex items-center">
                            <i class="fas fa-calendar w-8 text-gray-400"></i>
                            <span class="text-gray-600">${new Date(item.createdAt).toLocaleDateString('pt-BR')}</span>
                        </div>
                    </div>
                    <div class="border-t border-gray-200 pt-4">
                        <button onclick="Scanner.showQRCode('${item.qrCode}', '${item.name}')" class="w-full btn-primary mb-2">
                            <i class="fas fa-qrcode mr-2"></i>
                            Ver QR Code
                        </button>
                    </div>
                </div>
            `,
            buttons: [
                { text: 'Fechar', class: 'btn-secondary', action: () => App.closeModal() }
            ]
        });
    },

    showCollaboratorDetails(collaborator) {
        App.showModal({
            title: 'Detalhes do Colaborador',
            content: `
                <div class="p-6 space-y-4">
                    <div class="text-center mb-4">
                        <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <i class="fas fa-user text-purple-600 text-3xl"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800">${collaborator.name}</h3>
                        ${collaborator.department ? `<p class="text-gray-500">${collaborator.department}</p>` : ''}
                        ${collaborator.active 
                            ? '<span class="badge badge-success mt-2">Ativo</span>'
                            : '<span class="badge badge-danger mt-2">Inativo</span>'
                        }
                    </div>
                    <div class="border-t border-gray-200 pt-4 space-y-3 text-sm">
                        <div class="flex items-center">
                            <i class="fas fa-qrcode w-8 text-gray-400"></i>
                            <span class="font-mono">${collaborator.qrCode}</span>
                        </div>
                        ${collaborator.email ? `
                            <div class="flex items-center">
                                <i class="fas fa-envelope w-8 text-gray-400"></i>
                                <a href="mailto:${collaborator.email}" class="text-blue-600">${collaborator.email}</a>
                            </div>
                        ` : ''}
                        ${collaborator.phone ? `
                            <div class="flex items-center">
                                <i class="fas fa-phone w-8 text-gray-400"></i>
                                <a href="tel:${collaborator.phone}" class="text-blue-600">${collaborator.phone}</a>
                            </div>
                        ` : ''}
                        <div class="flex items-center">
                            <i class="fas fa-calendar w-8 text-gray-400"></i>
                            <span class="text-gray-600">${new Date(collaborator.createdAt).toLocaleDateString('pt-BR')}</span>
                        </div>
                    </div>
                    <div class="border-t border-gray-200 pt-4">
                        <button onclick="Scanner.showQRCode('${collaborator.qrCode}', '${collaborator.name}')" class="w-full btn-primary mb-2">
                            <i class="fas fa-qrcode mr-2"></i>
                            Ver QR Code
                        </button>
                    </div>
                </div>
            `,
            buttons: [
                { text: 'Fechar', class: 'btn-secondary', action: () => App.closeModal() }
            ]
        });
    },

    promptAddNewItem(qrCode) {
        App.showModal({
            title: 'Item Não Encontrado',
            content: `
                <div class="p-4 text-center">
                    <i class="fas fa-question-circle text-6xl text-gray-400 mb-4"></i>
                    <p class="text-gray-600 mb-4">O código <strong class="font-mono">${qrCode}</strong> não está cadastrado.</p>
                    <p class="text-gray-600">Deseja cadastrar um novo item?</p>
                </div>
            `,
            buttons: [
                { text: 'Cancelar', class: 'btn-secondary', action: () => App.closeModal() },
                {
                    text: 'Cadastrar Item',
                    class: 'btn-primary',
                    action: () => {
                        App.closeModal();
                        setTimeout(() => {
                            this.quickAddItem();
                            setTimeout(() => {
                                document.getElementById('itemQRCode').value = qrCode;
                            }, 100);
                        }, 300);
                    }
                }
            ]
        });
    },

    promptAddNewCollaborator(qrCode) {
        App.showModal({
            title: 'Colaborador Não Encontrado',
            content: `
                <div class="p-4 text-center">
                    <i class="fas fa-question-circle text-6xl text-gray-400 mb-4"></i>
                    <p class="text-gray-600 mb-4">O código <strong class="font-mono">${qrCode}</strong> não está cadastrado.</p>
                    <p class="text-gray-600">Deseja cadastrar um novo colaborador?</p>
                </div>
            `,
            buttons: [
                { text: 'Cancelar', class: 'btn-secondary', action: () => App.closeModal() },
                {
                    text: 'Cadastrar Colaborador',
                    class: 'btn-primary',
                    action: () => {
                        App.closeModal();
                        setTimeout(() => {
                            this.quickAddCollaborator();
                            setTimeout(() => {
                                document.getElementById('collabQRCode').value = qrCode;
                            }, 100);
                        }, 300);
                    }
                }
            ]
        });
    },

    async startLoanWorkflow() {
        const items = await Storage.getItems();
        const availableItems = items.filter(i => i.status === 'available');
        
        if (availableItems.length === 0) {
            App.showToast('Não há itens disponíveis para empréstimo', 'warning');
            return;
        }

        // Passo 1: Scan do item
        App.showToast('Escaneie o item para empréstimo', 'info');
        Scanner.startScan(async (itemQRCode) => {
            const item = await Storage.findItemByQRCode(itemQRCode);
            
            if (!item) {
                App.showToast('Item não encontrado', 'error');
                return;
            }

            if (item.status !== 'available') {
                App.showToast('Este item já está emprestado', 'warning');
                return;
            }

            // Passo 2: Scan do colaborador
            setTimeout(() => {
                App.showToast('Agora escaneie o colaborador', 'info');
                Scanner.startScan(async (collabQRCode) => {
                    const collaborator = await Storage.findCollaboratorByQRCode(collabQRCode);
                    
                    if (!collaborator) {
                        App.showToast('Colaborador não encontrado', 'error');
                        return;
                    }

                    if (!collaborator.active) {
                        App.showToast('Colaborador inativo', 'warning');
                        return;
                    }

                    // Confirmar empréstimo
                    App.showModal({
                        title: 'Confirmar Empréstimo',
                        content: `
                            <div class="p-6 space-y-4">
                                <div class="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                                    <div class="flex items-center mb-2">
                                        <i class="fas fa-box text-blue-600 mr-3 text-xl"></i>
                                        <div>
                                            <p class="font-semibold text-gray-800">${item.name}</p>
                                            <p class="text-sm text-gray-500">${item.category}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex items-center justify-center">
                                    <i class="fas fa-arrow-down text-3xl text-gray-400"></i>
                                </div>
                                <div class="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
                                    <div class="flex items-center">
                                        <i class="fas fa-user text-purple-600 mr-3 text-xl"></i>
                                        <div>
                                            <p class="font-semibold text-gray-800">${collaborator.name}</p>
                                            <p class="text-sm text-gray-500">${collaborator.department || 'Sem departamento'}</p>
                                        </div>
                                    </div>
                                </div>
                                <p class="text-center text-sm text-gray-600">
                                    Confirmar este empréstimo?
                                </p>
                            </div>
                        `,
                        buttons: [
                            { text: 'Cancelar', class: 'btn-secondary', action: () => App.closeModal() },
                            {
                                text: 'Confirmar Empréstimo',
                                class: 'btn-success',
                                action: async () => {
                                    await Storage.createLoan(item.id, collaborator.id);
                                    App.closeModal();
                                    App.showToast('Empréstimo registrado com sucesso!', 'success');
                                    this.render('loans');
                                }
                            }
                        ]
                    });
                });
            }, 500);
        });
    },

    async confirmReturnLoan(loanId) {
        const loans = await Storage.getLoans();
        const loan = loans.find(l => l.id === loanId);
        
        if (!loan) {
            App.showToast('Empréstimo não encontrado', 'error');
            return;
        }

        const items = await Storage.getItems();
        const collaborators = await Storage.getCollaborators();
        const item = items.find(i => i.id === loan.itemId);
        const collaborator = collaborators.find(c => c.id === loan.collaboratorId);

        App.showModal({
            title: 'Confirmar Devolução',
            content: `
                <div class="p-6 space-y-4">
                    <div class="text-center">
                        <i class="fas fa-undo text-5xl text-green-500 mb-3"></i>
                        <h3 class="text-xl font-bold text-gray-800 mb-2">Registrar Devolução</h3>
                    </div>
                    <div class="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                        <p><strong>Item:</strong> ${item?.name || 'Não encontrado'}</p>
                        <p><strong>Colaborador:</strong> ${collaborator?.name || 'Não encontrado'}</p>
                        <p><strong>Data Empréstimo:</strong> ${new Date(loan.loanDate).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <p class="text-center text-gray-600">Confirmar a devolução deste item?</p>
                </div>
            `,
            buttons: [
                { text: 'Cancelar', class: 'btn-secondary', action: () => App.closeModal() },
                {
                    text: 'Confirmar Devolução',
                    class: 'btn-success',
                    action: async () => {
                        await Storage.returnLoan(loanId);
                        App.closeModal();
                        App.showToast('Devolução registrada com sucesso!', 'success');
                        this.render('loans');
                    }
                }
            ]
        });
    }
};
