# Portfólio (Brilhante)

Site em Astro, estático, em inglês (`/`) e português (`/pt/`). Como rodar e onde
fica cada coisa: `README.md`.

## Antes de mexer em interface

1. Leia `docs/plano-de-design.md`: o plano em vigor e o que já foi decidido.
2. Mudança visual nova começa por um plano curto (fontes, cores, layout, o único
   momento especial), mostrado ao João antes de qualquer código.
3. O conceito do site é a **discografia** (projetos como discos). Mudanças
   reforçam esse mundo; não trazem enfeites de fora dele.

## Skills (`.claude/skills/`, origem em `TERCEIROS.md`)

- `frontend-design`: só para seções ou páginas novas.
- `animate`, `choreograph`, `gestures`, `review-animations`,
  `animation-performance`, `fix-layout-shift`, `mobile-native`,
  `emil-design-eng`: movimento, a estante arrastável e o celular.
- `gsap-*`: só se um efeito de rolagem precisar. Hoje o site usa Lenis e código
  próprio; não adicionar GSAP sem motivo.
- `impeccable`: revisão no fim de toda mudança visual (`/impeccable audit`).

## Antes de dar uma mudança por pronta

- `npm run build` sem erros.
- Capturas a 1440 px e 390 px de largura.
- Teste com "reduzir movimento" ligado: o site continua funcionando.
- Nada de números, logos ou depoimentos inventados.
