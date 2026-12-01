# Instruções gerais (todos os projetos)

## Fluxo para criar ou mudar um site
1. Requisitos: /spec (ou /agent-skills:interview-me se o pedido estiver vago). Confirme os comandos do plugin agent-skills antes de usar;
   /review dele é /agent-skills:review.
2. Plano: /plan. Implementação em etapas: /build, uma tarefa por vez.
3. Bibliotecas: leia a versão no package.json/lockfile e consulte o Context7 (resolve-library-id -> query-docs com essa versão) antes de
   escrever código. Se falhar, use a doc oficial via Firecrawl e avise.
4. Interface: busque componentes na 21st.dev (search -> get_component) e adapte às cores, tipografia e mobile do projeto. Gerar com IA da
   21st só se get_usage mostrar acesso.
5. Testes: /test e Playwright no computador (1280px) e no celular (iPhone 13): fluxo principal, recarregar, clique duplo, sem rolagem
   lateral, sem erro no console.
6. Revisão: /agent-skills:review, /a11y, /webperf.
7. Segurança, só revisão defensiva do código-fonte (Strix não tem modo só estático; não instalar): skill security-and-hardening / agente
   security-auditor. Ver consultas ao banco parametrizadas, comentários exibidos com textContent/escape, permissões checadas no servidor,
   chaves fora do código (git grep). Para cada problema: arquivo, correção e teste local.
8. Grafo de código ("Graphite" do vídeo): não identificado; não instalar nada com nome parecido. Usar Grep e o agente Explore.

Chaves só em segredos do ambiente ou variáveis (CONTEXT7_API_KEY, API_KEY_21ST), nunca no código nem na conversa.
Enviar mensagens, publicar ou mexer em dados reais só quando o pedido autorizar.
