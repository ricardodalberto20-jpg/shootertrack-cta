# 🚀 Guia Rápido: iOS sem Mac

## 🎯 O que você precisa fazer (15 minutos)

### 1. Criar conta gratuita
👉 **https://codemagic.io/signup**
- Sem cartão de crédito
- 500 minutos grátis/mês

### 2. Subir projeto no GitHub
```bash
cd /home/user/shootertrack-cta
git init
git add .
git commit -m "ShooterTrack CTA MVP"
git remote add origin https://github.com/SEU-USUARIO/shootertrack-cta.git
git push -u origin main
```

### 3. Conectar ao Codemagic
1. Login no Codemagic
2. "Add application"
3. Conectar GitHub
4. Selecionar repositório `shootertrack-cta`

### 4. Configurar iOS Signing
- Ir em "iOS code signing"
- Selecionar **"Automatic"**
- Login com Apple ID
- Pronto!

### 5. Fazer Build
- Clicar "Start new build"
- Selecionar "ios-workflow"
- Aguardar **10-15 minutos** ☕
- Baixar arquivo `.ipa`

### 6. Instalar no iPhone

**Opção Fácil - Diawi:**
1. https://www.diawi.com/
2. Upload do `.ipa`
3. Abrir link no Safari (iPhone)
4. Instalar app

**Opção Pro - TestFlight:**
1. Configurar TestFlight no Codemagic
2. IPA vai automaticamente para TestFlight
3. Instalar via app TestFlight

---

## ✅ Resultado

✅ Scanner QR Code funcionando no iPhone  
✅ Sem precisar de Mac  
✅ Build automático na nuvem  
✅ Totalmente gratuito (500 min/mês)  

---

## 📞 Dúvidas?

Leia o guia completo: **BUILD-IOS-CLOUD.md**

---

**⏱️ Tempo total: 15-30 minutos**  
**💰 Custo: R$ 0,00**  
**🍎 Resultado: App iOS funcionando!**
