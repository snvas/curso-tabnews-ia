# Design: Página de nomes (HTML)

Data: 2026-11-28

## Objetivo

Criar uma página HTML simples que exibe uma lista de nomes centralizada, com fonte grande e em maiúsculas.

## Escopo

**Inclui:**
- Um único arquivo `index.html` na raiz do repositório
- CSS embutido no próprio HTML
- Lista vertical com os nomes: SORAIA, DANIEL, GABRIEL, LORENA, DEREK
- Layout centralizado (horizontal e vertical)
- Estilo minimalista (fundo branco, texto preto)

**Não inclui:**
- Arquivos CSS externos
- Links, botões, cabeçalho ou texto adicional
- Cores extras, sombras, bordas ou animações
- JavaScript

## Estrutura

```
curso-tabnews-ia/
└── index.html
```

## Conteúdo da página

- `<title>`: Nomes
- Lista `<ul>` com um `<li>` por nome:
  1. SORAIA
  2. DANIEL
  3. GABRIEL
  4. LORENA
  5. DEREK
- Texto dos nomes já em maiúsculas no HTML; CSS reforça com `text-transform: uppercase`

## Visual e layout

| Propriedade | Valor |
|-------------|--------|
| Fundo | Branco (`#ffffff`) |
| Texto | Preto (`#000000`) |
| Alinhamento | Centralizado na viewport (horizontal e vertical) |
| Tamanho da fonte | ~3rem (~48px) |
| Transformação | `uppercase` |
| Peso | Bold (`font-weight: 700`) |
| Espaçamento entre linhas | `gap: 0.5em` na lista (flex/grid) ou margin equivalente |
| Marcadores de lista | Removidos (`list-style: none`) |

## Critérios de sucesso

1. Abrir `index.html` no navegador mostra apenas os cinco nomes
2. Um nome por linha, centralizados na tela
3. Fonte grande, maiúsculas, aparência minimalista
4. Sem dependências externas
