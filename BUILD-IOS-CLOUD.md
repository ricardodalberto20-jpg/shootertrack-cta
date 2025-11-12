# 🍎 Build iOS na Nuvem - SEM MAC!

## 🎯 Solução: Codemagic (Build iOS Gratuito)

Como você não tem Mac disponível, vamos usar **Codemagic** - um serviço de CI/CD que compila iOS na nuvem **GRATUITAMENTE**.

---

## ✅ Vantagens do Codemagic

- ✅ **500 minutos de build GRÁTIS** por mês
- ✅ **Não precisa de Mac** - tudo na nuvem
- ✅ **Build automático** - apenas push no Git
- ✅ **IPA pronto** para baixar e instalar no iPhone
- ✅ **Suporte a TestFlight** - distribuição fácil
- ✅ **Interface visual** - sem linha de comando

---

## 🚀 Passo a Passo Completo

### 1️⃣ Criar Conta no Codemagic

1. Acesse: **https://codemagic.io/signup**
2. Clique em **"Sign up with GitHub"** (recomendado)
3. Ou use email/Google
4. **Conta gratuita** - não precisa cartão de crédito

---

### 2️⃣ Subir Projeto no GitHub

**Se ainda não subiu:**

```bash
cd /home/user/shootertrack-cta

# Inicializar Git
git init
git add .
git commit -m "ShooterTrack CTA - MVP Sprint 1"

# Criar repositório no GitHub e conectar
git remote add origin https://github.com/SEU-USUARIO/shootertrack-cta.git
git branch -M main
git push -u origin main
```

**Importante**: Certifique-se que o repositório tem:
- ✅ Pasta `ios/`
- ✅ Arquivo `codemagic.yaml` (já criado!)
- ✅ `package.json`
- ✅ `capacitor.config.json`

---

### 3️⃣ Conectar Projeto no Codemagic

1. **Login no Codemagic**: https://codemagic.io/apps
2. Clique em **"Add application"**
3. Selecione **"Connect repository"**
4. Escolha **GitHub**
5. Autorize acesso do Codemagic ao GitHub
6. Selecione o repositório **shootertrack-cta**
7. Clique em **"Finish: Add application"**

---

### 4️⃣ Configurar Build iOS

#### A. Detectar Configuração Automática

O Codemagic detectará automaticamente o arquivo `codemagic.yaml` que já criamos!

1. No projeto, vá em **"Start your first build"**
2. Selecione **"Workflow Editor"** ou use **codemagic.yaml**
3. **Recomendado**: Use o arquivo `codemagic.yaml`

#### B. Configurar Certificados iOS (IMPORTANTE!)

**Opção 1 - Automatic Code Signing (Mais Fácil):**

1. No Codemagic, vá em **"iOS code signing"**
2. Selecione **"Automatic"**
3. Faça login com Apple ID (conta de desenvolvedor)
4. Codemagic gerencia tudo automaticamente

**Opção 2 - Manual Code Signing:**

Você precisará:
- Certificado de desenvolvedor (.p12)
- Provisioning profile

Se não tiver, siga: https://docs.codemagic.io/yaml-code-signing/signing-ios/

**Opção 3 - Build Não Assinado (Desenvolvimento):**

Para testes rápidos, é possível fazer build não assinado, mas **não instalará no iPhone físico**.

---

### 5️⃣ Executar Build

1. No Codemagic, clique em **"Start new build"**
2. Selecione o **workflow "ios-workflow"**
3. Clique em **"Start build"**
4. Aguarde **10-15 minutos** (primeira build demora mais)

**O que acontece:**
- ✅ Codemagic cria uma máquina Mac virtual
- ✅ Instala Node.js, CocoaPods, Xcode
- ✅ Executa `npm install`
- ✅ Executa `pod install`
- ✅ Compila o projeto iOS
- ✅ Gera arquivo IPA

---

### 6️⃣ Baixar IPA Gerado

Após build concluído:

1. Vá em **"Artifacts"**
2. Baixe o arquivo **`.ipa`**
3. Tamanho aproximado: **15-25 MB**

---

### 7️⃣ Instalar IPA no iPhone

#### Opção A - TestFlight (Recomendado)

**Vantagens**: Instalação fácil, distribuição para testadores

1. **Configurar TestFlight no Codemagic:**
   - Codemagic → Publishing → App Store Connect
   - Configure API key da Apple
   - Enable TestFlight

2. **Após build:**
   - IPA é enviado automaticamente para TestFlight
   - Baixe o app **TestFlight** no iPhone (App Store)
   - Abra o convite de teste
   - Instale o app

#### Opção B - Instalação Direta (Computador)

**Requer Mac ou Windows com iTunes:**

1. Baixe o arquivo `.ipa`
2. **No Mac:**
   ```bash
   # Instalar via Xcode
   xcrun simctl install booted ShooterTrack-CTA.ipa
   
   # Ou arrastar para Finder com iPhone conectado
   ```

3. **No Windows:**
   - Instale iTunes
   - Conecte iPhone via USB
   - Arraste .ipa para iTunes/Aplicativos
   - Sincronize com iPhone

#### Opção C - Serviço de Instalação Web

**Diawi (Mais Fácil sem Mac):**

1. Acesse: https://www.diawi.com/
2. Faça upload do arquivo `.ipa`
3. Diawi gera um **link de instalação**
4. **No iPhone:**
   - Abra Safari
   - Acesse o link do Diawi
   - Toque em **"Install"**
   - Permita perfil de desenvolvedor
   - App instalado!

---

## 🔧 Configuração do codemagic.yaml

O arquivo já está criado em `/home/user/shootertrack-cta/codemagic.yaml`

**O que ele faz:**
```yaml
workflows:
  ios-workflow:
    # Build em Mac M1 (rápido)
    instance_type: mac_mini_m1
    
    scripts:
      # Instala dependências
      - npm install
      - pod install
      
      # Compila iOS
      - xcode-project build-ipa
    
    artifacts:
      # Gera arquivo IPA
      - build/ios/ipa/*.ipa
```

---

## 💰 Custos e Limites

### Plano Gratuito (Hobby)
- ✅ **500 minutos de build/mês**
- ✅ **Ilimitados repositórios**
- ✅ **1 build paralelo**
- ✅ **Sem cartão de crédito**

**Tempo de Build iOS**: ~10-15 minutos
**Builds possíveis**: ~35 builds/mês grátis

### Se precisar mais
- **Plano Professional**: $28/mês
- **Plano Team**: $99/mês

---

## 🐛 Solução de Problemas

### ❌ "Signing for 'App' requires a development team"

**Causa**: Falta configurar certificado de desenvolvedor

**Solução**:
1. Codemagic → iOS code signing
2. Configure com sua conta Apple Developer
3. Ou use "Automatic code signing"

### ❌ "No such module 'Capacitor'"

**Causa**: CocoaPods não instalou corretamente

**Solução**: Verificar `codemagic.yaml`:
```yaml
- name: Install CocoaPods
  script: |
    cd ios/App
    pod install --repo-update
```

### ❌ Build falha após 10+ minutos

**Causa**: Timeout ou erro de dependências

**Solução**:
1. Verificar logs detalhados no Codemagic
2. Testar build localmente (se tiver Mac emprestado)
3. Verificar versões Node.js/CocoaPods

### ❌ IPA instalado mas app não abre

**Causa**: Certificado de desenvolvedor expirado ou inválido

**Solução**:
1. iPhone → Configurações → Geral → VPN e Gerenciamento
2. Confie no perfil de desenvolvedor
3. Ou use TestFlight (mais confiável)

---

## 🎯 Fluxo Completo Resumido

```
1. Criar conta Codemagic (gratuito)
   ↓
2. Subir projeto no GitHub
   ↓
3. Conectar GitHub ao Codemagic
   ↓
4. Configurar certificados iOS (Automatic)
   ↓
5. Executar build (10-15 min)
   ↓
6. Baixar IPA gerado
   ↓
7. Instalar via TestFlight ou Diawi
   ↓
8. Testar scanner no iPhone!
```

---

## 🆘 Alternativas ao Codemagic

Se preferir outras opções:

### 1. **Bitrise** (Alternativa Similar)
- https://www.bitrise.io/
- 90 minutos grátis/mês
- Interface similar ao Codemagic

### 2. **App Center** (Microsoft)
- https://appcenter.ms/
- Build gratuito para open source
- Integração com GitHub Actions

### 3. **GitHub Actions** (Mais Técnico)
- Usa Mac na nuvem do GitHub
- 2000 minutos grátis/mês
- Requer configuração YAML manual

### 4. **Expo EAS** (Se migrar para Expo)
- https://expo.dev/eas
- Build iOS na nuvem
- Requer conversão do projeto

---

## 📱 Resultado Final

Após seguir este guia:

✅ **IPA gerado** automaticamente na nuvem  
✅ **Scanner QR Code** funcionando no iPhone  
✅ **Sem precisar de Mac** - tudo online  
✅ **500 minutos grátis** - suficiente para testes  
✅ **TestFlight** - distribuição profissional  

---

## 📊 Comparação: Soluções iOS sem Mac

| Serviço | Custo | Facilidade | Build Time | Recomendação |
|---------|-------|------------|------------|--------------|
| **Codemagic** | 500 min grátis | ⭐⭐⭐⭐⭐ | 10-15 min | ✅ Melhor |
| **Bitrise** | 90 min grátis | ⭐⭐⭐⭐ | 15-20 min | ✅ Boa |
| **App Center** | Grátis (OSS) | ⭐⭐⭐ | 20-30 min | ⚠️ Limitado |
| **GitHub Actions** | 2000 min grátis | ⭐⭐ | 15-25 min | 🔧 Técnico |

---

## ✅ Checklist de Configuração

- [ ] Criar conta no Codemagic
- [ ] Subir projeto no GitHub
- [ ] Conectar repositório ao Codemagic
- [ ] Configurar iOS code signing (Automatic)
- [ ] Executar primeiro build
- [ ] Aguardar build completar (10-15 min)
- [ ] Baixar arquivo IPA
- [ ] Instalar via TestFlight ou Diawi
- [ ] Testar scanner QR Code no iPhone
- [ ] ✅ Scanner funcionando!

---

## 📞 Suporte

**Documentação Codemagic:**
- Guia iOS: https://docs.codemagic.io/yaml-quick-start/building-a-react-native-app/
- Code Signing: https://docs.codemagic.io/yaml-code-signing/signing-ios/

**Dúvidas?**
- Codemagic Slack: https://codemagic.io/slack
- Suporte: support@codemagic.io

---

**🚀 Comece agora! Você terá o IPA iOS em menos de 30 minutos!**

**Próximo passo**: Criar conta no Codemagic → https://codemagic.io/signup
