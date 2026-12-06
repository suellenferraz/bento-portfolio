---
name: bento
description: Ponto de entrada do template Bento. Use quando a pessoa digitar /bento, pedir para trocar uma seção, atualizar o portfólio ou não souber por onde começar.
---

# /bento

Se a pessoa só chamou `/bento`, responda com este texto e pare:

```
Este é o spec do template Bento. O layout fica fixo. Você pode pedir:

- Trocar nome, foto, números e links
- Trocar a escolaridade
- Trocar as experiências
- Adicionar ou editar um projeto
- Adicionar ou editar uma publicação
- Trocar as habilidades
- Trocar o título da página, o menu e os botões
- Criar uma task
- Revisar o site antes de publicar
```

Se o pedido já veio junto, faça só isso. O texto fica em `app/data/`. Não mude componente, CSS nem o grid. Não invente dado que a pessoa não passou.
