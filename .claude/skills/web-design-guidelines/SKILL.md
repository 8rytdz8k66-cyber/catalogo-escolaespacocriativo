---
name: web-design-guidelines
description: Revisa um site quanto a legibilidade, acessibilidade (WCAG AA), consistência visual e uso no celular. Use para /web-design-guidelines, "revisa o site", "está acessível?", "funciona no celular?".
---

# /web-design-guidelines

Checklist (marque ok / problema, com arquivo e linha):

**Legibilidade**: corpo ≥16px, legendas ≥13px; contraste texto/fundo ≥4,5:1 (≥3:1 para texto grande); linhas ≤70 caracteres; hierarquia clara de títulos (um H1).
**Acessibilidade**: `lang` no `<html>`; `alt` em imagens com conteúdo; botões são `<button>` e links são `<a>`; foco visível no teclado; ordem de tabulação lógica; campos com `<label>`; `aria-live` para mensagens que aparecem sozinhas; respeito a `prefers-reduced-motion`; nada transmitido só por cor.
**Consistência**: mesma escala de espaços, raios, cores e tamanhos de botão; mesmos termos para a mesma coisa.
**Celular**: meta viewport; sem rolagem lateral em 360–390px; toque ≥44px; ação principal na primeira tela; formulários com `inputmode`/`autocomplete` certos.
**Desempenho básico**: imagens com tamanho certo e `loading="lazy"`; fontes com fallback.

Se houver navegador (Playwright no ambiente de nuvem), meça: contraste calculado, largura da página em 390px, tamanho dos alvos de toque. Entregue a lista priorizada e corrija o que for objetivo; pergunte antes de mudar identidade visual.
