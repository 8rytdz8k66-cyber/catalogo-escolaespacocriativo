---
name: find-skills
description: Encontra a habilidade (skill) mais adequada para uma tarefa e explica como usá-la. Use para /find-skills, "qual skill uso para…", "tem alguma habilidade que…".
---

# /find-skills

1. Resuma a tarefa em uma linha (o que entra, o que sai).
2. Procure, nesta ordem:
   - habilidades do projeto em `.claude/skills/*/SKILL.md` (leia o `description` de cada uma);
   - habilidades já ativas na sessão (lista do sistema; ferramenta ListSkills, se existir);
   - habilidades que podem ser adicionadas (ferramenta SearchSkills/SuggestSkills, se existir).
3. Recomende **uma** (no máximo duas, se forem complementares), dizendo por que serve e o que ela não cobre.
4. Mostre um pedido pronto para copiar, ex.: `/seo-audit audite a página inicial e a de contato`.
5. Se depender de integração (navegador, Firecrawl, Canva, Search Console, WhatsApp), diga qual acesso falta.
6. Se nenhuma servir, diga isso e ofereça criar uma nova habilidade com a skill-creator.
