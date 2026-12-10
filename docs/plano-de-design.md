# Plano de design: portfólio

Revisão de 10/12/2026, seguindo o fluxo do guia "9 Claude skills for websites"
(Joanna Stoffregen): plano antes do código, implementação com as skills de
animação, revisão com Impeccable no fim. **Aprovado pelo João e implementado em
10/12/2026** (itens 1 a 4, na mesma branch).

Visto em `npm run build` + `astro preview`, a 1440×900 e a 390×844.

## O que fica (não é para mexer)

O site já tem uma ideia própria, que é o que o guia pede: a **discografia**. Os
projetos são discos numa estante, com capa, selo, braço da agulha e "play this
record". É isso que as pessoas vão lembrar. Também ficam:

- Archivo como fonte única, em pesos bem diferentes (o nome gigante no hero
  funciona).
- O contato em lilás claro no fim, que quebra o escuro e marca o encerramento.
- Lenis, o braço da agulha, a estante com inércia e o `prefers-reduced-motion`
  que já existe em `global.css`, `Home.astro`, `Intro.astro` e `Layout.astro`.

## O que a revisão encontrou

Itens que o Impeccable trata como sinal de "feito por IA", em ordem de impacto:

1. **Manchas roxas no fundo** (`.blob` em `src/styles/global.css`, quatro
   `radial-gradient` em tons de roxo). É o padrão que o guia cita logo na
   abertura: fundo escuro com gradiente roxo. É também o único elemento visual
   do site que não vem do mundo dos discos.
2. **Rótulo acima de cada título** ("— SELECTED WORK", "— LINER NOTES",
   "— ABOUT", "— CONTACT", com o ícone de equalizador). O Impeccable proíbe
   esse padrão sem exceção: o título já se sustenta sozinho.
3. **Cards de métrica** em Results (ícone + número grande + legenda), mais
   visíveis no celular. É o molde de métrica que todo site gerado repete.
4. **Numeração 01–06** em Services e 01–05 em Experience. Em Services o número
   não informa nada; em Experience o ano já faz esse papel.

## Plano

**Referência.** Premotio (premotio.com), a referência principal do guia, em que
designs prontos atravessam a página. É o mesmo gesto da sua estante: estudar o
ritmo e o peso do movimento, sem copiar conteúdo nem marca.

**Fontes.** Archivo para display e para texto, como já está. Uma família só é
uma escolha válida aqui; não precisa de uma segunda fonte.

**Cores** (das que já existem em `:root`):

| Papel | Token | Valor |
| --- | --- | --- |
| Fundo | `--bg` | `#0b0a10` |
| Texto | `--ink` | `#f1edf7` |
| Texto secundário | `--muted` / `--dim` | `#a49db4` / `#938ca8` |
| Acento | `--accent` | `#c3a4ff` |
| Contato | `--c-bg` / `--c-ink` | `#f1ecf8` / `#2a0b4e` |

Mudança proposta: **trocar as manchas roxas pela cor do disco que está
tocando.** Cada projeto já tem paleta própria na capa (`label` em
`src/data/projects.ts`). A luz de fundo passa a vir da capa selecionada e muda
quando você troca de disco. O roxo sai, e a estante passa a controlar a página.

**Layout por seção.**

- **Hero:** igual, sem rótulo. Avaliar se a linha "Based in Dublin…" pode subir
  para junto do papel.
- **Discografia:** igual. Título "Discography" sem o rótulo acima.
- **Results:** em vez de cards, uma lista no formato de ficha técnica de disco:
  número em algarismos tabulares, a frase, e o disco de onde veio, com link
  para ele.
- **About:** igual. Experiência sem 01–05; os anos ficam à direita, como hoje.
- **Services:** sem 01–06. O título de cada serviço já separa as linhas.
- **Contato:** igual.

**O momento especial.** Continua sendo pôr um disco para tocar. Com a luz de
fundo vindo da capa, ele fica mais forte, porque a página inteira responde.

## Regras para a implementação

- Nada de números, logos ou depoimentos inventados. Os números de Results são
  os que já estão em `src/data/i18n.ts`.
- Movimento só onde acrescenta, respeitando "reduce motion". Rodar
  `review-animations` antes de adicionar qualquer efeito novo.
- Conferir no celular: a estante arrastada com o dedo precisa seguir 1:1
  (skill `gestures`).
- Depois de implementar: revisão com Impeccable (`/impeccable audit`),
  correções, e capturas a 1440 e 390 px de largura.

## Para começar a próxima sessão

> Leia `docs/plano-de-design.md`. Implemente os itens 1 a 4 numa branch,
> começando pela luz de fundo que vem da capa do disco. Mostre capturas a
> 1440 e 390 px antes de abrir o PR.
