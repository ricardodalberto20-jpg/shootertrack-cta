# 🍎 Build iOS - ShooterTrack CTA

## ⚠️ IMPORTANTE: Requisitos para Build iOS

Para compilar apps iOS, você **PRECISA** de:

1. **Mac** (macOS) - Obrigatório
2. **Xcode** instalado (App Store gratuito)
3. **Conta Apple Developer** (USD $99/ano para publicar)
4. **iPhone físico** ou simulador iOS (Xcode)

**❌ NÃO É POSSÍVEL compilar iOS no Linux/Windows/Sandbox atual**

---

## 📋 Preparação (Já Feita!)

✅ Projeto iOS criado em: `/home/user/shootertrack-cta/ios/`  
✅ Código web sincronizado com iOS  
✅ Plugin de scanner configurado  
✅ Permissões de câmera adicionadas ao Info.plist  

---

## 🚀 Como Compilar (Execute no seu Mac)

### Passo 1: Transferir Projeto para o Mac

**Opção A - Via Git (Recomendado):**
```bash
# No Mac, clone o repositório
git clone [seu-repositorio]
cd shootertrack-cta

# Instalar dependências
npm install

# Sincronizar projeto iOS
npx cap sync ios
```

**Opção B - Baixar ZIP:**
1. Faça download do projeto completo como ZIP
2. Extraia no Mac
3. Instale dependências: `npm install`
4. Sincronize: `npx cap sync ios`

### Passo 2: Instalar CocoaPods (Se Necessário)

```bash
# Verificar se CocoaPods está instalado
pod --version

# Se não estiver, instalar:
sudo gem install cocoapods

# Instalar dependências do projeto
cd ios/App
pod install
```

### Passo 3: Abrir Projeto no Xcode

```bash
# Abrir workspace (NÃO o .xcodeproj!)
cd shootertrack-cta
npx cap open ios
```

Ou manualmente:
```bash
open ios/App/App.xcworkspace
```

### Passo 4: Configurar Signing & Capabilities

No Xcode:

1. **Selecionar o projeto** "App" na lateral esquerda
2. **Aba "Signing & Capabilities"**
3. **Team**: Selecione sua conta Apple Developer
4. **Bundle Identifier**: `com.shootertrack.cta` (já configurado)

### Passo 5: Verificar Permissões

1. Vá em **Info.plist**
2. Confirme que está presente:
   - ✅ `NSCameraUsageDescription` → "Este app precisa de acesso à câmera..."
   - ✅ `NSPhotoLibraryUsageDescription` → "Este app pode acessar..."

### Passo 6: Build para Simulador (Teste Rápido)

```bash
# Listar simuladores disponíveis
xcrun simctl list devices

# Build e rodar no simulador
xcodebuild -workspace ios/App/App.xcworkspace \
           -scheme App \
           -destination 'platform=iOS Simulator,name=iPhone 15' \
           build
```

Ou no Xcode:
1. Selecione um simulador no topo (ex: iPhone 15)
2. Clique em **Play (▶️)**
3. App abrirá no simulador

**⚠️ Limitação do Simulador**: A câmera não funciona no simulador! Apenas teste de interface.

### Passo 7: Build para iPhone Físico

1. **Conecte seu iPhone** ao Mac via USB
2. **Confie no computador** no iPhone quando solicitado
3. **Selecione seu iPhone** no topo do Xcode
4. Clique em **Play (▶️)**
5. **Primeira vez**: iPhone pedirá para confiar no desenvolvedor
   - iPhone → Configurações → Geral → VPN e Gerenciamento de Dispositivos
   - Confie no perfil do desenvolvedor

### Passo 8: Testar Scanner QR Code

No iPhone físico:
1. Abra o app instalado
2. Vá para **"Scan"**
3. Toque em **"Escanear Item"**
4. **Câmera abrirá** ✅
5. Permissão de câmera será solicitada - **Permitir**
6. Escaneie um QR Code

---

## 📦 Gerar IPA para Distribuição

### Opção 1 - Ad Hoc (TestFlight / Distribuição Interna)

```bash
# No Xcode, selecione:
Product → Archive

# Após arquivar:
1. Window → Organizer
2. Selecione o archive
3. Distribute App
4. Ad Hoc ou App Store Connect
5. Siga o assistente
```

### Opção 2 - Via Linha de Comando

```bash
cd shootertrack-cta/ios/App

# Archive
xcodebuild -workspace App.xcworkspace \
           -scheme App \
           -sdk iphoneos \
           -configuration Release \
           -archivePath build/App.xcarchive \
           archive

# Exportar IPA
xcodebuild -exportArchive \
           -archivePath build/App.xcarchive \
           -exportPath build \
           -exportOptionsPlist exportOptions.plist
```

---

## 🔐 Configurações de Signing

### Bundle Identifier
```
com.shootertrack.cta
```

### Versão
- **Version**: 1.0.0
- **Build**: 1

### Capabilities Necessárias
- ✅ Camera Usage
- ✅ Background Modes (se necessário)

---

## 📱 Testando no iPhone

### TestFlight (Recomendado para Beta)

1. **Upload para App Store Connect**
   - Xcode → Product → Archive → Upload to App Store
2. **Adicionar Testadores**
   - App Store Connect → TestFlight → Testadores Internos/Externos
3. **Instalar via TestFlight App**
   - Testadores baixam TestFlight da App Store
   - Recebem convite por email
   - Instalam o app de teste

### Instalação Direta (Development)

Apenas durante desenvolvimento:
- Conectar iPhone ao Mac
- Build e instalar via Xcode (▶️)
- App fica instalado no iPhone
- Válido por 7 dias (conta gratuita) ou 1 ano (conta paga)

---

## 🐛 Problemas Comuns

### ❌ "No profiles for 'com.shootertrack.cta' were found"
**Solução:**
- Xcode → Preferences → Accounts
- Adicione sua conta Apple Developer
- Selecione o Team em Signing & Capabilities

### ❌ "This app cannot be installed because its integrity could not be verified"
**Solução:**
- iPhone → Configurações → Geral → VPN e Gerenciamento de Dispositivos
- Confie no perfil do desenvolvedor

### ❌ CocoaPods não instalado
**Solução:**
```bash
sudo gem install cocoapods
cd ios/App
pod install
```

### ❌ "Could not find module 'Capacitor' for target 'App'"
**Solução:**
```bash
cd ios/App
pod install --repo-update
```

### ❌ Câmera não funciona
**Solução:**
- Verifique Info.plist tem `NSCameraUsageDescription`
- iPhone → Configurações → ShooterTrack CTA → Câmera → Ativar
- Teste apenas em iPhone físico (simulador não tem câmera)

---

## 📊 Informações Técnicas

### Plataforma iOS
```
Target: iOS 13.0+
Deployment Target: iPhone, iPad
Swift Version: 5.x (Capacitor usa Swift/Objective-C)
Xcode Version: 14.0+
```

### Dependências iOS (CocoaPods)
```
pod 'Capacitor', '~> 5.7'
pod 'CapacitorCordova', '~> 5.7'
pod 'CapacitorCommunityBarcodeScanner', '~> 4.0'
```

### Estrutura do Projeto
```
ios/
├── App/
│   ├── App/
│   │   ├── Info.plist          # Permissões e configurações
│   │   ├── AppDelegate.swift   # Delegate do app
│   │   └── public/             # Assets web (HTML/CSS/JS)
│   ├── App.xcodeproj/
│   ├── App.xcworkspace/        # Abrir este arquivo!
│   └── Podfile                 # Dependências CocoaPods
```

---

## 🚀 Próximos Passos para Publicação

### 1. Preparar Assets
- [ ] Ícone do app (1024x1024px)
- [ ] Screenshots (vários tamanhos de iPhone/iPad)
- [ ] Preview videos (opcional)

### 2. App Store Connect
- [ ] Criar app no App Store Connect
- [ ] Preencher informações (descrição, categoria, etc)
- [ ] Upload de screenshots
- [ ] Definir preço (grátis ou pago)

### 3. Review
- [ ] Submeter para revisão da Apple
- [ ] Aguardar aprovação (1-7 dias normalmente)
- [ ] Corrigir problemas se rejeitado

### 4. Publicar
- [ ] Aprovar para publicação
- [ ] App disponível na App Store!

---

## 📝 Checklist Completo

**No Sandbox (Já Feito):**
- [x] Projeto iOS criado
- [x] Código sincronizado
- [x] Permissões configuradas
- [x] Plugin de scanner adicionado

**No Mac (Você Precisa Fazer):**
- [ ] Transferir projeto para Mac
- [ ] Instalar dependências (`npm install`)
- [ ] Instalar CocoaPods (`pod install`)
- [ ] Abrir no Xcode (`npx cap open ios`)
- [ ] Configurar Team/Signing
- [ ] Conectar iPhone físico
- [ ] Build e instalar no iPhone
- [ ] Testar scanner QR Code com câmera
- [ ] Gerar IPA (se for distribuir)

---

## 🆘 Suporte

**Precisa de Mac?**
- Alugue um Mac Mini na AWS (macOS)
- Use serviços de build na nuvem (Codemagic, Bitrise)
- Peça ajuda a alguém com Mac

**Documentação Oficial:**
- Capacitor iOS: https://capacitorjs.com/docs/ios
- Xcode: https://developer.apple.com/xcode/
- App Store Connect: https://appstoreconnect.apple.com/

---

## ✅ Resumo

| Etapa | Status | Onde |
|-------|--------|------|
| Criar projeto iOS | ✅ Feito | Sandbox |
| Configurar permissões | ✅ Feito | Sandbox |
| Transferir para Mac | ⏳ Pendente | Você |
| Build no Xcode | ⏳ Pendente | Mac |
| Testar no iPhone | ⏳ Pendente | iPhone |
| Publicar na App Store | ⏳ Opcional | App Store Connect |

---

**Status**: Projeto iOS Preparado ✅  
**Scanner iOS**: Pronto para funcionar quando buildar no Mac 📷  
**Próximo Passo**: Transferir para Mac e buildar no Xcode 🚀
