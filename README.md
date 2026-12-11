# Histórico de Ganhos

Aplicação web para controle financeiro diário de motorista de aplicativo. Permite registrar os ganhos do dia por plataforma (Uber, 99 e InDrive), os quilômetros rodados e o gasto com combustível, calculando automaticamente o valor líquido do dia e exibindo o histórico organizado por semana.

🔗 **Site no ar:** https://projeto-ganhos.vercel.app/

## Tecnologias

- HTML5, CSS3 e JavaScript (front-end)
- Node.js com Express (API)
- PostgreSQL (banco de dados)
- Vercel (hospedagem do site e da API)

## Funcionalidades

- Cadastro de ganho diário com valores separados por plataforma (Uber, 99 App, InDrive e outros)
- Registro de quilômetros rodados, preço do litro e quantidade de litros abastecidos
- Cálculo automático do gasto com combustível e do total líquido do dia
- Histórico de lançamentos organizado por semana, com totais por plataforma
- Exclusão de lançamentos

## Como executar

A forma mais simples é acessar o site publicado: https://projeto-ganhos.vercel.app/

Para rodar localmente, é necessário um banco PostgreSQL e a variável de ambiente `DATABASE_URL` configurada para a API em `api/`. O front-end é estático: basta servir o `index.html` com qualquer servidor de arquivos.

## Autor

**Bruno Mota** — Desenvolvedor Full Stack Júnior

- GitHub: https://github.com/BrunoMotaBr
- Portfólio: https://bruno-mota-dev.vercel.app
