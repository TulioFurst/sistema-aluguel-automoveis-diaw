# 📐 Modelagem UML e Histórias de Usuário — AutoRent MVC

## 1. Histórias de Usuário

### Perfil: Cliente
- **HU01 — Cadastro e Autenticação:** Como *Cliente*, quero me cadastrar e autenticar no sistema para acessar apenas minhas operações autorizadas.
- **HU02 — Gestão de Perfil e Vínculos:** Como *Cliente*, quero cadastrar e atualizar meus dados pessoais (CPF, RG, endereço, profissão) e até 3 vínculos empregatícios/rendimentos para comprovar minha capacidade financeira.
- **HU03 — Criação de Pedido de Aluguel:** Como *Cliente*, quero selecionar um automóvel disponível e informar o período desejado para criar um pedido de aluguel.
- **HU04 — Consulta e Manutenção de Pedidos:** Como *Cliente*, quero consultar o histórico e o status atualizado dos meus pedidos, podendo editar ou cancelar pedidos ainda não encerrados.

### Perfil: Agente (Empresa ou Banco)
- **HU05 — Cadastro de Agente e Frota:** Como *Agente*, quero registrar dados da empresa ou banco e cadastrar automóveis informando seu proprietário atual (Cliente, Empresa ou Banco).
- **HU06 — Avaliação Financeira de Pedidos:** Como *Agente*, quero analisar pedidos pendentes, registrar parecer (`aprovado` ou `reprovado`) com justificativa e atualizar o status do pedido (bloqueando pedidos cancelados).
- **HU07 — Concessão de Contrato de Crédito:** Como *Agente do tipo Banco*, quero vincular opcionalmente um contrato de crédito a um pedido de aluguel informando valor financiado, prazo e situação.

---

## 2. Diagrama de Casos de Uso

```mermaid
flowchart LR
    Cliente((Cliente))
    Agente((Agente<br/>Empresa / Banco))
    Banco((Agente<br/>Tipo Banco))

    Banco --|> Agente

    subgraph Sistema Web de Aluguel de Automóveis
        UC1([Realizar Cadastro e Login])
        UC2([Gerenciar Cadastro e Rendimentos])
        UC3([Criar Pedido de Aluguel])
        UC4([Consultar, Editar e Cancelar Pedido])
        UC5([Gerenciar Automóveis e Proprietários])
        UC6([Realizar Avaliação Financeira])
        UC7([Registrar Contrato de Crédito])
    end

    Cliente --> UC1
    Cliente --> UC2
    Cliente --> UC3
    Cliente --> UC4

    Agente --> UC1
    Agente --> UC5
    Agente --> UC6
    Banco --> UC7
```

---

## 3. Diagrama de Classes (Alinhado à Implementação)

```mermaid
classDiagram
    class Usuario {
        +ObjectId _id
        +String nome
        +String email
        +String senha
        +String perfil
        +compararSenha(senha) Boolean
    }

    class Cliente {
        +ObjectId _id
        +String nome
        +String cpf
        +String rg
        +String endereco
        +String profissao
        +VinculoEmpregaticio[] vinculos
    }

    class VinculoEmpregaticio {
        +String entidadeEmpregadora
        +Number rendimento
    }

    class Agente {
        +ObjectId _id
        +String nome
        +String cnpj
        +String endereco
        +String tipo
    }

    class Automovel {
        +ObjectId _id
        +String marca
        +String modelo
        +Number ano
        +String placa
        +String matricula
        +String proprietarioTipo
        +String proprietarioNome
    }

    class PedidoAluguel {
        +ObjectId _id
        +Date dataInicio
        +Date dataFim
        +Date dataCriacao
        +String status
        +AvaliacaoFinanceira avaliacaoFinanceira
    }

    class AvaliacaoFinanceira {
        +Date dataAnalise
        +String parecer
        +String observacao
    }

    class ContratoCredito {
        +ObjectId _id
        +Number valorFinanciado
        +Number prazoMeses
        +String situacao
    }

    Usuario "1" --> "0..1" Cliente : perfil cliente
    Usuario "1" --> "0..1" Agente : perfil agente
    Cliente "1" *-- "0..3" VinculoEmpregaticio : possui até 3
    Cliente "1" --> "0..*" PedidoAluguel : solicita
    Automovel "1" --> "0..*" PedidoAluguel : objeto do aluguel
    Agente "1" --> "0..*" PedidoAluguel : analisa
    PedidoAluguel "1" *-- "0..1" AvaliacaoFinanceira : recebe
    PedidoAluguel "1" --> "0..1" ContratoCredito : opcionalmente possui
    Agente "1" --> "0..*" ContratoCredito : Banco concede
```

---

## 4. Diagrama de Pacotes (Arquitetura MVC)

```mermaid
flowchart TB
    subgraph Apresentacao["Camada View (views/)"]
        V1[partials: header / footer]
        V2[login / registro / dashboard]
        V3[clientes / automoveis / agentes]
        V4[pedidos / creditos]
    end

    subgraph Roteamento["Camada Routes & Middlewares"]
        R1[routes/index.js]
        M1[middlewares/authMiddleware.js]
    end

    subgraph Controle["Camada Controller (controllers/)"]
        C1[authController]
        C2[clienteController]
        C3[automovelController]
        C4[agenteController]
        C5[pedidoController]
        C6[creditoController]
    end

    subgraph Dominio["Camada Model (models/)"]
        D1[Usuario]
        D2[Cliente]
        D3[Automovel]
        D4[Agente]
        D5[PedidoAluguel]
        D6[ContratoCredito]
    end

    subgraph Infraestrutura["Camada Config & Persistência"]
        I1[config/db.js]
        DB[(MongoDB / Mongoose)]
    end

    Apresentacao --> Roteamento
    Roteamento --> Controle
    Controle --> Dominio
    Controle --> Apresentacao
    Dominio --> Infraestrutura
```

---

## 5. Diagrama de Componentes e Evolução entre Sprints

```mermaid
flowchart LR
    Navegador[Navegador Web] -->|HTTP / Form POST| Express[Servidor Express.js]
    Express --> Auth[Middleware de Sessão e Perfil]
    Auth --> Controllers[Controllers MVC]
    Controllers --> EJS[Motor de Templates EJS]
    EJS -->|HTML Renderizado| Navegador
    Controllers --> Mongoose[ODM Mongoose]
    Mongoose -->|TCP / TLS| Mongo[(MongoDB)]
```

### Evolução dos Modelos ao Longo das Sprints
- **Sprint 1 (Modelagem Inicial):** Definição das entidades principais (`Cliente`, `Automovel`, `Agente`, `PedidoAluguel` e `ContratoCredito`) e casos de uso.
- **Sprint 2 (Refinamento e Persistência):** Inclusão da entidade `Usuario` separada para controle de autenticação e perfis (`cliente` e `agente`), além da incorporação de `VinculoEmpregaticio` como subdocumento limitado a 3 ocorrências em `Cliente`.
- **Sprint 3 (Consolidação Final):** Incorporação de `AvaliacaoFinanceira` como subdocumento em `PedidoAluguel` para manter histórico atômico da análise, adição do status `Contrato em execução` e validação estrita de tipo `Banco` na concessão de `ContratoCredito`.