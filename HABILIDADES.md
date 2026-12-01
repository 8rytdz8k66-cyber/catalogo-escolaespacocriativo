# As 15 habilidades

Ficam em `.claude/skills/` deste repositório. Qualquer sessão do Claude Code aberta neste repositório já carrega todas: é só digitar `/nome` ou pedir com as próprias palavras.

| # | Habilidade | Situação | Acesso necessário | Pedido de exemplo (copie e cole) |
|---|---|---|---|---|
| 1 | `/grill-me` | Criada | Nenhum | `/grill-me quero um post de Instagram sobre a matrícula 2027` |
| 2 | `/content-strategy` | Criada | Nenhum | `/content-strategy clínica odontológica, mães de 30 a 45 anos, objetivo agendar avaliação, Instagram e WhatsApp` |
| 3 | `/caveman` | Criada | Nenhum | `/caveman como publico esse site no GitHub Pages?` |
| 4 | `/anti-ui-slop` | Criada | Navegador ajuda nos prints (Playwright já existe na nuvem) | `/anti-ui-slop revise clinica-demo/index.html e tire o que está com cara de template` |
| 5 | `/minimalist-ui` | Criada | Nenhum | `/minimalist-ui simplifique a página de matrícula, a ação principal é falar no WhatsApp` |
| 6 | `/video-lens` | Criada | Leitura do YouTube (conector Firecrawl ou web-fetch) ou transcrição colada por você | `/video-lens https://youtube.com/watch?v=... resuma e liste os passos` |
| 7 | `/ui-ux-pro-max` | Criada | Navegador ajuda (Playwright) | `/ui-ux-pro-max melhore o fluxo de agendamento do site da clínica` |
| 8 | `/web-design-guidelines` | Criada | Navegador ajuda (Playwright) | `/web-design-guidelines revise o site no celular e na acessibilidade` |
| 9 | `/agent-browser` | Criada | Playwright (já instalado na nuvem) ou Claude in Chrome / navegador do app desktop | `/agent-browser abra clinica-demo/index.html e teste os horários 8h e 9h30 no celular` |
| 10 | `/seo-audit` | Criada | Arquivos do site ou URL pública (Firecrawl). Dados reais pedem Google Search Console, não conectado | `/seo-audit audite a página inicial e as páginas das unidades` |
| 11 | `/ai-seo` | Criada | Nenhum (arquivos do site) | `/ai-seo organize a página da clínica para o ChatGPT e o Google entenderem os serviços e o horário` |
| 12 | `/canvas-design` | **Já disponível** (habilidade da Anthropic, `anthropic-skills:canvas-design`); não dupliquei | Nenhum. Para mandar direto ao Canva, o conector Canva está ligado na sua conta | `/canvas-design cartaz A4 "Atendimento pelo WhatsApp 24h", fundo grafite, verde e laranja` |
| 13 | `/video-use` | Criada | ffmpeg já instalado na nuvem; legenda automática precisa de Whisper (não instalado) ou um `.srt` seu; o vídeo precisa ser enviado na sessão | `/video-use corte de 0:10 a 0:45, deixe 9:16 e coloque a legenda deste .srt` |
| 14 | `/pricing` | Criada | Nenhum | `/pricing quanto cobrar uma limpeza: custo fixo R$ 18 mil/mês, 300 atendimentos, concorrentes cobram R$ 150 a R$ 220` |
| 15 | `/find-skills` | Criada | Nenhum | `/find-skills qual habilidade uso para revisar o texto do site antes de publicar?` |

## Observações

- Nenhuma dessas 14 existia no ambiente antes; só a `canvas-design` já vinha pronta.
- "Criada" quer dizer que o arquivo `SKILL.md` com o passo a passo está no repositório. Elas valem para este repositório. Para usar em qualquer projeto, copie a pasta para `~/.claude/skills/` no seu computador.
- Para mudar o jeito de uma habilidade, é só editar o `SKILL.md` dela.
