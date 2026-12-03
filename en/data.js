// Guide database. Every question has an official source, a verification date and a source type (doc = platform documentation; pratica = hands-on experience on the accounts we run).
window.GUIA = {
  "META": {
    "version": "1.5.0",
    "updated": "2026-12-03",
    "site": "https://podeimpulsionar.pingadomidia.com.br/en",
    "formsKey": "9b616795-63bf-4e01-a66f-ca74bf3062c0",
    "lang": "en",
    "sw": "/sw.js",
    "root": "../"
  },
  "CHECK": {
    "social": {
      "title": "Before publishing a post that will get paid media",
      "items": [
        "Original sound or music cleared for commercial use. Trending tracks, no.",
        "Carousel of images only, up to 10 cards.",
        "A carousel that will get paid media needs a link related to the content, even for engagement.",
        "On LinkedIn, the carousel that can be boosted is a document (PDF). Several images in one post, no.",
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
  "CHANGELOG": [
    {
      "date": "2026-12-02",
      "text": "Guide launched: Meta, Google/YouTube, LinkedIn and TikTok, with two views (content and media) and official sources on every card."
    },
    {
      "date": "2026-12-02",
      "text": "Meta: mixed photo-and-video carousel and carousel with more than 10 cards marked as \"can't be boosted\", based on Meta's documentation."
    },
    {
      "date": "2026-12-02",
      "text": "LinkedIn: carousel and PDF removed from boosting; only single image, video, event and article/newsletter qualify as Page posts."
    },
    {
      "date": "2026-12-02",
      "text": "TikTok: photo post marked as \"can't be boosted in practice\" (hands-on experience on the accounts we run), even though the docs describe the Carousel Ad."
    },
    {
      "date": "2026-12-02",
      "text": "TikTok: photo confirmed as \"can't be boosted\" by the docs (Spark Ads only promotes video). Card gained the official Carousel Ad specs in case it ever runs as a dark post."
    },
    {
      "date": "2026-12-02",
      "text": "LinkedIn: document (PDF) changes to \"can be boosted, with an objective rule\", per the docs on posts available to sponsor; image carousel stays out."
    },
    {
      "date": "2026-12-02",
      "text": "New questions for LinkedIn (document, multiple images and reposts, link for traffic, a person's post), TikTok (caption after authorizing, private video and deletion), Google/YouTube (private video, Shorts, thumbnail and title) and Kwai (profile video, review)."
    },
    {
      "date": "2026-12-03",
      "text": "Twelve new questions: live on every channel (Facebook/Instagram, YouTube, LinkedIn, TikTok), politics, finance and before-and-after on Google, LinkedIn and TikTok, editing or deleting a boosted post on Meta."
    },
    {
      "date": "2026-12-03",
      "text": "Meta: Instagram Live changes to \"can be boosted\" (live video ads reached Instagram in 2026); rule to schedule the ad for the moment the live goes on screen, not the moment the content starts."
    },
    {
      "date": "2026-12-03",
      "text": "New questions about links: which formats need a destination URL on Meta, Google/YouTube and TikTok (the link goes in the ad, not the post; required only with a click objective)."
    },
    {
      "date": "2026-12-03",
      "text": "Meta: an existing carousel requires a destination URL under any objective, engagement included (hands-on experience); image, Reels and video only under site objectives."
    }
  ],
  "DATA": [
    {
      "id": "meta-carrossel-misto",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Carousel mixing photos and video",
      "a": "Can't be boosted. When Meta lists what it accepts as an existing post, carousel only appears in its image version. A carousel that mixes photo and video comes back from Ads Manager as ineligible, and there's no hidden button that fixes it. If the idea needs video, the video goes in its own post (or a Reel), and that's the post that gets the budget.",
      "social": "A carousel that will get paid media is images only. Video goes separately.",
      "midia": "Doesn't show up under “use existing post”. Goes back to social with the reason; no dark post in its place.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Use posts as ads",
      "more": [
        {
          "u": "https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/threads-ads/creation/use-posts-as-ads",
          "l": "Meta: Existing post media types"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-carrossel-mais-de-10",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Carousel with more than 10 cards",
      "a": "Can't be boosted. Instagram lets you publish up to 20 cards organically, but Meta's carousel ad runs from 2 to 10 cards. From card 11 on, the post is over the limit and doesn't qualify as an existing post. To boost, the carousel stops at 10.",
      "social": "More than 10 cards? Split into two posts and boost the first.",
      "midia": "Above 10 cards the post isn't eligible. Format limit: 2 to 10.",
      "src": "https://www.facebook.com/business/help/1114358518575630?locale=en_US",
      "srcLabel": "Meta Business: Carousel specs",
      "more": [
        {
          "u": "https://www.facebook.com/business/ads-guide/update/carousel/instagram-feed/link-clicks",
          "l": "Meta: Instagram feed carousel specs"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-imagem-ou-carrossel-fotos",
      "p": "Meta",
      "v": "ok",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Single image or photo-only carousel",
      "a": "Can be boosted. These are the two feed formats that cause the least trouble. The carousel goes in whole, with the cards in the same order as on the profile. What breaks it is always something else: copyrighted music, interactive sticker, filter.",
      "social": "Good-resolution image, text readable on a phone, and no trending music on the post.",
      "midia": "Select it under “use existing post”. The carousel comes with all its cards.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Use posts as ads",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards",
          "l": "Meta: Advertising Standards"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-musica-direito-autoral",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Music and audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post with trending or copyrighted music",
      "a": "Can't be boosted. The trending tracks in Instagram's library are cleared for personal use, not for ads. Meta scans the audio, finds the protected track and marks the post as ineligible. You can't swap the sound after publishing, so a post like that only works organically. To boost, the post has to be born with original audio, a royalty-free track or music licensed for advertising.",
      "social": "A post that will get paid media uses original audio or a cleared track. Trending music stays on posts that will only live organically.",
      "midia": "Comes back ineligible. Ask for a republish with cleared sound; don't recreate it as a dark post.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Use posts as ads",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards",
          "l": "Meta: Advertising Standards"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-reels",
      "p": "Meta",
      "v": "ok",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Reels",
      "a": "Can be boosted, as long as the Reel carries nothing third-party: copyrighted music, GIF, interactive sticker or camera filter. Tappable elements also break it. A Reel recorded clean goes through without trouble.",
      "social": "Reels to boost: no third-party filter, no GIF, no interactive sticker, cleared sound.",
      "midia": "If it comes back ineligible, it's one of those elements. Ask for the Reel republished without it.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Use posts as ads",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/240208966080581?locale=en_US",
          "l": "Meta Business: About boosted posts"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-stories",
      "p": "Meta",
      "v": "ok",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Stories",
      "a": "Can be boosted while it's live, and only if it's a single card. Multi-card Stories don't qualify. Instagram's own effects and stickers are fine; a third-party filter removes eligibility. Once it expires, it's over.",
      "social": "Story to boost: one card, native effects, and tell the media team before it expires.",
      "midia": "Under “use existing post” only active, single-card Stories appear.",
      "src": "https://help.instagram.com/2281642782069520?locale=en_US",
      "srcLabel": "Instagram: Boost a story",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
          "l": "Meta: Use posts as ads"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-gerenciador-nao-deixa",
      "p": "Meta",
      "v": "dep",
      "tags": [
        "Access and account"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Ads Manager won't let me use the post",
      "a": "It's almost always one of two reasons. The first is content: copyrighted music, filter, interactive element, mixed carousel, more than 10 cards, shared post, album, IGTV or a post published before the account became professional. In those cases the post can't be boosted and needs a new one, published the right way. The second is access: an account that isn't professional, an Instagram with no linked Page, a missing ad account or your user without the right role. If the account or asset is under a Meta restriction, it stays blocked until that's resolved.",
      "social": "If the media team sends the post back with the reason, it isn't nitpicking. Republish the right way.",
      "midia": "Check the reason on the selection screen. Content: send back to social. Access: check roles on the Page and on the ad account.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Use posts as ads",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/1049406878442523?locale=en_US",
          "l": "Meta Business: Troubleshooting boosting"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-filtro-figurinha",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post with a filter or an interactive sticker",
      "a": "Can't be boosted. A filter and any interactive or tappable element leave the post out. Since you can't remove them after publishing, the fix is to publish again without the feature.",
      "social": "Filters and interactive stickers only on posts that will stay organic.",
      "midia": "Ineligible. Ask for a republish without the feature.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Use posts as ads",
      "more": [
        {
          "u": "https://help.instagram.com/2281642782069520?locale=en_US",
          "l": "Instagram: Boost a story"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-credito-financeiro",
      "p": "Meta",
      "v": "dep",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post about credit or a financial product",
      "a": "Can be boosted, with rules. Credit and financial services fall under Meta's Special Ad Categories. That removes part of the targeting (restricted age, gender and ZIP code, for example), requires flagging the category on the campaign and limits the audience to 18+.",
      "social": "This topic has less targeting available. Align reach expectations with the media team first.",
      "midia": "Flag the Special Ad Category on the campaign. No restricted age, gender or ZIP; audience 18+.",
      "src": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
      "srcLabel": "Meta: Special Ad Categories",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards/restricted-goods-services/financial-services/",
          "l": "Meta: Financial services"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-dado-bancario",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Asking for bank or card details in the post",
      "a": "Not allowed, under any circumstances. An ad for a financial product can't ask for personal or financial data: account, card, routing number. Meta treats it as a privacy violation. Since the post caption becomes the ad copy, the rule applies to the caption too.",
      "social": "No “send us your ID/account” in the artwork or the caption. Point to the official channel.",
      "midia": "Rejected as a privacy violation. Review caption and destination.",
      "src": "https://transparency.meta.com/policies/ad-standards/restricted-goods-services/financial-services/",
      "srcLabel": "Meta: Financial services",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
          "l": "Meta: Special Ad Categories"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-politico-social",
      "p": "Meta",
      "v": "dep",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Social issues, elections or politics",
      "a": "Can be boosted after some paperwork. Meta requires prior authorization and the “paid for by” disclaimer. In Brazil the process involves a tax ID, proof of address and two-factor authentication. Until it's complete, the ad doesn't run.",
      "social": "Get authorized first. Don't promise a go-live date without checking with the media team.",
      "midia": "Complete the authorization for ads about social issues, elections or politics on the account and use the “paid for by” disclaimer.",
      "src": "https://transparency.meta.com/policies/ad-standards/SIEP-advertising/SIEP/",
      "srcLabel": "Meta: Social issues, elections or politics",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards",
          "l": "Meta: Advertising Standards"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-regra-20-texto",
      "p": "Meta",
      "v": "ok",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "The 20% text-on-image rule",
      "a": "Ended in 2020. Text on the artwork no longer gets rejected or throttled by rule. What still applies is common sense: artwork crammed with text disappears on a phone and tends to perform worse.",
      "social": "Text on the artwork is fine. Keep it readable on a phone and put the essentials in the caption.",
      "midia": "No block for text. Busy artwork tends to deliver worse, but it isn't a rule.",
      "src": "https://transparency.meta.com/policies/ad-standards",
      "srcLabel": "Meta: Advertising Standards",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-atributos-pessoais",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Lines like “are you overweight?”",
      "a": "Not allowed. Meta bans ads that assert or imply a trait of the viewer: age, health, religion, money, orientation. A sentence with “you” pointing at an attribute fails (“over 50?”, “tired of not losing weight?”). The caption is the ad copy, so the rule applies to the caption. The way around is to talk about the product, not the person: “reduces fine lines” instead of “get rid of your wrinkles”.",
      "social": "Avoid “you” pointing at a personal trait, in the artwork and the caption. Talk about the product.",
      "midia": "Classic rejection for personal attributes. The caption has to change before boosting.",
      "src": "https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/",
      "srcLabel": "Meta: Personal attributes",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-antes-e-depois",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Content and claims",
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Before-and-after photo (weight loss, aesthetics)",
      "a": "Not allowed. Meta blocks before and after and any image that creates negative self-perception (body on a scale, finger pinching fat) to sell diets, weight loss or aesthetic treatments. Transformations from cosmetic procedures are on the same list. What passes is the service happening and the result without a comparison.",
      "social": "No before and after, no scale, no pinching fat.",
      "midia": "Health and Wellness and Personal Health and Appearance policies. Audience 18+ for weight loss and aesthetics.",
      "src": "https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness",
      "srcLabel": "Meta: Health and wellness",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards/objectionable-content/personal-health-and-appearance",
          "l": "Meta: Personal health and appearance"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-promessa-resultado",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Promising results (“lose 5 kg in a month”)",
      "a": "Not allowed. Promising results in health, weight loss or making money (“lose 5% of your weight in a month”, “earn $1,000 a month”) is banned, and clickbait goes with it. Applies to the artwork and the caption. A disclaimer doesn't save an impossible promise.",
      "social": "No numbers, no deadlines. “Support to lose weight healthily” instead of “5 kg in 30 days”.",
      "midia": "Unrealistic Outcomes policy. A promise in the caption gets the boost rejected.",
      "src": "https://transparency.meta.com/policies/ad-standards/deceptive-content/unrealistic-outcomes",
      "srcLabel": "Meta: Unrealistic outcomes",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-marca-dagua",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Video with a TikTok watermark on Reels",
      "a": "Avoid it. Meta asks you not to publish video with another network's watermark or visibly recycled content. Organic reach drops and, when boosted, the system flags it as repeated. Export without the watermark before publishing.",
      "social": "Export without a watermark or record directly in the destination app.",
      "midia": "Video with another network's logo delivers worse and may get flagged. Ask for a clean republish.",
      "src": "https://creators.facebook.com/blog/combating-unoriginal-content",
      "srcLabel": "Meta: Unoriginal content",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-live",
      "p": "Meta",
      "v": "ok",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Instagram or Facebook Live",
      "a": "Can be boosted, and right now live is the format on the rise. Meta announced in 2026 that live video ads reached Instagram and expanded on Facebook, and the Help Center documents boosting a live during or after the broadcast, from Ads Manager, Live Producer or the Page. In Ads Manager the media team chooses between a current live and an upcoming live, and sets the ad's start and end. The detail that decides the outcome, learned on the accounts: the ad has to be scheduled to start at the moment the live goes on screen, not when the content starts. If there's a countdown, a waiting screen or a schedule running beforehand, that's already the live, and the ad runs from there. While live, it only delivers while the broadcast is on; a scheduled live can't be boosted before it starts; on Facebook, boosting live and scheduled videos requires a verified Page. Once it ends it's a regular video and boosts as one.",
      "social": "A live that will get paid media: give the media team the time the broadcast goes up (waiting screen or countdown included), not the time of the content. If it changes, say so beforehand.",
      "midia": "Ads Manager › current live or upcoming live; ad start = the time the live goes on air, even with a countdown. Facebook: verified Page. Schedule ahead so delivery isn't delayed.",
      "src": "https://www.facebook.com/business/help/326071075057677?locale=en_US",
      "srcLabel": "Meta Business: About live video ads",
      "more": [
        {
          "u": "https://business.meta.com/news/cannes-2026-discovery-into-purchase/",
          "l": "Meta: Live Video Ads on Instagram (Cannes 2026)"
        },
        {
          "u": "https://www.facebook.com/business/help/1575107409431290?locale=en_US",
          "l": "Meta Business: Why boost is unavailable"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "pratica"
    },
    {
      "id": "meta-editar-apagar",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Content and claims",
        "Access and account"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Editing or deleting a post that's being boosted",
      "a": "Editing, no. Once the boost has been reviewed and published, text, image and video are locked; what the media team can still change is audience, budget and duration. A mistake in the caption means a new post and a new boost. Deleting the post ends the ad with it, along with the comments and reach it gathered. That's how it works on the accounts we run and it's the warning Meta's own Help Center shows when boosting.",
      "social": "Review caption and artwork before asking for paid media. Once it's up, don't edit or delete without talking to the media team.",
      "midia": "A boosted post doesn't take creative edits. A fix is a new post. Agree with social that nobody deletes a post with budget running.",
      "src": "https://www.facebook.com/business/help/240208966080581?locale=en_US",
      "srcLabel": "Meta Business: About boosted posts",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
          "l": "Meta: Use posts as ads"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "pratica"
    },
    {
      "id": "meta-link-cta",
      "p": "Meta",
      "v": "dep",
      "tags": [
        "Format",
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Which formats need a link on Meta (carousel, image, Reels)",
      "a": "Depends on the format. Image, Reels and video: the post doesn't need a link; if the objective is traffic, sales or sign-ups, the media team adds the call-to-action button with the URL at the ad level, and the profile post stays the same. Carousel is the exception: on the accounts we run, Ads Manager won't let an existing carousel go up without a destination URL, whatever the objective, engagement included. Meta's carousel format is built around a link, and that applies to the organic post turned into an ad too. The link has to relate to the post's content (product, service or topic page), or the ad gets rejected or delivers poorly. One link for all cards; a different link per card only exists as a dark post.",
      "social": "A carousel that will get paid media: send the media team a link related to the content upfront, even if the ask is only engagement. Image and Reels don't need one.",
      "midia": "An existing carousel requires a destination URL under any objective; ask social for the link before building. Image, Reels and video: CTA with URL only under site objectives.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Use posts as ads",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/1049406878442523?locale=en_US",
          "l": "Meta Business: About carousel ads"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "pratica"
    },
    {
      "id": "google-proibido",
      "p": "Google",
      "v": "no",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "What Google won't let you advertise",
      "a": "There's a fixed list: counterfeit goods, dangerous products or services, content that enables dishonest behavior and inappropriate content. On top of that, prohibited practices, like trying to game the ad system. Repeat offenses can suspend the account.",
      "social": "If the content smells counterfeit, dangerous or deceptive, don't even produce it.",
      "midia": "Prohibited content gets rejected and, repeated, suspends the account.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=en",
      "srcLabel": "Google Ads: Policy overview",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=en",
          "l": "Google Ads: Copyrights"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-musica-youtube",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Music and audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Channel video with music that isn't yours",
      "a": "Only with the rights. To advertise with protected content, music included, you need to own it or have authorization, and Google also asks for certification to run with third-party content. Without that, it's rejected. A video that will become a YouTube ad uses its own soundtrack, a licensed library or a track licensed for advertising.",
      "social": "A video that will get paid media: own or licensed soundtrack.",
      "midia": "Rights or license plus certification. Keep the proof.",
      "src": "https://support.google.com/adspolicy/answer/2679940?hl=en",
      "srcLabel": "Google Ads: Video ad requirements",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=en",
          "l": "Google Ads: Copyrights"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-financeiro",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Financial services or credit on Google",
      "a": "Allowed, as restricted content. It has to follow local law and, in several countries, show mandatory disclosures or hold advertiser certification. Within that, it runs.",
      "social": "Leave room in the artwork for mandatory disclosures.",
      "midia": "Restricted: advertiser certification and disclaimers on the destination, by country.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=en",
      "srcLabel": "Google Ads: Policy overview",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-restritos",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Alcohol, gambling, medication, adult content",
      "a": "Restricted, not banned. Runs only under specific conditions: limited targeting, certification or clearance by region. Never unrestricted.",
      "social": "Sensitive topics have audience limits. Align first.",
      "midia": "Check targeting, certification and availability by country before promising delivery.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=en",
      "srcLabel": "Google Ads: Policy overview",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-marca-terceiro",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Another company's brand in the ad",
      "a": "Depends. Trademarks are a restricted topic on Google, with rules for when the term can appear in copy or as a keyword. Without the owner's authorization, rejection is almost certain.",
      "social": "No other brand's name or logo in the artwork.",
      "midia": "With the owner's authorization, request clearance. Without it, don't even try.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=en",
      "srcLabel": "Google Ads: Policy overview",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-video-privado",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Access and account",
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Does the video need to be public on YouTube to become an ad?",
      "a": "It has to be on YouTube, public or unlisted. A private video doesn't run. The difference: an unlisted video used as an ad doesn't show the channel's logo, name or information. A video that will get paid media on YouTube goes up on the channel first, and the media team uses the link.",
      "social": "Upload the video to the channel (public or unlisted) and send the link to the media team. Private won't do.",
      "midia": "YouTube video URL, public or unlisted. Unlisted runs without the channel identity.",
      "src": "https://support.google.com/google-ads/answer/6055025?hl=en",
      "srcLabel": "Google Ads: Skippable in-stream ads",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6227733?hl=en",
          "l": "Google Ads: In-feed video ads"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-shorts",
      "p": "Google",
      "v": "ok",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Channel Shorts as an ad",
      "a": "Can be boosted. Shorts qualify as ads as long as the video is on YouTube, public or unlisted. The docs recommend vertical video up to 60 seconds for the Shorts feed, and the ad runs with the channel's name and description. If only a horizontal version exists, Google can generate the vertical one.",
      "social": "A Short that will get paid media: vertical, short, on the channel as public or unlisted.",
      "midia": "Shorts go into video views, reach and Demand Gen campaigns. Vertical and up to 60 s.",
      "src": "https://support.google.com/google-ads/answer/16041697?hl=en",
      "srcLabel": "Google Ads: YouTube Shorts ads",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6227733?hl=en",
          "l": "Google Ads: In-feed video ads"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-capa-titulo",
      "p": "Google",
      "v": "ok",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Thumbnail and title of the video in the in-feed ad",
      "a": "Can be boosted, and the thumbnail matters. In the in-feed ad the media team picks from four thumbnails from the video itself; a custom thumbnail only if it's already in YouTube Studio. The ad headline is written by the media team and has to reflect the video's content.",
      "social": "Upload the custom thumbnail in YouTube Studio before asking for paid media. Otherwise the media team is stuck with the automatic ones.",
      "midia": "Thumbnail: four options from the video or the custom one from Studio. Headline and description are ad fields.",
      "src": "https://support.google.com/google-ads/answer/6227733?hl=en",
      "srcLabel": "Google Ads: In-feed video ads",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-live",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "A YouTube live as an ad",
      "a": "During the broadcast, only with Google. The video ad we create in Google Ads needs a public or unlisted YouTube video; a live stream as the creative only exists in the livestream Masthead, a reserved format that goes through Google's sales team, with policy pre-approval and allow-list access. Once the live ends, the recording stays on the channel as a regular video and then fits any video campaign.",
      "social": "For a live with paid media on YouTube, what you can promise is the replay. The broadcast itself only with a direct deal with Google.",
      "midia": "Livestream Masthead: reserved, through the account team, pre-approval. In self-serve, use the recorded video after the live.",
      "src": "https://support.google.com/displayvideo/answer/17197680?hl=en",
      "srcLabel": "Display & Video 360: Livestream Masthead",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6055025?hl=en",
          "l": "Google Ads: Skippable in-stream ads"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "google-politico",
      "p": "Google",
      "v": "no",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Political or electoral content on Google (Brazil)",
      "a": "Doesn't run. Since May 2024 Google prohibits political-electoral content ads in Brazil, following TSE Resolution 23.732/2024: elections, parties, federations and coalitions, elected offices, proposals and bills, voting and matters of the electoral process. In other countries there's verification and a “paid for by” disclosure; here the rule is a block.",
      "social": "A post about elections or parties won't get paid media on Google in Brazil. No point producing it for that.",
      "midia": "Political content policy, Brazil regional restriction. Guaranteed rejection; don't insist.",
      "src": "https://support.google.com/adspolicy/answer/14777186?hl=en",
      "srcLabel": "Google Ads: Political content policy update (Brazil)",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6014595?hl=en",
          "l": "Google Ads: Political content"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "google-promessa-atributos",
      "p": "Google",
      "v": "no",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Promised results and health on Google",
      "a": "Doesn't pass. Google's unreliable claims policy blocks promising an improbable result as if it were the expected one: unrealistic weight loss in a time frame or with little effort, cures for incurable conditions, guaranteed investment returns. And the personalized advertising policy forbids targeting that exploits someone's hardships or sensitive categories such as health. A post video or caption with that kind of line gets rejected.",
      "social": "No “lose X kg in Y days”, no cure, no guaranteed gain. Describe the service; don't promise the result.",
      "midia": "Misrepresentation / Unreliable claims. Personalized advertising: no audiences by health condition or personal hardship.",
      "src": "https://support.google.com/adspolicy/answer/15936857?hl=en",
      "srcLabel": "Google Ads: Unreliable claims",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/143465?hl=en",
          "l": "Google Ads: Personalized advertising"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "google-link-final",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Format",
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Does the video need a link to be advertised on YouTube?",
      "a": "In the video, no; in the ad, it depends on the objective. The link is an ad field in Google Ads (the final URL), filled in by the media team, not something that has to exist in the video description. In in-stream and Shorts formats the call-to-action button goes to the final URL; in in-feed, clicking the thumbnail opens the video page on YouTube. With a traffic, leads or sales objective the final URL is required; with reach and views, the ad runs without a site.",
      "social": "Upload the video as usual. If the media team asks for clicks to the site, send the URL; it goes in the ad, not the description.",
      "midia": "Final URL at the ad level. Required for traffic, leads and sales; optional for reach and views. In-feed: the click goes to the video.",
      "src": "https://support.google.com/google-ads/answer/6055025?hl=en",
      "srcLabel": "Google Ads: Skippable in-stream ads",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/17091270?hl=en",
          "l": "Google Ads: Video ads specs"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "linkedin-formatos",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Which Page posts can be boosted on LinkedIn",
      "a": "Single image, video, document (PDF), event, article and newsletter. LinkedIn's docs say most Page posts can be sponsored as a single image or video ad, and the ad format has to match the media in the post. What doesn't qualify: posts with multiple images and reposts. An image carousel only exists as an ad created directly in Campaign Manager, that is, a dark post. In practice, the “carousel” that can be boosted on LinkedIn is the document.",
      "social": "To boost on LinkedIn: single image, video, document (PDF), event or article/newsletter. Several images in one post and reposts, no.",
      "midia": "Sponsored Content with “browse existing content”, in the same format as the post. Image carousel is Direct Sponsored Content only.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=en",
      "srcLabel": "LinkedIn: Posts available to sponsor",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/39575?lang=en",
          "l": "LinkedIn: Sponsored Content"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-acesso",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Access and account"
      ],
      "aud": [
        "midia"
      ],
      "q": "Access to boost on LinkedIn",
      "a": "To sponsor a Page post through Campaign Manager, your user needs to be a super admin, content admin or Sponsored Content poster on the Page, and have access to the ad account.",
      "social": "",
      "midia": "Super admin, content admin or Sponsored Content poster on the Page, plus access to the ad account.",
      "src": "https://www.linkedin.com/help/linkedin/answer/39575?lang=en",
      "srcLabel": "LinkedIn: Sponsored Content",
      "more": [
        {
          "u": "https://business.linkedin.com/advertise/ads/ads-guide",
          "l": "LinkedIn: Ads guide"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-documento",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Document (PDF, LinkedIn's “carousel”)",
      "a": "Can be boosted, with an objective rule. A Page document post qualifies as a Document ad through “browse existing content”, but the docs require the brand awareness or engagement objective. With lead generation you can't use an organic post; then the document only runs as an ad created in Campaign Manager, with a form, which is a dark post. To boost the profile's PDF, ask for engagement or awareness.",
      "social": "A PDF that will get paid media goes up as a document on the Page post. It's the only way a carousel gets boosted on LinkedIn.",
      "midia": "Document ad with “browse existing content”, brand awareness or engagement objective. Lead gen doesn't accept organic posts.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=en",
      "srcLabel": "LinkedIn: Posts available to sponsor",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/a733950?lang=en",
          "l": "LinkedIn: Create Document ads"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-varias-imagens-repost",
      "p": "LinkedIn",
      "v": "no",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post with multiple images or a repost",
      "a": "Can't be boosted. LinkedIn's docs are blunt: you can't sponsor a post that is a repost or that contains multiple images. If the idea needs more than one image, the route that gets boosted is the document (PDF) or a video. And image plus video in the same post doesn't exist organically on LinkedIn.",
      "social": "More than one image in a LinkedIn post, only if it stays organic. To boost: one image, one video or one PDF.",
      "midia": "Multi-image and reposts don't show up under “browse existing content”. Send back to social with the reason.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=en",
      "srcLabel": "LinkedIn: Posts available to sponsor",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-link-site",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Which formats need a link on LinkedIn (post without a link and a traffic objective)",
      "a": "Depends on the objective. For website visits, website conversions or job applicants, the sponsored post needs a destination link. A post without a link only gets boosted with awareness or engagement. A post with a YouTube link qualifies as a single image ad.",
      "social": "If the media team will ask for clicks to the site, the post is born with the link in the copy.",
      "midia": "Website visits, website conversions and job applicants require a destination URL in the post. No link, stay on awareness or engagement.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=en",
      "srcLabel": "LinkedIn: Posts available to sponsor",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-post-de-pessoa",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Access and account",
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "A person's profile post (CEO, employee)",
      "a": "Can be boosted as a Thought Leader Ad, with authorization. The media team requests permission through Campaign Manager, the person approves, and the post runs with the brand awareness or engagement objective. The ad is the post as it is: no headline, no extra copy, no CTA button; a link in the text stays clickable. Only the author can edit it. A person's post with an article, newsletter, multiple images, poll or document doesn't qualify.",
      "social": "Going to ask for paid media on a post from your own profile? Make the text final before approving; after that only you can edit it.",
      "midia": "Thought Leader Ads: request approval in Campaign Manager, brand awareness or engagement objective, image or video format. No CTA and no extra copy.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=en",
      "srcLabel": "LinkedIn: Posts available to sponsor",
      "more": [
        {
          "u": "https://business.linkedin.com/advertise/ads/sponsored-content/thought-leader-ads/specs",
          "l": "LinkedIn: Thought Leader Ads specs"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-live",
      "p": "LinkedIn",
      "v": "ok",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "LinkedIn Live or a Page event",
      "a": "Can be boosted, before, during and after. LinkedIn's docs say the event can be boosted at all three moments, from the event page or Live Studio, and Campaign Manager uses the event ad with “browse existing content”. The creative changes on its own: image before, livestream during, replay after. Condition: whoever published the event post must be an organizer.",
      "social": "An event or live that will get paid media: create it as a LinkedIn Event (LinkedIn Live format) and post it from an organizer's profile.",
      "midia": "Event ad via “browse existing content”, post author = organizer. Run before for registrations and after for the replay.",
      "src": "https://www.linkedin.com/help/linkedin/answer/a8338312?lang=en",
      "srcLabel": "LinkedIn: Boost a LinkedIn Live event",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/a420316?lang=en",
          "l": "LinkedIn: Posts available to sponsor"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "linkedin-politico",
      "p": "LinkedIn",
      "v": "no",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Politics and elections on LinkedIn",
      "a": "Prohibited. LinkedIn's advertising policy bans political ads, including those advocating for or against a candidate, party or proposition. A post with that content stays organic.",
      "social": "Political or electoral topics don't get paid media on LinkedIn.",
      "midia": "Prohibited Content: Political. Guaranteed rejection.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Advertising Policies",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "linkedin-saude-antes-depois",
      "p": "LinkedIn",
      "v": "no",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Before-and-after and health promises on LinkedIn",
      "a": "Doesn't pass. LinkedIn's policy prohibits ads with unrealistic or misleading claims about health improvements, diet and weight loss included, and LinkedIn's health guidelines name before-and-after images among what's out. LinkedIn also reserves the right to restrict any health-related ad.",
      "social": "No before-and-after, no number of kilos, no cure. Even in a corporate post.",
      "midia": "Prohibited Content: Health Matters. Review artwork and copy before sponsoring.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Advertising Policies",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "linkedin-financeiro",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Credit and financial products on LinkedIn",
      "a": "Can be boosted, as a restricted category. LinkedIn's policy treats lending, mortgages, credit, investments and investment advising as restricted content, and prohibits schemes, pyramids and fraudulent “opportunities”. A financial product ad has to follow local law and may require authorization by country.",
      "social": "A credit post can get paid media; keep the copy free of promised returns and “guaranteed approval”.",
      "midia": "Restricted Content: Financial. Check authorization requirements in the country of delivery.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Advertising Policies",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-video-spark",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Format",
        "Music and audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Video already on the TikTok profile",
      "a": "Can be boosted via Spark Ads: the media team uses the profile post as an ad through Ads Manager, with the account linked or with an authorization code. What blocks it most is the sound: it has to be original or from the Commercial Music Library. General or trending music doesn't work in ads.",
      "social": "A video that will get paid media: original sound or Commercial Music Library.",
      "midia": "Spark Ads via linked account (no code) or authorized post (code). Check the sound first.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library?lang=en",
      "srcLabel": "TikTok: Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=en",
          "l": "TikTok: Spark Ads creation guide"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "tiktok-foto",
      "p": "TikTok",
      "v": "no",
      "tags": [
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Photo post on TikTok (photo mode or carousel)",
      "a": "Can't be boosted. TikTok's docs say Spark Ads only promotes video; an image carousel only runs with a custom identity, that is, as an ad created in the campaign. And even as a dark post it's no use for engagement: the accepted objectives are Traffic, Website Conversions, App Promotion and Lead Generation. If the client wants engagement or views, photo is out either way. To get paid media on TikTok, video.",
      "social": "On TikTok, a post that will get paid media is video. Photo stays organic.",
      "midia": "Spark Ads doesn't pull photos. Image carousel only as a dark post and only for Traffic, Conversions, App or Leads.",
      "src": "https://ads.tiktok.com/help/article/specifications-for-carousel-ads?lang=en",
      "srcLabel": "TikTok: Carousel Ads specifications",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/how-to-create-a-carousel-ad-in-tiktok-ads-manager?lang=en",
          "l": "TikTok: How to create a Carousel Ad"
        },
        {
          "u": "https://ads.tiktok.com/resources/help/article/how-to-set-up-an-automotive-ads-campaign?lang=en",
          "l": "TikTok: \"Spark Ads only promotes video\" (doc)"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc",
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
    {
      "id": "tiktok-autorizar-spark",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Access and account"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Authorizing a post for Spark Ads",
      "a": "Two routes. TikTok account linked to Ads Manager (yours or the client's): the posts already show up as Spark Ads, no code needed. Post from a creator or an unlinked account: the owner opens the video in the app, taps the three dots, goes to Ad settings, turns on authorization and generates the code. In Ads Manager, the path is Tools, Creative Library, Spark Ads, Authorize TikTok post, paste the code. Authorization has an expiry (up to 365 days) and you can validate up to 20 codes at once.",
      "social": "If the media team asks for the code: video, three dots, Ad settings, turn on authorization, generate the code.",
      "midia": "Tools › Creative Library › Spark Ads › Authorize post. Up to 365 days, up to 20 codes per batch.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=en",
      "srcLabel": "TikTok: Spark Ads creation guide",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-faq?lang=en",
          "l": "TikTok: Spark Ads FAQ"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "tiktok-musica-viral",
      "p": "TikTok",
      "v": "no",
      "tags": [
        "Music and audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Viral music on a brand post",
      "a": "No. Business accounts and ads can only use the Commercial Music Library. Trending tracks in the general library are for personal use, and TikTok scans the audio on upload: on commercial content, the track may be muted or the video removed.",
      "social": "Business account and a post that will get paid media: Commercial Music Library.",
      "midia": "Sound outside the CML gets rejected or muted. Check before authorizing.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library?lang=en",
      "srcLabel": "TikTok: Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help",
          "l": "TikTok Business: Help Center"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "tiktok-legenda-depois",
      "p": "TikTok",
      "v": "no",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Changing the caption after authorizing the Spark Ad",
      "a": "Can't be done. TikTok's docs warn: once the post is authorized as an ad, the caption can't be edited, and Ads Manager shows the post's name and text as they are. The caption has to be final before generating the code or selecting the post.",
      "social": "Review the caption before authorizing. After that, hands off.",
      "midia": "The Spark Ad copy is the post caption. If it has to change, it's a new post and a new authorization.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=en",
      "srcLabel": "TikTok: Spark Ads creation guide",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads?lang=en",
          "l": "TikTok: About Spark Ads"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "tiktok-privado-apagar",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Access and account",
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Private video, long video or deleting the video mid-campaign",
      "a": "Three rules from the docs. A private video becomes public when it enters a campaign, and the privacy setting can't change while the ad runs. A video for a Spark Ad is 10 minutes at most; beyond that, no restriction on ratio, resolution, minimum duration or size. And to delete the video from the account you first have to remove the Spark Ad authorization. A post banned by TikTok is rejected in Ads Manager too.",
      "social": "Don't delete or make private a video that's running as an ad. Tell the media team first.",
      "midia": "Video becomes public when it enters the campaign. Up to 10 minutes. For social to delete it, un-authorize first.",
      "src": "https://ads.tiktok.com/help/article/spark-ads?lang=en",
      "srcLabel": "TikTok: About Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=en",
          "l": "TikTok: Spark Ads creation guide"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "tiktok-live",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Format",
        "Access and account"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "A TikTok LIVE",
      "a": "Yes, by two routes in Ads Manager. Without a shop: the Community interaction objective includes “promote your livestream”, with the account linked. With TikTok Shop: LIVE Shopping Ads, which since July 2025 run only in a GMV Max campaign; they require the shop connected to the ad account, the identity of the account that will go live, an 18+ audience and the live starting within 48 hours of the planned time. No published video is needed: the “Real-time LIVE” option uses the broadcast itself. The Promote button inside the app we ignore.",
      "social": "A live that will get paid media: tell the media team in advance, linked account and a fixed time (48-hour window in the shop case).",
      "midia": "No Shop: Community interaction › promote livestream. With Shop: LIVE GMV Max, account identity, 18+, start within 48 h.",
      "src": "https://ads.tiktok.com/help/article/live-shopping-ads?lang=en",
      "srcLabel": "TikTok: LIVE Shopping Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/choose-right-objective?lang=en",
          "l": "TikTok: How to choose the right objective"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-politico",
      "p": "TikTok",
      "v": "no",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Politics and elections on TikTok",
      "a": "Prohibited. TikTok doesn't accept paid political advertising, and the rule also covers branded content: a creator paid to make political content falls under the ban.",
      "social": "Political or electoral topics don't get paid media on TikTok.",
      "midia": "Political advertising: prohibited in any paid format.",
      "src": "https://www.tiktok.com/legal/page/global/bc-policy/en",
      "srcLabel": "TikTok: Branded Content Policy",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-financeiro",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Regulated sector"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Credit and financial products on TikTok",
      "a": "Can be boosted, with requirements. TikTok's financial services policy, in its Brazil section, accepts the ad if the advertiser is licensed by local authorities, meets disclosure requirements (disclaimers) and restricts the audience to 18+. Get-rich-quick offers, pyramid schemes and too-good-to-be-true offers are out.",
      "social": "A credit post can get paid media; copy without “easy money”, with the mandatory information.",
      "midia": "Financial Services, Brazil: license, disclaimers, 18+. Keep proof of the license for review.",
      "src": "https://ads.tiktok.com/help/article/tiktok-ads-policy-financial-services?lang=en",
      "srcLabel": "TikTok: Financial Services policy",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-antes-depois",
      "p": "TikTok",
      "v": "no",
      "tags": [
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Before-and-after, body and weight loss on TikTok",
      "a": "Doesn't pass. TikTok's weight management and body image policy prohibits ads and landing pages that shame bodies, suggest an ideal body type or promise a better life from a change in weight or appearance. Weight loss products, where allowed, run with age restriction and licensing; weight loss surgery only with clearance from the sales representative. A before-and-after video gets rejected.",
      "social": "On TikTok, no before-and-after, scales or “ideal body”. Weight loss products, don't even publish with paid media in mind.",
      "midia": "Weight Management and Body Image: rejection for body image; restricted products, 18+, license.",
      "src": "https://ads.tiktok.com/help/article/tiktok-ads-policy-weight-management?lang=en",
      "srcLabel": "TikTok: Weight Management and Body Image",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-link-destino",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Format",
        "Content and claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Which formats need a link on TikTok",
      "a": "Spark Ads: the link goes in the ad, not the video. When creating the Spark Ad, the media team sets the destination (page, app or form) after picking the post; with a traffic, conversion, app or leads objective that destination is required, and the button shows over the video. With community interaction or views, the Spark Ad runs without a link, pointing to the profile or the video itself. An image carousel (Carousel Ad) is a different story: it only exists as a dark post, requires one destination link for all images and only takes click objectives.",
      "social": "On TikTok, no link needed in the video or the caption. If the objective is clicks, send the URL for the media team to put in the ad.",
      "midia": "Spark Ad: destination set in the Ad details step; required for Traffic, Conversions, App and Lead Gen. Carousel Ad: single link required.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=en",
      "srcLabel": "TikTok: Spark Ads creation guide",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/specifications-for-carousel-ads?lang=en",
          "l": "TikTok: Carousel Ads specifications"
        }
      ],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "kwai-video-perfil",
      "p": "Kwai",
      "v": "dep",
      "tags": [
        "Format",
        "Access and account"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Can a profile video on Kwai get paid media?",
      "a": "Public video only, one per order. Kwai's only public documentation on putting paid media behind a profile post is the in-app Boost (Booster): creator or business account, sign-up and review, a public video chosen in the Boost center, one video per order, with views, followers or website visits as objectives. Kwai for Business (the ads manager) has no public docs on using an existing post; access is through the sales team. Photos appear nowhere.",
      "social": "On Kwai, a post that will get paid media is a public video. Photos stay organic.",
      "midia": "Only the in-app Boost is documented. Through Kwai for Business, confirm with support before promising.",
      "src": "https://www.kwai.com/pt-BR/support/booster/o-que-e-o-impulsionamento-de-ads",
      "srcLabel": "Kwai: What is boosting",
      "more": [
        {
          "u": "https://www.kwai.com/pt-BR/support/booster/why-isnt-there-this-function",
          "l": "Kwai: Why don't I have this feature"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "kwai-revisao",
      "p": "Kwai",
      "v": "no",
      "tags": [
        "Content and claims",
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Why Kwai rejects the video in review",
      "a": "Kwai's docs list what the video needs to pass: be public and already approved, follow community standards, be original with no watermark from another platform, contain no illegal content or regulated products. And one detail that catches brands: it can't have a marketing or advertising character. A video that looks like a commercial fails review.",
      "social": "A video that looks like an ad, has a TikTok watermark or shows a regulated product won't pass. Native, original, public content.",
      "midia": "Rejected in review: check watermark, originality and commercial tone before trying again.",
      "src": "https://www.kwai.com/pt-BR/support/booster/por-que-a-revisao-do-trabalho-falhou",
      "srcLabel": "Kwai: Why the review failed",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    }
  ],
  "BOAS": [
    {
      "grupo": "Before publishing",
      "itens": [
        {
          "t": "The week's list",
          "d": "Agree with the media team which posts will get budget before producing. Avoids redoing a post over music or format."
        },
        {
          "t": "A folder of cleared tracks",
          "d": "One folder with only original or licensed audio. Posts that will get paid media use tracks from there."
        },
        {
          "t": "Keep the original files",
          "d": "Loose photos and videos, full resolution. If the post has to be republished, you don't start from scratch."
        }
      ]
    },
    {
      "grupo": "In the creative",
      "itens": [
        {
          "t": "The first image stands on its own",
          "d": "In a carousel, it's what shows in the feed and in the ad. Message and brand on the first card."
        },
        {
          "t": "Test on a phone",
          "d": "Text readable at 360 px wide. If you need to zoom, it's too small."
        },
        {
          "t": "Safe zone on Reels and Stories",
          "d": "Bottom and right edge free of text; that's where the caption, button and icons go."
        }
      ]
    },
    {
      "grupo": "In the caption",
      "itens": [
        {
          "t": "The first line is the ad",
          "d": "It's what shows before “more”. A clear benefit, no question about the person."
        },
        {
          "t": "An explicit call to action",
          "d": "Say what to do: “learn more”, “talk to us”. A link in an Instagram caption isn't clickable; the ad button is."
        }
      ]
    },
    {
      "grupo": "After it's live",
      "itens": [
        {
          "t": "Don't touch a post that's running",
          "d": "Agree with the media team before editing or archiving. Touching the post touches the ad."
        },
        {
          "t": "Ad comments land on the post",
          "d": "Social answers them. Decide who moderates and how fast."
        },
        {
          "t": "Flag offer deadlines",
          "d": "A post with a date or a promo has to be paused when it ends. The media team won't know on its own."
        }
      ]
    }
  ],
  "UI": {
    "stamp": {
      "ok": "Yes",
      "no": "No",
      "dep": "Depends"
    },
    "viewSocial": "View: content / social",
    "viewMidia": "View: paid media",
    "best": "★ Best match for your search",
    "social": "Social",
    "midia": "Media",
    "verified": "verified",
    "fonteDoc": "official doc",
    "fontePratica": "hands-on experience",
    "fonte": "source:",
    "copyLink": "copy link",
    "wa": "send on WhatsApp",
    "copyAns": "copy answer",
    "report": "found an error?",
    "one": "question",
    "many": "questions",
    "of": "of",
    "search": "search:",
    "officialSrc": "Official source:",
    "linkCopied": "link copied",
    "ansCopied": "answer copied",
    "general": "General",
    "generalLabel": "General suggestion (correction or best practice)",
    "sending": "Sending…",
    "sendFail": "couldn't send right now, try again",
    "send": "Send",
    "sendQ": "Send question",
    "qSent": "question sent",
    "version": "version",
    "updated": "updated on",
    "shareTitle": "Can we boost it?",
    "shareText": "Can we boost it? What can and can't get paid media on Meta, Google/YouTube, LinkedIn and TikTok, with the official source:",
    "siteCopied": "guide link copied",
    "idxOpen": "Index and filters",
    "idxClose": "Close index",
    "dateFmt": "mdy"
  }
};
