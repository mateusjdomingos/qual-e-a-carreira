# Qual é a carreira?

Um jogo para quem anda de autocarro na Área Metropolitana de Lisboa. Um percurso real desenha-se no mapa, sem número nem nome, e tens 30 segundos para dizer que linha é.

**[Jogar agora](https://mateusjdomingos.github.io/qual-e-a-carreira/)**, no computador ou no telemóvel, sem instalar nada nem criar conta.

Inspirado no [BusGuessr](https://busguessr.com/), que faz o mesmo com Londres e Singapura.

## O que inclui

São 828 linhas de quatro operadores:

| Operador | Linhas |
|---|---|
| Carris Metropolitana | 652 |
| Carris | 110 |
| MobiCascais | 46 |
| TCB (Barreiro) | 20 |

- **Desafio diário:** cinco linhas, iguais para toda a gente, com classificação do dia.
- **Partidas livres:** 5 linhas, 10 linhas ou sem fim, que acaba ao terceiro erro.
- **Filtros:** por operador, por dificuldade e por concelho. Os concelhos também se escolhem tocando no mapa.
- **Desafios a amigos:** cada partida livre tem um código que permite a outra pessoa jogar as mesmas linhas.
- **Explorar:** uma lista pesquisável com o percurso de todas as linhas.

## Como se pontua

Há um só palpite por linha. Uma resposta certa vale os pontos da dificuldade, mais 2 por cada segundo que sobrar.

| | Fácil | Média | Difícil |
|---|---|---|---|
| Resposta certa | 100 | 150 | 250 |
| 1.ª dica: cor da linha e operador | −15 | −20 | −30 |
| 2.ª dica: concelhos, comprimento e um terminal | −25 | −35 | −50 |
| 3.ª dica: outro terminal e um algarismo do número | −35 | −50 | −70 |

A dificuldade depende da frequência: as linhas com mais viagens por dia são as mais fáceis. Há duas exceções na Carris: os elétricos contam sempre como fáceis e as carreiras de bairro como difíceis.

### Linhas parecidas

Muitas linhas partilham quase todo o percurso, por isso uma resposta próxima também pontua:

| Percurso em comum | Pontos |
|---|---|
| 95% ou mais | todos |
| 85% a 94% | 75% |
| 70% a 84% | 50% |

## Como funciona

O jogo é uma página única em HTML e JavaScript, sem bibliotecas externas. O mapa, os percursos e os autocarros são desenhados num canvas, sobre o OpenStreetMap ou sobre um mapa simples incluído no projeto.

O desafio diário é sorteado a partir da data, e é por isso que toda a gente recebe as mesmas linhas. A classificação usa um pequeno servidor no Cloudflare, que repete o sorteio e calcula os pontos a partir das respostas, em vez de confiar no total enviado pelo navegador.

| Ficheiro | O que contém |
|---|---|
| `index.html` | O jogo |
| `linhas.json` | Percurso, cor, concelhos, terminais e frequência de cada linha |
| `mapa.json` | O mapa simples e os limites dos concelhos |
| `diario.json` | Resumo das linhas, usado pelo servidor |
| `servidor/` | O código da classificação |
| `auditoria.csv` | Verificação de cada percurso contra as paragens oficiais |

## De onde vêm os dados

Os dados foram recolhidos a 26 de dezembro de 2026 e não se atualizam sozinhos.

- **Carris Metropolitana:** [API e horários oficiais](https://github.com/carrismetropolitana/api), com licença CC BY 4.0.
- **Carris:** horários publicados pela própria empresa.
- **MobiCascais e TCB:** através da TML, Transportes Metropolitanos de Lisboa.
- **Limites dos concelhos:** Carta Administrativa Oficial de Portugal, da Direção-Geral do Território.
- **Mapa de fundo:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) e quem para ele contribui.

De cada linha mostra-se a variante com mais viagens, num só sentido. Ficam de fora as linhas com muito poucas viagens por ano, como várias escolares. O metro, os comboios, os barcos e o Metro Sul do Tejo não estão incluídos.

## Privacidade

O jogo não pede registo nem email. As estatísticas ficam guardadas no navegador de cada pessoa. Quem quiser entrar na classificação escolhe uma alcunha, que fica visível para todos com os pontos do dia.

## Encontraste um erro?

Se um percurso estiver errado ou desatualizado, [abre um issue](https://github.com/mateusjdomingos/qual-e-a-carreira/issues) com o número da linha e o que está mal.

---

Criado por [mateusjdomingos](https://github.com/mateusjdomingos).

Projeto pessoal e independente, sem ligação à Carris, à Carris Metropolitana, à MobiCascais, aos TCB ou à TML.
