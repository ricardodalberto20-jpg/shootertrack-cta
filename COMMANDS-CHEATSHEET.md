# 🚀 ShooterTrack CTA - Cheat Sheet de Comandos

Referência rápida de todos os comandos úteis do projeto.

---

## 📦 NPM Scripts

```bash
# Desenvolvimento local (porta 8080)
npm run dev

# Sincronizar código com plataformas nativas
npm run sync

# Abrir Android Studio
npm run android

# Abrir Xcode
npm run ios

# Copiar arquivos para plataformas
npm run copy

# Atualizar plugins Capacitor
npm run update
```

---

## 🌐 Servidor Web

```bash
# Iniciar servidor (porta 5060)
cd /home/user/shootertrack-cta
npx http-server www -p 5060 --cors -c-1

# Background (já rodando)
npx http-server www -p 5060 --cors -c-1 > server.log 2>&1 &

# Verificar se está rodando
curl -I http://localhost:5060

# Ver processos
ps aux | grep http-server

# Parar servidor
kill $(lsof -ti:5060)

# Ver logs
tail -f server.log
```

---

## 📱 Capacitor CLI

```bash
# Inicializar projeto
npx cap init "ShooterTrack CTA" "com.shootertrack.cta" --web-dir=www

# Adicionar plataformas
npx cap add android
npx cap add ios

# Sincronizar (após mudanças)
npx cap sync

# Sincronizar plataforma específica
npx cap sync android
npx cap sync ios

# Copiar arquivos web
npx cap copy

# Atualizar plugins
npx cap update

# Abrir IDE nativo
npx cap open android
npx cap open ios

# Listar plugins instalados
npx cap ls

# Ver status
npx cap doctor
```

---

## 🔧 Android Debug Bridge (ADB)

```bash
# Listar devices conectados
adb devices

# Instalar APK
adb install android/app/build/outputs/apk/debug/app-debug.apk

# Ver logs do app
adb logcat | grep Capacitor

# Ver todos os logs
adb logcat

# Limpar logs
adb logcat -c

# Screenshot
adb shell screencap -p /sdcard/screenshot.png
adb pull /sdcard/screenshot.png

# Desinstalar app
adb uninstall com.shootertrack.cta
```

---

## 🏗️ Builds Android

```bash
# Build Debug
cd /home/user/shootertrack-cta/android
./gradlew assembleDebug

# Build Release
./gradlew assembleRelease

# Build Bundle (AAB)
./gradlew bundleRelease

# Limpar build
./gradlew clean

# Ver tasks disponíveis
./gradlew tasks

# Executar diretamente em device
./gradlew installDebug
```

---

## 🍎 Builds iOS (requer macOS)

```bash
# Build via Xcode CLI
cd /home/user/shootertrack-cta/ios
xcodebuild -workspace App.xcworkspace -scheme App -configuration Debug

# Archive (para distribuição)
xcodebuild -workspace App.xcworkspace -scheme App -configuration Release archive

# Instalar CocoaPods
cd ios/App
pod install

# Atualizar pods
pod update
```

---

## 📊 Análise de Código

```bash
# Contar linhas de código
cd /home/user/shootertrack-cta/www
wc -l index.html css/styles.css js/*.js manifest.json sw.js

# Listar arquivos do projeto
find . -type f -not -path '*/node_modules/*' -not -path '*/.gradle/*'

# Tamanho do projeto
du -sh /home/user/shootertrack-cta

# Tamanho por diretório
du -h --max-depth=1 | sort -h
```

---

## 🔍 Testes e Debugging

```bash
# Testar servidor local
curl http://localhost:5060

# Testar com headers
curl -I http://localhost:5060

# Testar arquivo específico
curl http://localhost:5060/js/app.js

# Verificar porta ocupada
lsof -i :5060
netstat -tulpn | grep 5060

# Testar manifest
curl http://localhost:5060/manifest.json

# Testar service worker
curl http://localhost:5060/sw.js
```

---

## 📦 Git (Controle de Versão)

```bash
# Inicializar repositório (se ainda não foi feito)
cd /home/user/shootertrack-cta
git init

# Ver status
git status

# Adicionar todos os arquivos
git add .

# Commit
git commit -m "Sprint 1 MVP complete"

# Ver histórico
git log --oneline

# Criar branch
git checkout -b feature/sprint2

# Ver branches
git branch

# Push para remote (configurar primeiro)
git remote add origin https://github.com/USER/shootertrack-cta.git
git push -u origin main
```

---

## 🧹 Limpeza e Manutenção

```bash
# Limpar node_modules
rm -rf node_modules package-lock.json
npm install

# Limpar build Android
rm -rf android/build android/app/build android/.gradle

# Limpar build iOS
rm -rf ios/App/build ios/App/Pods

# Limpar tudo e reinstalar
rm -rf node_modules android/build android/app/build ios/App/build
npm install
npx cap sync
```

---

## 💾 Backup e Export

```bash
# Criar backup do projeto
cd /home/user
tar -czf shootertrack-cta-backup-$(date +%Y%m%d).tar.gz shootertrack-cta/

# Extrair backup
tar -xzf shootertrack-cta-backup-20250111.tar.gz

# Backup apenas código (sem dependencies)
tar -czf shootertrack-cta-code.tar.gz \
  --exclude='node_modules' \
  --exclude='android/build' \
  --exclude='ios/App/build' \
  shootertrack-cta/
```

---

## 🌐 URLs Importantes

```bash
# Web Preview Público
https://5060-il3cs1bh0skq5tjtxuojz-8f57ffe2.sandbox.novita.ai

# Localhost
http://localhost:5060

# Localhost (dev)
http://localhost:8080
```

---

## 📝 Verificações Rápidas

```bash
# Verificar versões instaladas
node --version
npm --version
npx cap --version

# Verificar estrutura do projeto
ls -la /home/user/shootertrack-cta

# Verificar arquivos web
ls -la /home/user/shootertrack-cta/www

# Verificar plataformas
ls -la /home/user/shootertrack-cta/android
ls -la /home/user/shootertrack-cta/ios

# Verificar package.json
cat /home/user/shootertrack-cta/package.json

# Verificar capacitor.config.json
cat /home/user/shootertrack-cta/capacitor.config.json
```

---

## 🚀 Quick Start (Para Novos Desenvolvedores)

```bash
# 1. Navegar ao projeto
cd /home/user/shootertrack-cta

# 2. Instalar dependências
npm install

# 3. Iniciar servidor web
npm run dev

# 4. Testar no navegador
# Abrir: http://localhost:8080

# 5. Sincronizar com mobile (opcional)
npm run sync

# 6. Testar em Android (opcional)
npm run android
```

---

## 🆘 Troubleshooting Common Issues

```bash
# Problema: Porta 5060 ocupada
lsof -ti:5060 | xargs kill -9

# Problema: npm install falha
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# Problema: Capacitor sync falha
npx cap sync --force

# Problema: Android build falha
cd android
./gradlew clean
cd ..
npm run sync

# Problema: Permissões negadas
sudo chown -R $USER:$USER /home/user/shootertrack-cta

# Problema: Scanner não funciona (web)
# Esperado - usar input manual no modo web
# Scanner nativo só funciona em iOS/Android
```

---

## 📚 Documentação de Referência

```bash
# Abrir README
cat /home/user/shootertrack-cta/README.md

# Abrir guia técnico
cat /home/user/shootertrack-cta/TECHNICAL-SPEC.md

# Abrir guia de testes
cat /home/user/shootertrack-cta/QUICK-TEST-GUIDE.md

# Abrir próximos passos
cat /home/user/shootertrack-cta/NEXT-STEPS.md

# Abrir resumo do projeto
cat /home/user/shootertrack-cta/PROJECT-SUMMARY.txt
```

---

## 💡 Dicas Úteis

```bash
# Watch mode (recarrega ao salvar)
# Usar extensão Live Server no VSCode
# Ou nodemon para auto-restart

# Abrir múltiplos terminais
# Terminal 1: servidor web
# Terminal 2: logs
# Terminal 3: comandos

# Aliases úteis (adicionar ao ~/.bashrc)
alias st-dev='cd /home/user/shootertrack-cta && npm run dev'
alias st-sync='cd /home/user/shootertrack-cta && npm run sync'
alias st-android='cd /home/user/shootertrack-cta && npm run android'
alias st-logs='tail -f /home/user/shootertrack-cta/server.log'
```

---

**Autor**: ShooterTrack CTA Team  
**Versão**: 1.0.0 MVP  
**Data**: 2025-01-11  
**Status**: Sprint 1 Completo ✅
