# 💬 Meu Contador IA

Assistente financeiro pessoal por voz. Fale um lançamento, a IA (Gemini) interpreta,
classifica e salva no Firestore. PWA — instala na tela inicial do celular, sem loja de app.

## O que já está pronto (v1)

- Login/cadastro (Firebase Auth)
- Registro de receitas/despesas por **voz** (Web Speech API + Gemini)
- Popup de confirmação amigável antes de salvar
- Registro manual (formulário) como alternativa
- Dashboard: saldo atual, receitas/despesas/resultado do mês, últimas movimentações
- Histórico com busca, filtro por categoria e agrupamento por período
- PWA completo: manifest, service worker, instalável, funciona offline (parcial)
- Regras de segurança do Firestore com isolamento total por usuário

## O que fica para a Fase 2 (não incluído ainda)

Metas financeiras, módulo de clientes/serviços, contas a receber, contas recorrentes,
scanner de recibos por câmera, relatórios em PDF/CSV/Excel, notificações push,
modo de escuta contínua e análises financeiras automáticas da IA.
Me chama quando quiser começar qualquer um desses — o projeto já está estruturado
(`services/`, `hooks/`, `components/`) para crescer sem refatoração grande.

---

## 1. Configurar o Firebase

1. Crie um projeto em https://console.firebase.google.com
2. Ative **Authentication** → método **E-mail/senha**
3. Crie um banco **Firestore** (modo produção)
4. Em **Configurações do projeto → Seus apps → Web**, copie as chaves
5. Cole as chaves no arquivo `.env` (copie de `.env.example`)
6. Publique as regras de segurança:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init firestore   # aponte para o firestore.rules já incluso
   firebase deploy --only firestore:rules
   ```

## 2. Configurar a Gemini API

1. Gere uma chave em https://aistudio.google.com/app/apikey
2. Cole em `VITE_GEMINI_API_KEY` no `.env`

## 3. Rodar localmente

```bash
npm install
npm run dev
```

Abra no celular pela rede local (o terminal mostra o IP) para testar o microfone —
o Web Speech API funciona melhor em Chrome (Android) e Safari (iOS 14.5+), e exige HTTPS
em produção (localhost é exceção).

## 4. Subir para o GitHub

```bash
git init
git add .
git commit -m "Meu Contador IA - v1"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/meu-contador-ia.git
git push -u origin main
```

## 5. Deploy no Vercel

1. Acesse https://vercel.com/new e importe o repositório do GitHub
2. Framework preset: **Vite**
3. Em **Environment Variables**, adicione todas as chaves do seu `.env`
   (as 6 do Firebase + `VITE_GEMINI_API_KEY`)
4. Clique em **Deploy**

Depois disso, qualquer `git push` na branch `main` já dispara um novo deploy automático.

## 6. Instalar no celular

Abra a URL do Vercel no navegador do celular → menu → **"Adicionar à tela inicial"**
(Android/Chrome) ou **"Adicionar à Tela de Início"** (iOS/Safari). O app abre em tela
cheia, sem barra de navegador, como um app nativo.

---

## Estrutura de pastas

```
src/
  components/   # UI reutilizável (botão de voz, modal, lista, nav)
  context/      # AuthContext (sessão do usuário)
  firebase/     # config + acesso ao Firestore
  hooks/        # useSpeechRecognition
  pages/        # Login, Dashboard, History, AddManual, Profile
  services/     # geminiService (interpretação de voz)
  utils/        # formatação de moeda/data
```
