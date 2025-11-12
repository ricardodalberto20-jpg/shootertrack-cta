# ShooterTrack CTA - MVP Sprint 1

Sistema de Controle de Estoque com Scanner QR Code Nativo

## 🎯 Funcionalidades MVP (Sprint 1)

✅ **Scanner QR Code Nativo**
- iOS + Android usando @capacitor-community/barcode-scanner
- Fallback para input manual em modo web
- Permissões de câmera gerenciadas automaticamente

✅ **Cadastro de Itens**
- Adicionar, visualizar e gerenciar itens
- Categorização (Pistola, Rifle, Munição, Equipamento, Outros)
- Status: Disponível / Emprestado
- Geração de QR Code para impressão

✅ **Cadastro de Colaboradores**
- Gerenciar pessoas autorizadas
- Informações: Nome, Email, Telefone, Departamento
- Status: Ativo / Inativo
- Geração de QR Code para identificação

✅ **Fluxo de Empréstimo/Devolução**
- Workflow guiado com scanner
- Associação Item ↔ Colaborador
- Registro de data/hora
- Histórico completo

✅ **Storage Persistente**
- Capacitor Storage API (nativo)
- Fallback para localStorage (web)
- Export/Import de dados (JSON)

✅ **Interface Mobile Otimizada**
- Design responsivo
- Navegação inferior (tabs)
- Menu lateral com ações rápidas
- Toast notifications

## 🛠️ Tecnologias

- **Frontend**: HTML5 + Tailwind CSS + Vanilla JavaScript
- **Mobile**: Capacitor 5 (iOS + Android)
- **Scanner**: @capacitor-community/barcode-scanner
- **Storage**: Capacitor Storage API
- **PWA**: Service Worker + Manifest

## 📦 Estrutura do Projeto

```
shootertrack-cta/
├── www/                    # Web app (PWA)
│   ├── index.html         # HTML principal
│   ├── manifest.json      # PWA manifest
│   ├── sw.js             # Service Worker
│   ├── css/
│   │   └── styles.css    # Estilos customizados
│   ├── js/
│   │   ├── storage.js    # Módulo de armazenamento
│   │   ├── scanner.js    # Módulo de scanner QR
│   │   ├── views.js      # Gerenciamento de telas
│   │   └── app.js        # Aplicação principal
│   └── assets/           # Imagens e ícones
├── android/              # Projeto Android nativo
├── ios/                  # Projeto iOS nativo
├── capacitor.config.json # Configuração Capacitor
└── package.json          # Dependências npm
```

## 🚀 Como Executar

### Modo Web (Desenvolvimento)
```bash
npm run dev
# Abre http://localhost:8080
```

### Sincronizar Código
```bash
npm run sync
# Copia código web para plataformas nativas
```

### Testar em Android
```bash
npm run android
# Abre Android Studio
```

### Testar em iOS
```bash
npm run ios
# Abre Xcode
```

## 📱 Como Testar o Scanner

### Em Dispositivos Móveis (iOS/Android)
1. Executar `npm run sync`
2. Abrir projeto no Android Studio ou Xcode
3. Conectar dispositivo físico via USB
4. Build e instalar app
5. Escanear QR codes reais

### No Navegador (Modo Web)
1. Abrir app no navegador
2. Clicar em "Escanear QR Code"
3. Sistema detectará modo web automaticamente
4. Usar input manual de código

## 🔐 Permissões

### Android
- `CAMERA` - Scanner QR Code
- `INTERNET` - Requisições web

### iOS
- `NSCameraUsageDescription` - Scanner QR Code (configurado automaticamente)

## 💾 Armazenamento de Dados

Todos os dados são armazenados localmente no dispositivo:

- **Itens**: Lista completa de equipamentos
- **Colaboradores**: Pessoas autorizadas
- **Empréstimos Ativos**: Empréstimos em andamento
- **Histórico**: Últimos 500 empréstimos devolvidos
- **Configurações**: Preferências do usuário

### Export/Import
- **Formato**: JSON
- **Localização**: Configurações → Exportar Dados
- **Backup**: Recomendado fazer backup regular

## 🎨 Design System

### Cores Principais
- **Primária (Blue)**: #3b82f6 - Ações principais
- **Sucesso (Green)**: #10b981 - Disponível, confirmações
- **Aviso (Orange)**: #f59e0b - Emprestado, alertas
- **Erro (Red)**: #ef4444 - Erros, exclusões
- **Info (Purple)**: #8b5cf6 - Colaboradores

### Componentes
- Cards com shadow
- Botões com estados ativos
- Badges de status
- Toast notifications
- Modais centralizados
- Navegação inferior (tabs)

## 📊 Dados de Exemplo

O app vem com dados de exemplo pré-carregados:

**Itens:**
- ITEM001 - Glock 17 (Pistola)
- ITEM002 - AR-15 (Rifle)

**Colaboradores:**
- USER001 - João Silva (Operações)
- USER002 - Maria Santos (Administração)

## 🔄 Próximas Sprints

### Sprint 2 - UX/Admin (4-6h)
- [ ] Ícones PWA customizados
- [ ] Filtros e busca
- [ ] Ordenação de listas
- [ ] Edição de itens/colaboradores
- [ ] Confirmações de exclusão
- [ ] Validações de formulário

### Sprint 3 - Relatórios (3-4h)
- [ ] Dashboard com gráficos
- [ ] Relatório de itens mais emprestados
- [ ] Relatório de colaboradores mais ativos
- [ ] Tempo médio de empréstimo
- [ ] Export de relatórios (PDF/CSV)

### Sprint 4 - Deploy (2-3h)
- [ ] Build de produção
- [ ] Otimização de assets
- [ ] APK assinado (Android)
- [ ] IPA (iOS)
- [ ] Testes finais em dispositivos

## 🐛 Troubleshooting

### Scanner não funciona no Android
- Verificar se permissão de câmera foi concedida
- Testar em dispositivo físico (emulador pode não ter câmera)
- Checar logs: `adb logcat | grep Capacitor`

### Dados não persistem
- Verificar se Storage API está disponível
- Checar console do navegador para erros
- Testar export/import manual

### Build Android falha
- Executar `npm run sync` antes do build
- Verificar AndroidManifest.xml para permissões
- Limpar build: `cd android && ./gradlew clean`

## 📝 Notas de Desenvolvimento

- **Versão Capacitor**: 5.7.8 (compatível com barcode-scanner 4.0.1)
- **Target Android**: API 33+ (Android 13+)
- **Target iOS**: iOS 13+
- **Node.js**: 20+
- **npm**: 10+

## 📄 Licença

MVP - Projeto interno ShooterTrack CTA

---

**Status**: ✅ Sprint 1 COMPLETO
**Tempo de Desenvolvimento**: ~6-8 horas (estimado)
**Data**: 2025-01-11
