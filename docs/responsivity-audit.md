# Auditoria de Responsividade — Interface.Lab

**Data:** 2026-12-22
**Método:** emulação de viewport via Chrome DevTools Protocol (Chrome 159, headless), medindo `scrollWidth` vs. viewport, elementos que ultrapassam os limites, overflow de texto, alvos de toque (`button`/`input`) menores que 44 px, colunas de grid e abertura/fechamento real do menu mobile (clique programático no botão `aria-controls`).
**Cobertura:** 7 páginas × 3 breakpoints = 21 combinações.

| Breakpoint | Viewport |
|---|---|
| Desktop | 1440 × 900 |
| Tablet | 768 × 1024 |
| Mobile | 390 × 844 |

## Resultado geral

- **21/21 combinações sem overflow horizontal** (`scrollWidth` = largura da viewport).
- **5/5 menus mobile abrem e fecham** corretamente, com `aria-expanded` atualizado (fintech, loja-de-limpeza, loja-do-celular, e-commerce, barbearia).
- **Grids de conteúdo empilham** em 390 px em todas as páginas. A única grade com 2 colunas no mobile é a colagem de imagens da Academia (barbearia), intencional.
- Nenhum texto com quebra ausente que gere overflow de página.

## Problemas encontrados

| Projeto | Breakpoint | Problema | Correção sugerida |
|---|---|---|---|
| Barbearia | 390 e 768 | Botão hambúrguer com 40 × 40 px (abaixo do mínimo de 44 px para toque) | Adicionar `h-11 w-11 items-center` ao `.navbar__hamburger` |
| E-commerce | 768 (tablet) | Seletores de cor (`Space Gray`/`Silver`) com 32 × 32 px; só crescem para 44 px abaixo de 600 px | Trocar `max-[600px]:h-11 max-[600px]:w-11` por `max-[900px]:...` |

## Falsos positivos / observações sem ação

| Projeto | Breakpoint | Observação | Ação |
|---|---|---|---|
| Loja do Celular | 1440, 768, 390 | Cursor customizado, glows e círculos decorativos são `absolute/fixed` e ultrapassam a viewport por desenho; a página não rola horizontalmente (`scrollWidth` = viewport) | Nenhuma — já são `pointer-events-none` e ficam dentro de `overflow-hidden` |
| Loja do Celular | 390 | Medição de `textOverflow` no `h1` (texto com `-webkit-text-stroke`) e nos cards de promoção; não há overflow de página | Nenhuma |
| Fintech | 1440 | Botão do newsletter 32 × 32 px no desktop (mouse); no mobile vira 44 × 44 px | Nenhuma |
| E-commerce | 1440 | Seletores de cor 32 × 32 px no desktop (mouse); no mobile viram 44 × 44 px | Nenhuma |
| Barbearia | 390 | Grade da Academia com 2 colunas (colagem de imagens, não conteúdo) | Nenhuma |

## Verificação visual (tablet 768 × 1024)

- **Hub:** grid de projetos em 1 coluna, header centralizado, legível.
- **Barbearia:** navbar com hambúrguer, hero ocupando a viewport, sem cortes.
- **E-commerce:** produto empilhado (imagem acima dos detalhes), header completo visível.
- Demais projetos verificados por métricas + capturas desktop/mobile anteriores.

## Limitações

- Teste em navegador headless: não cobre gestos de toque reais nem comportamento de teclado virtual.
- Contraste de cor e aspecto de imagens foram verificados visualmente nas capturas, não por regra automatizada.
