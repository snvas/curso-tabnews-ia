# curso-tabnews-ia

Página em construção do TabNews: a mensagem de reconstrução, o total de conteúdos publicados e um link para o site oficial.

**Produção:** [https://curso-tabnews-ia-ten.vercel.app/](https://curso-tabnews-ia-ten.vercel.app/)

O total vem da API pública do TabNews (`/api/v1/contents`) e é revalidado a cada 60 segundos. Se a API não responder, a página continua no ar com um aviso no lugar do número.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) e React 19
- TypeScript
- CSS em `app/globals.css`
- ESLint e Prettier
- Vitest
- Husky e lint-staged no pre-commit

## Desenvolvimento

Requisitos: Node.js 26 e npm. Com nvm, `nvm use` lê o `.nvmrc`.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

| Comando          | O que faz                                                         |
| ---------------- | ----------------------------------------------------------------- |
| `npm run dev`    | Sobe o servidor de desenvolvimento                                |
| `npm run build`  | Gera o build de produção                                          |
| `npm run start`  | Serve o build                                                     |
| `npm run lint`   | Roda o ESLint                                                     |
| `npm run format` | Formata o projeto com o Prettier                                  |
| `npm test`       | Gera o build, sobe o servidor, roda o Vitest e desliga o servidor |

No `git commit`, o pre-commit roda o ESLint e o Prettier só nos arquivos que estão no stage.

## Deploy

A produção está na [Vercel](https://vercel.com), no endereço acima.
