# Desafio Tarefas App

Aplicativo mobile em **React Native + Expo** que consome a API de tarefas (`desafio-tarefas-api`).
Permite **cadastrar, listar, editar, marcar como concluída e excluir** tarefas.

Faz parte do **Desafio II e III — App Fullstack com React Native**.
Repositório do backend: `desafio-tarefas-api`.

---

## Tecnologias

- React Native
- Expo (SDK 54)
- fetch (chamadas à API)

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm
- Aplicativo **Expo Go** instalado no celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)), **ou** um emulador Android (Android Studio) / simulador iOS (Xcode)
- A **API backend** rodando (ver repositório `desafio-tarefas-api`)

## Instalação

```bash
# 1. Entre na pasta do projeto
cd desafio-tarefas-app

# 2. Instale as dependências
npm install
```

## Configurar o endereço da API

O app lê o endereço da API a partir da variável `EXPO_PUBLIC_API_URL`
no arquivo `.env` (que **não** vai pro Git, é local de cada máquina).

**Passo 1 — copie o arquivo de exemplo:**

```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env
```

**Passo 2 — edite o `.env`** e ajuste `EXPO_PUBLIC_API_URL` conforme o ambiente:

| Ambiente                          | Valor                                  |
|-----------------------------------|----------------------------------------|
| Emulador Android (Android Studio) | `http://10.0.2.2:3000`                 |
| Simulador iOS (Xcode/macOS)       | `http://localhost:3000`                |
| Celular físico via Expo Go        | `http://SEU_IP_LOCAL:3000`             |
| Navegador (modo web)              | `http://localhost:3000`                |

**Como descobrir SEU_IP_LOCAL:**

- **Windows**: abra o PowerShell e rode `ipconfig`. Procure por **Endereço IPv4** na conexão Wi-Fi (algo como `192.168.0.10`).
- **macOS**: `ipconfig getifaddr en0`
- **Linux**: `hostname -I`

> ⚠️ O celular precisa estar na **mesma rede Wi-Fi** do computador onde a API está rodando.
> Se você mudar o `.env` com o app rodando, pare o Expo (`Ctrl+C`) e suba de novo com `npx expo start --clear` para o app pegar o novo valor.

## Executar o app

```bash
npm start
```

Vai abrir o Expo no terminal. A partir dele você pode:

- **Pressionar `a`** — abre no emulador Android
- **Pressionar `i`** — abre no simulador iOS (apenas no macOS)
- **Pressionar `w`** — abre no navegador (modo web)
- **Escanear o QR code** com o app **Expo Go** no celular

## Funcionalidades

- ✅ Listar tarefas
- ✅ Adicionar nova tarefa
- ✅ Editar tarefa existente (botão "Editar")
- ✅ Marcar/desmarcar como concluída (toque sobre a tarefa)
- ✅ Excluir tarefa (botão "Excluir")
- ✅ Puxar para baixo para atualizar a lista (pull-to-refresh)

## Estrutura

```
desafio-tarefas-app/
├── App.js              # toda a interface e lógica do CRUD
├── app.json            # configuração do Expo
├── index.js            # entry point
├── package.json
├── .env.example        # modelo de configuração da URL da API
├── assets/             # ícones e splash
└── README.md
```
