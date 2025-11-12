/**
 * ShooterTrack CTA - Scanner Module
 * Scanner QR Code nativo usando @capacitor-community/barcode-scanner
 */

const Scanner = {
    isScanning: false,
    scanCallback: null,

    /**
     * Verificar permissões de câmera
     */
    async checkPermissions() {
        try {
            const BarcodeScanner = window.Capacitor?.Plugins?.BarcodeScanner;
            
            if (!BarcodeScanner) {
                console.warn('BarcodeScanner plugin não disponível - modo web');
                return { granted: false, webMode: true };
            }

            const status = await BarcodeScanner.checkPermission({ force: true });
            
            if (status.granted) {
                return { granted: true };
            }

            if (status.denied) {
                // Permissão negada permanentemente
                return { granted: false, denied: true };
            }

            // Solicitar permissão
            const permission = await BarcodeScanner.checkPermission({ force: true });
            return { granted: permission.granted };

        } catch (error) {
            console.error('Erro ao verificar permissões:', error);
            return { granted: false, error: error.message };
        }
    },

    /**
     * Preparar interface para scanning
     */
    prepareScanning() {
        // Esconder body para mostrar a câmera
        document.body.style.opacity = '0';
        document.body.style.background = 'transparent';
        
        // Criar overlay do scanner
        const overlay = document.createElement('div');
        overlay.id = 'scannerOverlay';
        overlay.className = 'scanner-overlay';
        overlay.innerHTML = `
            <div class="scanner-instructions">
                <i class="fas fa-qrcode text-2xl mb-2"></i>
                <p>Aponte a câmera para o QR Code</p>
            </div>
            <div class="scanner-frame"></div>
            <button class="scanner-cancel" onclick="Scanner.stopScan()">
                <i class="fas fa-times mr-2"></i>
                Cancelar
            </button>
        `;
        document.body.appendChild(overlay);
    },

    /**
     * Limpar interface de scanning
     */
    cleanupScanning() {
        // Restaurar body
        document.body.style.opacity = '1';
        document.body.style.background = '';
        
        // Remover overlay
        const overlay = document.getElementById('scannerOverlay');
        if (overlay) {
            overlay.remove();
        }
    },

    /**
     * Iniciar scan de QR Code
     */
    async startScan(callback) {
        if (this.isScanning) {
            console.warn('Scanner já está ativo');
            return;
        }

        this.scanCallback = callback;

        // Verificar permissões
        const permission = await this.checkPermissions();
        
        if (permission.webMode) {
            // Modo Web - usar input de texto como fallback
            this.webModeFallback();
            return;
        }

        if (!permission.granted) {
            if (permission.denied) {
                App.showToast('Permissão de câmera negada. Ative nas configurações do dispositivo.', 'error');
            } else {
                App.showToast('Permissão de câmera necessária para escanear QR Codes', 'error');
            }
            return;
        }

        try {
            this.isScanning = true;
            const BarcodeScanner = window.Capacitor.Plugins.BarcodeScanner;

            // Preparar UI
            this.prepareScanning();

            // Iniciar scan
            const result = await BarcodeScanner.startScan();

            // Processar resultado
            if (result.hasContent) {
                if (this.scanCallback) {
                    this.scanCallback(result.content);
                }
                App.showToast('QR Code escaneado com sucesso!', 'success');
            }

        } catch (error) {
            console.error('Erro ao escanear:', error);
            App.showToast('Erro ao escanear QR Code: ' + error.message, 'error');
        } finally {
            this.stopScan();
        }
    },

    /**
     * Parar scan
     */
    async stopScan() {
        if (!this.isScanning) return;

        try {
            const BarcodeScanner = window.Capacitor?.Plugins?.BarcodeScanner;
            if (BarcodeScanner) {
                await BarcodeScanner.stopScan();
            }
        } catch (error) {
            console.error('Erro ao parar scan:', error);
        } finally {
            this.isScanning = false;
            this.cleanupScanning();
        }
    },

    /**
     * Modo Web - Fallback com input manual
     */
    webModeFallback() {
        App.showModal({
            title: 'Escanear QR Code',
            content: `
                <div class="p-4">
                    <p class="text-gray-600 mb-4">
                        <i class="fas fa-info-circle text-blue-500 mr-2"></i>
                        Scanner de câmera disponível apenas em dispositivos móveis.
                        Digite o código manualmente:
                    </p>
                    <input 
                        type="text" 
                        id="manualQRCode" 
                        placeholder="Digite o código QR"
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                        autocomplete="off"
                    >
                </div>
            `,
            buttons: [
                {
                    text: 'Cancelar',
                    class: 'btn-secondary',
                    action: () => App.closeModal()
                },
                {
                    text: 'Confirmar',
                    class: 'btn-primary',
                    action: () => {
                        const code = document.getElementById('manualQRCode').value.trim();
                        if (code) {
                            if (this.scanCallback) {
                                this.scanCallback(code);
                            }
                            App.closeModal();
                            App.showToast('Código registrado!', 'success');
                        } else {
                            App.showToast('Digite um código válido', 'warning');
                        }
                    }
                }
            ]
        });

        // Focus no input após um pequeno delay
        setTimeout(() => {
            const input = document.getElementById('manualQRCode');
            if (input) input.focus();
        }, 300);
    },

    /**
     * Gerar QR Code (para visualização/impressão)
     */
    generateQRCodeURL(text) {
        // Usar API gratuita do QR Server
        const size = '300x300';
        return `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${encodeURIComponent(text)}`;
    },

    /**
     * Mostrar QR Code em modal
     */
    showQRCode(text, title = 'QR Code') {
        const qrUrl = this.generateQRCodeURL(text);
        
        App.showModal({
            title: title,
            content: `
                <div class="p-6 text-center">
                    <img src="${qrUrl}" alt="QR Code" class="mx-auto mb-4 border-4 border-gray-200 rounded-lg">
                    <p class="text-lg font-mono bg-gray-100 px-4 py-2 rounded">${text}</p>
                    <p class="text-sm text-gray-500 mt-2">Código: ${text}</p>
                </div>
            `,
            buttons: [
                {
                    text: 'Fechar',
                    class: 'btn-primary',
                    action: () => App.closeModal()
                }
            ]
        });
    }
};

// Listener para evento de volta do Android
document.addEventListener('backbutton', (e) => {
    if (Scanner.isScanning) {
        e.preventDefault();
        Scanner.stopScan();
    }
}, false);
