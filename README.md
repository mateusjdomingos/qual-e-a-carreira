# Qual é a carreira?

Jogo de adivinhar linhas de autocarro da Área Metropolitana de Lisboa pelo percurso.

Joga em https://mateusjdomingos.github.io/qual-e-a-carreira/

É um site estático, sem servidor nem compilação.

- `index.html`: o jogo
- `linhas.json`: percursos, concelhos e frequência de cada linha
- `mapa.json`: mapa simples, limites dos concelhos e nomes dos lugares
- `auditoria.csv`: verificação de cada traçado contra as paragens oficiais

## Pôr online com o GitHub Pages

1. Coloca estes ficheiros na raiz de um repositório público.
2. Em **Settings > Pages**, escolhe **Deploy from a branch**, ramo `main`, pasta `/ (root)`.
3. Em **Custom domain**, escreve o teu domínio e grava.
4. No fornecedor do domínio, cria um registo CNAME do subdomínio (por exemplo `jogo`) para `<utilizador>.github.io`.
5. Quando o GitHub validar o domínio, ativa **Enforce HTTPS**.

## Testar no computador

`python3 -m http.server` nesta pasta e abre `http://localhost:8000`.

## Mapa

O mapa usa os mosaicos de tile.openstreetmap.org, sujeitos à [política de utilização](https://operations.osmfoundation.org/policies/tiles/). A atribuição ao OpenStreetMap tem de ficar visível. Para usar só o mapa simples, apaga a linha `<meta name="mapa" content="osm">`.

## Dados

Recolhidos a 26 de dezembro de 2026. Carris Metropolitana (CC BY 4.0), Carris, TML (MobiCascais e TCB) e CAOP da Direção-Geral do Território. Projeto independente, sem ligação aos operadores.
