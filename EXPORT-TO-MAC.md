# 🍎 Exportar Projeto para Mac - Guia Rápido

## 🎯 Objetivo
Transferir o projeto ShooterTrack CTA do sandbox para seu Mac para compilar iOS.

---

## 📦 Opção 1: Git/GitHub (Recomendado)

### 1. Criar Repositório GitHub
```bash
cd /home/user/shootertrack-cta
git init
git add .
git commit -m "Initial commit - ShooterTrack CTA MVP"

# Conectar ao GitHub (substitua pelo seu repo)
git remote add origin https://github.com/SEU-USUARIO/shootertrack-cta.git
git push -u origin main
```

### 2. Clonar no Mac
```bash
# No Mac
git clone https://github.com/SEU-USUARIO/shootertrack-cta.git
cd shootertrack-cta
npm install
npx cap sync ios
npx cap open ios
```

---

## 📦 Opção 2: Download ZIP

### 1. Criar Arquivo ZIP
```bash
cd /home/user
tar -czf shootertrack-cta.tar.gz \
  --exclude='node_modules' \
  --exclude='android/build' \
  --exclude='android/.gradle' \
  --exclude='.dart_tool' \
  shootertrack-cta/
```

### 2. Baixar e Extrair no Mac
```bash
# Baixe shootertrack-cta.tar.gz para o Mac
# Extraia:
tar -xzf shootertrack-cta.tar.gz
cd shootertrack-cta

# Instalar dependências
npm install

# Sincronizar iOS
npx cap sync ios

# Abrir no Xcode
npx cap open ios
```

---

## 📦 Opção 3: Comandos de Exportação Rápida

### Arquivos Essenciais para iOS
```bash
# Listar apenas arquivos iOS essenciais
cd /home/user/shootertrack-cta

# Criar arquivo com lista de arquivos
cat > files-for-ios.txt << 'EOF'
package.json
package-lock.json
capacitor.config.json
www/
ios/
EOF

# Criar tar apenas com essenciais
tar -czf shootertrack-ios.tar.gz \
  package.json \
  package-lock.json \
  capacitor.config.json \
  www/ \
  ios/
```

Tamanho aproximado: **~5MB** (sem node_modules)

---

## 🚀 Setup Rápido no Mac

### Script de Setup Completo
Salve como `setup-mac.sh` e execute no Mac:

```bash
#!/bin/bash

echo "🍎 ShooterTrack CTA - Setup iOS no Mac"
echo "=========================================="

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não instalado"
    echo "Instale: https://nodejs.org/"
    exit 1
fi
echo "✅ Node.js $(node --version)"

# Verificar npm
echo "✅ npm $(npm --version)"

# Verificar CocoaPods
if ! command -v pod &> /dev/null; then
    echo "⚠️ CocoaPods não instalado"
    echo "Instalando..."
    sudo gem install cocoapods
fi
echo "✅ CocoaPods $(pod --version)"

# Verificar Xcode
if ! command -v xcodebuild &> /dev/null; then
    echo "❌ Xcode não instalado"
    echo "Instale via App Store: https://apps.apple.com/app/xcode/id497799835"
    exit 1
fi
echo "✅ Xcode $(xcodebuild -version | head -n1)"

# Instalar dependências npm
echo ""
echo "📦 Instalando dependências..."
npm install

# Instalar pods
echo ""
echo "📦 Instalando CocoaPods..."
cd ios/App
pod install
cd ../..

# Sincronizar
echo ""
echo "🔄 Sincronizando Capacitor..."
npx cap sync ios

# Abrir Xcode
echo ""
echo "✅ Setup completo!"
echo ""
echo "🚀 Abrindo Xcode..."
npx cap open ios
```

### Executar Setup
```bash
chmod +x setup-mac.sh
./setup-mac.sh
```

---

## ✅ Verificação Pós-Setup

Após setup no Mac, verificar:

```bash
cd shootertrack-cta

# 1. Node/npm instalados
node --version  # v18+ ou v20+
npm --version   # v9+ ou v10+

# 2. Dependências instaladas
ls node_modules/@capacitor  # Deve listar pacotes

# 3. Projeto iOS sincronizado
ls ios/App/App/public  # Deve ter arquivos web

# 4. CocoaPods instalados
ls ios/App/Pods  # Deve listar pods
```

---

## 📱 Primeira Build no Mac

```bash
# Abrir Xcode
npx cap open ios

# No Xcode:
# 1. Selecionar "App" no topo à esquerda
# 2. Selecionar seu iPhone conectado (ou simulador)
# 3. Clicar em Play (▶️)
# 4. Aguardar build (~2-5 minutos primeira vez)
# 5. App abrirá no iPhone/simulador
```

---

## 🔧 Troubleshooting

### ❌ "command not found: npm"
```bash
# Instalar Node.js
brew install node
# Ou baixar de: https://nodejs.org/
```

### ❌ "command not found: pod"
```bash
# Instalar CocoaPods
sudo gem install cocoapods
```

### ❌ "xcrun: error: SDK "iphoneos" cannot be located"
```bash
# Instalar Command Line Tools
xcode-select --install
```

### ❌ "Could not find module 'Capacitor'"
```bash
cd ios/App
pod install --repo-update
```

### ❌ Erro ao abrir workspace
```bash
# Sempre abrir .xcworkspace, NÃO .xcodeproj
open ios/App/App.xcworkspace
```

---

## 📊 Estrutura do Projeto

```
shootertrack-cta/
├── package.json              # Dependências npm
├── capacitor.config.json     # Config Capacitor
├── www/                      # App web (HTML/CSS/JS)
│   ├── index.html
│   ├── js/
│   └── css/
├── ios/                      # Projeto iOS
│   └── App/
│       ├── App.xcworkspace   # 👈 ABRIR ESTE!
│       ├── Podfile
│       └── Pods/
└── android/                  # Projeto Android (ignorar)
```

---

## 🎯 Checklist Completo

**Antes de transferir:**
- [x] Projeto iOS criado e sincronizado
- [x] Permissões de câmera configuradas
- [x] Plugin scanner adicionado
- [x] APK Android testado

**No Mac:**
- [ ] Node.js instalado (v18+)
- [ ] npm instalado
- [ ] Xcode instalado (via App Store)
- [ ] CocoaPods instalado
- [ ] Projeto transferido (Git ou ZIP)
- [ ] `npm install` executado
- [ ] `pod install` executado (em ios/App/)
- [ ] `npx cap sync ios` executado
- [ ] Projeto aberto no Xcode
- [ ] Team/Signing configurado
- [ ] Build realizado
- [ ] App testado no iPhone

---

## 🆘 Não Tem Mac?

### Alternativas:

1. **Aluguel de Mac na Nuvem**
   - [MacStadium](https://www.macstadium.com/)
   - [AWS EC2 Mac](https://aws.amazon.com/ec2/instance-types/mac/)
   - Flow (macOS em VM)

2. **Serviços de Build iOS**
   - [Codemagic](https://codemagic.io/) - Build iOS sem Mac
   - [Bitrise](https://www.bitrise.io/) - CI/CD com macOS
   - [App Center](https://appcenter.ms/) - Microsoft

3. **Pedir Ajuda**
   - Encontre alguém com Mac
   - Compartilhe o projeto via Git
   - Peça para fazer o build

---

## 📞 Próximos Passos

1. **Transferir projeto** usando método preferido (Git/ZIP)
2. **Executar setup-mac.sh** no Mac
3. **Abrir Xcode** e configurar Team
4. **Conectar iPhone** e fazer build
5. **Testar scanner** no iPhone físico
6. **Reportar resultado** (funcionou? problemas?)

---

**Status**: Projeto Pronto para Export ✅  
**Próximo**: Transferir para Mac e Buildar 🚀  
**Scanner iOS**: Funcionará após build no Mac 📷
