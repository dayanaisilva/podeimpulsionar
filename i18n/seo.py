# -*- coding: utf-8 -*-
# SEO / GEO: JSON-LD, páginas por pergunta (q/<id>.html), llms.txt e sitemap. Chamado por build.py.
import json, os, re, html as H

SITE = "https://podeimpulsionar.pingadomidia.com.br"
STAMP_PT = {"ok": "Pode", "no": "Não pode", "dep": "Depende"}
QP = {
 "pt": dict(lang="pt-BR", back="Ver no guia completo", allq="Todas as perguntas", src="Fonte oficial", verified="Verificado em", fonteDoc="documentação oficial", fontePratica="experiência nas contas", social="Para quem publica", midia="Para quem impulsiona", other="Outras perguntas sobre", title_suffix="Pode impulsionar?", ask="Tem outra dúvida? Pergunte no guia.", dateFmt="dmy"),
 "en": dict(lang="en", back="See the full guide", allq="All questions", src="Official source", verified="Verified on", fonteDoc="official documentation", fontePratica="hands-on experience", social="For whoever publishes", midia="For whoever boosts", other="Other questions about", title_suffix="Can we boost it?", ask="Got another question? Ask in the guide.", dateFmt="mdy"),
 "es": dict(lang="es", back="Ver la guía completa", allq="Todas las preguntas", src="Fuente oficial", verified="Verificado el", fonteDoc="documentación oficial", fontePratica="experiencia en cuentas", social="Para quien publica", midia="Para quien promociona", other="Otras preguntas sobre", title_suffix="¿Se puede promocionar?", ask="¿Otra duda? Pregunta en la guía.", dateFmt="dmy"),
 "fr": dict(lang="fr", back="Voir le guide complet", allq="Toutes les questions", src="Source officielle", verified="Vérifié le", fonteDoc="documentation officielle", fontePratica="expérience terrain", social="Pour qui publie", midia="Pour qui sponsorise", other="Autres questions sur", title_suffix="Peut-on le sponsoriser ?", ask="Une autre question ? Demandez dans le guide.", dateFmt="dmy"),
}
PLAT = {"Meta": "Meta (Instagram e Facebook)", "Google": "Google / YouTube", "LinkedIn": "LinkedIn", "TikTok": "TikTok", "Kwai": "Kwai"}

def strip(s): return re.sub(r"<[^>]+>", "", s or "")
def fmt(iso, how):
    y, m, d = iso.split("-"); return f"{m}/{d}/{y}" if how == "mdy" else f"{d}/{m}/{y}"
def base(lang): return SITE + "/" if lang == "pt" else f"{SITE}/{lang}/"
def qurl(lang, id): return base(lang) + f"q/{id}.html"

def jsonld(G, lang):
    stamp = G.get("UI", {}).get("stamp", STAMP_PT)
    b = base(lang)
    faq = {"@context": "https://schema.org", "@type": "FAQPage", "@id": b + "#faq", "inLanguage": QP[lang]["lang"],
           "mainEntity": [{"@type": "Question", "name": d["q"], "url": qurl(lang, d["id"]),
                           "acceptedAnswer": {"@type": "Answer", "text": f'{stamp[d["v"]]}. {strip(d["a"])}', "url": qurl(lang, d["id"]), "citation": d["src"]}} for d in G["DATA"]]}
    org = {"@context": "https://schema.org", "@type": "Organization", "@id": SITE + "/#org", "name": "Pingado Mídia", "url": "https://pingadomidia.com.br", "founder": {"@type": "Person", "name": "Dayana Silva"}}
    site = {"@context": "https://schema.org", "@type": "WebSite", "@id": b + "#site", "url": b, "name": QP[lang]["title_suffix"], "inLanguage": QP[lang]["lang"], "publisher": {"@id": SITE + "/#org"}, "author": {"@type": "Person", "name": "Dayana Silva"}, "datePublished": "2026-12-02", "dateModified": G["META"]["updated"], "license": "https://creativecommons.org/licenses/by-nc-nd/4.0/"}
    return "\n".join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False) + "</script>" for x in (site, org, faq))

def inject(h, G, lang):
    return re.sub(r"<!-- jsonld -->.*?<!-- /jsonld -->", "<!-- jsonld -->\n" + jsonld(G, lang) + "\n<!-- /jsonld -->", h, flags=re.S)

def qpage(G, d, lang, hreflang_ids):
    U = QP[lang]; stamp = G.get("UI", {}).get("stamp", STAMP_PT)
    rel = "../" if lang == "pt" else "../../"
    b = base(lang); url = qurl(lang, d["id"])
    desc = H.escape(f'{stamp[d["v"]]}. {strip(d["a"])}'[:300])
    alts = "\n".join(f'<link rel="alternate" hreflang="{QP[l]["lang"]}" href="{qurl(l, d["id"])}">' for l in ("pt", "en", "es", "fr"))
    links = [(d["src"], d["srcLabel"])] + [(m["u"], m["l"]) for m in d.get("more", [])]
    srcs = " · ".join(f'<a href="{H.escape(u)}" target="_blank" rel="noopener">{H.escape(l)}</a>' for u, l in links)
    others = [x for x in G["DATA"] if x["p"] == d["p"] and x["id"] != d["id"]][:6]
    other_html = "".join(f'<li><a href="{x["id"]}.html">{H.escape(x["q"])}</a></li>' for x in others)
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": U["lang"], "url": url, "isPartOf": {"@id": b + "#site"},
          "mainEntity": [{"@type": "Question", "name": d["q"], "acceptedAnswer": {"@type": "Answer", "text": f'{stamp[d["v"]]}. {strip(d["a"])}', "citation": d["src"]}}]}
    prat = ""
    if d.get("social"): prat += f'<dt>{U["social"]}</dt><dd>{H.escape(d["social"])}</dd>'
    if d.get("midia"): prat += f'<dt>{U["midia"]}</dt><dd>{H.escape(d["midia"])}</dd>'
    specs = ""
    if d.get("specs"):
        specs = f'<div class="specs"><div class="t">{H.escape(d["specs"]["title"])}</div><ul>' + "".join(f"<li>{H.escape(i)}</li>" for i in d["specs"]["items"]) + "</ul></div>"
    fonte = U["fonteDoc"] if d.get("fonte") == "doc" else U["fontePratica"]
    return f'''<!DOCTYPE html>
<html lang="{U["lang"]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{H.escape(d["q"])} | {U["title_suffix"]}</title>
<meta name="description" content="{desc}">
<meta name="author" content="Dayana Silva, Pingado Mídia">
<meta name="robots" content="index, follow, max-snippet:-1">
<link rel="canonical" href="{url}">
{alts}
<meta property="og:type" content="article">
<meta property="og:title" content="{H.escape(d["q"])} · {stamp[d["v"]]}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/og.png?v=3">
<link rel="icon" href="{rel}favicon.png">
<link rel="stylesheet" href="{rel}styles.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<header class="mast"><div class="wrap"><div class="ed"><b>Pingado Mídia</b><a href="{b}">{U["title_suffix"]}</a></div></div></header>
<main class="wrap" style="max-width:820px;padding-top:28px;padding-bottom:48px">
<article class="entry" style="grid-template-columns:1fr;border-bottom:none">
<div>
<div class="plat"><span class="dot" style="background:var(--{d["p"].lower()})"></span>{PLAT.get(d["p"], d["p"])}</div>
<div class="head"><h1 class="q" style="font-size:32px">{H.escape(d["q"])}</h1><span class="stamp {d["v"]}">{stamp[d["v"]]}</span></div>
<p class="a">{d["a"]}</p>
<dl class="prat">{prat}</dl>
{specs}
<div class="meta"><span>{U["verified"]} {fmt(d["verified"], U["dateFmt"])}</span><span>·</span><span>{fonte}</span><span>·</span><span class="src">{U["src"]}: {srcs}</span></div>
<p style="margin-top:22px"><a class="send" style="display:inline-block;text-decoration:none" href="{b}#card={d["id"]}">{U["back"]}</a></p>
</div>
</article>
<section class="sec" style="margin-top:36px">
<h2 style="font-family:var(--serif);font-size:22px;margin-bottom:10px">{U["other"]} {PLAT.get(d["p"], d["p"])}</h2>
<ul style="padding-left:18px;line-height:1.9">{other_html}</ul>
<p style="margin-top:16px"><a href="{b}#perguntas">{U["allq"]}</a> · <a href="{b}#pergunte">{U["ask"]}</a></p>
</section>
</main>
<footer><div class="wrap"><p class="credit">© 2026 Pingado Mídia (Dayana Silva) · CC BY-NC-ND 4.0</p></div></footer>
</body>
</html>
'''

def llms(G, lang):
    U = QP[lang]; stamp = G.get("UI", {}).get("stamp", STAMP_PT); b = base(lang)
    out = [f"# {U['title_suffix']}", "", f"> {strip(G['META'].get('desc', ''))}" if G['META'].get('desc') else "> Guia da Pingado Mídia: um post orgânico, do jeito que está no perfil, pode receber mídia pelo Gerenciador de Anúncios (\"usar publicação existente\")? Meta, Google/YouTube, LinkedIn, TikTok e Kwai, com a fonte oficial em cada resposta.", "", f"Site: {b}", f"Autora: Dayana Silva (Pingado Mídia). Licença: CC BY-NC-ND 4.0. Cite a fonte e linke o site.", ""]
    for p in ["Meta", "Google", "LinkedIn", "TikTok", "Kwai"]:
        out.append(f"## {PLAT[p]}"); out.append("")
        for d in [x for x in G["DATA"] if x["p"] == p]:
            out.append(f"- [{d['q']}]({qurl(lang, d['id'])}): **{stamp[d['v']]}.** {strip(d['a'])} Fonte: {d['src']}")
        out.append("")
    return "\n".join(out)

def write_all(root, G, lang, html_text):
    """Escreve index.html com JSON-LD, páginas q/, llms.txt. Retorna as URLs pro sitemap."""
    folder = root if lang == "pt" else os.path.join(root, lang)
    open(os.path.join(folder, "index.html"), "w", encoding="utf-8").write(inject(html_text, G, lang))
    qdir = os.path.join(folder, "q"); os.makedirs(qdir, exist_ok=True)
    for f in os.listdir(qdir):
        if f.endswith(".html"): os.remove(os.path.join(qdir, f))
    ids = [d["id"] for d in G["DATA"]]
    for d in G["DATA"]:
        open(os.path.join(qdir, d["id"] + ".html"), "w", encoding="utf-8").write(qpage(G, d, lang, ids))
    open(os.path.join(folder, "llms.txt"), "w", encoding="utf-8").write(llms(G, lang))
    return [base(lang)] + [qurl(lang, i) for i in ids]

def sitemap(root, urls, lastmod):
    body = "".join(f"<url><loc>{u}</loc><lastmod>{lastmod}</lastmod></url>" for u in urls)
    open(os.path.join(root, "sitemap.xml"), "w", encoding="utf-8").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + body + "</urlset>\n")
