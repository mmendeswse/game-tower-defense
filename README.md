<p align="center"><img src="screenshots/icone.png" width="128" alt="Ícone do jogo: torre de pedra ao pôr do sol"></p>

<h1 align="center">Fortim: Defesa do Planalto</h1>

<p align="center"><b><a href="https://mmendeswse.github.io/game-tower-defense/">▶ Jogar agora</a></b></p>

Fortim é um jogo de defesa de torres (tower defense) em português, feito para jogar no navegador e pensado para o iPad. Uma coluna de soldados, motos, blindados, tanques e drones avança por uma trilha até a sua base. Você constrói torres ao lado da trilha, melhora as melhores, usa poderes especiais na hora certa e não deixa ninguém passar.

![Batalha com torres atirando nos inimigos](screenshots/batalha.png)

## O objetivo

Cada fase tem de 8 a 15 ondas de inimigos. Cada inimigo que chega ao fim da trilha tira vidas da sua base (o tanque tira 2, o comandante da última onda tira 10). Se as vidas acabarem, a fase está perdida. Vença todas as ondas e ganhe até 3 estrelas, conforme as vidas que sobraram.

## Como jogar

1. Toque num espaço livre do mapa e escolha uma torre. Cada torre custa ouro.
2. Toque em **Iniciar onda** quando estiver pronto. Se chamar a próxima onda antes da hora, você ganha ouro extra.
3. Cada inimigo derrubado rende ouro. Use para construir mais torres ou para melhorar as que já existem.
4. Toque numa torre para ver os números dela, **Melhorar** (até o nível 3) ou **Vender** (devolve 70% do que foi gasto).
5. Nos apertos, use os poderes da barra de cima.

A primeira fase tem um tutorial guiado, passo a passo.

![No iPad em pé, com uma torre selecionada](screenshots/ipad-em-pe.png)

## Torres

| Torre | O que faz |
|---|---|
| Metralhadora | Rápida e barata, acerta também os drones |
| Canhão | Dano em área, só em alvos de terra |
| Criogênico | Deixa os inimigos em volta mais lentos |
| Atirador | Longo alcance, fura blindagem (abre na fase 2) |
| Bobina | Raio que pula de inimigo em inimigo e ignora blindagem (abre na fase 3) |
| Foguetes | Mísseis teleguiados, dano dobrado em drones (abre na fase 4) |

## Inimigos

| Inimigo | Como é |
|---|---|
| Soldado | O básico, chega em grupos |
| Moto | Muito rápida e frágil |
| Blindado | Lento e com blindagem, que reduz o dano de cada tiro |
| Tanque | Muita vida e muita blindagem, tira 2 vidas |
| Drone | Voa por cima: só Metralhadora, Atirador, Bobina e Foguetes acertam |
| Médico | Cura os inimigos em volta |
| Comandante | O chefe da última onda, enorme e resistente |

## Poderes

- **Ataque aéreo:** toque no botão e depois no mapa para bombardear aquele ponto.
- **Congelar:** para os inimigos por alguns segundos.
- **Suprimento:** entrega ouro na hora.

Cada poder precisa de um tempo para recarregar.

## Pesquisa e modos

- As estrelas ganhas nas fases compram melhorias permanentes na **Pesquisa**: mais dano, torres mais baratas, mais ouro e mais vidas no início, mais alcance e poderes mais fortes.
- São **8 mapas**, cada um com uma trilha diferente.
- O modo **Elite** abre em cada fase depois de vencê-la no Normal. Os inimigos têm mais vida e você começa com menos vidas.

![Menu com a batalha animada e as fases](screenshots/menu.png)

## Som e tela

- O jogo tem efeitos sonoros para tiros, explosões, construção e ondas. O botão de som na barra de cima alterna entre alto, médio e desligado.
- O botão de velocidade acelera o jogo para 2x ou 3x.
- No iPad, deitado ou em pé, o mapa ocupa a tela toda.

## Como pôr na Tela de Início do iPad

1. Abra [mmendeswse.github.io/game-tower-defense](https://mmendeswse.github.io/game-tower-defense/) no Safari.
2. Toque em **Compartilhar**.
3. Toque em **Adicionar à Tela de Início**. O nome sugerido é **Game**.

Aberto pela Tela de Início, o jogo ocupa a tela inteira, sem a barra do Safari, com ícone próprio, e salva o progresso no próprio aparelho. Se o jogo já estava na Tela de Início, apague o ícone e adicione de novo para pegar o ícone e a tela cheia mais recentes.

No computador: Espaço pausa, Esc cancela a seleção e as teclas 1 a 6 constroem a torre escolhida.

## Como é feito

Tudo fica num único arquivo, `index.html`, com os gráficos desenhados por código em tempo real e os sons gerados na hora pelo navegador. Não precisa instalar nada.
