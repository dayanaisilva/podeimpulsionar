# Pode impulsionar?

Guia de consulta rápida sobre o que pode e o que não pode ser impulsionado (mídia em post orgânico, via Gerenciador de Anúncios) em Meta, Google/YouTube, LinkedIn e TikTok. Toda resposta aponta para a documentação oficial da plataforma.

Site estático publicado na Netlify: https://podeimpulsionar.pingadomidia.com.br

## Estrutura
- `index.html`: página
- `styles.css`: estilo (claro e escuro, paleta Pingado Mídia)
- `app.js`: busca, filtros, visões, compartilhamento, formulário de correção
- `data.js`: base de dados: perguntas (com fonte oficial, data de verificação e tipo de fonte), checklists, boas práticas (`BOAS`), textos da interface (`UI`) e histórico. Plataformas: Meta, Google/YouTube, LinkedIn, TikTok e Kwai.
- `og.png`, `icon-*.png`, `manifest.webmanifest`, `sw.js`: prévia de compartilhamento e app instalável

## Como atualizar
Edita `data.js` (cards, checklists, `CHANGELOG`, `META.version`), faz commit e push na `main`. A Netlify publica sozinha.

_Publicado via GitHub → Netlify._
