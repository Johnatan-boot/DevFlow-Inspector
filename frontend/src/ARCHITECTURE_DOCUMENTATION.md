# 🏗️ Documentação de Arquitetura: DevFlow Inspector (Fase 2)

## 1. 🌟 Visão Geral da Arquitetura
O **DevFlow Inspector** segue o padrão de arquitetura Client-Server separado (Monolito Modular no Backend e SPA no Frontend).
- **Frontend**: React (Vite) + Tailwind CSS
- **Backend**: Spring Boot (Java)
- **Banco de Dados**: MySQL (Relacional)

## 2. 🧩 Tecnologias e Camadas
### 2.1. Frontend (SPA - Single Page Application)
- **Framework:** React 18+ com TypeScript
- **Build Tool:** Vite (alta performance de reload)
- **Estilização:** Tailwind CSS com Design System customizado (Matrix/Ironman themes)
- **Roteamento:** React Router DOM
- **Consumo de API:** Fetch API ou Axios para chamadas HTTP
- **Gerenciamento de Estado:** React Context API / Custom Hooks

### 2.2. Backend (RESTful API)
- **Framework:** Spring Boot 3+ (Java 17+)
- **Segurança:** Spring Security com JWT (JSON Web Tokens)
- **Persistência:** Spring Data JPA / Hibernate
- **Banco de Dados:** MySQL (escolhido para suportar modelagem relacional de Projetos, Usuários e Issues)
- **Estrutura de Pacotes:** Padrão MVC e Domain-Driven Basics (Controller, Service, Repository, Model, Security)

## 3. 🗄️ Modelagem de Dados (ERD - Entidade-Relacionamento)
A base do MVP possui três entidades principais no MySQL:

- **User (Usuários)**
  - `id` (PK, Long)
  - `name` (String)
  - `email` (String, Unique)
  - `password` (String, Encrypted)

- **Project (Projetos)**
  - `id` (PK, Long)
  - `name` (String)
  - `description` (Text)
  - `repository_url` (String)
  - `status` (String)
  - `last_score` (Integer)
  - `user_id` (FK -> User)

- **Issue (Problemas Encontrados/Tarefas)**
  - `id` (PK, Long)
  - `title` (String)
  - `description` (Text)
  - `severity` (String: CRITICAL, HIGH, MEDIUM, LOW)
  - `status` (String: OPEN, RESOLVED)
  - `project_id` (FK -> Project)

## 4. 🔀 Fluxo de Autenticação (JWT)
1. Frontend envia `POST /api/auth/login` com email e senha.
2. Spring Boot valida com o banco de dados via AuthenticationManager.
3. Se válido, gera um token JWT assinado com chave secreta e devolve ao front.
4. Frontend armazena o token (Ex: localStorage) e o anexa no cabeçalho `Authorization: Bearer <token>` em todas as requisições subsequentes (`/api/projects`, etc).

## 5. 🚀 Motor de Análise (Simplified Core - Workflow)
1. O usuário clica em "Rodar Inspeção" no frontend.
2. O Front faz requisição `POST /api/projects/{id}/analyze`.
3. O Service no Backend processa o projeto (no MVP, simula a busca do repositório ou aplica regras regex de erros padrão de Clean Code).
4. O Backend salva as instâncias de `Issue` mapeadas para o `Project` e recalcula o `last_score`.
5. Retorna o payload consolidado (Score e Issues) para o Frontend atualizar a interface de feedback.
