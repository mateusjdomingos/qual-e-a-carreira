# Notas de manutenção

O `worker.js` corre num Cloudflare Worker, com uma base de dados D1 ligada com o nome `DB`. A tabela é criada sozinha no primeiro pedido.

- **Atualizar o servidor:** cola o `worker.js` no editor do Worker e carrega em Deploy.
- **Mudar o endereço do site:** altera `SITE` e `ORIGENS` no `worker.js`.
- **Mudar o endereço do servidor:** está em `<meta name="api">`, no `index.html`. Sem essa linha, o jogo funciona sem classificação.
- **Mudar pontos ou preços das dicas:** têm de ficar iguais no `index.html` e no `worker.js`.
- **Atualizar as linhas:** muda o `linhas.json` e o `diario.json` ao mesmo tempo.
- **Apagar um resultado:** na consola da base de dados D1, `DELETE FROM resultados WHERE dia='AAAAMMDD' AND nome='alcunha';`
