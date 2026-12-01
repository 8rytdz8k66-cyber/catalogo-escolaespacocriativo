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

- **PostHog** (conector do claude.ai, já ligado): projeto "Default project" (ID 684644). Até 01/12/2026 nunca recebeu eventos e não tem ações salvas; o site ainda não tem o código do PostHog. Use só leitura (`read-data-schema`, consultas) salvo pedido explícito. Antes de citar um evento, confirme com `read-data-schema`.
- **Higgsfield** (preferido para imagens e vídeos): conecta como conector personalizado do claude.ai, URL `https://mcp.higgsfield.ai/mcp`, login pela tela do Higgsfield (exige assinatura paga). Teste sem custo: "qual meu saldo de créditos no Higgsfield?". Toda geração gasta créditos: peça autorização com o custo antes de gerar.
- **OpenRouter** (alternativa): ainda sem conta configurada. Para imagens, modelos com saída de imagem, como `google/gemini-2.5-flash-image`; teste sem custo é listar `/api/v1/models`. Chave só pelo formulário de segredos do ambiente (host `openrouter.ai`). Peça autorização antes de gastar créditos.
- **Claude Ads Skill**: há mais de um projeto com esse nome (o mais citado é AgriciDaniel/claude-ads). Não instale sem o link da publicação original confirmado pelo usuário.
- Contas de anúncio reais (Meta, Google), publicação de campanha e mudança de orçamento: só com pedido separado e explícito.

Enviar mensagens, publicar ou mexer em dados reais só quando o pedido autorizar.
