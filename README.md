# Pode impulsionar?

Guia de mídia paga da Pingado Mídia: responde se um post orgânico, do jeito que está no perfil, pode receber mídia pelo Gerenciador de Anúncios ("usar publicação existente") em Meta, Google/YouTube, LinkedIn, TikTok e Kwai. Toda resposta aponta pra documentação oficial da plataforma.

Site: https://podeimpulsionar.pingadomidia.com.br (PT), com versões em [EN](https://podeimpulsionar.pingadomidia.com.br/en/), [ES](https://podeimpulsionar.pingadomidia.com.br/es/) e [FR](https://podeimpulsionar.pingadomidia.com.br/fr/).

## Estrutura
- `index.html`, `styles.css`, `app.js`: a página em português. Sem build, sem dependências.
- `data.js`: base de dados: perguntas (com fonte oficial, data de verificação e tipo de fonte), checklists, boas práticas (`BOAS`), textos da interface (`UI`, opcional) e histórico (`CHANGELOG`).
- `en/`, `es/`, `fr/`: versões traduzidas (`index.html` + `data.js` de cada idioma), geradas por `i18n/build.py` a partir de `i18n/i18n_*.py`. Compartilham `styles.css` e `app.js` da raiz.
- `manifest.webmanifest`, `sw.js`, ícones e `og.png`: PWA e compartilhamento.
- `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml`: hospedagem no GitHub Pages.

## Como atualizar o conteúdo
1. Edita `data.js` (perguntas, `CHANGELOG`, `META.version`). No `CHANGELOG` entram só mudanças de conteúdo.
2. Se mexeu em texto, atualiza o mesmo trecho em `i18n/i18n_en.py`, `i18n_es.py` e `i18n_fr.py` e roda `python3 i18n/build.py` na raiz.
3. Commit e push na `main`. O GitHub Pages publica sozinho em cerca de um minuto.

## Formulários
"Achou erro?" e "Tem dúvida? Pergunte" enviam por Web3Forms pro e-mail cadastrado. A chave fica em `META.formsKey` no `data.js` (é pública por desenho). Sem chave, o código tenta o Netlify Forms, que só funciona hospedado na Netlify.

## Hospedagem
GitHub Pages, branch `main`, raiz do repositório, domínio `podeimpulsionar.pingadomidia.com.br` (CNAME no DNS apontando pra `dayanaisilva.github.io`).
