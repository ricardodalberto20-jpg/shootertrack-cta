# 📱 Como Instalar o APK Android - ShooterTrack CTA

## 🔗 Links de Download

### Página de Download Interativa
**URL**: https://5060-il3cs1bh0skq5tjtxuojz-8f57ffe2.sandbox.novita.ai/download.html

### Download Direto do APK
**URL**: https://5060-il3cs1bh0skq5tjtxuojz-8f57ffe2.sandbox.novita.ai/ShooterTrack-CTA-v1.0.0-debug.apk

---

## 📥 Passo a Passo de Instalação

### 1️⃣ Baixar o APK no seu Android

**Opção A - Via QR Code:**
1. Abra a câmera do celular
2. Escaneie o QR Code abaixo:
   ```
   URL: https://5060-il3cs1bh0skq5tjtxuojz-8f57ffe2.sandbox.novita.ai/download.html
   ```

**Opção B - Via Navegador:**
1. Abra o navegador no celular (Chrome, Firefox, etc)
2. Acesse: https://5060-il3cs1bh0skq5tjtxuojz-8f57ffe2.sandbox.novita.ai/download.html
3. Clique em "Baixar APK"

### 2️⃣ Permitir Instalação de Fontes Desconhecidas

Como este APK não está na Google Play Store, você precisa permitir a instalação:

**Android 8.0+ (Oreo e superior):**
1. Quando tentar abrir o APK, aparecerá um popup
2. Toque em "Configurações"
3. Ative "Permitir desta fonte"
4. Volte e tente abrir o APK novamente

**Android 7.0 ou anterior:**
1. Vá em **Configurações**
2. **Segurança** → **Fontes desconhecidas**
3. Ative a opção
4. Confirme o aviso

### 3️⃣ Instalar o APK

1. Abra o arquivo baixado (geralmente em "Downloads" ou "Meus arquivos")
2. Toque no arquivo **ShooterTrack-CTA-v1.0.0-debug.apk**
3. Toque em **Instalar**
4. Aguarde a instalação (poucos segundos)
5. Toque em **Abrir** ou **Concluído**

### 4️⃣ Conceder Permissões

Na primeira vez que abrir o app:

1. **Permissão de Câmera** será solicitada
2. Toque em **Permitir** ou **Allow**
3. Esta permissão é **ESSENCIAL** para o scanner QR Code funcionar

### 5️⃣ Usar o Scanner QR Code

Agora o scanner funcionará perfeitamente:

1. Abra o app **ShooterTrack CTA**
2. Vá para a aba **"Scan"**
3. Escolha uma das opções:
   - Escanear Item
   - Escanear Colaborador
   - Criar Empréstimo
4. A **CÂMERA ABRIRÁ AUTOMATICAMENTE** ✅
5. Aponte para um QR Code
6. O reconhecimento é automático

---

## ✅ Diferenças: PWA Web vs APK Nativo

| Funcionalidade | PWA Web (Navegador) | APK Nativo (Instalado) |
|----------------|---------------------|------------------------|
| Scanner QR Code | ❌ Input manual apenas | ✅ Câmera nativa funcional |
| Storage Local | ✅ localStorage | ✅ Capacitor Storage (mais robusto) |
| Funciona Offline | ⚠️ Limitado | ✅ Totalmente offline |
| Permissões | ⚠️ Limitadas pelo browser | ✅ Permissões nativas completas |
| Performance | ⚠️ Boa | ✅ Ótima (app nativo) |
| Instalação | ⚠️ Add to Home Screen | ✅ APK instalável |

---

## 🔍 Como Testar o Scanner

### Gerar QR Codes de Teste

**Opção 1 - Usar o próprio app:**
1. Vá para **Itens** ou **Colaboradores**
2. Clique em um item/colaborador
3. Toque em **"Ver QR Code"**
4. Tire uma foto da tela ou imprima

**Opção 2 - Gerar online:**
1. Acesse: https://www.qr-code-generator.com/
2. Digite um código: `ITEM001`, `USER001`, `ITEM003`, etc
3. Baixe o QR Code
4. Abra em outro dispositivo ou imprima

### Testar o Fluxo Completo

1. **Cadastrar Item:**
   - Home → "Adicionar Item"
   - Código: ITEM999
   - Nome: Teste Scanner
   - Salvar

2. **Gerar QR do Item:**
   - Itens → Teste Scanner
   - Ver QR Code
   - Tirar foto do QR

3. **Escanear o QR:**
   - Scan → Escanear Item
   - **CÂMERA ABRE** ✅
   - Aponte para o QR Code na foto/tela
   - Reconhecimento automático
   - Detalhes do item aparecem

---

## 🐛 Solução de Problemas

### ❌ "Não foi possível instalar"
- **Causa**: Espaço insuficiente
- **Solução**: Libere pelo menos 50MB de espaço

### ❌ "App não instalado"
- **Causa**: APK corrompido ou download incompleto
- **Solução**: Baixe o APK novamente

### ❌ Câmera não abre ao escanear
- **Causa**: Permissão de câmera não concedida
- **Solução**: 
  1. Configurações do Android
  2. Apps → ShooterTrack CTA
  3. Permissões → Câmera
  4. Ativar

### ❌ "Parse error" ao instalar
- **Causa**: Android muito antigo
- **Solução**: Precisa Android 5.0+ (Lollipop ou superior)

### ❌ Scanner reconhece mas não faz nada
- **Causa**: QR Code não cadastrado no sistema
- **Solução**: 
  - Cadastre o item/colaborador primeiro
  - Ou use os códigos de exemplo: ITEM001, ITEM002, USER001, USER002

---

## 📊 Informações Técnicas do APK

```
Nome do Arquivo: ShooterTrack-CTA-v1.0.0-debug.apk
Tamanho: 3.9 MB
Versão: 1.0.0 (versionCode 1)
Package: com.shootertrack.cta
Build Type: Debug (não assinado)
Target SDK: Android 13 (API 33)
Min SDK: Android 5.0 (API 21)
```

### Permissões Solicitadas
- `CAMERA` - Scanner QR Code
- `INTERNET` - Requisições web (se necessário no futuro)

### Plugins Capacitor Incluídos
- `@capacitor/core` 5.7.8
- `@capacitor/android` 5.7.8
- `@capacitor-community/barcode-scanner` 4.0.1

---

## 🚀 Próximos Passos

Após instalar e testar:

1. ✅ Verificar que o scanner de câmera funciona
2. ✅ Testar fluxo completo de empréstimo
3. ✅ Verificar persistência de dados (fechar e abrir app)
4. 📝 Reportar bugs ou sugestões

### Para Build de Produção (Release)
Quando estiver pronto para versão final:
1. Gerar keystore de assinatura
2. Build APK release assinado
3. Upload para Google Play Store (opcional)

---

## 📞 Suporte

**Dúvidas ou problemas?**
- Verifique este guia primeiro
- Teste em modo Web para comparar: https://5060-il3cs1bh0skq5tjtxuojz-8f57ffe2.sandbox.novita.ai/
- Reporte bugs com screenshots

---

**Status**: APK Debug Funcional ✅  
**Scanner Nativo**: Operacional 📷  
**Data de Build**: 11 Nov 2025  
