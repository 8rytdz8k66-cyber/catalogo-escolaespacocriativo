# CLAUDE.md · catalogo-escolaespacocriativo

## Regras do projeto (vêm do README, continuam valendo)

- O visual sai da página geral `index.html`; as páginas das unidades são geradas com `python3 assets/gerar_unidades_2027.py`. Não edite `messejana/` e `santa-maria/` à mão.
- Dados das unidades ficam no começo de `assets/gerar_unidades_2027.py`; respostas da Eli em `assets/gerar_catalogo_2027.py`.
- A Eli nunca informa preços: para valores, sempre manda falar com a coordenação.
- Site estático no GitHub Pages: sem servidor, sem banco, sem login.

## Configurado só neste projeto

- **Agent Skills** (addyosmani/agent-skills 0.6.18): plugin declarado em `.claude/settings.json`; carrega nas sessões abertas neste repositório.
- **Context7** e **21st.dev**: servidores MCP em `.mcp.json`. Chaves: na nuvem, segredos de rede do ambiente; no computador, variáveis `CONTEXT7_API_KEY` e `API_KEY_21ST`. Nunca escreva chaves no repositório.
- **Habilidades próprias** em `.claude/skills/` (lista em `HABILIDADES.md`).

## Como criar ou mudar um site

1. **Requisitos**: `/spec` (ou `/agent-skills:interview-me` se o pedido estiver vago). Confirme os comandos disponíveis antes de usar; `/review` do plugin é `/agent-skills:review`.
2. **Plano**: `/plan` com tarefas pequenas e verificáveis.
3. **Implementação em etapas**: `/build`, uma tarefa por vez, com commit por tarefa.
4. **Documentação de bibliotecas**: antes de escrever código que depende de biblioteca, leia a versão no `package.json`/lockfile e consulte o Context7 (`resolve-library-id` → `query-docs` com essa versão). Se o Context7 falhar, use a documentação oficial via Firecrawl e diga isso.
5. **Interface**: busque componentes na 21st.dev (`search` → `get_component`), adapte às cores, tipografia e versão mobile do projeto. Gerar com IA da 21st só se `get_usage` mostrar acesso liberado.
6. **Testes**: `/test` e Playwright no navegador, no computador (1280px) e no celular (iPhone 13): fluxo principal, recarregar a página, clique duplo, sem rolagem lateral, sem erro no console.
7. **Revisão**: `/agent-skills:review`, `/a11y`, `/webperf`.
8. **Segurança (revisão defensiva, só código-fonte)**: o Strix não tem modo só de análise estática (ele tenta explorar falhas num sandbox com Docker), então não está instalado. Faça a revisão direto no código com a habilidade `security-and-hardening` / agente `security-auditor`, verificando:
   - consultas ao banco parametrizadas (nada de concatenar texto do usuário);
   - comentários e textos do usuário exibidos com `textContent`/escape, nunca `innerHTML`;
   - permissões checadas no servidor, não só escondendo botões;
   - chaves e tokens fora do código (procure com `git grep`).
   Para cada problema: arquivo e linha, correção proposta e um teste local que prove a correção.
9. **Entender o código**: a ferramenta de grafo do vídeo ("Graphite") ainda não foi identificada com segurança; não instale nada com nome parecido. Use Grep e o agente Explore.

## Campanhas (situação em 01/12/2026)

- **PostHog** (conector do claude.ai, já ligado): projeto "Default project" (ID 684644). Desde 01/12/2026 o site manda eventos por `assets/ph.js` (carregado em todas as páginas; nas unidades, via `gerar_unidades_2027.py`): `$pageview`, `whatsapp_click` (local, texto do botão), `visita_enviada` (unidade, etapa) e `matricula_enviada` (unidade, turma). Sem autocaptura, sem gravação de sessão, sem cookies. Nunca mande nome, telefone ou o link do WhatsApp para o PostHog. A chave `phc_` em `ph.js` é pública por desenho. Use o conector só para leitura salvo pedido explícito; antes de citar um evento, confirme com `read-data-schema`. Em teste automatizado: o PostHog descarta eventos de navegador "robô" (esconda `navigator.webdriver`/`userAgentData`), e interceptar `us.i.posthog.com` não basta, porque envios ao fechar a página escapam; defina `window.__phTeste` antes de carregar a página para o `ph.js` guardar os eventos sem enviar. Em 01/12/2026 vazaram 4 eventos de teste (host `localhost:8767`).
- **Higgsfield** (preferido para imagens e vídeos): conecta como conector personalizado do claude.ai, URL `https://mcp.higgsfield.ai/mcp`, login pela tela do Higgsfield (exige assinatura paga). Teste sem custo: "qual meu saldo de créditos no Higgsfield?". Toda geração gasta créditos: peça autorização com o custo antes de gerar.
- **OpenRouter** (alternativa): chave salva nos segredos do ambiente (host `openrouter.ai`) em 01/12/2026, mas o teste sem custo (`GET /api/v1/key`) ainda voltou 401. Para imagens, modelos com saída de imagem, como `google/gemini-2.5-flash-image`. Peça autorização com o custo antes de gerar.
- **Claude Ads Skill**: AgriciDaniel/claude-ads 2.1.0, instalada neste projeto (`.claude/settings.json`), confirmada pelo usuário em 01/12/2026. Comandos com prefixo `claude-ads:` (ex.: `/claude-ads:ads-create`, `/claude-ads:ads-meta`). Não invente depoimentos, preços ou números; revisão humana antes de publicar.
- Contas de anúncio reais (Meta, Google), publicação de campanha e mudança de orçamento: só com pedido separado e explícito.

Enviar mensagens, publicar ou mexer em dados reais só quando o pedido autorizar.
