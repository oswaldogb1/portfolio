# Oswaldo Guimarães — Portfólio de artista

Site estático do portfólio de **Oswaldo Guimarães Barbosa** — aquarela, gravura, desenho, instalação, escultura, desenho digital.

- `index.html` — página única (sem dependências, sem build)
- `assets/obras/` — imagens tratadas (2000 px) e miniaturas (`thumb/`, 900 px)
- `Oswaldo-Guimaraes_Portfolio_2026.pdf` — portfólio em PDF (versão leve, para download)

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `portfolio`) e envie o conteúdo desta pasta:
   ```bash
   git init
   git add .
   git commit -m "Portfólio de artista"
   git branch -M main
   git remote add origin https://github.com/oswaldogb1/portfolio.git
   git push -u origin main
   ```
2. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, pasta `/ (root)` → **Save**.
3. Em 1–2 minutos o site estará em `https://oswaldogb1.github.io/portfolio/`.

## Atualizar o conteúdo

Textos, títulos e fichas técnicas ficam em `build/dados.json` (fora deste repositório).
Depois de editar, rode `python build/build.py` na pasta do projeto: o PDF e este site são gerados novamente.

---
Tipografia: Jost e DM Mono (SIL Open Font License). Todas as imagens © Oswaldo Guimarães Barbosa.
