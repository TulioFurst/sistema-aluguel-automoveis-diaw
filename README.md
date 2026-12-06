# 🚗 AutoRent MVC — Sistema Web de Aluguel de Automóveis 👨‍💻

> [!NOTE]
> Sistema web desenvolvido em arquitetura **MVC** com **Node.js, Express, EJS e MongoDB** para gestão completa de pedidos de aluguel de automóveis, avaliação financeira por agentes autorizados (empresas e bancos) e vinculação opcional de contratos de crédito.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        O <b>AutoRent MVC</b> é uma aplicação web desenvolvida para a disciplina de <b>Desenvolvimento e Integração de Aplicações Web (DIAW)</b> do curso de Engenharia de Software da PUC Minas. O sistema digitaliza o fluxo de locação de veículos, permitindo que <b>Clientes</b> cadastrem seus perfis socioeconômicos (com até três vínculos empregatícios/rendimentos) e gerenciem seus pedidos de aluguel, enquanto <b>Agentes</b> (Empresas ou Bancos) realizam análises financeiras, atualizam o status das solicitações e vinculam contratos de crédito quando aplicável.
      </div>
    </td>
    <td>
      <div>
        <img src="https://joaopauloaramuni.github.io/image/logo_ES_vertical.png" alt="Logo Engenharia de Software" width="120px"/>
      </div>
    </td>
  </tr> 
</table>

---

## 🚧 Status do Projeto

[![Versão](https://img.shields.io/badge/Versão-v1.0.0-blue?style=for-the-badge)](#)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.19-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-Templates-B4CA65?style=for-the-badge)
![CSS3](https://img.shields.io/badge/CSS3-Puro-1572B6?style=for-the-badge&logo=css3&logoColor=white)

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Regras de Negócio Implementadas](#-regras-de-negócio-implementadas)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura e Modelagem UML](#-arquitetura-e-modelagem-uml)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autor](#-autor)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis
* 📖 **Modelagem UML e Histórias de Usuário:** [Acesse docs/modelagem-uml.md](./docs/modelagem-uml.md)
  > 📚 **Descrição:** Contém as Histórias de Usuário, Diagrama de Casos de Uso, Diagrama de Classes, Diagrama de Pacotes, Diagrama de Componentes e histórico de evolução entre as sprints.

---

## 📝 Sobre o Projeto
O objetivo deste projeto é implementar um protótipo funcional completo de um **Sistema Web de Aluguel de Automóveis** aplicando a arquitetura **Model-View-Controller (MVC)** e persistência orientada a documentos com **MongoDB**.

O sistema resolve o controle de solicitações de aluguel desde a abertura do pedido pelo cliente até a análise de crédito e aprovação financeira por instituições autorizadas, garantindo rastreabilidade dos veículos, proprietários e pareceres emitidos.

---

## ✨ Funcionalidades Principais
- 🔐 **Autenticação e Controle de Acesso por Perfil:** Cadastro e login com diferenciação de permissões entre **Cliente** e **Agente** (`express-session` + `bcryptjs`).
- 👤 **CRUD Completo de Clientes:** Cadastro, consulta, edição e exclusão de clientes com suporte a **até 3 vínculos empregatícios e rendimentos**.
- 🚘 **CRUD Completo de Automóveis:** Gestão da frota com identificação obrigatória do proprietário atual (**Cliente**, **Empresa** ou **Banco**).
- 🏦 **Cadastro de Agentes:** Registro de **Empresas** e **Bancos** autorizados a avaliar pedidos.
- 📋 **Gestão de Pedidos de Aluguel:** Criação, edição, consulta de histórico/status e cancelamento de pedidos pelo cliente.
- 💳 **Avaliação Financeira:** Consulta de pedidos pendentes por agentes, registro de parecer (`aprovado` ou `reprovado`) com justificativa e atualização automática de status (`Em análise`, `Aprovado`, `Reprovado`, `Cancelado`, `Contrato em execução`).
- 💰 **Contratos de Crédito:** Vinculação opcional de financiamento a pedidos de aluguel, concedido exclusivamente por agentes do tipo **Banco**.
- 🌱 **Script de Seed:** Povoamento automatizado do banco de dados com registros de exemplo prontos para demonstração.

---

## 📏 Regras de Negócio Implementadas
1. **Acesso restrito:** Apenas usuários previamente cadastrados e autenticados acessam as rotas do sistema.
2. **Isolamento por cliente:** Clientes visualizam, editam e cancelam apenas seus próprios pedidos.
3. **Bloqueio de pedidos cancelados:** Pedidos com status `Cancelado` não podem ser editados, aprovados ou colocados em execução.
4. **Exclusividade de avaliação:** Apenas usuários com perfil `agente` podem registrar avaliações financeiras.
5. **Rastreabilidade:** Toda avaliação registra o agente responsável, data da análise, parecer e observação.
6. **Limite de rendimentos:** Validação no schema e no controller limitando cada cliente a no máximo **3 vínculos empregatícios/rendimentos**.
7. **Concessão bancária:** Contratos de crédito só podem ser vinculados a agentes cadastrados com o tipo `Banco`.
8. **Identificação de propriedade:** Todo automóvel possui tipo (`Cliente`, `Empresa` ou `Banco`) e nome do proprietário atual.

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end (Camada View)
* **Template Engine:** EJS (Embedded JavaScript Templates)
* **Estilização:** CSS3 Puro (Flexbox, Grid Layout e Custom Properties) e HTML5

### 🖥️ Back-end (Camadas Model & Controller)
* **Runtime:** Node.js (v20+)
* **Framework Web:** Express.js v4.19
* **Banco de Dados:** MongoDB (Local ou MongoDB Atlas)
* **ODM:** Mongoose v8.5
* **Segurança & Sessão:** `bcryptjs` e `express-session`

---

## 🏗 Arquitetura e Modelagem UML

O projeto segue o padrão arquitetural **MVC (Model-View-Controller)**:
- **Model (`models/`):** Define os schemas do Mongoose, validações de domínio e regras de integridade (`Usuario`, `Cliente`, `Automovel`, `Agente`, `PedidoAluguel` e `ContratoCredito`).
- **View (`views/`):** Interfaces server-side renderizadas via EJS organizadas por domínio.
- **Controller (`controllers/`):** Orquestra as requisições HTTP, aplica regras de negócio e interage com os Models antes de devolver a View correspondente.
- **Routes & Middlewares (`routes/`, `middlewares/`):** Mapeia os endpoints e protege rotas conforme o perfil autenticado.

Todos os diagramas UML (Casos de Uso, Classes, Pacotes, Componentes) e as Histórias de Usuário estão documentados em **[`docs/modelagem-uml.md`](./docs/modelagem-uml.md)**.

---

## 🔧 Instalação e Execução

### Pré-requisitos
* **Node.js** (v18 ou superior) e **npm**
* **MongoDB** rodando localmente na porta `27017` ou uma URI de cluster no **MongoDB Atlas**

### 🔑 Variáveis de Ambiente
Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `PORT` | Porta HTTP em que o servidor Express será iniciado. | `3000` |
| `MONGODB_URI` | String de conexão com o banco de dados MongoDB. | `mongodb://127.0.0.1:27017/sistema_aluguel_carros` |
| `SESSION_SECRET` | Chave secreta utilizada para assinar os cookies de sessão. | `chave_secreta_diaw_pucminas_2026` |

### 📦 Instalação, Seed e Execução

1. **Clone o repositório e instale as dependências:**
```bash
git clone [https://github.com/TulioFurst/sistema-aluguel-automoveis-diaw.git](https://github.com/TulioFurst/sistema-aluguel-automoveis-diaw.git)
cd sistema-aluguel-automoveis-diaw
npm install
```

2. **Popule o banco de dados com registros iniciais de exemplo:**
```bash
npm run seed
```
> 💡 O script cria automaticamente dois usuários prontos para teste:
> - **Perfil Cliente:** `cliente@teste.com` | **Senha:** `123`
> - **Perfil Agente (Banco):** `agente@teste.com` | **Senha:** `123`

3. **Inicie a aplicação:**
```bash
npm run dev
# ou
npm start
```
🚀 Acesse no navegador: **`http://localhost:3000`**

---

## 📂 Estrutura de Pastas

```text
sistema-aluguel-automoveis/
├── config/
│   └── db.js                    # 🔌 Conexão com o MongoDB via Mongoose
├── controllers/                 # 🎮 Lógica de controle e regras de negócio (MVC)
│   ├── agenteController.js
│   ├── authController.js
│   ├── automovelController.js
│   ├── clienteController.js
│   ├── creditoController.js
│   └── pedidoController.js
├── docs/
│   └── modelagem-uml.md         # 📐 Histórias de Usuário e Diagramas UML
├── middlewares/
│   └── authMiddleware.js        # 🛡️ Proteção de rotas por sessão e perfil
├── models/                      # 🧬 Schemas e validações do domínio (MongoDB)
│   ├── Agente.js
│   ├── Automovel.js
│   ├── Cliente.js
│   ├── ContratoCredito.js
│   ├── PedidoAluguel.js
│   └── Usuario.js
├── routes/
│   └── index.js                 # 🛣️ Definição das rotas da aplicação
├── views/                       # 🖼️ Templates EJS da camada de apresentação
│   ├── agentes/
│   ├── automoveis/
│   ├── clientes/
│   ├── creditos/
│   ├── partials/
│   ├── pedidos/
│   ├── dashboard.ejs
│   ├── login.ejs
│   └── registro.ejs
├── .env.example                 # 🧩 Modelo de variáveis de ambiente
├── .gitignore                   # 🧹 Arquivos ignorados pelo Git
├── package.json                 # 📦 Dependências e scripts NPM
├── seed.js                      # 🌱 Script para popular o banco de dados
├── server.js                    # 🚀 Ponto de entrada da aplicação Express
└── README.md                    # 📘 Documentação principal do projeto
```

---

## 🎥 Demonstração

### 💻 Saída Esperada no Terminal (`npm run seed` e `npm run dev`)

```text
✅ MongoDB conectado com sucesso!
🎉 Banco populado! Logins prontos -> cliente@teste.com (senha: 123) | agente@teste.com (senha: 123)
🚀 Servidor rodando em http://localhost:3000
```

### 🌐 Fluxos Implementados na Aplicação Web

| Tela de Login | Painel Geral (Dashboard) |
| :---: | :---: |
| ![Tela de Login](./docs/screenshots/login.png) | ![Painel Geral](./docs/screenshots/dashboard.png) |
| **Pedidos de Aluguel** | **Avaliação Financeira (Agente)** |
| ![Pedidos de Aluguel](./docs/screenshots/pedidos.png) | ![Avaliação Financeira](./docs/screenshots/avaliar.png) |

---

## 🔗 Documentações utilizadas
* 📖 **Node.js:** [Documentação Oficial](https://nodejs.org/docs)
* 📖 **Express.js:** [Guia de Roteamento e Middlewares](https://expressjs.com/)
* 📖 **Mongoose ODM:** [Schemas, Validações e Subdocumentos](https://mongoosejs.com/docs/)
* 📖 **EJS:** [Embedded JavaScript Templating](https://ejs.co/)
* 📖 **Bootstrap 5:** [Documentação de Componentes](https://getbootstrap.com/docs/5.3/)

---

## 👤 Autor

| 👤 Nome | :octocat: GitHub | 📤 E-mail |
|---------|-----------------|-----------|
| **Túlio Furst Akar** | [@TulioFurst](https://github.com/TulioFurst) | `takar@sga.pucminas.br` |

---

## 🙏 Agradecimentos
* [**Engenharia de Software PUC Minas**](https://www.instagram.com/engsoftwarepucminas/) - Pelo suporte acadêmico e estrutura do curso.
* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni) - Pela disponibilização do template de documentação e referências de arquitetura.

---

## 📄 Licença
Este projeto foi desenvolvido para fins acadêmicos sob a **Licença MIT**.