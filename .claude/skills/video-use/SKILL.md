---
name: video-use
description: Edita um vídeo enviado conforme instruções de cortes, legendas e formato (9:16, 1:1, 16:9), usando ffmpeg. Use para /video-use, "corta esse vídeo", "coloca legenda", "deixa vertical para Reels".
---

# /video-use

Ferramentas: **ffmpeg 6** está instalado no ambiente de nuvem. Transcrição automática para legendas exige Whisper (não instalado; dá para instalar `faster-whisper` se o ambiente liberar o download do modelo) ou um arquivo `.srt` enviado pela pessoa. O vídeo precisa estar na sessão (upload ou no repositório).

1. Confirme: arquivo de entrada, trechos a manter (tempos), formato final, legenda (sim/não, estilo), duração máxima, música/áudio.
2. Inspecione com `ffprobe` (duração, resolução, fps, áudio).
3. Cortes: `ffmpeg -ss INICIO -to FIM -i in.mp4 -c:v libx264 -c:a aac parte1.mp4`; junte com `concat`.
4. Formato vertical 9:16: `-vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920"` (ou com fundo desfocado, se a pessoa preferir não cortar).
5. Legendas: gere/receba o `.srt` e queime com `-vf subtitles=leg.srt:force_style='FontSize=14,Outline=2'`.
6. Exporte em H.264/AAC, `-movflags +faststart`. Entregue o arquivo e a lista do que foi feito com os tempos.

Nunca sobrescreva o original; salve como novo arquivo.
