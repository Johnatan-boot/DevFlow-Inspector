# DevFlow Inspector Backend (Spring Boot)

Este é o backend do sistema DevFlow Inspector, configurado para desenvolvimento local no **VSCode** ou **IntelliJ**.

## Requisitos
- **Java 17** ou superior.
- **Maven** (A maioria das IDEs já embute o Maven).
- **MySQL Server** (rodando na porta `3306`).

## Configurando o Banco de Dados (MySQL)

Crie o banco de dados local antes de iniciar a aplicação:

```sql
CREATE DATABASE devflow_db;
```

As credenciais configuradas no `application.yml` estão definidas como:
- **URL**: `jdbc:mysql://localhost:3306/devflow_db`
- **Username**: `root`
- **Password**: `password`

Sinta-se à vontade para alterar em `src/main/resources/application.yml` conforme a sua instalação do MySQL.

## Como Executar no VSCode

1. Instale o ["Extension Pack for Java"](https://marketplace.visualstudio.com/items?itemName=vscjava.vscode-java-pack) e o ["Spring Boot Extension Pack"](https://marketplace.visualstudio.com/items?itemName=vmware.vscode-boot-dev-pack) no VSCode.
2. Abra apenas a pasta `backend/` no seu VSCode para que o Maven reconheça o projeto corretamente.
3. Aguarde o download das dependências do Maven.
4. Rode a aplicação pelo Spring Boot Dashboard ou execute o arquivo `DevFlowInspectorApplication.java`.

A API estará rodando em `http://localhost:8080/api/status`.
