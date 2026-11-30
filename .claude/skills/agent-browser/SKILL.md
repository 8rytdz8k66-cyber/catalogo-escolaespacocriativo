---
name: agent-browser
description: Abre o site num navegador, percorre o fluxo como um usuário e testa botões, formulários e telas de celular. Use para /agent-browser, "testa o site", "clica em tudo", "vê se o fluxo funciona".
---

# /agent-browser

Navegador disponível:
- **Sessão na nuvem**: Chromium + Playwright já instalados (`require('playwright')`, `chromium.launch()`). Abre arquivos locais (`file://`) ou um servidor local (`python3 -m http.server`). Sites públicos dependem da rede liberada no ambiente.
- **App desktop**: navegador embutido do Claude ou extensão Claude in Chrome (precisa estar conectado no computador da pessoa).

Passos:
1. Liste os fluxos a testar (pergunte se não estiverem claros) e o resultado esperado de cada um.
2. Escreva um script Playwright curto por fluxo: abrir, clicar, preencher, conferir texto/estado com `expect` ou checagens simples.
3. Rode em desktop (1280×800) e celular (`devices['iPhone 13']`). Teste também: recarregar a página, clique duplo, voltar.
4. Capture erros do console (`page.on('console')`, `page.on('pageerror')`) e prints dos pontos-chave.
5. Relate em tabela: fluxo → passou/falhou → evidência (print ou mensagem). Não diga que passou sem ter rodado.
