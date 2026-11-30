---
name: video-lens
description: Resume um vídeo do YouTube e extrai os passos ensinados, a partir da transcrição ou do conteúdo acessível. Use para /video-lens, "resume esse vídeo", "quais os passos desse tutorial", link do YouTube com pedido de resumo.
---

# /video-lens

Acesso necessário: leitura da página/transcrição do YouTube (conector Firecrawl ou agente web-fetch) **ou** a transcrição colada pela pessoa. O ambiente de nuvem não tem yt-dlp nem Whisper instalados.

1. Tente obter a transcrição: página do vídeo (descrição, capítulos) e legendas, se acessíveis.
2. Se não conseguir a transcrição, **diga isso** e peça que a pessoa cole (YouTube → "Mostrar transcrição" → copiar). Nunca invente o conteúdo a partir do título.
3. Entregue:
   - **Em uma frase**: o que o vídeo ensina.
   - **Passo a passo** numerado, com minuto aproximado (ex.: 03:12) quando houver marcação de tempo.
   - **Ferramentas, comandos, links e números** citados, exatamente como aparecem.
   - **O que ficou de fora ou ambíguo** no vídeo.
   - **Como aplicar** ao contexto da pessoa (se ela tiver dito qual é).
4. Separe o que está no vídeo do que é sua opinião.
