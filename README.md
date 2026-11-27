
# CineFlix — Sistema de Gerenciamento de Filmes

Projeto acadêmico desenvolvido para a disciplina de Desenvolvimento Web, com o objetivo de criar um sistema completo de gerenciamento de filmes, utilizando uma API REST integrada a uma interface web.

## Autoria

- **Aluna:** Gilkka Gabrielly Sousa Alves
- **Turma:** 2TI B
- **Disciplina:** Desenvolvimento Web
- **Ano:** 2026

## Funcionalidades

- Cadastro de usuários.
- Login com autenticação JWT.
- Proteção de rotas.
- Criptografia de senhas com bcrypt.
- Cadastro de filmes.
- Listagem de filmes.
- Consulta de filmes por ID.
- Atualização de filmes.
- Exclusão de filmes.
- Pesquisa por título, gênero ou diretor.
- Logout.
- Interface responsiva.
- Documentação da API com Swagger.

## Tecnologias utilizadas

### Backend

- Node.js
- Express
- Prisma ORM 7
- MySQL
- bcrypt
- JSON Web Token (JWT)
- Swagger
- Nodemon
- dotenv
- CORS

### Frontend

- React
- Vite
- JavaScript
- HTML
- CSS
- Axios
- React Router DOM

### Ferramentas

- Visual Studio Code
- XAMPP
- Insomnia
- Git
- GitHub

## Arquitetura do projeto

O backend utiliza a arquitetura MVC (Model-View-Controller), permitindo a separação de responsabilidades e facilitando a organização e manutenção do código.

O frontend foi desenvolvido em React e realiza a comunicação com o backend por meio de requisições HTTP utilizando Axios.

## Estrutura do projeto

```text
av_dwb_gilkka_2TIB/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   └── routes/
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   ├── prisma.config.ts
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

## Pré-requisitos

Para executar o projeto, é necessário possuir:

- Node.js 24 ou versão compatível.
- npm.
- Git.
- MySQL ou MariaDB.

O XAMPP pode ser utilizado para disponibilizar o banco de dados localmente.

## Instalação e configuração

### 1. Clonar o repositório

```bash
git clone https://github.com/gilkkagabrielly/av_dwb_gilkka_2TIB.git
cd av_dwb_gilkka_2TIB
```

### 2. Instalar as dependências do backend

```bash
cd backend
npm ci
```

### 3. Configurar o banco de dados

Inicie o MySQL no XAMPP e crie um banco de dados chamado:

```sql
CREATE DATABASE sistema_filmes;
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` dentro da pasta `backend`, utilizando o arquivo `.env.example` como referência.

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=sistema_filmes
DB_USER=root
DB_PASSWORD=
JWT_SECRET=sua_chave_secreta
DATABASE_URL="mysql://root:@localhost:3306/sistema_filmes"
PORT=3000
```

Substitua a chave JWT por uma chave secreta própria e ajuste as credenciais de acordo com seu ambiente.

### 5. Executar as migrations

Em um banco de dados novo, execute:

```bash
npx prisma migrate deploy
npx prisma generate
```

Esses comandos criam as tabelas necessárias e geram o cliente Prisma.

### 6. Executar o backend

```bash
npm run dev
```

O backend estará disponível em:

http://localhost:3000

### 7. Instalar as dependências do frontend

Abra outro terminal na raiz do projeto:

```bash
cd frontend
npm ci
```

### 8. Executar o frontend

```bash
npm run dev
```

A interface estará disponível, por padrão, em:

http://localhost:5173

O backend, o frontend e o banco de dados devem permanecer em execução simultaneamente.

## Rotas da API

### Usuários

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /usuarios | Cadastrar usuário |
| POST | /usuarios/login | Realizar login |

### Filmes

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | /filmes | Listar filmes |
| GET | /filmes/:id | Consultar filme |
| POST | /filmes | Cadastrar filme |
| PUT | /filmes/:id | Atualizar filme |
| DELETE | /filmes/:id | Excluir filme |

Todas as rotas de filmes exigem autenticação JWT.

## Autenticação

Após realizar o login, a API retorna um token JWT com validade de uma hora.

Para acessar as rotas protegidas, o token deve ser enviado no cabeçalho da requisição:

```text
Authorization: Bearer SEU_TOKEN
```

As senhas são armazenadas no banco de dados utilizando hash gerado com bcrypt.

## Documentação Swagger

A documentação interativa da API pode ser acessada em:

http://localhost:3000/api-docs/

O Swagger permite visualizar as rotas, consultar os parâmetros e executar requisições diretamente pelo navegador.

## Banco de dados

O banco de dados é gerenciado pelo Prisma ORM e possui duas tabelas principais.

### Filmes

| Campo | Tipo |
|-------|------|
| id | Inteiro — chave primária |
| titulo | String |
| genero | String |
| ano | Inteiro |
| diretor | String |

### Usuários

| Campo | Tipo |
|-------|------|
| id | Inteiro — chave primária |
| nome | String |
| email | String — único |
| senha | String — hash |

## Testes realizados

- [x] Cadastro de usuários.
- [x] Login e geração do token JWT.
- [x] Cadastro de filmes.
- [x] Listagem de filmes.
- [x] Consulta por ID.
- [x] Atualização de filmes.
- [x] Exclusão de filmes.
- [x] Bloqueio de requisições sem token.
- [x] Pesquisa de filmes pelo frontend.
- [x] Logout.
- [x] Proteção das páginas.
- [x] Integração entre frontend, backend e banco de dados.

Os testes foram realizados utilizando o Insomnia e a interface web.

## Evolução do projeto

- **AV1:** desenvolvimento do CRUD de filmes.
- **AV2:** implementação da autenticação e proteção das rotas.
- **Versão final:** migração para Prisma ORM, integração com MySQL, organização da arquitetura MVC, documentação Swagger e desenvolvimento da interface em React.

## Observações

O projeto foi desenvolvido para fins acadêmicos e execução em ambiente local.

O catálogo de filmes é compartilhado entre os usuários autenticados.

A auditoria das dependências foi realizada e parte das vulnerabilidades foi corrigida. Permanecem dependências com alertas de segurança que deverão ser revisados antes de uma implantação em produção.

## Status do projeto

Sistema desenvolvido e testado em ambiente local.

## Aplicativo Desktop

O CineFlix também pode ser executado como um aplicativo desktop utilizando Electron, sem a necessidade de acessar um navegador.

### Executar no Windows

Após instalar as dependências, configurar o arquivo .env, executar as migrations e gerar o cliente Prisma:

1. Inicie o MySQL no XAMPP.
2. Abra a pasta principal do projeto.
3. Clique duas vezes no arquivo `iniciar-cineflix.bat`.
4. Aguarde a abertura automática do CineFlix.

Também é possível iniciar o aplicativo pelo terminal:

```bash
cd frontend
npm run app
```

O backend e o frontend são inicializados automaticamente utilizando Concurrently e Wait-on.

A janela do terminal deverá permanecer aberta durante a utilização do aplicativo.

## Componentes React

A interface foi organizada em componentes reutilizáveis:

- Navbar: cabeçalho e encerramento da sessão.
- FormularioFilme: cadastro e edição de filmes.
- CardFilme: apresentação individual dos filmes.
- ListaFilmes: listagem e pesquisa.
- Mensagem: mensagens de sucesso e erro.
- RotaProtegida: controle de acesso às páginas.

## Testes complementares

- Login com senha incorreta.
- Cadastro com e-mail duplicado.
- Validação da confirmação de senha.
- Validação de dados inválidos.
- Persistência dos dados após reiniciar a aplicação.
- Execução do aplicativo desktop.
