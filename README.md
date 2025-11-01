# OTIS — RBAC Demo (Front‑end)

Este projeto demonstra **controle de acesso baseado em papéis (RBAC)** em uma aplicação front‑end (React). Há diferentes perfis de usuário, cada um com permissões específicas que **habilitam ou bloqueiam** o acesso a páginas e ações.

> **Arquivo chave:** `src/rbacConfig.js` — define o mapa de permissões, os usuários fictícios e o mapeamento de rotas ↔ permissões.

---

## 🚀 Sumário
- [Pré‑requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Executando em desenvolvimento](#-executando-em-desenvolvimento)
- [Build de produção](#-build-de-produção)
- [RBAC: Papéis e Permissões](#-rbac-papéis-e-permissões)
- [Rotas protegidas](#-rotas-protegidas)
- [Usuários para teste (Login)](#-usuários-para-teste-login)
- [Como avaliar rapidamente](#-como-avaliar-rapidamente)
- [Perguntas frequentes / Troubleshooting](#-perguntas-frequentes--troubleshooting)

---

## ✅ Pré-requisitos

- **Node.js >= 18** (recomendado 18.x ou 20.x)
- **Gerenciador de pacotes**: `npm` (ou `yarn`/`pnpm`, se preferir)
- (Opcional) **Git** para clonar o repositório

Verifique sua versão do Node:
```bash
node -v
```

> Caso precise, instale via [https://nodejs.org](https://nodejs.org).

---

## 📦 Instalação

1. **Clone o projeto** (ou extraia o zip):
   ```bash
   git clone <URL_DO_REPO>
   cd <PASTA_DO_PROJETO>
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```
   > Caso use `yarn` ou `pnpm`, adapte os comandos.

---

## ▶️ Executando em desenvolvimento

Inicie o servidor de desenvolvimento (Vite/React):
```bash
npm run dev
```
- A aplicação geralmente abre em: **http://localhost:5173/**
- Se sua porta padrão estiver ocupada, o Vite escolherá outra porta e mostrará no terminal.

---

## 🏗️ Build de produção

Gere os arquivos otimizados:
```bash
npm run build
```
Visualize localmente o build:
```bash
npm run preview
```

---

## 🔐 RBAC: Papéis e Permissões

As permissões são definidas em `src/rbacConfig.js` no objeto `PERMISSIONS_MAP`:

- **RESP_VENDA**
  - `VISUALIZAR_CONTRATO`, `CRIAR_CONTRATO`, `MARCAR_VENDA_CONCLUIDA`, `VISUALIZAR_CLIENTES`, `VISUALIZAR_CATALOGO`

- **RESP_FABRICACAO**
  - `VISUALIZAR_CONTRATO`, `VISUALIZAR_ESTOQUE`, `VISUALIZAR_FORNECEDORES`, `INICIAR_FABRICACAO`, `VISUALIZAR_RASTREAMENTO`

- **RESP_INSTALACAO**
  - `VISUALIZAR_CONTRATO`, `CONCLUIR_INSTALACAO`, `VISUALIZAR_CORRETIVA`, `VISUALIZAR_PREVENTIVA`, `VISUALIZAR_RASTREAMENTO`

- **RESP_GERAL** (acesso mais amplo)
  - `EDITAR_TUDO` (coringa que libera tudo no `AuthContext`)
  - + todas as demais permissões dos papéis acima,
    incluindo `GERENCIAR_USUARIOS` e `GERENCIAR_FILIAIS`

- **CLIENTE** (visão limitada)
  - `VISUALIZAR_CONTRATO`, `VISUALIZAR_RASTREAMENTO`

---

## 🛡️ Rotas protegidas

O objeto `ROUTE_PERMISSIONS` define que permissão é necessária para **acessar cada rota**:

| Rota              | Permissão necessária         |
|-------------------|------------------------------|
| `/estoque`        | `VISUALIZAR_ESTOQUE`         |
| `/fornecedores`   | `VISUALIZAR_FORNECEDORES`    |
| `/rastreamento`   | `VISUALIZAR_RASTREAMENTO`    |
| `/usuarios`       | `GERENCIAR_USUARIOS`         |
| `/filiais`        | `GERENCIAR_FILIAIS`          |
| `/clientes`       | `VISUALIZAR_CLIENTES`        |
| `/catalogo`       | `VISUALIZAR_CATALOGO`        |
| `/corretiva`      | `VISUALIZAR_CORRETIVA`       |
| `/preventiva`     | `VISUALIZAR_PREVENTIVA`      |

> Páginas como `/home`, `/login` e `/recuperar-senha` **não exigem** permissão no guard.

---

## 👤 Usuários para teste (Login)

> Todos os usuários abaixo estão definidos em `FAKE_USERS` dentro de `src/rbacConfig.js`.  
> **Senha padrão para todos:** `123`

| Usuário (username) | Senha | Nome exibido               | Papel            | Credencial   | O que consegue ver/fazer (resumo) |
|--------------------|-------|----------------------------|------------------|--------------|-----------------------------------|
| `joao.vendas`      | 123   | João Vendas                | RESP_VENDA       | VENDAS_01    | Contratos; criar contrato; marcar venda concluída; clientes; catálogo. |
| `maria.fab`        | 123   | Maria Fabricação           | RESP_FABRICACAO  | FAB_02       | Contratos; estoque; fornecedores; iniciar fabricação; rastreamento. |
| `pedro.inst`       | 123   | Pedro Instalação           | RESP_INSTALACAO  | INSTAL_03    | Contratos; concluir instalação; corretiva; preventiva; rastreamento. |
| `ana.geral`        | 123   | Ana Geral                  | RESP_GERAL       | ADMIN_00     | **Acesso amplo** (editar tudo), gerenciar usuários e filiais; ver todas as áreas. |
| `alfa.client`      | 123   | Empresa Alfa (Cliente)     | CLIENTE          | CLIENTE_10   | **Visão limitada**: contratos e rastreamento apenas. |

---

## 🧪 Como avaliar rapidamente

1. **Login** como `ana.geral` (senha `123`) e navegue por **todas** as rotas para ver acesso completo.
2. **Logout** e faça login como `joao.vendas` para notar que **estoque/fornecedores** ficam bloqueados, enquanto **clientes/catalogo** ficam liberados.
3. **Logout** e teste `maria.fab` e `pedro.inst` para ver as diferenças entre **Fabricação** e **Instalação**.
4. **Logout** e entre como `alfa.client` para confirmar a **visão restrita** (apenas contratos e rastreamento).

> Caso tente acessar diretamente uma URL sem a permissão necessária, o guard deverá **bloquear** ou **redirigir** (comportamento definido no seu `AuthContext` / HOC / Route Guard).

---

## ❓ Perguntas frequentes / Troubleshooting

- **Porta ocupada / app não abre:** verifique o terminal do `npm run dev` — o Vite informa a nova porta. Tente acessar o link exibido.
- **Dependências não instalam no Windows:** rode o terminal como administrador ou apague `node_modules` e `package-lock.json` e reinstale: `rm -rf node_modules package-lock.json && npm install` (no Windows PowerShell: `rmdir /s /q node_modules; del package-lock.json`).
- **Erro de versão do Node:** atualize para Node 18+.
- **Build falha:** certifique-se de que não há imports quebrados e que o caminho de `rbacConfig.js` está correto: `src/rbacConfig.js`.

---

## 🗂️ Estrutura (trecho relevante)

```
src/
├─ rbacConfig.js        # Papéis, permissões, usuários e rota↔permissão
├─ contexts/AuthContext # (se aplicável) lógica de autenticação/autorização
├─ pages/               # Páginas que consomem as permissões
└─ routes/              # Rotas e guards (HOCs, wrappers, etc.)
```

> Ajuste esta seção conforme a estrutura real do seu projeto.

---

## 📄 Licença

Projeto para fins acadêmicos/demonstração.
