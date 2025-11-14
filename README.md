# 🚗 CarGarage - Sistema de Gerenciamento de Garagem

> **Projeto Educacional** - Desenvolvido para fins acadêmicos.

## 📋 Sobre o Projeto

CarGarage é uma aplicação web fullstack para gerenciamento de uma garagem virtual de carros. O sistema permite criar, visualizar, editar e excluir registros de veículos, com informações como modelo, fabricante, ano, preço, status e descrição.

Este projeto foi desenvolvido como trabalho de faculdade com foco em demonstrar um CRUD.

## 🎯 Escopo

O projeto implementa um CRUD completo (Create, Read, Update, Delete) de carros com:

- Listagem de veículos com cards visuais
- Visualização detalhada de cada carro
- Formulário de cadastro de novos veículos
- Edição de informações existentes
- Exclusão de registros
- Interface responsiva e moderna
- API REST documentada com Swagger

## 🛠️ Tecnologias Utilizadas

### Backend

- **Node.js** - Runtime JavaScript
- **TypeScript** - Superset tipado do JavaScript
- **Fastify** - Framework web de alta performance
- **MySQL** - Banco de dados relacional
- **Zod** - Validação de schemas
- **Scalar** - Documentação interativa da API

### Frontend

- **React** - Biblioteca para interfaces de usuário
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **TanStack Router** - Roteamento type-safe
- **Chakra UI** - Biblioteca de componentes

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

1. **Node.js** (versão 22 ou superior)

   - Download: https://nodejs.org/
   - Verifique a instalação: `node -v`

2. **pnpm** (gerenciador de pacotes)

   - Instale via npm: `npm install -g pnpm`
   - Verifique a instalação: `pnpm --v`

3. **MySQL** (versão 8 ou superior)
   - Download: https://dev.mysql.com/downloads/mysql/
   - Certifique-se de que o serviço MySQL esteja rodando

## 🚀 Como Rodar o Projeto

### 1️⃣ Clonar o Repositório

```bash
git clone https://github.com/vWernay/car-garage-college-project.git
cd car-garage-college-project
```

### 2️⃣ Configurar o Banco de Dados

1. **Execute o script de criação do banco de dados e da tabela:**

Acesse o arquivo `backend/db.sql` e execute o comando SQL no seu cliente MySQL (MySQL Workbench, HeidiSQL, phpMyAdmin, ou via terminal)

### 3️⃣ Configurar o Backend

1. **Navegue até a pasta do backend:**

```bash
cd backend
```

2. **Configure as variáveis de ambiente:**

Crie um arquivo `.env` na pasta `backend` (copie do `.env.example` como exemplo):

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais do MySQL:

```env
NODE_ENV=development
PORT=3333
MYSQL_URL=mysql://[usuario]:[senha]@[host]:[porta]/[database]?charset=utf8mb4
```

### 4️⃣ Configurar o Frontend

1. **Navegue até a pasta do frontend:**

```bash
cd frontend
```

2. **Configure as variáveis de ambiente:**

Crie um arquivo `.env` na pasta `frontend` (copie do `.env.example` como exemplo):

```bash
cp .env.example .env
```

Edite o arquivo `.env`:

```env
VITE_API_URL=http://localhost:3333
```

### 5️⃣ Instalar as dependências

Na raiz do projeto, instale as dependências do backend e frontend:

```bash
pnpm install
```

### 6️⃣ Iniciar a Aplicação (dev)

Inicie o servidor backend e frontend:

```bash
pnpm dev
```

Abra seu navegador e acesse: **http://localhost:3000**, ou para o backend: **http://localhost:3333/docs** para a documentação da API.

Pronto! 🎉 A aplicação está funcionando!

## 📖 Estrutura do Projeto

```
car-garage/
├── backend/                 # Servidor API
│   ├── src/
│   │   ├── routes/         # Endpoints da API (CRUD)
│   │   ├── db/             # Configuração do banco de dados
│   │   ├── schemas/        # Validação com Zod
│   │   ├── app.ts          # Configuração do Fastify
│   │   └── server.ts       # Inicialização do servidor
│   ├── db.sql              # Script de criação do banco de dados e tabela
│   └── package.json
│
├── frontend/               # Interface do usuário
│   ├── src/
│   │   ├── routes/         # Páginas da aplicação
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── http/           # Cliente API e hooks
│   │   └── types/          # Tipos TypeScript
│   └── package.json
│
└── README.md               # Este arquivo
```

## 🔧 Scripts Disponíveis

### Backend (`cd backend`)

- `pnpm dev` - Inicia o servidor em modo desenvolvimento (com hot reload)
- `pnpm build` - Compila o código TypeScript
- `pnpm start` - Inicia o servidor em modo produção (após ter compilado)

### Frontend (`cd frontend`)

- `pnpm dev` - Inicia o servidor de desenvolvimento
- `pnpm build` - Cria build de produção
- `pnpm serve` - Visualiza o build de produção

## 📡 Endpoints da API

| Método | Endpoint       | Descrição                   |
| ------ | -------------- | --------------------------- |
| GET    | `/api/cars`    | Lista todos os carros       |
| GET    | `/api/car/:id` | Busca um carro por ID       |
| POST   | `/api/cars`    | Cria um novo carro          |
| PUT    | `/api/car/:id` | Atualiza um carro existente |
| DELETE | `/api/car/:id` | Deleta um carro             |

Acesse **http://localhost:3333/docs** para documentação interativa completa.

## 📝 Funcionalidades Implementadas

- ✅ Listagem de carros com cards visuais
- ✅ Visualização detalhada de cada carro
- ✅ Cadastro de novos carros com validação
- ✅ Edição de informações existentes
- ✅ Exclusão de carros com confirmação
- ✅ Filtro por status (vendido/à venda)
- ✅ Estados de loading durante requisições
- ✅ Tratamento de erros com mensagens amigáveis
- ✅ Interface responsiva
- ✅ Documentação automática da API

## 👨‍💻 Desenvolvimento

Este projeto foi desenvolvido utilizando **SQL puro** (sem ORM) para fins educacionais, permitindo um melhor entendimento de como funcionam as queries e operações de banco de dados.

## 📄 Licença

Este projeto é apenas para fins educacionais e não possui licença para uso comercial.

---

Desenvolvido com 💙 como projeto acadêmico
