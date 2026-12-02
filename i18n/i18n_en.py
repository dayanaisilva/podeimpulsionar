# -*- coding: utf-8 -*-
EN = {
"lang": "en", "ogLocale": "en_US",
"dataHeader": "Guide database. Every question has an official source, a verification date and a source type (doc = platform documentation; pratica = hands-on experience on the accounts we run).",
"ui": {
  "stamp": {"ok": "Yes", "no": "No", "dep": "Depends"},
  "viewSocial": "View: content / social", "viewMidia": "View: paid media",
  "best": "★ Best match for your search", "social": "Social", "midia": "Media",
  "verified": "verified", "fonteDoc": "official doc", "fontePratica": "hands-on experience", "fonte": "source:",
  "copyLink": "copy link", "wa": "send on WhatsApp", "copyAns": "copy answer", "report": "found an error?",
  "one": "question", "many": "questions", "of": "of", "search": "search:", "officialSrc": "Official source:",
  "linkCopied": "link copied", "ansCopied": "answer copied", "general": "General",
  "generalLabel": "General suggestion (correction or best practice)", "sending": "Sending…",
  "sendFail": "couldn't send right now, try again", "send": "Send", "sendQ": "Send question", "qSent": "question sent",
  "version": "version", "updated": "updated on", "shareTitle": "Can we boost it?",
  "shareText": "Can we boost it? What can and can't get paid media on Meta, Google/YouTube, LinkedIn and TikTok, with the official source:",
  "siteCopied": "guide link copied", "idxOpen": "Index and filters", "idxClose": "Close index", "dateFmt": "mdy"
},
"tags": {"Formato": "Format", "Música e áudio": "Music and audio", "Conteúdo e claims": "Content and claims", "Setor regulado": "Regulated sector", "Acesso e conta": "Access and account"},
"check": {
  "social": {
    "title": "Before publishing a post that will get paid media",
    "items": [
      "Original sound or music cleared for commercial use. Trending tracks, no.",
      "Carousel of images only, up to 10 cards.",
      "No third-party filter, GIF or interactive sticker.",
      "No watermark from another network.",
      "On TikTok, only video gets paid media.",
      "Caption without “you” pointing at a personal trait, no before and after, no promised numbers.",
      "Tell the media team before publishing, so they can check it will qualify."
    ],
    "note": "A post that doesn't qualify doesn't become a dark post. It gets republished the right way."
  },
  "midia": {
    "title": "Before boosting",
    "items": [
      "Only “use existing post”. Ineligible goes back to social with the reason.",
      "Mixed carousel or more than 10 cards, copyrighted music, filter, sticker: ineligible.",
      "Special Ad Category flagged for credit, financial, employment, housing and politics.",
      "The right role on the Page and on the ad account.",
      "Spark Ads: video only; linked account or auth code, with an expiry.",
      "The post caption is the ad copy."
    ],
    "note": "In doubt, the official link on the question. The platform has the final say."
  }
},
"changelog": [
  "Guide launched: Meta, Google/YouTube, LinkedIn and TikTok, with two views (content and media) and official sources on every card.",
  "Meta: mixed photo-and-video carousel and carousel with more than 10 cards marked as \"can't be boosted\", based on Meta's documentation.",
  "LinkedIn: carousel and PDF removed from boosting; only single image, video, event and article/newsletter qualify as Page posts.",
  "TikTok: photo post marked as \"can't be boosted in practice\" (hands-on experience on the accounts we run), even though the docs describe the Carousel Ad.",
  "TikTok: photo confirmed as \"can't be boosted\" by the docs (Spark Ads only promotes video). Card gained the official Carousel Ad specs in case it ever runs as a dark post."
],
"boas": [
  {"grupo": "Before publishing", "itens": [
    {"t": "The week's list", "d": "Agree with the media team which posts will get budget before producing. Avoids redoing a post over music or format."},
    {"t": "A folder of cleared tracks", "d": "One folder with only original or licensed audio. Posts that will get paid media use tracks from there."},
    {"t": "Keep the original files", "d": "Loose photos and videos, full resolution. If the post has to be republished, you don't start from scratch."}
  ]},
  {"grupo": "In the creative", "itens": [
    {"t": "The first image stands on its own", "d": "In a carousel, it's what shows in the feed and in the ad. Message and brand on the first card."},
    {"t": "Test on a phone", "d": "Text readable at 360 px wide. If you need to zoom, it's too small."},
    {"t": "Safe zone on Reels and Stories", "d": "Bottom and right edge free of text; that's where the caption, button and icons go."}
  ]},
  {"grupo": "In the caption", "itens": [
    {"t": "The first line is the ad", "d": "It's what shows before “more”. A clear benefit, no question about the person."},
    {"t": "An explicit call to action", "d": "Say what to do: “learn more”, “talk to us”. A link in an Instagram caption isn't clickable; the ad button is."}
  ]},
  {"grupo": "After it's live", "itens": [
    {"t": "Don't touch a post that's running", "d": "Agree with the media team before editing or archiving. Touching the post touches the ad."},
    {"t": "Ad comments land on the post", "d": "Social answers them. Decide who moderates and how fast."},
    {"t": "Flag offer deadlines", "d": "A post with a date or a promo has to be paused when it ends. The media team won't know on its own."}
  ]}
],
"cards": {
  "meta-carrossel-misto": {
    "q": "Carousel mixing photos and video",
    "a": "Can't be boosted. When Meta lists what it accepts as an existing post, carousel only appears in its image version. A carousel that mixes photo and video comes back from Ads Manager as ineligible, and there's no hidden button that fixes it. If the idea needs video, the video goes in its own post (or a Reel), and that's the post that gets the budget.",
    "social": "A carousel that will get paid media is images only. Video goes separately.",
    "midia": "Doesn't show up under “use existing post”. Goes back to social with the reason; no dark post in its place.",
    "srcLabel": "Meta: Use posts as ads", "more": ["Meta: Existing post media types"]
  },
  "meta-carrossel-mais-de-10": {
    "q": "Carousel with more than 10 cards",
    "a": "Can't be boosted. Instagram lets you publish up to 20 cards organically, but Meta's carousel ad runs from 2 to 10 cards. From card 11 on, the post is over the limit and doesn't qualify as an existing post. To boost, the carousel stops at 10.",
    "social": "More than 10 cards? Split into two posts and boost the first.",
    "midia": "Above 10 cards the post isn't eligible. Format limit: 2 to 10.",
    "srcLabel": "Meta Business: Carousel specs", "more": ["Meta: Instagram feed carousel specs"]
  },
  "meta-imagem-ou-carrossel-fotos": {
    "q": "Single image or photo-only carousel",
    "a": "Can be boosted. These are the two feed formats that cause the least trouble. The carousel goes in whole, with the cards in the same order as on the profile. What breaks it is always something else: copyrighted music, interactive sticker, filter.",
    "social": "Good-resolution image, text readable on a phone, and no trending music on the post.",
    "midia": "Select it under “use existing post”. The carousel comes with all its cards.",
    "srcLabel": "Meta: Use posts as ads", "more": ["Meta: Advertising Standards"]
  },
  "meta-musica-direito-autoral": {
    "q": "Post with trending or copyrighted music",
    "a": "Can't be boosted. The trending tracks in Instagram's library are cleared for personal use, not for ads. Meta scans the audio, finds the protected track and marks the post as ineligible. You can't swap the sound after publishing, so a post like that only works organically. To boost, the post has to be born with original audio, a royalty-free track or music licensed for advertising.",
    "social": "A post that will get paid media uses original audio or a cleared track. Trending music stays on posts that will only live organically.",
    "midia": "Comes back ineligible. Ask for a republish with cleared sound; don't recreate it as a dark post.",
    "srcLabel": "Meta: Use posts as ads", "more": ["Meta: Advertising Standards"]
  },
  "meta-reels": {
    "q": "Reels",
    "a": "Can be boosted, as long as the Reel carries nothing third-party: copyrighted music, GIF, interactive sticker or camera filter. Tappable elements also break it. A Reel recorded clean goes through without trouble.",
    "social": "Reels to boost: no third-party filter, no GIF, no interactive sticker, cleared sound.",
    "midia": "If it comes back ineligible, it's one of those elements. Ask for the Reel republished without it.",
    "srcLabel": "Meta: Use posts as ads", "more": ["Meta Business: About boosted posts"]
  },
  "meta-stories": {
    "q": "Stories",
    "a": "Can be boosted while it's live, and only if it's a single card. Multi-card Stories don't qualify. Instagram's own effects and stickers are fine; a third-party filter removes eligibility. Once it expires, it's over.",
    "social": "Story to boost: one card, native effects, and tell the media team before it expires.",
    "midia": "Under “use existing post” only active, single-card Stories appear.",
    "srcLabel": "Instagram: Boost a story", "more": ["Meta: Use posts as ads"]
  },
  "meta-gerenciador-nao-deixa": {
    "q": "Ads Manager won't let me use the post",
    "a": "It's almost always one of two reasons. The first is content: copyrighted music, filter, interactive element, mixed carousel, more than 10 cards, shared post, album, IGTV or a post published before the account became professional. In those cases the post can't be boosted and needs a new one, published the right way. The second is access: an account that isn't professional, an Instagram with no linked Page, a missing ad account or your user without the right role. If the account or asset is under a Meta restriction, it stays blocked until that's resolved.",
    "social": "If the media team sends the post back with the reason, it isn't nitpicking. Republish the right way.",
    "midia": "Check the reason on the selection screen. Content: send back to social. Access: check roles on the Page and on the ad account.",
    "srcLabel": "Meta: Use posts as ads", "more": ["Meta Business: Troubleshooting boosting"]
  },
  "meta-filtro-figurinha": {
    "q": "Post with a filter or an interactive sticker",
    "a": "Can't be boosted. A filter and any interactive or tappable element leave the post out. Since you can't remove them after publishing, the fix is to publish again without the feature.",
    "social": "Filters and interactive stickers only on posts that will stay organic.",
    "midia": "Ineligible. Ask for a republish without the feature.",
    "srcLabel": "Meta: Use posts as ads", "more": ["Instagram: Boost a story"]
  },
  "meta-credito-financeiro": {
    "q": "Post about credit or a financial product",
    "a": "Can be boosted, with rules. Credit and financial services fall under Meta's Special Ad Categories. That removes part of the targeting (restricted age, gender and ZIP code, for example), requires flagging the category on the campaign and limits the audience to 18+.",
    "social": "This topic has less targeting available. Align reach expectations with the media team first.",
    "midia": "Flag the Special Ad Category on the campaign. No restricted age, gender or ZIP; audience 18+.",
    "srcLabel": "Meta: Special Ad Categories", "more": ["Meta: Financial services"]
  },
  "meta-dado-bancario": {
    "q": "Asking for bank or card details in the post",
    "a": "Not allowed, under any circumstances. An ad for a financial product can't ask for personal or financial data: account, card, routing number. Meta treats it as a privacy violation. Since the post caption becomes the ad copy, the rule applies to the caption too.",
    "social": "No “send us your ID/account” in the artwork or the caption. Point to the official channel.",
    "midia": "Rejected as a privacy violation. Review caption and destination.",
    "srcLabel": "Meta: Financial services", "more": ["Meta: Special Ad Categories"]
  },
  "meta-politico-social": {
    "q": "Social issues, elections or politics",
    "a": "Can be boosted after some paperwork. Meta requires prior authorization and the “paid for by” disclaimer. In Brazil the process involves a tax ID, proof of address and two-factor authentication. Until it's complete, the ad doesn't run.",
    "social": "Get authorized first. Don't promise a go-live date without checking with the media team.",
    "midia": "Complete the authorization for ads about social issues, elections or politics on the account and use the “paid for by” disclaimer.",
    "srcLabel": "Meta: Social issues, elections or politics", "more": ["Meta: Advertising Standards"]
  },
  "meta-regra-20-texto": {
    "q": "The 20% text-on-image rule",
    "a": "Ended in 2020. Text on the artwork no longer gets rejected or throttled by rule. What still applies is common sense: artwork crammed with text disappears on a phone and tends to perform worse.",
    "social": "Text on the artwork is fine. Keep it readable on a phone and put the essentials in the caption.",
    "midia": "No block for text. Busy artwork tends to deliver worse, but it isn't a rule.",
    "srcLabel": "Meta: Advertising Standards", "more": []
  },
  "meta-atributos-pessoais": {
    "q": "Lines like “are you overweight?”",
    "a": "Not allowed. Meta bans ads that assert or imply a trait of the viewer: age, health, religion, money, orientation. A sentence with “you” pointing at an attribute fails (“over 50?”, “tired of not losing weight?”). The caption is the ad copy, so the rule applies to the caption. The way around is to talk about the product, not the person: “reduces fine lines” instead of “get rid of your wrinkles”.",
    "social": "Avoid “you” pointing at a personal trait, in the artwork and the caption. Talk about the product.",
    "midia": "Classic rejection for personal attributes. The caption has to change before boosting.",
    "srcLabel": "Meta: Personal attributes", "more": []
  },
  "meta-antes-e-depois": {
    "q": "Before-and-after photo (weight loss, aesthetics)",
    "a": "Not allowed. Meta blocks before and after and any image that creates negative self-perception (body on a scale, finger pinching fat) to sell diets, weight loss or aesthetic treatments. Transformations from cosmetic procedures are on the same list. What passes is the service happening and the result without a comparison.",
    "social": "No before and after, no scale, no pinching fat.",
    "midia": "Health and Wellness and Personal Health and Appearance policies. Audience 18+ for weight loss and aesthetics.",
    "srcLabel": "Meta: Health and wellness", "more": ["Meta: Personal health and appearance"]
  },
  "meta-promessa-resultado": {
    "q": "Promising results (“lose 5 kg in a month”)",
    "a": "Not allowed. Promising results in health, weight loss or making money (“lose 5% of your weight in a month”, “earn $1,000 a month”) is banned, and clickbait goes with it. Applies to the artwork and the caption. A disclaimer doesn't save an impossible promise.",
    "social": "No numbers, no deadlines. “Support to lose weight healthily” instead of “5 kg in 30 days”.",
    "midia": "Unrealistic Outcomes policy. A promise in the caption gets the boost rejected.",
    "srcLabel": "Meta: Unrealistic outcomes", "more": []
  },
  "meta-marca-dagua": {
    "q": "Video with a TikTok watermark on Reels",
    "a": "Avoid it. Meta asks you not to publish video with another network's watermark or visibly recycled content. Organic reach drops and, when boosted, the system flags it as repeated. Export without the watermark before publishing.",
    "social": "Export without a watermark or record directly in the destination app.",
    "midia": "Video with another network's logo delivers worse and may get flagged. Ask for a clean republish.",
    "srcLabel": "Meta: Unoriginal content", "more": []
  },
  "google-proibido": {
    "q": "What Google won't let you advertise",
    "a": "There's a fixed list: counterfeit goods, dangerous products or services, content that enables dishonest behavior and inappropriate content. On top of that, prohibited practices, like trying to game the ad system. Repeat offenses can suspend the account.",
    "social": "If the content smells counterfeit, dangerous or deceptive, don't even produce it.",
    "midia": "Prohibited content gets rejected and, repeated, suspends the account.",
    "srcLabel": "Google Ads: Policy overview", "more": ["Google Ads: Copyrights"]
  },
  "google-musica-youtube": {
    "q": "Channel video with music that isn't yours",
    "a": "Only with the rights. To advertise with protected content, music included, you need to own it or have authorization, and Google also asks for certification to run with third-party content. Without that, it's rejected. A video that will become a YouTube ad uses its own soundtrack, a licensed library or a track licensed for advertising.",
    "social": "A video that will get paid media: own or licensed soundtrack.",
    "midia": "Rights or license plus certification. Keep the proof.",
    "srcLabel": "Google Ads: Video ad requirements", "more": ["Google Ads: Copyrights"]
  },
  "google-financeiro": {
    "q": "Financial services or credit on Google",
    "a": "Allowed, as restricted content. It has to follow local law and, in several countries, show mandatory disclosures or hold advertiser certification. Within that, it runs.",
    "social": "Leave room in the artwork for mandatory disclosures.",
    "midia": "Restricted: advertiser certification and disclaimers on the destination, by country.",
    "srcLabel": "Google Ads: Policy overview", "more": []
  },
  "google-restritos": {
    "q": "Alcohol, gambling, medication, adult content",
    "a": "Restricted, not banned. Runs only under specific conditions: limited targeting, certification or clearance by region. Never unrestricted.",
    "social": "Sensitive topics have audience limits. Align first.",
    "midia": "Check targeting, certification and availability by country before promising delivery.",
    "srcLabel": "Google Ads: Policy overview", "more": []
  },
  "google-marca-terceiro": {
    "q": "Another company's brand in the ad",
    "a": "Depends. Trademarks are a restricted topic on Google, with rules for when the term can appear in copy or as a keyword. Without the owner's authorization, rejection is almost certain.",
    "social": "No other brand's name or logo in the artwork.",
    "midia": "With the owner's authorization, request clearance. Without it, don't even try.",
    "srcLabel": "Google Ads: Policy overview", "more": []
  },
  "linkedin-formatos": {
    "q": "Which Page posts can be boosted on LinkedIn",
    "a": "Single image, video, event and article or newsletter. Carousel and document (PDF) don't qualify as existing posts; they only exist as content created directly in Campaign Manager, which is a dark post. A LinkedIn post that will get paid media is born in one of those four formats.",
    "social": "To boost on LinkedIn: single image, video, event or article/newsletter. Carousel and PDF, no.",
    "midia": "Sponsored Content with “browse existing content”. Carousel and document are Direct Sponsored Content.",
    "srcLabel": "LinkedIn: Sponsored Content", "more": ["LinkedIn: Posts you can boost"]
  },
  "linkedin-acesso": {
    "q": "Access to boost on LinkedIn",
    "a": "To sponsor a Page post through Campaign Manager, your user needs to be a super admin, content admin or Sponsored Content poster on the Page, and have access to the ad account.",
    "social": "",
    "midia": "Super admin, content admin or Sponsored Content poster on the Page, plus access to the ad account.",
    "srcLabel": "LinkedIn: Sponsored Content", "more": ["LinkedIn: Ads guide"]
  },
  "tiktok-video-spark": {
    "q": "Video already on the TikTok profile",
    "a": "Can be boosted via Spark Ads: the media team uses the profile post as an ad through Ads Manager, with the account linked or with an authorization code. What blocks it most is the sound: it has to be original or from the Commercial Music Library. General or trending music doesn't work in ads.",
    "social": "A video that will get paid media: original sound or Commercial Music Library.",
    "midia": "Spark Ads via linked account (no code) or authorized post (code). Check the sound first.",
    "srcLabel": "TikTok: Commercial Music Library", "more": ["TikTok: Spark Ads creation guide"]
  },
  "tiktok-foto": {
    "q": "Photo post on TikTok (photo mode or carousel)",
    "a": "Can't be boosted. TikTok's docs say Spark Ads only promotes video; an image carousel only runs with a custom identity, that is, as an ad created in the campaign. And even as a dark post it's no use for engagement: the accepted objectives are Traffic, Website Conversions, App Promotion and Lead Generation. If the client wants engagement or views, photo is out either way. To get paid media on TikTok, video.",
    "social": "On TikTok, a post that will get paid media is video. Photo stays organic.",
    "midia": "Spark Ads doesn't pull photos. Image carousel only as a dark post and only for Traffic, Conversions, App or Leads.",
    "srcLabel": "TikTok: Carousel Ads specifications", "more": ["TikTok: How to create a Carousel Ad", "TikTok: \"Spark Ads only promotes video\" (doc)"],
    "specs": {
      "title": "If it ever runs as a dark post (Carousel Ad), the official specs",
      "items": [
        "Accepted objectives: Traffic, Website Conversions, App Promotion, Lead Generation. Engagement and Video Views don't qualify",
        "2 to 35 images, JPG or PNG, each ideally up to 100 KB",
        "Resolution: 1200×628 (landscape), 640×640 (square) or 720×1280 (vertical)",
        "One copy, one CTA button and a single destination link for all images (the link is required, it's a click format)",
        "Optional music (TikTok library or own upload); sound must be cleared for commercial use",
        "TikTok's own tip: 3 or 7 to 9 images perform best"
      ]
    }
  },
  "tiktok-autorizar-spark": {
    "q": "Authorizing a post for Spark Ads",
    "a": "Two routes. TikTok account linked to Ads Manager (yours or the client's): the posts already show up as Spark Ads, no code needed. Post from a creator or an unlinked account: the owner opens the video in the app, taps the three dots, goes to Ad settings, turns on authorization and generates the code. In Ads Manager, the path is Tools, Creative Library, Spark Ads, Authorize TikTok post, paste the code. Authorization has an expiry (up to 365 days) and you can validate up to 20 codes at once.",
    "social": "If the media team asks for the code: video, three dots, Ad settings, turn on authorization, generate the code.",
    "midia": "Tools › Creative Library › Spark Ads › Authorize post. Up to 365 days, up to 20 codes per batch.",
    "srcLabel": "TikTok: Spark Ads creation guide", "more": ["TikTok: Spark Ads FAQ"]
  },
  "tiktok-musica-viral": {
    "q": "Viral music on a brand post",
    "a": "No. Business accounts and ads can only use the Commercial Music Library. Trending tracks in the general library are for personal use, and TikTok scans the audio on upload: on commercial content, the track may be muted or the video removed.",
    "social": "Business account and a post that will get paid media: Commercial Music Library.",
    "midia": "Sound outside the CML gets rejected or muted. Check before authorizing.",
    "srcLabel": "TikTok: Commercial Music Library", "more": ["TikTok Business: Help Center"]
  }
},
"html": [
  ("<title>Pode impulsionar? | Guia de Mídia Paga</title>", "<title>Can we boost it? | Paid Media Guide</title>"),
  ('content="Esse post, do jeito que está no perfil, pode receber mídia? Guia de impulsionamento em Meta, Google/YouTube, LinkedIn e TikTok, com fonte oficial em cada resposta."', 'content="Can this post, as it sits on the profile, get paid media? A boosting guide for Meta, Google/YouTube, LinkedIn and TikTok, with an official source on every answer."'),
  ('content="Pode impulsionar? Descubra em segundos."', 'content="Can we boost it? Find out in seconds."'),
  ('content="O que pode e o que não pode receber mídia em Meta, Google/YouTube, LinkedIn e TikTok. Resposta direta, o porquê e o link oficial."', 'content="What can and can\'t get paid media on Meta, Google/YouTube, LinkedIn and TikTok. A straight answer, the why and the official link."'),
  ('content="O que pode e o que não pode receber mídia em Meta, Google/YouTube, LinkedIn e TikTok, com fonte oficial."', 'content="What can and can\'t get paid media on Meta, Google/YouTube, LinkedIn and TikTok, with the official source."'),
  ("<span>Guia de mídia paga</span><span id=\"edicao\">Edição dez/2026</span>", "<span>Paid media guide</span><span id=\"edicao\">Dec 2026 edition</span>"),
  ('aria-label="Compartilhar o guia" title="Compartilhar"', 'aria-label="Share the guide" title="Share"'),
  ('aria-label="Mudar tema" title="Claro / escuro"', 'aria-label="Switch theme" title="Light / dark"'),
  ("<h1>Pode impulsionar? <em>Descubra em segundos.</em></h1>", "<h1>Can we boost it? <em>Find out in seconds.</em></h1>"),
  ("Esse post, do jeito que está no perfil, pode receber mídia? Vinte e sete perguntas que o time de social faz pro time de mídia, respondidas uma vez, com a fonte oficial ao lado.", "Can this post, as it sits on the profile, get paid media? Twenty-seven questions the social team asks the media team, answered once, with the official source next to each."),
  ("Escolha sua visão no índice (conteúdo ou mídia), filtre por plataforma ou busque pela dúvida. Cada pergunta tem um link próprio pra mandar no grupo.", "Pick your view in the index (content or media), filter by platform or search your question. Every question has its own link to drop in the group chat."),
  ('placeholder="Buscar dúvida" aria-label="Buscar dúvida"', 'placeholder="Search a question" aria-label="Search a question"'),
  ('aria-expanded="false">Índice e filtros</button>', 'aria-expanded="false">Index and filters</button>'),
  ("<h4>Sua visão</h4>", "<h4>Your view</h4>"),
  ('aria-label="Escolha sua visão"', 'aria-label="Pick your view"'),
  ("<b>Conteúdo / social</b><small>o que publicar</small>", "<b>Content / social</b><small>what to publish</small>"),
  ("<b>Mídia</b><small>como impulsionar</small>", "<b>Media</b><small>how to boost</small>"),
  ("<h4>Buscar</h4>", "<h4>Search</h4>"),
  ('placeholder="carrossel, música, crédito…" aria-label="Buscar dúvida"', 'placeholder="carousel, music, credit…" aria-label="Search a question"'),
  ('aria-label="Limpar busca"', 'aria-label="Clear search"'),
  ("<h4>Sumário</h4>", "<h4>Contents</h4>"),
  ('<a href="#antes">Antes de tudo</a>', '<a href="#antes">First things first</a>'),
  ('aria-pressed="true">Todas as perguntas <span', 'aria-pressed="true">All questions <span'),
  ('<a href="#boas">Boas práticas</a>', '<a href="#boas">Best practices</a>'),
  ('<a href="#pergunte">Tem dúvida? Pergunte</a>', '<a href="#pergunte">Got a question? Ask</a>'),
  ('<a href="#confianca">Por que dá pra confiar</a>', '<a href="#confianca">Why you can trust it</a>'),
  ('<a href="#historico">O que mudou</a>', '<a href="#historico">What changed</a>'),
  ('<div class="lbl">Tema</div>', '<div class="lbl">Topic</div>'),
  ('data-f="all" aria-pressed="true">todos</button>\n        <button type="button" data-f="Formato" aria-pressed="false">formato</button>\n        <button type="button" data-f="Música e áudio" aria-pressed="false">música e áudio</button>\n        <button type="button" data-f="Conteúdo e claims" aria-pressed="false">conteúdo e claims</button>\n        <button type="button" data-f="Setor regulado" aria-pressed="false">setor regulado</button>\n        <button type="button" data-f="Acesso e conta" aria-pressed="false">acesso e conta</button>',
   'data-f="all" aria-pressed="true">all</button>\n        <button type="button" data-f="Format" aria-pressed="false">format</button>\n        <button type="button" data-f="Music and audio" aria-pressed="false">music and audio</button>\n        <button type="button" data-f="Content and claims" aria-pressed="false">content and claims</button>\n        <button type="button" data-f="Regulated sector" aria-pressed="false">regulated sector</button>\n        <button type="button" data-f="Access and account" aria-pressed="false">access and account</button>'),
  ('<div class="lbl">Veredito</div>', '<div class="lbl">Verdict</div>'),
  ('data-f="all" aria-pressed="true">todos</button>\n        <button type="button" class="v-ok" data-f="ok" aria-pressed="false">pode</button>\n        <button type="button" class="v-no" data-f="no" aria-pressed="false">não pode</button>\n        <button type="button" class="v-dep" data-f="dep" aria-pressed="false">depende</button>',
   'data-f="all" aria-pressed="true">all</button>\n        <button type="button" class="v-ok" data-f="ok" aria-pressed="false">yes</button>\n        <button type="button" class="v-no" data-f="no" aria-pressed="false">no</button>\n        <button type="button" class="v-dep" data-f="dep" aria-pressed="false">depends</button>'),
  ('id="reset" type="button">limpar filtros</button>', 'id="reset" type="button">clear filters</button>'),
  ("<h2>Antes de tudo: o que é impulsionar aqui</h2>", "<h2>First things first: what “boosting” means here</h2>"),
  ("<p><b>Impulsionar</b> é colocar mídia num post que já está publicado no perfil. A mídia faz isso no Gerenciador de Anúncios, em “usar publicação existente”. O post continua o mesmo, com as curtidas e os comentários dele; só ganha verba.</p>", "<p><b>Boosting</b> is putting paid media behind a post that's already published on the profile. The media team does it in Ads Manager, under “use existing post”. The post stays the same, with its likes and comments; it just gets budget.</p>"),
  ("<p><b>Dark post</b> é outra coisa: um criativo que sobe direto no Gerenciador, sem existir no perfil. Este guia não é sobre dark post. Quando um post não passa no impulsionamento, a solução não é subir o criativo por fora. É publicar um post novo, do jeito certo.</p>", "<p>A <b>dark post</b> is something else: a creative uploaded straight into Ads Manager, never existing on the profile. This guide isn't about dark posts. When a post doesn't qualify for boosting, the fix isn't to upload the creative on the side. It's to publish a new post, the right way.</p>"),
  ('<h2 id="checkTitle">Checklist</h2>', '<h2 id="checkTitle">Checklist</h2>'),
  ("<h2>As perguntas</h2>", "<h2>The questions</h2>"),
  ('padding:5px 8px 4px">Pode</span>', 'padding:5px 8px 4px">Yes</span>'),
  ('padding:5px 8px 4px">Não pode</span>', 'padding:5px 8px 4px">No</span>'),
  ('padding:5px 8px 4px">Depende</span>', 'padding:5px 8px 4px">Depends</span>'),
  ("= impulsiona · não impulsiona ou é proibido · tem condição", "= can be boosted · can't be boosted or is banned · with conditions"),
  ('Nada com esses filtros.<button type="button" id="emptyReset">limpar</button> ou <a href="#pergunte">pergunte pra gente</a>', 'Nothing matches these filters.<button type="button" id="emptyReset">clear</button> or <a href="#pergunte">ask us</a>'),
  ("<h2>Boas práticas</h2>", "<h2>Best practices</h2>"),
  ("O que a gente aprendeu operando. Não é regra de plataforma; é o que evita retrabalho entre social e mídia.", "What we learned running accounts. Not platform rules; what avoids rework between social and media."),
  ("Tem uma prática que funciona na sua equipe e não está aqui? Manda pelo botão de correção no rodapé.", "Have a practice that works on your team and isn't here? Send it through the correction button in the footer."),
  ("<h2>Tem dúvida? Pergunte</h2>", "<h2>Got a question? Ask</h2>"),
  ("Não achou o seu caso aqui? Manda a pergunta. A gente confere na documentação oficial da plataforma e, se fizer sentido, ela entra no guia com a fonte ao lado. Se deixar seu e-mail, avisamos quando a resposta estiver no ar.", "Didn't find your case here? Send the question. We check the platform's official documentation and, if it makes sense, it joins the guide with the source next to it. If you leave your email, we'll let you know when the answer is live."),
  ('<label for="aPlat">Plataforma</label>', '<label for="aPlat">Platform</label>'),
  ("<option>Não sei / outra</option>", "<option>Not sure / other</option>"),
  ('<label for="aEmail">Seu e-mail (opcional)</label>', '<label for="aEmail">Your email (optional)</label>'),
  ('placeholder="pra avisar quando responder"', 'placeholder="so we can tell you when it\'s answered"'),
  ('<label for="aMsg">Sua pergunta</label>', '<label for="aMsg">Your question</label>'),
  ('placeholder="Ex.: post de evento no LinkedIn pode receber mídia?"', 'placeholder="E.g.: can an event post on LinkedIn get paid media?"'),
  ("Sem e-mail a pergunta vai do mesmo jeito; a resposta aparece aqui no guia.", "No email needed; the question still goes through and the answer shows up here in the guide."),
  ('<button class="send" type="submit">Enviar pergunta</button>', '<button class="send" type="submit">Send question</button>'),
  ("Recebemos. Vamos checar na fonte oficial e, se entrar no guia, aparece na seção de perguntas (e no e-mail, se você deixou).", "Got it. We'll check the official source and, if it joins the guide, it shows up in the questions section (and in your inbox, if you left an email)."),
  ("<h2>Por que dá pra confiar</h2>", "<h2>Why you can trust it</h2>"),
  ("<dt>Fonte em cada resposta</dt><dd>Nenhuma resposta é opinião. Toda pergunta linka a documentação da Meta, do Google, do LinkedIn ou do TikTok.</dd>", "<dt>A source on every answer</dt><dd>No answer is opinion. Every question links to Meta, Google, LinkedIn or TikTok documentation.</dd>"),
  ("<dt>Doc e prática, separados</dt><dd>Quando a resposta vem da experiência nas contas que a gente opera, e não da documentação, está escrito “experiência nas contas”.</dd>", "<dt>Docs and practice, kept apart</dt><dd>When an answer comes from experience on the accounts we run rather than from documentation, it says “hands-on experience”.</dd>"),
  ("<dt>Histórico aberto</dt><dd>Toda correção entra na lista abaixo, com data. O que mudou e por quê fica registrado.</dd>", "<dt>Open history</dt><dd>Every correction goes on the list below, dated. What changed and why stays on record.</dd>"),
  ("<dt>Achou erro? Avisa</dt><dd>Cada pergunta tem um link pra reportar. A correção entra no histórico.</dd>", "<dt>Found an error? Tell us</dt><dd>Every question has a link to report it. The correction goes into the history.</dd>"),
  ("<h2>O que mudou</h2>", "<h2>What changed</h2>"),
  ("Só mudanças de conteúdo: um veredito que virou, uma regra nova, uma fonte que mudou. Design e recursos do site ficam fora daqui.", "Content changes only: a verdict that flipped, a new rule, a source that changed. Site design and features stay out of here."),
  ("Essas regras mudam com frequência. Use este guia como primeira parada e, antes de rodar algo delicado (crédito, saúde, política), confira o link oficial da pergunta. Em caso de diferença, vale a plataforma. Um projeto da Pingado Mídia.", "These rules change often. Use this guide as a first stop and, before running anything sensitive (credit, health, politics), check the official link on the question. If they differ, the platform wins. A Pingado Mídia project."),
  ('rel="noopener">Mandar o guia no WhatsApp</a>', 'rel="noopener">Send the guide on WhatsApp</a>'),
  ('id="reportGeneral" type="button">Sugerir correção ou prática</button>', 'id="reportGeneral" type="button">Suggest a correction or practice</button>'),
  ('<h3 id="rTitle">Achou algo errado ou desatualizado?</h3>', '<h3 id="rTitle">Found something wrong or outdated?</h3>'),
  ("<p>Conta o que viu. Com link da doc, melhor. A correção entra no histórico do guia.</p>", "<p>Tell us what you saw. With a doc link, even better. The correction goes into the guide's history.</p>"),
  ("<p class=\"sr\"><label>Não preencha: <input name=\"bot-field\"></label></p>\n      <input type=\"hidden\" name=\"card\"", "<p class=\"sr\"><label>Leave empty: <input name=\"bot-field\"></label></p>\n      <input type=\"hidden\" name=\"card\""),
  ("<p class=\"sr\"><label>Não preencha: <input name=\"bot-field\"></label></p>\n        <div class=\"f2\">", "<p class=\"sr\"><label>Leave empty: <input name=\"bot-field\"></label></p>\n        <div class=\"f2\">"),
  ("<label>Sobre</label>", "<label>About</label>"),
  ('<label for="rMsg">O que está errado ou mudou</label>', '<label for="rMsg">What\'s wrong or changed</label>'),
  ('placeholder="Ex.: a Meta passou a aceitar X; vi aqui: link"', 'placeholder="E.g.: Meta now accepts X; saw it here: link"'),
  ('<label for="rContato">Seu nome ou e-mail (opcional)</label>', '<label for="rContato">Your name or email (optional)</label>'),
  ('placeholder="Pra avisar quando corrigir"', 'placeholder="So we can tell you when it\'s fixed"'),
  ('id="reportClose">cancelar</button>', 'id="reportClose">cancel</button>'),
  ('<button class="send" type="submit">Enviar</button>', '<button class="send" type="submit">Send</button>'),
  ("Recebido. Vou conferir e, se procede, entra no histórico.", "Received. I'll check it and, if it holds up, it goes into the history."),
  ('aria-label="Voltar ao topo"', 'aria-label="Back to top"'),
  ('<nav class="lang" aria-label="Idioma">', '<nav class="lang" aria-label="Language">'),
]
}
