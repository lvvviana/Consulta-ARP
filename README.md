# Musgo

Webapp pessoal de cursos: trilhas pesquisadas a fundo, prática ativa, repetição espaçada e um caracol chamado Bento.

- Fundação (identidade, mascote, arquitetura): [`docs/ETAPA-1-fundacao.md`](docs/ETAPA-1-fundacao.md)
- Curso Nº 001, Interface de Jogos em Pixel Art (pesquisa, currículo, metodologia): [`docs/ETAPA-2-curso-uiux-pixel-art.md`](docs/ETAPA-2-curso-uiux-pixel-art.md)
- Módulos 3–4 do 001, cursos Nº 002 UI/UX Design no Figma e Nº 003 Pixel Art: [`docs/ETAPA-3-tres-cursos.md`](docs/ETAPA-3-tres-cursos.md)

Para plantar um curso novo: criar `src/content/<slug>/` e registrar em `src/content/index.ts`.

```bash
npm install
npm run dev          # desenvolvimento
npm run build:single # protótipo em um único HTML (dist-single/index.html)
```
