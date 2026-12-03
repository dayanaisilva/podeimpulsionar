# Gera en/, es/ e fr/ a partir de index.html e data.js (pt-BR).
# Uso: python3 i18n/build.py   (roda na raiz do repo)
import json, re, os, copy

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://podeimpulsionar.pingadomidia.com.br"

def load_pt():
    s = open(os.path.join(ROOT, "data.js"), encoding="utf-8").read()
    j = s[s.index("{"): s.rindex("}") + 1]
    return json.loads(j)

def fix_url(u, lang):
    """Aponta a fonte pra versão no idioma quando a plataforma tem; senão, inglês (universal); senão, a original."""
    if lang == "pt": return u
    meta_loc = {"en": "", "es": "es-la/", "fr": "fr-fr/"}[lang]
    fb_loc = {"en": "en_US", "es": "es_LA", "fr": "fr_FR"}[lang]
    u = u.replace("transparency.meta.com/pt-br/", "transparency.meta.com/" + meta_loc)
    u = u.replace("hl=pt-BR", "hl=" + lang)
    if "facebook.com/business/help/" in u or "help.instagram.com/" in u:
        u = u.split("?")[0].rstrip("/") + "?locale=" + fb_loc
    if "linkedin.com/help/" in u:
        u = u.split("?")[0] + "?lang=" + lang
    if "ads.tiktok.com/help/" in u or "ads.tiktok.com/resources/help/" in u:
        u = u.split("?")[0] + "?lang=" + lang
    # kwai.com/pt-BR, developers.facebook.com, business.linkedin.com, business.meta.com, tiktok.com/legal: sem versão no idioma; fica como está (ou inglês)
    return u

def build_data(pt, lang, T):
    d = copy.deepcopy(pt)
    d["META"]["site"] = SITE + "/" + lang
    d["META"]["lang"] = T["lang"]
    d["META"]["sw"] = "/sw.js"
    d["META"]["root"] = "../"
    d["UI"] = T["ui"]
    d["CHECK"] = T["check"]
    d["CHANGELOG"] = [{"date": c["date"], "text": t} for c, t in zip(pt["CHANGELOG"], T["changelog"])]
    assert len(T["changelog"]) == len(pt["CHANGELOG"])
    d["BOAS"] = T["boas"]
    for card in d["DATA"]:
        tc = T["cards"][card["id"]]
        card["q"], card["a"], card["social"], card["midia"] = tc["q"], tc["a"], tc.get("social", ""), tc["midia"]
        card["tags"] = [T["tags"][t] for t in card["tags"]]
        card["src"] = fix_url(card["src"], lang)
        card["srcLabel"] = tc["srcLabel"]
        assert len(tc.get("more", [])) == len(card["more"]), card["id"]
        for m, l in zip(card["more"], tc.get("more", [])):
            m["u"] = fix_url(m["u"], lang); m["l"] = l
        if "specs" in card:
            card["specs"] = tc["specs"]
    header = "// " + T["dataHeader"] + "\n"
    return header + "window.GUIA = " + json.dumps(d, ensure_ascii=False, indent=2) + ";\n"

def switcher(current):
    names = [("pt", "PT", ""), ("en", "EN", "en/"), ("es", "ES", "es/"), ("fr", "FR", "fr/")]
    out = []
    for code, label, path in names:
        href = (SITE + "/" + path) if current != code else "#"
        cls = ' aria-current="page"' if current == code else ""
        out.append(f'<a href="{href}" hreflang="{ {"pt":"pt-BR","en":"en","es":"es","fr":"fr"}[code] }"{cls}>{label}</a>')
    return '<nav class="lang" aria-label="Idioma">' + "".join(out) + "</nav>"

def hreflangs():
    return "\n".join([
        f'<link rel="alternate" hreflang="pt-BR" href="{SITE}/">',
        f'<link rel="alternate" hreflang="en" href="{SITE}/en/">',
        f'<link rel="alternate" hreflang="es" href="{SITE}/es/">',
        f'<link rel="alternate" hreflang="fr" href="{SITE}/fr/">',
        f'<link rel="alternate" hreflang="x-default" href="{SITE}/">',
    ])

def build_html(pt_html, lang, T):
    h = pt_html.replace(switcher("pt"), switcher(lang))
    for o, n in T["html"]:
        assert o in h, (lang, o[:60])
        h = h.replace(o, n)
    # caminhos e metadados
    h = h.replace('<html lang="pt-BR">', f'<html lang="{T["lang"]}">')
    h = h.replace('href="styles.css"', 'href="../styles.css"')
    h = h.replace('href="favicon.png?v=2"', 'href="../favicon.png?v=2"').replace('href="apple-touch-icon.png?v=2"', 'href="../apple-touch-icon.png?v=2"').replace('href="manifest.webmanifest"', 'href="../manifest.webmanifest"')
    h = h.replace('<script src="app.js">', '<script src="../app.js">').replace('src="logos/', 'src="../logos/')
    h = h.replace(f'<link rel="canonical" href="{SITE}/">', f'<link rel="canonical" href="{SITE}/{lang}/">')
    h = h.replace(f'<meta property="og:url" content="{SITE}/">', f'<meta property="og:url" content="{SITE}/{lang}/">')
    h = h.replace('<meta property="og:locale" content="pt_BR">', f'<meta property="og:locale" content="{T["ogLocale"]}">')
    h = h.replace('<input type="hidden" name="form-name" value="pergunta">', f'<input type="hidden" name="form-name" value="pergunta">\n        <input type="hidden" name="idioma" value="{lang}">')
    h = h.replace('<input type="hidden" name="form-name" value="correcao">', f'<input type="hidden" name="form-name" value="correcao">\n      <input type="hidden" name="idioma" value="{lang}">')
    return h

def main():
    import seo
    pt = load_pt()
    pt_html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    urls = seo.write_all(ROOT, pt, "pt", pt_html)
    assert switcher("pt") in pt_html, "index.html precisa do seletor de idioma gerado por switcher('pt')"
    assert hreflangs() in pt_html, "index.html precisa dos hreflang"
    for lang, T in LANGS.items():
        os.makedirs(os.path.join(ROOT, lang), exist_ok=True)
        data_js = build_data(pt, lang, T)
        open(os.path.join(ROOT, lang, "data.js"), "w", encoding="utf-8").write(data_js)
        G = json.loads(data_js[data_js.index("{"): data_js.rindex("}") + 1])
        urls += seo.write_all(ROOT, G, lang, build_html(pt_html, lang, T))
        print("ok", lang)
    seo.sitemap(ROOT, urls, pt["META"]["updated"])
    print("sitemap", len(urls), "urls")

if __name__ == "__main__":
    import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from translations import LANGS
    main()
