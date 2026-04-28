# 🧠 Documentação de Produto: DevFlow Inspector (Fase 1)

## 1. 🧭 Visão do Produto
O **DevFlow Inspector** é uma plataforma web unificada que centraliza o gerenciamento de projetos de software e automatiza análises básicas de qualidade de código. Ele foi concebido para eliminar a fricção entre a gestão de tarefas e a garantia de qualidade (QA) básica, oferecendo uma experiência de "pipeline as a feature". Ao invés de o usuário depender de integrações complexas entre múltiplas ferramentas corporativas, o sistema entrega gestão de escopo, feedback imediato sobre a saúde do projeto e pequenas automações em uma única interface clara e direta.

## 2. 🔥 Problemas que Resolve
- **Falta de controle de qualidade de código para iniciantes:** Ferramentas tradicionais (como SonarQube) possuem curvas de aprendizado altas e configurações complexas de infraestrutura.
- **Gestão de projetos fragmentada:** Estudantes e pequenos times costumam perder a rastreabilidade entre as tarefas planejadas e a verdadeira qualidade do código entregue, dividindo o foco entre diversas plataformas genéricas.
- **Ausência de automações básicas:** Muitos desenvolvedores repetem trabalho manual (como criação de quadros de tarefas padrão, verificação de pendências) que poderia ser resolvido por fluxos acionados por eventos.

## 3. 🎯 Público-Alvo
- **Desenvolvedores Iniciantes e Intermediários:** Profissionais que desejam melhorar suas práticas de clean code sem precisar gerenciar servidores de CI/CD complexos.
- **Estudantes de Programação/Bootcamps:** Alunos que estão desenvolvendo projetos finais ou de portfólio e buscam tangibilizar a qualidade de suas entregas.
- **Pequenos Times de Desenvolvimento & Indie Hackers:** Grupos reduzidos que necessitam de um MVP rápido de gestão alinhado com validação de processos básicos.

## 4. 💡 Proposta de Valor
*"A forma mais rápida e acessível de organizar seus projetos e validar a qualidade do seu código, sem dezenas de painéis de configuração."*
O DevFlow Inspector se diferencia por fornecer um feedback de qualidade "Out of the box": criou o projeto, analisou, gerou o score. Tudo no mesmo ambiente onde as tarefas são visualizadas e gerenciadas.

## 5. 🧪 MVP (Minimum Viable Product)
O escopo do MVP focará na entrega de valor central: autenticar o usuário, permitir que ele crie seu projeto e execute uma análise com métricas palpáveis.

**Funcionalidades obrigatórias do MVP:**
- Cadastro e login seguro de usuários.
- CRUD de projetos (Nome, Descrição, URL do Repositório, Status).
- Acionamento de uma "Análise de Projeto" (Motor simples que aplica regras básicas baseadas em strings/padrões via API, sem AST complexo).
- Dashboard exibindo o Score de Qualidade (0 a 100) e Listagem de Problemas (Issues encontrados).
- Automação: Criação automática de tarefas baseada nos problemas encontrados pela análise ("Transformar Issue em Tarefa").

## 6. 🚀 Funcionalidades do Sistema
- **Gestão de Acesso:** Sistema de autenticação blindado com JWT, garantindo sessões e rotas protegidas. Senhas armazenadas com forte criptografia (Bcrypt).
- **Módulo de Projetos:** CRUD robusto. Cada projeto pertence a um usuário e contém seu próprio escopo de tarefas e histórico de análises.
- **Motor de Análise (Simplified Core):** Sistema leve no backend que realiza mock de validações ou validações via Regex simples na descrição/estrutura dos arquivos submetidos, gerando um relatório em formato JSON com penalidades que deduzem pontos do Score 100.
- **Sistema de Tarefas Automático (Event-Driven Baseline):** Sempre que a análise retorna problemas da categoria "Crítica", o sistema gera tarefas automaticamente no board do projeto ("Corrigir vazamento de variável na linha X").

## 7. 📊 Métricas de Sucesso
- **Taxa de Ativação (Time-to-Value):** 80% dos usuários cadastrados devem ser capazes de criar um projeto e rodar a primeira análise em menos de 3 minutos.
- **Performance:** Tempo de resposta do endpoint de análise de código não deve exceder 5 segundos.
- **Adoção do Diferencial:** 50% dos usuários convertendo "Problemas/Issues" da análise em Tarefas ativas (validação se a automação gera interesse).

## 8. 🗺️ Roadmap Inicial
- **Fase 1: Base & Scaffold:** Modelagem do BD, Autenticação, Cadastro de Usuários (Auth JWT) e CRUD de Projetos.
- **Fase 2: Motor de Análise:** Criação do serviço de inspeção de projetos, simulação do grading system (scoring de qualidade) e visualização do relatório no front-end.
- **Fase 3: Automação e Workflow:** Integração entre Relatórios e Tarefas (transformar problemas em cards/issues automáticos dentro da gestão do projeto).
- **Fase 4: Polimento UX e Expansão:** Histórico evolutivo do projeto (gráficos de score ao longo do tempo), padronização UI, exportação de relatório em PDF.

## 9. ⚙️ Requisitos Funcionais
- **RF01:** O sistema deve permitir o cadastro de usuários com Nome, Email e Senha.
- **RF02:** O sistema deve autenticar o usuário devolvendo um token JWT.
- **RF03:** O usuário devidamente autenticado deve poder realizar operações CRUD em "Projetos".
- **RF04:** O sistema deve possuir um botão para "Rodar Inspeção" dentro do detalhe do projeto.
- **RF05:** A inspeção deve retornar um "Score" total e um array de "Problemas Encontrados".
- **RF06:** Usuários devem visualizar o resultado da última inspeção na dashboard do projeto.
- **RF07:** O sistema deve converter automaticamente (ou através de uma ação isolada) um Problema de Inspeção em uma Tarefa associada ao Projeto.
- **RF08:** Interfaces no frontend devem consumir adequadamente as rotas REST parametrizadas.

## 10. 🧠 Diferenciais do Projeto
Diferente de sistemas de TODOs genéricos ou gerenciadores Trello-like, o **DevFlow Inspector** insere a variável "Auditoria de Código" no dia a dia. Seu principal trunfo é a **Visão de Pipeline Simplificado**: o usuário planeja a task, finge o commit, roda a análise da plataforma e o sistema reage de volta criando tarefas de correção de forma dinâmica. Tudo sob o pretexto de ser uma ferramenta educacional e voltada a portfólio, garantindo alta nota como projeto de conclusão Full Stack.


## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
