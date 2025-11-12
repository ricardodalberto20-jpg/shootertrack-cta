/**
 * ShooterTrack CTA - Storage Module
 * Gerenciamento de dados usando Capacitor Storage API
 */

const Storage = {
    // Chaves de armazenamento
    KEYS: {
        ITEMS: 'shootertrack_items',
        COLLABORATORS: 'shootertrack_collaborators',
        LOANS: 'shootertrack_loans',
        HISTORY: 'shootertrack_history',
        SETTINGS: 'shootertrack_settings'
    },

    /**
     * Salvar dados no storage
     */
    async set(key, value) {
        try {
            const jsonValue = JSON.stringify(value);
            if (window.Capacitor && window.Capacitor.Plugins.Storage) {
                await window.Capacitor.Plugins.Storage.set({ key, value: jsonValue });
            } else {
                localStorage.setItem(key, jsonValue);
            }
            return true;
        } catch (error) {
            console.error('Storage.set error:', error);
            return false;
        }
    },

    /**
     * Recuperar dados do storage
     */
    async get(key) {
        try {
            let value;
            if (window.Capacitor && window.Capacitor.Plugins.Storage) {
                const result = await window.Capacitor.Plugins.Storage.get({ key });
                value = result.value;
            } else {
                value = localStorage.getItem(key);
            }
            return value ? JSON.parse(value) : null;
        } catch (error) {
            console.error('Storage.get error:', error);
            return null;
        }
    },

    /**
     * Remover item do storage
     */
    async remove(key) {
        try {
            if (window.Capacitor && window.Capacitor.Plugins.Storage) {
                await window.Capacitor.Plugins.Storage.remove({ key });
            } else {
                localStorage.removeItem(key);
            }
            return true;
        } catch (error) {
            console.error('Storage.remove error:', error);
            return false;
        }
    },

    /**
     * Limpar todo o storage
     */
    async clear() {
        try {
            if (window.Capacitor && window.Capacitor.Plugins.Storage) {
                await window.Capacitor.Plugins.Storage.clear();
            } else {
                localStorage.clear();
            }
            return true;
        } catch (error) {
            console.error('Storage.clear error:', error);
            return false;
        }
    },

    // ============ ITENS ============

    async getItems() {
        const items = await this.get(this.KEYS.ITEMS);
        return items || [];
    },

    async saveItems(items) {
        return await this.set(this.KEYS.ITEMS, items);
    },

    async addItem(item) {
        const items = await this.getItems();
        const newItem = {
            id: this.generateId(),
            qrCode: item.qrCode,
            name: item.name,
            category: item.category || 'Outros',
            description: item.description || '',
            status: 'available', // available, loaned
            createdAt: new Date().toISOString()
        };
        items.push(newItem);
        await this.saveItems(items);
        return newItem;
    },

    async updateItem(itemId, updates) {
        const items = await this.getItems();
        const index = items.findIndex(i => i.id === itemId);
        if (index !== -1) {
            items[index] = { ...items[index], ...updates };
            await this.saveItems(items);
            return items[index];
        }
        return null;
    },

    async deleteItem(itemId) {
        const items = await this.getItems();
        const filtered = items.filter(i => i.id !== itemId);
        return await this.saveItems(filtered);
    },

    async findItemByQRCode(qrCode) {
        const items = await this.getItems();
        return items.find(i => i.qrCode === qrCode);
    },

    // ============ COLABORADORES ============

    async getCollaborators() {
        const collaborators = await this.get(this.KEYS.COLLABORATORS);
        return collaborators || [];
    },

    async saveCollaborators(collaborators) {
        return await this.set(this.KEYS.COLLABORATORS, collaborators);
    },

    async addCollaborator(collaborator) {
        const collaborators = await this.getCollaborators();
        const newCollaborator = {
            id: this.generateId(),
            qrCode: collaborator.qrCode,
            name: collaborator.name,
            email: collaborator.email || '',
            phone: collaborator.phone || '',
            department: collaborator.department || '',
            active: true,
            createdAt: new Date().toISOString()
        };
        collaborators.push(newCollaborator);
        await this.saveCollaborators(collaborators);
        return newCollaborator;
    },

    async updateCollaborator(collaboratorId, updates) {
        const collaborators = await this.getCollaborators();
        const index = collaborators.findIndex(c => c.id === collaboratorId);
        if (index !== -1) {
            collaborators[index] = { ...collaborators[index], ...updates };
            await this.saveCollaborators(collaborators);
            return collaborators[index];
        }
        return null;
    },

    async deleteCollaborator(collaboratorId) {
        const collaborators = await this.getCollaborators();
        const filtered = collaborators.filter(c => c.id !== collaboratorId);
        return await this.saveCollaborators(filtered);
    },

    async findCollaboratorByQRCode(qrCode) {
        const collaborators = await this.getCollaborators();
        return collaborators.find(c => c.qrCode === qrCode);
    },

    // ============ EMPRÉSTIMOS ============

    async getLoans() {
        const loans = await this.get(this.KEYS.LOANS);
        return loans || [];
    },

    async saveLoans(loans) {
        return await this.set(this.KEYS.LOANS, loans);
    },

    async createLoan(itemId, collaboratorId) {
        const loans = await this.getLoans();
        const newLoan = {
            id: this.generateId(),
            itemId,
            collaboratorId,
            loanDate: new Date().toISOString(),
            returnDate: null,
            status: 'active', // active, returned
            notes: ''
        };
        loans.push(newLoan);
        await this.saveLoans(loans);
        
        // Atualizar status do item
        await this.updateItem(itemId, { status: 'loaned' });
        
        return newLoan;
    },

    async returnLoan(loanId) {
        const loans = await this.getLoans();
        const loan = loans.find(l => l.id === loanId);
        if (loan) {
            loan.status = 'returned';
            loan.returnDate = new Date().toISOString();
            await this.saveLoans(loans);
            
            // Atualizar status do item
            await this.updateItem(loan.itemId, { status: 'available' });
            
            // Adicionar ao histórico
            await this.addHistory(loan);
            
            return loan;
        }
        return null;
    },

    async getActiveLoans() {
        const loans = await this.getLoans();
        return loans.filter(l => l.status === 'active');
    },

    async getLoansByCollaborator(collaboratorId) {
        const loans = await this.getLoans();
        return loans.filter(l => l.collaboratorId === collaboratorId && l.status === 'active');
    },

    async getLoansByItem(itemId) {
        const loans = await this.getLoans();
        return loans.filter(l => l.itemId === itemId && l.status === 'active');
    },

    // ============ HISTÓRICO ============

    async getHistory() {
        const history = await this.get(this.KEYS.HISTORY);
        return history || [];
    },

    async saveHistory(history) {
        return await this.set(this.KEYS.HISTORY, history);
    },

    async addHistory(loan) {
        const history = await this.getHistory();
        history.unshift(loan); // Adiciona no início
        // Manter apenas os últimos 500 registros
        if (history.length > 500) {
            history.splice(500);
        }
        await this.saveHistory(history);
    },

    // ============ CONFIGURAÇÕES ============

    async getSettings() {
        const settings = await this.get(this.KEYS.SETTINGS);
        return settings || {
            theme: 'light',
            notifications: true,
            soundEffects: true,
            autoBackup: false
        };
    },

    async saveSettings(settings) {
        return await this.set(this.KEYS.SETTINGS, settings);
    },

    // ============ UTILITÁRIOS ============

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    async exportData() {
        const data = {
            items: await this.getItems(),
            collaborators: await this.getCollaborators(),
            loans: await this.getLoans(),
            history: await this.getHistory(),
            settings: await this.getSettings(),
            exportDate: new Date().toISOString(),
            version: '1.0.0'
        };
        return data;
    },

    async importData(data) {
        try {
            if (data.items) await this.saveItems(data.items);
            if (data.collaborators) await this.saveCollaborators(data.collaborators);
            if (data.loans) await this.saveLoans(data.loans);
            if (data.history) await this.saveHistory(data.history);
            if (data.settings) await this.saveSettings(data.settings);
            return true;
        } catch (error) {
            console.error('Import error:', error);
            return false;
        }
    },

    async initializeSampleData() {
        const items = await this.getItems();
        const collaborators = await this.getCollaborators();
        
        if (items.length === 0) {
            // Adicionar itens de exemplo
            await this.addItem({
                qrCode: 'ITEM001',
                name: 'Glock 17',
                category: 'Pistola',
                description: '9mm - Uso operacional'
            });
            await this.addItem({
                qrCode: 'ITEM002',
                name: 'AR-15',
                category: 'Rifle',
                description: '5.56mm - Uso tático'
            });
        }
        
        if (collaborators.length === 0) {
            // Adicionar colaboradores de exemplo
            await this.addCollaborator({
                qrCode: 'USER001',
                name: 'João Silva',
                email: 'joao.silva@example.com',
                department: 'Operações'
            });
            await this.addCollaborator({
                qrCode: 'USER002',
                name: 'Maria Santos',
                email: 'maria.santos@example.com',
                department: 'Administração'
            });
        }
    }
};
