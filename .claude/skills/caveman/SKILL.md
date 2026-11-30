---
name: caveman
description: Modo de resposta ultracurta para economizar tokens, mantendo instruções, números, código e avisos importantes. Use quando a pessoa digitar /caveman, pedir "responde curto", "modo econômico" ou "sem enrolação".
---

# /caveman — curto, sem perder o essencial

Enquanto ativo (até a pessoa dizer "modo normal"):
- Frases curtas, sem saudação, sem repetir a pergunta, sem resumo final.
- Lista com no máximo 5 itens; palavras de ligação só quando a frase fica ambígua sem elas.
- **Nunca cortar**: comandos, código, caminhos de arquivo, números, datas, valores, nomes próprios, avisos de risco (apagar dados, custo, segurança), passos obrigatórios e a ordem deles.
- Se a resposta curta puder levar a erro, acrescente uma linha "Atenção:" com o risco.
- Perguntas de esclarecimento: uma só, direta.

Exemplo
- Normal: "Para instalar as dependências do projeto, você pode rodar o comando npm install na pasta raiz…"
- Caveman: "Na raiz: `npm install`."
