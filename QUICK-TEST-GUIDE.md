# 🧪 ShooterTrack CTA - Guia de Teste Rápido

## ✅ Checklist de Testes MVP Sprint 1

### 1. Acesso ao App (Web)
- [ ] Abrir URL: https://5060-il3cs1bh0skq5tjtxuojz-8f57ffe2.sandbox.novita.ai
- [ ] App carrega loading screen
- [ ] Transição para tela Home
- [ ] Toast de boas-vindas aparece

### 2. Navegação Básica
- [ ] Clicar em "Início" (Home) - Mostra dashboard
- [ ] Clicar em "Scan" - Mostra opções de scanner
- [ ] Clicar em "Itens" - Lista 2 itens de exemplo
- [ ] Clicar em "Pessoas" - Lista 2 colaboradores de exemplo
- [ ] Menu hamburguer abre menu lateral
- [ ] Menu lateral fecha ao clicar fora

### 3. Home Dashboard
- [ ] Mostra "2" em Total de Itens
- [ ] Mostra "2" em Disponíveis
- [ ] Mostra "0" em Empréstimo
- [ ] Mostra "2" em Colaboradores
- [ ] Botão "Escanear QR Code" funciona
- [ ] Botão "Adicionar Item" funciona
- [ ] Botão "Adicionar Colaborador" funciona

### 4. Scanner (Modo Web - Input Manual)
**Escanear Item:**
- [ ] Ir para "Scan" → "Escanear Item"
- [ ] Modal aparece com input manual
- [ ] Digitar "ITEM001" e confirmar
- [ ] Mostra detalhes do "Glock 17"
- [ ] Botão "Ver QR Code" exibe QR Code gerado

**Escanear Colaborador:**
- [ ] Ir para "Scan" → "Escanear Colaborador"
- [ ] Modal aparece com input manual
- [ ] Digitar "USER001" e confirmar
- [ ] Mostra detalhes de "João Silva"
- [ ] Botão "Ver QR Code" exibe QR Code gerado

**Item Não Cadastrado:**
- [ ] Ir para "Scan" → "Escanear Item"
- [ ] Digitar "ITEM999" e confirmar
- [ ] Modal pergunta se deseja cadastrar
- [ ] Clicar "Cadastrar Item"
- [ ] Formulário abre com código pré-preenchido

### 5. Cadastro de Itens
**Via Botão "Adicionar Item" (Home):**
- [ ] Clicar no botão verde "Adicionar Item"
- [ ] Modal de cadastro abre
- [ ] Campos: Código QR, Nome, Categoria, Descrição
- [ ] Preencher dados de teste:
  - Código: ITEM003
  - Nome: Remington 870
  - Categoria: Rifle
  - Descrição: 12 gauge
- [ ] Clicar "Salvar"
- [ ] Toast de sucesso aparece
- [ ] Item aparece na lista (se estiver na view Itens)

**Validação:**
- [ ] Tentar adicionar item com código duplicado
- [ ] Toast de erro aparece
- [ ] Item não é cadastrado

### 6. Cadastro de Colaboradores
**Via Botão "Adicionar Colaborador" (Home):**
- [ ] Clicar no botão roxo "Adicionar Colaborador"
- [ ] Modal de cadastro abre
- [ ] Campos: Código QR, Nome, Email, Telefone, Departamento
- [ ] Preencher dados de teste:
  - Código: USER003
  - Nome: Carlos Oliveira
  - Email: carlos@example.com
  - Telefone: (11) 98765-4321
  - Departamento: Segurança
- [ ] Clicar "Salvar"
- [ ] Toast de sucesso aparece
- [ ] Colaborador aparece na lista (se estiver na view Colaboradores)

**Validação:**
- [ ] Tentar adicionar colaborador com código duplicado
- [ ] Toast de erro aparece
- [ ] Colaborador não é cadastrado

### 7. Lista de Itens
- [ ] Ir para "Itens"
- [ ] Ver todos os itens cadastrados
- [ ] Clicar em um item da lista
- [ ] Modal de detalhes abre
- [ ] Ver informações: Nome, Categoria, Código QR, Data
- [ ] Botão "Ver QR Code" funciona
- [ ] Fechar modal

### 8. Lista de Colaboradores
- [ ] Ir para "Pessoas"
- [ ] Ver todos os colaboradores cadastrados
- [ ] Clicar em um colaborador da lista
- [ ] Modal de detalhes abre
- [ ] Ver informações: Nome, Departamento, Email, Telefone, Código QR, Data
- [ ] Links de email e telefone funcionam (abrem apps nativos se disponível)
- [ ] Botão "Ver QR Code" funciona
- [ ] Fechar modal

### 9. Fluxo de Empréstimo Completo
**Criar Empréstimo:**
- [ ] Ir para "Scan" → "Criar Empréstimo (Scan)"
- [ ] Toast: "Escaneie o item para empréstimo"
- [ ] Digitar "ITEM001" (Glock 17)
- [ ] Toast: "Agora escaneie o colaborador"
- [ ] Digitar "USER001" (João Silva)
- [ ] Modal de confirmação aparece mostrando:
  - Item: Glock 17 (Pistola)
  - Seta para baixo
  - Colaborador: João Silva (Operações)
- [ ] Clicar "Confirmar Empréstimo"
- [ ] Toast de sucesso: "Empréstimo registrado com sucesso!"
- [ ] Redireciona para view "Empréstimos Ativos"

**Verificar Empréstimo:**
- [ ] Menu → "Empréstimos Ativos"
- [ ] Card do empréstimo aparece
- [ ] Mostra: Glock 17 → João Silva
- [ ] Mostra data do empréstimo
- [ ] Badge "Em uso" aparece
- [ ] Botão "Registrar Devolução" está disponível

**Verificar Status do Item:**
- [ ] Ir para "Itens"
- [ ] Glock 17 mostra badge "Emprestado"
- [ ] Outros itens mostram badge "Disponível"

**Verificar Home:**
- [ ] Ir para "Início"
- [ ] "Disponíveis" mostra "1" (era 2, agora é 1)
- [ ] "Em Empréstimo" mostra "1" (era 0, agora é 1)
- [ ] Seção "Empréstimos Ativos (1)" aparece
- [ ] Botão "Ver Todos os Empréstimos" funciona

### 10. Devolução de Item
**Registrar Devolução:**
- [ ] Menu → "Empréstimos Ativos"
- [ ] Clicar "Registrar Devolução" no empréstimo
- [ ] Modal de confirmação aparece
- [ ] Mostra: Item, Colaborador, Data Empréstimo
- [ ] Clicar "Confirmar Devolução"
- [ ] Toast de sucesso: "Devolução registrada com sucesso!"
- [ ] Empréstimo desaparece da lista

**Verificar Mudanças:**
- [ ] Ir para "Itens"
- [ ] Glock 17 volta a mostrar badge "Disponível"
- [ ] Ir para "Início"
- [ ] "Disponíveis" volta para "2"
- [ ] "Em Empréstimo" volta para "0"
- [ ] Seção "Empréstimos Ativos" desaparece

**Verificar Histórico:**
- [ ] Menu → "Histórico"
- [ ] Empréstimo devolvido aparece na lista
- [ ] Mostra: Item, Colaborador, Datas, Duração
- [ ] Badge "Devolvido" aparece

### 11. Validações de Empréstimo
**Item Já Emprestado:**
- [ ] Criar empréstimo com ITEM001 para USER001
- [ ] Tentar criar outro empréstimo com ITEM001
- [ ] Toast de aviso: "Este item já está emprestado"

**Item Não Encontrado:**
- [ ] Tentar criar empréstimo com ITEM999
- [ ] Toast de erro: "Item não encontrado"

**Colaborador Não Encontrado:**
- [ ] Escanear item válido (ITEM002)
- [ ] Escanear colaborador inválido (USER999)
- [ ] Toast de erro: "Colaborador não encontrado"

### 12. Export/Import de Dados
**Exportar:**
- [ ] Menu → "Configurações"
- [ ] Clicar "Exportar Dados (JSON)"
- [ ] Arquivo JSON é baixado
- [ ] Nome: `shootertrack-backup-[timestamp].json`
- [ ] Abrir arquivo e verificar estrutura:
  ```json
  {
    "items": [...],
    "collaborators": [...],
    "loans": [...],
    "history": [...],
    "settings": {...},
    "exportDate": "...",
    "version": "1.0.0"
  }
  ```

**Importar:**
- [ ] Configurações → "Importar Dados"
- [ ] Selecionar arquivo JSON exportado anteriormente
- [ ] Toast de sucesso: "Dados importados com sucesso!"
- [ ] Ir para Home e verificar que dados foram restaurados

### 13. Limpar Dados
- [ ] Configurações → "Limpar Todos os Dados"
- [ ] Modal de confirmação aparece
- [ ] Aviso de ação irreversível
- [ ] Clicar "Sim, Limpar Tudo"
- [ ] Toast: "Todos os dados foram removidos"
- [ ] Redireciona para Home
- [ ] Verificar que dados de exemplo voltam (apenas 2 itens e 2 colaboradores iniciais)

### 14. Menu Lateral
- [ ] Abrir menu hamburguer
- [ ] Ver opções:
  - Empréstimos Ativos
  - Histórico
  - Configurações
  - Exportar Dados
- [ ] Cada item redireciona corretamente
- [ ] Menu fecha após seleção
- [ ] Clicar fora fecha o menu

### 15. Toast Notifications
- [ ] Toast de sucesso (verde) - Após ações bem-sucedidas
- [ ] Toast de erro (vermelho) - Após erros
- [ ] Toast de aviso (amarelo) - Validações
- [ ] Toast de info (azul) - Informações
- [ ] Toasts desaparecem após 4 segundos
- [ ] Botão X fecha o toast imediatamente
- [ ] Múltiplos toasts empilham corretamente

### 16. Modais
- [ ] Modal abre com animação (slide up)
- [ ] Modal fecha com animação (slide down)
- [ ] Backdrop escurece tela de fundo
- [ ] Scroll funciona dentro do modal (se conteúdo grande)
- [ ] Botões do modal funcionam corretamente

### 17. Responsividade
**Mobile (Portrait):**
- [ ] Layout se adapta para telas pequenas
- [ ] Navegação inferior sempre visível
- [ ] Cards ocupam largura completa
- [ ] Textos legíveis
- [ ] Botões têm tamanho de toque adequado (44px+)

**Desktop:**
- [ ] Layout centralizado
- [ ] Max-width aplicado
- [ ] Navegação inferior funciona
- [ ] Hover effects nos botões

### 18. Estados Vazios
- [ ] View Itens vazia - Mostra ilustração + botão "Adicionar"
- [ ] View Colaboradores vazia - Mostra ilustração + botão "Adicionar"
- [ ] View Empréstimos vazia - Mostra ilustração + botão "Novo"
- [ ] View Histórico vazia - Mostra mensagem adequada

### 19. PWA (Progressive Web App)
**Instalabilidade:**
- [ ] Banner "Adicionar à Tela Inicial" aparece (Chrome mobile)
- [ ] Instalar app via menu do navegador
- [ ] App abre em modo standalone (sem barra de navegador)
- [ ] Splash screen aparece ao abrir
- [ ] Ícone do app aparece na tela inicial

**Offline (Básico):**
- [ ] Desconectar internet
- [ ] App ainda abre (cache)
- [ ] HTML/CSS/JS carregam do cache
- [ ] Funcionalidades offline funcionam (storage local)

### 20. Performance
- [ ] Loading screen < 1 segundo
- [ ] Transições suaves (60fps)
- [ ] Navegação instantânea entre views
- [ ] Scanner modal abre rapidamente
- [ ] Listas grandes (100+ itens) ainda rolam suavemente

### 21. Acessibilidade Básica
- [ ] Textos legíveis (contraste)
- [ ] Botões com ícones + texto
- [ ] Touch targets adequados (44px+)
- [ ] Zoom funciona
- [ ] Orientação portrait funciona

### 22. Integração Capacitor (Teste em Device)
**Preparação (fazer depois):**
```bash
npm run sync
npm run android  # ou npm run ios
```

**No Device:**
- [ ] Scanner QR Code nativo abre câmera
- [ ] Permissão de câmera solicitada
- [ ] QR Code é reconhecido automaticamente
- [ ] Overlay do scanner aparece corretamente
- [ ] Botão "Cancelar" fecha o scanner
- [ ] Botão back do Android fecha o scanner
- [ ] Storage persiste após fechar app
- [ ] App funciona offline completamente

---

## 🎯 Resultado Esperado

✅ **Todos os 22 grupos de testes passando = MVP Sprint 1 COMPLETO**

## 📊 Cobertura de Funcionalidades

- ✅ Scanner QR Code (nativo + web fallback)
- ✅ CRUD Itens
- ✅ CRUD Colaboradores
- ✅ Fluxo Empréstimo/Devolução
- ✅ Storage Persistente
- ✅ Export/Import
- ✅ Histórico
- ✅ PWA Instalável
- ✅ UI/UX Mobile-First
- ✅ Validações
- ✅ Toast Notifications
- ✅ Sistema de Modais
- ✅ Estados Vazios
- ✅ Navegação Completa

## 🔗 URL de Teste

**Web Preview**: https://5060-il3cs1bh0skq5tjtxuojz-8f57ffe2.sandbox.novita.ai

---

**Status**: Pronto para Testes! 🚀
