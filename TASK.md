# Tarefas

Registro do que já entrou no projeto e do que ainda está aberto. A ideia é não perder uma etapa no meio do desenvolvimento e deixar claro, para quem chegar depois, onde paramos.

Marque `[x]` quando a tarefa entrar na `main`. Marque `[ ]` enquanto estiver aberta. Ao concluir, anote o commit ou o pull request. Tarefas novas entram na milestone aberta, ou numa milestone nova no final. Não apague o que já foi feito.

Não há issues no GitHub. O que está abaixo foi reconstruído pelos commits, pelos pull requests e pelo ruleset [`mainCI`](https://github.com/snvas/curso-tabnews-ia/rules/28828630), até `b484ec7` (11 de dezembro de 2026). O ruleset não está no repositório.

## Onde paramos

A `main` está em `d5aa8b7`, merge do [PR #10](https://github.com/snvas/curso-tabnews-ia/pull/10). A home em construção está no ar em [curso-tabnews-ia-ten.vercel.app](https://curso-tabnews-ia-ten.vercel.app/). `GET /api/v1/status` lê o Postgres de verdade e tem teste de ponta a ponta. O Node.js 26 está fixado no `package.json`, no `.nvmrc` e no CI. O ESLint usa as regras recomendadas do JavaScript, bloqueia mocks nos testes e o Vitest exige asserção em todo teste.

## Milestone 1 — App Next.js

Base do repositório, em 28 de novembro de 2026.

- [x] Commit inicial. `2b9f93e`
- [x] Trocar a página estática de nomes por um app Next.js 16.2.12 com App Router, React 19 e TypeScript, mantendo a lista de nomes centralizada. `3d21078`

## Milestone 2 — Contexto do projeto

- [x] Registrar stack e convenções em `AGENTS.md`: App Router, TypeScript estrito, CSS em `app/globals.css`, npm e o alias `@/*`. `cb0f63c`
- [x] Remover as specs antigas do Superpowers. O projeto implementa direto do pedido, sem aqueles planos. `74f98c3`

## Milestone 3 — Tela Em construção

- [x] Substituir a página de nomes pela tela de reconstrução do TabNews: mensagem, total de conteúdos publicados e link para o site oficial. O total vem de `https://www.tabnews.com.br/api/v1/contents` e é revalidado a cada 60 segundos. Se a API falhar, a página continua no ar com um aviso. `8858ce9`
- [x] Incluir o guia de performance da Vercel em `.agents/skills/vercel-react-best-practices`. `8858ce9`

## Milestone 4 — Lint no commit e no pull request

- [x] Rodar ESLint e Prettier nos arquivos do stage, via Husky e lint-staged, antes de cada commit. `01fb7e5`
- [x] Documentar no README o endereço de produção, a stack e os comandos de desenvolvimento. `6416667`
- [x] Criar o ruleset `mainCI`, ativo na branch padrão, em 5 de dezembro de 2026. Ninguém está na lista de bypass. Ele bloqueia o merge com estas regras:
  - a `main` não pode ser apagada
  - force push está bloqueado
  - mudança na `main` só entra por pull request
  - merge, squash e rebase continuam permitidos
  - não exige aprovação, review de code owner, resolução de conversa, nem que outra pessoa aprove o último push
  - a aprovação extra para pull request do Copilot sem autor humano fica ligada, mas não trava nada enquanto o número de aprovações exigidas for zero
  - os checks obrigatórios iniciais são ESLint e Prettier. A branch não precisa estar atualizada com a `main` para o merge
- [x] Publicar os workflows desses dois checks. [PR #2](https://github.com/snvas/curso-tabnews-ia/pull/2), `c953c01`
- [x] Conferir que o ruleset bloqueia o merge quando o lint falha. Os [PR #1](https://github.com/snvas/curso-tabnews-ia/pull/1) e [PR #3](https://github.com/snvas/curso-tabnews-ia/pull/3) foram abertos com erro de propósito e fechados sem merge.

## Milestone 5 — Teste de ponta a ponta da home

- [x] No pull request, `npm test` gera o build, sobe `next start` e o Vitest chama o servidor real. O teste da home espera `200` e o texto "Em construção". Outro teste espera `404` num endereço inexistente. [PR #4](https://github.com/snvas/curso-tabnews-ia/pull/4), `33888c3`
- [x] Incluir o check Vitest no ruleset `mainCI`, em 6 de dezembro de 2026. A partir daí o merge também espera ESLint, Prettier e Vitest verdes.
- [x] O [PR #5](https://github.com/snvas/curso-tabnews-ia/pull/5) quebrou a home de propósito para ver o check falhar. Foi fechado sem merge. A home na `main` não ficou quebrada.

## Milestone 6 — Banco e `GET /api/v1/status`

- [x] Subir o Postgres 19 com `docker-compose.yml`, usando `.env.development` (`DATABASE_URL`).
- [x] Consultar o banco por `infra/database.ts`, com o pacote `pg`.
- [x] `GET /api/v1/status` devolve `updated_at` e, do banco, `version`, `max_connections` e `opened_connections`.
- [x] Teste de ponta a ponta em `tests/status.test.ts`: chama o servidor real e confere o resultado que veio do Postgres.
- [x] O workflow de teste sobe um Postgres 19 e define `DATABASE_URL` para o Vitest.
- [x] Registrar em `AGENTS.md` que toda rota precisa de um teste de ponta a ponta contra o servidor real e, quando usa banco, contra o Postgres real.
- [x] Ligar `@vitest/eslint-plugin` 1.6.27 no ESLint, só em `tests/`. A 1.6.28 pede TypeScript 6, e o projeto está no TypeScript 5.
- [x] O [PR #6](https://github.com/snvas/curso-tabnews-ia/pull/6) entrou com a versão fixa `16.0` e um teste sem `expect`, de propósito. O ESLint e o Prettier falharam. O commit seguinte devolveu a versão real do Postgres, removeu o teste vazio e formatou o healthcheck. Os checks ficaram verdes e o PR foi mergeado em `b484ec7`. `5920386`, `f5d25ae`

## Milestone 7 — Node.js 26

- [x] Fixar o Node.js 26 no `package.json`, apontar o CI para essa versão e registrar a mesma versão no `.nvmrc`. [PR #10](https://github.com/snvas/curso-tabnews-ia/pull/10), `8f10cfc`

## Milestone 8 — Lint e asserções

- [x] Ligar as regras recomendadas do JavaScript no ESLint, bloquear mocks nos testes com o plugin do Vitest e ativar `expect.requireAssertions`. O [PR #11](https://github.com/snvas/curso-tabnews-ia/pull/11) entrou de propósito com uma variável não usada, um mock e um teste cujo `expect` nunca executa. O ESLint e o Vitest falharam e o merge ficou bloqueado. O commit seguinte removeu esses erros.
