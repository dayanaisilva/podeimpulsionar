// Base de données du guide. Chaque question a une source officielle, une date de vérification et un type de source (doc = documentation de la plateforme ; pratica = expérience sur les comptes que nous gérons).
window.GUIA = {
  "META": {
    "version": "1.3.0",
    "updated": "2026-12-02",
    "site": "https://podeimpulsionar.pingadomidia.com.br/fr",
    "formsKey": "9b616795-63bf-4e01-a66f-ca74bf3062c0",
    "lang": "fr",
    "sw": "/sw.js"
  },
  "CHECK": {
    "social": {
      "title": "Avant de publier un post qui recevra du média payant",
      "items": [
        "Son original ou libéré pour un usage commercial. Musique tendance, non.",
        "Carrousel d'images uniquement, 10 cartes au plus.",
        "Sur LinkedIn, le carrousel sponsorisable est un document (PDF). Plusieurs images dans un même post, non.",
        "Pas de filtre tiers, de GIF ni de sticker interactif.",
        "Pas de filigrane d'un autre réseau.",
        "Sur TikTok, seule la vidéo reçoit du média payant.",
        "Légende sans « vous » qui pointe une caractéristique de la personne, sans avant/après, sans chiffre promis.",
        "Prévenez l'équipe média avant de publier, pour qu'elle vérifie que ça passe."
      ],
      "note": "Un post qui ne passe pas ne devient pas un dark post. Il est republié correctement."
    },
    "midia": {
      "title": "Avant de sponsoriser",
      "items": [
        "Uniquement « utiliser une publication existante ». Ce qui est inéligible revient au social avec le motif.",
        "Carrousel mixte ou de plus de 10 cartes, musique protégée, filtre, sticker : inéligible.",
        "Catégorie spéciale cochée pour crédit, finance, emploi, logement et politique.",
        "Le bon rôle sur la Page et sur le compte publicitaire.",
        "Spark Ads : vidéo uniquement ; compte lié ou code, avec échéance.",
        "La légende du post est le texte de l'annonce."
      ],
      "note": "En cas de doute, le lien officiel de la question. C'est la plateforme qui tranche."
    }
  },
  "CHANGELOG": [
    {
      "date": "2026-12-02",
      "text": "Lancement du guide : Meta, Google/YouTube, LinkedIn et TikTok, avec deux vues (contenu et média) et des sources officielles sur chaque carte."
    },
    {
      "date": "2026-12-02",
      "text": "Meta : carrousel mêlant photo et vidéo et carrousel de plus de 10 cartes marqués « ne se sponsorise pas », d'après la documentation de Meta."
    },
    {
      "date": "2026-12-02",
      "text": "LinkedIn : carrousel et PDF sortent du sponsoring ; seuls image unique, vidéo, événement et article/newsletter entrent comme post de Page."
    },
    {
      "date": "2026-12-02",
      "text": "TikTok : post photo marqué « ne se sponsorise pas en pratique » (expérience sur les comptes gérés), bien que la doc décrive le Carousel Ad."
    },
    {
      "date": "2026-12-02",
      "text": "TikTok : photo confirmée « ne se sponsorise pas » par la doc (Spark Ads ne promeut que la vidéo). La carte reçoit les specs officielles du Carousel Ad au cas où il passerait un jour en dark post."
    },
    {
      "date": "2026-12-02",
      "text": "LinkedIn : le document (PDF) passe à « se sponsorise, avec une règle d'objectif », d'après la doc des posts disponibles au sponsoring ; le carrousel d'images reste exclu."
    },
    {
      "date": "2026-12-02",
      "text": "Nouvelles questions LinkedIn (document, plusieurs images et repost, lien pour le trafic, post d'une personne), TikTok (légende après autorisation, vidéo privée et suppression), Google/YouTube (vidéo privée, Shorts, miniature et titre) et Kwai (vidéo du profil, modération)."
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
      "q": "Carrousel mêlant photos et vidéo",
      "a": "Ne se sponsorise pas. Quand Meta liste ce qu'elle accepte comme publication existante, le carrousel n'y figure qu'en version images. Un carrousel qui mélange photo et vidéo revient du Gestionnaire de publicités comme inéligible, et aucun bouton caché ne règle ça. Si l'idée a besoin de vidéo, la vidéo part dans un post à elle (ou un Reel), et c'est ce post qui reçoit le budget.",
      "social": "Un carrousel qui recevra du média payant est uniquement en images. La vidéo part à part.",
      "midia": "N'apparaît pas dans « utiliser une publication existante ». Retour au social avec le motif ; pas de dark post à la place.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta : Utiliser des posts comme publicités",
      "more": [
        {
          "u": "https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/threads-ads/creation/use-posts-as-ads",
          "l": "Meta : Types de médias d'un post existant"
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
      "q": "Carrousel de plus de 10 cartes",
      "a": "Ne se sponsorise pas. Instagram laisse publier jusqu'à 20 cartes en organique, mais la publicité carrousel de Meta va de 2 à 10 cartes. À partir de la 11e, le post dépasse la limite et n'entre pas comme publication existante. Pour sponsoriser, le carrousel s'arrête à 10.",
      "social": "Plus de 10 cartes ? Coupez en deux posts et sponsorisez le premier.",
      "midia": "Au-delà de 10 cartes, le post n'est pas éligible. Limite du format : 2 à 10.",
      "src": "https://www.facebook.com/business/help/1114358518575630",
      "srcLabel": "Meta Business : Spécifications du carrousel",
      "more": [
        {
          "u": "https://www.facebook.com/business/ads-guide/update/carousel/instagram-feed/link-clicks",
          "l": "Meta : Specs du carrousel dans le fil Instagram"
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
      "q": "Image unique ou carrousel de photos uniquement",
      "a": "Se sponsorise. Ce sont les deux formats de fil qui posent le moins de problèmes. Le carrousel entre en entier, avec les cartes dans l'ordre du profil. Ce qui bloque, c'est toujours autre chose : musique protégée, sticker interactif, filtre.",
      "social": "Image en bonne résolution, texte lisible sur téléphone, et pas de musique tendance sur la publication.",
      "midia": "À sélectionner dans « utiliser une publication existante ». Le carrousel arrive avec toutes ses cartes.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta : Utiliser des posts comme publicités",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards",
          "l": "Meta : Standards publicitaires"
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
        "Musique et audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post avec une musique tendance ou protégée",
      "a": "Ne se sponsorise pas. Les titres tendance de la bibliothèque Instagram sont libérés pour un usage personnel, pas pour la publicité. Meta analyse l'audio, repère le titre protégé et marque le post inéligible. On ne peut pas changer le son après publication, donc un tel post ne sert qu'en organique. Pour sponsoriser, le post doit naître avec un audio original, un titre libre de droits ou une musique sous licence publicitaire.",
      "social": "Un post qui recevra du média payant utilise un audio original ou un titre libéré. La musique tendance reste aux posts qui resteront en organique.",
      "midia": "Arrive inéligible. Demandez une republication avec un son libéré ; ne le recréez pas en dark post.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta : Utiliser des posts comme publicités",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards",
          "l": "Meta : Standards publicitaires"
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
      "a": "Se sponsorise, à condition que le Reel n'embarque rien de tiers : musique sous copyright, GIF, sticker interactif ou filtre caméra. Un élément cliquable bloque aussi. Un Reel tourné « propre » passe sans problème.",
      "social": "Reel à sponsoriser : pas de filtre tiers, pas de GIF, pas de sticker interactif, son libéré.",
      "midia": "S'il arrive inéligible, c'est l'un de ces éléments. Demandez le Reel republié sans.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta : Utiliser des posts comme publicités",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/240208966080581",
          "l": "Meta Business : À propos des posts boostés"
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
      "a": "Se sponsorise tant qu'elle est en ligne, et seulement si elle tient en une carte. Les Stories à plusieurs cartes n'entrent pas. Les effets et stickers d'Instagram passent ; un filtre tiers retire l'éligibilité. Expirée, c'est fini.",
      "social": "Story à sponsoriser : une carte, effets natifs, et prévenez l'équipe média avant qu'elle expire.",
      "midia": "Dans « utiliser une publication existante » n'apparaissent que les Stories actives à une carte.",
      "src": "https://help.instagram.com/2281642782069520/",
      "srcLabel": "Instagram : Booster une story",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
          "l": "Meta : Utiliser des posts comme publicités"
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
        "Accès et compte"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Le Gestionnaire refuse d'utiliser le post",
      "a": "C'est presque toujours l'une de deux raisons. La première, le contenu : musique protégée, filtre, élément interactif, carrousel mixte, plus de 10 cartes, post partagé, album, IGTV ou post publié avant que le compte devienne professionnel. Dans ces cas, le post ne se sponsorise pas et il en faut un nouveau, publié correctement. La seconde, l'accès : compte non professionnel, Instagram sans Page liée, compte publicitaire manquant ou votre utilisateur sans le bon rôle. Si le compte ou l'actif est sous restriction Meta, ça bloque jusqu'à résolution.",
      "social": "Si l'équipe média renvoie le post avec le motif, ce n'est pas du chipotage. Republiez correctement.",
      "midia": "Regardez le motif sur l'écran de sélection. Contenu : retour au social. Accès : vérifiez les rôles sur la Page et le compte publicitaire.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta : Utiliser des posts comme publicités",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/1049406878442523",
          "l": "Meta Business : Problèmes de boost"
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
      "q": "Post avec un filtre ou un sticker interactif",
      "a": "Ne se sponsorise pas. Un filtre et tout élément interactif ou cliquable excluent le post. Comme on ne peut pas les retirer après publication, la solution est de republier sans la fonctionnalité.",
      "social": "Filtre et sticker interactif uniquement sur un post qui restera en organique.",
      "midia": "Inéligible. Demandez une republication sans la fonctionnalité.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta : Utiliser des posts comme publicités",
      "more": [
        {
          "u": "https://help.instagram.com/2281642782069520/",
          "l": "Instagram : Booster une story"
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
        "Secteur réglementé"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post sur un crédit ou un produit financier",
      "a": "Se sponsorise, avec des règles. Crédit et services financiers relèvent des Catégories publicitaires spéciales de Meta. Ça retire une partie du ciblage (âge restreint, genre et code postal, par exemple), oblige à cocher la catégorie sur la campagne et limite l'audience aux 18 ans et plus.",
      "social": "Ce sujet offre moins de ciblage. Calez l'attente de portée avec l'équipe média avant.",
      "midia": "Cochez la Catégorie spéciale sur la campagne. Pas d'âge restreint, de genre ni de code postal ; audience 18+.",
      "src": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
      "srcLabel": "Meta : Catégories publicitaires spéciales",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards/restricted-goods-services/financial-services/",
          "l": "Meta : Services financiers"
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
        "Secteur réglementé"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Demander des données bancaires ou de carte dans le post",
      "a": "Interdit, dans tous les cas. Une publicité pour un produit financier ne peut pas demander de données personnelles ou financières : compte, carte, numéro de routage. Meta traite ça comme une violation de la vie privée. Comme la légende du post devient le texte de l'annonce, la règle vaut aussi pour la légende.",
      "social": "Pas de « envoyez votre numéro/compte » dans le visuel ni la légende. Renvoyez vers le canal officiel.",
      "midia": "Refusé pour violation de la vie privée. Revoyez légende et destination.",
      "src": "https://transparency.meta.com/policies/ad-standards/restricted-goods-services/financial-services/",
      "srcLabel": "Meta : Services financiers",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
          "l": "Meta : Catégories publicitaires spéciales"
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
        "Secteur réglementé"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Enjeux sociaux, élections ou politique",
      "a": "Se sponsorise après des formalités. Meta exige une autorisation préalable et la mention « payé par ». Au Brésil, la procédure passe par un identifiant fiscal, un justificatif de domicile et une vérification en deux étapes. Tant que ce n'est pas terminé, l'annonce ne tourne pas.",
      "social": "Autorisation d'abord. Ne promettez pas de date de diffusion sans vérifier avec l'équipe média.",
      "midia": "Terminez l'autorisation pour les publicités sur les enjeux sociaux, les élections ou la politique sur le compte et utilisez la mention « payé par ».",
      "src": "https://transparency.meta.com/policies/ad-standards/SIEP-advertising/SIEP/",
      "srcLabel": "Meta : Enjeux sociaux, élections ou politique",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards",
          "l": "Meta : Standards publicitaires"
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
        "Contenu et promesses"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "La règle des 20 % de texte sur l'image",
      "a": "Terminée en 2020. Le texte sur le visuel n'est plus refusé ni bridé par règle. Ce qui reste, c'est le bon sens : un visuel saturé de texte disparaît sur téléphone et performe souvent moins.",
      "social": "Du texte sur le visuel, c'est possible. Gardez-le lisible sur téléphone et mettez l'essentiel dans la légende.",
      "midia": "Pas de blocage pour le texte. Un visuel chargé tend à moins bien diffuser, mais ce n'est pas une règle.",
      "src": "https://transparency.meta.com/policies/ad-standards",
      "srcLabel": "Meta : Standards publicitaires",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-atributos-pessoais",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Contenu et promesses"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Des phrases comme « vous êtes en surpoids ? »",
      "a": "Interdit. Meta proscrit les publicités qui affirment ou laissent entendre une caractéristique de la personne qui regarde : âge, santé, religion, argent, orientation. Une phrase avec « vous » qui pointe un attribut tombe (« plus de 50 ans ? », « fatiguée de ne pas maigrir ? »). La légende est le texte de l'annonce, donc la règle s'applique à la légende. La solution : parler du produit, pas de la personne : « réduit les ridules » plutôt que « finissez-en avec vos rides ».",
      "social": "Évitez le « vous » qui pointe une caractéristique de la personne, dans le visuel et la légende. Parlez du produit.",
      "midia": "Refus classique pour attributs personnels. La légende doit changer avant de sponsoriser.",
      "src": "https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/",
      "srcLabel": "Meta : Attributs personnels",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-antes-e-depois",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Contenu et promesses",
        "Secteur réglementé"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Photo avant/après (perte de poids, esthétique)",
      "a": "Interdit. Meta bloque l'avant/après et toute image qui crée une perception négative de soi (corps sur la balance, doigt qui pince la graisse) pour vendre un régime, une perte de poids ou de l'esthétique. La transformation après une intervention esthétique est sur la même liste. Ce qui passe : le service en train d'être rendu et le résultat sans comparaison.",
      "social": "Pas d'avant/après, pas de balance, pas de graisse pincée.",
      "midia": "Politiques Santé et bien-être et Santé et apparence personnelle. Audience 18+ pour la perte de poids et l'esthétique.",
      "src": "https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness",
      "srcLabel": "Meta : Santé et bien-être",
      "more": [
        {
          "u": "https://transparency.meta.com/policies/ad-standards/objectionable-content/personal-health-and-appearance",
          "l": "Meta : Santé et apparence personnelle"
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
        "Contenu et promesses"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Promettre un résultat (« perdez 5 kg en un mois »)",
      "a": "Interdit. Promettre un résultat en santé, en perte de poids ou en gain d'argent (« perdez 5 % de votre poids en un mois », « gagnez 1 000 par mois ») est proscrit, et le clickbait avec. Ça vaut pour le visuel et la légende. Un avertissement ne sauve pas une promesse impossible.",
      "social": "Pas de chiffre ni de délai. « Un accompagnement pour maigrir sainement » plutôt que « 5 kg en 30 jours ».",
      "midia": "Politique des Résultats irréalistes. Une promesse dans la légende fait refuser le sponsoring.",
      "src": "https://transparency.meta.com/policies/ad-standards/deceptive-content/unrealistic-outcomes",
      "srcLabel": "Meta : Résultats irréalistes",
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
      "q": "Vidéo avec le filigrane TikTok dans un Reel",
      "a": "À éviter. Meta demande de ne pas publier de vidéo avec le filigrane d'un autre réseau ni de contenu visiblement recyclé. La portée organique baisse et, en sponsoring, le système le signale comme répété. Exportez sans filigrane avant de publier.",
      "social": "Exportez sans filigrane ou filmez directement dans l'appli de destination.",
      "midia": "Une vidéo avec le logo d'un autre réseau diffuse moins bien et peut être signalée. Demandez une republication propre.",
      "src": "https://creators.facebook.com/blog/combating-unoriginal-content",
      "srcLabel": "Meta : Contenu non original",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-proibido",
      "p": "Google",
      "v": "no",
      "tags": [
        "Contenu et promesses"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Ce que Google n'autorise pas en publicité",
      "a": "Il y a une liste fermée : contrefaçons, produits ou services dangereux, contenu qui facilite la malhonnêteté et contenu inapproprié. S'y ajoutent les pratiques interdites, comme tenter de tromper le système publicitaire. La récidive peut suspendre le compte.",
      "social": "Si le contenu sent la contrefaçon, le danger ou la tromperie, ne le produisez même pas.",
      "midia": "Le contenu interdit est refusé et, répété, suspend le compte.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=fr",
      "srcLabel": "Google Ads : Présentation des règles",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=fr",
          "l": "Google Ads : Droits d'auteur"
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
        "Musique et audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Vidéo de la chaîne avec une musique qui n'est pas la vôtre",
      "a": "Seulement avec les droits. Pour faire de la publicité avec un contenu protégé, musique comprise, il faut en être propriétaire ou avoir une autorisation, et Google demande en plus une certification pour diffuser du contenu tiers. Sans ça, refus. Une vidéo qui deviendra une annonce YouTube utilise une bande-son originale, une bibliothèque sous licence ou un titre sous licence publicitaire.",
      "social": "Vidéo qui recevra du média payant : bande-son originale ou sous licence.",
      "midia": "Droits ou licence plus certification. Gardez la preuve.",
      "src": "https://support.google.com/adspolicy/answer/2679940?hl=fr",
      "srcLabel": "Google Ads : Conditions des annonces vidéo",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=fr",
          "l": "Google Ads : Droits d'auteur"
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
        "Secteur réglementé"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Services financiers ou crédit sur Google",
      "a": "Autorisé, comme contenu restreint. Il faut respecter la loi locale et, dans plusieurs pays, afficher des mentions obligatoires ou détenir une certification d'annonceur. Dans ce cadre, ça tourne.",
      "social": "Laissez de la place dans le visuel pour les mentions obligatoires.",
      "midia": "Restreint : certification de l'annonceur et mentions sur la destination, selon le pays.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=fr",
      "srcLabel": "Google Ads : Présentation des règles",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-restritos",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Secteur réglementé"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Alcool, paris, médicaments, contenu adulte",
      "a": "Restreint, pas interdit. Ça ne tourne que sous conditions précises : ciblage limité, certification ou autorisation par région. Jamais librement.",
      "social": "Les sujets sensibles ont des limites d'audience. Calez avant.",
      "midia": "Vérifiez ciblage, certification et disponibilité par pays avant de promettre une diffusion.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=fr",
      "srcLabel": "Google Ads : Présentation des règles",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-marca-terceiro",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Contenu et promesses"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "La marque d'une autre entreprise dans l'annonce",
      "a": "Ça dépend. La marque déposée est un sujet restreint chez Google, avec des règles sur les cas où le terme peut apparaître dans le texte ou en mot-clé. Sans autorisation du propriétaire, le refus est quasi certain.",
      "social": "Pas de nom ni de logo d'une autre marque sur le visuel.",
      "midia": "Avec l'autorisation du propriétaire, demandez la levée. Sans, n'essayez même pas.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=fr",
      "srcLabel": "Google Ads : Présentation des règles",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-video-privado",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Accès et compte",
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "La vidéo doit-elle être publique sur YouTube pour devenir une annonce ?",
      "a": "Elle doit être sur YouTube, publique ou non répertoriée. Une vidéo privée ne tourne pas. La différence : une vidéo non répertoriée utilisée en annonce n'affiche ni logo, ni nom, ni informations de la chaîne. Une vidéo qui recevra du média payant sur YouTube est d'abord mise en ligne sur la chaîne, et l'équipe média utilise le lien.",
      "social": "Mettez la vidéo sur la chaîne (publique ou non répertoriée) et envoyez le lien à l'équipe média. Privée, ça ne marche pas.",
      "midia": "URL de vidéo YouTube, publique ou non répertoriée. Non répertoriée : diffusion sans l'identité de la chaîne.",
      "src": "https://support.google.com/google-ads/answer/6055025?hl=fr",
      "srcLabel": "Google Ads : Annonces InStream désactivables",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6227733?hl=fr",
          "l": "Google Ads : Annonces vidéo In-Feed"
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
      "q": "Les Shorts de la chaîne comme annonce",
      "a": "Se sponsorise. Les Shorts entrent comme annonce dès lors que la vidéo est sur YouTube, publique ou non répertoriée. La doc recommande une vidéo verticale de 60 secondes au plus pour le flux Shorts, et l'annonce sort avec le nom et la description de la chaîne. S'il n'existe qu'une version horizontale, Google peut générer la verticale.",
      "social": "Short qui recevra du média payant : vertical, court, sur la chaîne en public ou non répertorié.",
      "midia": "Les Shorts entrent dans les campagnes de vues, de couverture et Demand Gen. Vertical et 60 s max.",
      "src": "https://support.google.com/google-ads/answer/16041697?hl=fr",
      "srcLabel": "Google Ads : Annonces YouTube Shorts",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6227733?hl=fr",
          "l": "Google Ads : Annonces vidéo In-Feed"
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
      "q": "Miniature et titre de la vidéo dans l'annonce In-Feed",
      "a": "Se sponsorise, et la miniature compte. Dans l'annonce In-Feed, l'équipe média choisit parmi quatre miniatures tirées de la vidéo ; une miniature personnalisée seulement si elle est déjà dans YouTube Studio. Le titre de l'annonce est écrit par l'équipe média et doit refléter le contenu de la vidéo.",
      "social": "Mettez la miniature personnalisée dans YouTube Studio avant de demander du média payant. Sinon, l'équipe média n'a que les miniatures automatiques.",
      "midia": "Miniature : quatre options tirées de la vidéo ou la personnalisée du Studio. Titre et description sont des champs de l'annonce.",
      "src": "https://support.google.com/google-ads/answer/6227733?hl=fr",
      "srcLabel": "Google Ads : Annonces vidéo In-Feed",
      "more": [],
      "verified": "2026-12-02",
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
      "q": "Quels posts de la Page se sponsorisent sur LinkedIn",
      "a": "Image unique, vidéo, document (PDF), événement, article et newsletter. La doc LinkedIn dit que la plupart des posts de Page peuvent être sponsorisés en annonce image unique ou vidéo, et que le format de l'annonce doit correspondre au média du post. Ce qui n'entre pas : post à plusieurs images et repost. Le carrousel d'images n'existe que comme annonce créée directement dans Campaign Manager, c'est-à-dire un dark post. En pratique, le « carrousel » sponsorisable sur LinkedIn, c'est le document.",
      "social": "Pour sponsoriser sur LinkedIn : image unique, vidéo, document (PDF), événement ou article/newsletter. Plusieurs images dans un même post et repost, non.",
      "midia": "Sponsored Content avec « parcourir le contenu existant », dans le même format que le post. Le carrousel d'images n'est que du Direct Sponsored Content.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn : Posts disponibles au sponsoring",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/39575",
          "l": "LinkedIn : Sponsored Content"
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
        "Accès et compte"
      ],
      "aud": [
        "midia"
      ],
      "q": "Accès pour sponsoriser sur LinkedIn",
      "a": "Pour sponsoriser un post de la Page via Campaign Manager, votre utilisateur doit être super admin, content admin ou Sponsored Content poster sur la Page, et avoir accès au compte publicitaire.",
      "social": "",
      "midia": "Super admin, content admin ou Sponsored Content poster sur la Page, plus l'accès au compte publicitaire.",
      "src": "https://www.linkedin.com/help/linkedin/answer/39575",
      "srcLabel": "LinkedIn : Sponsored Content",
      "more": [
        {
          "u": "https://business.linkedin.com/advertise/ads/ads-guide",
          "l": "LinkedIn : Guide des formats"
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
      "q": "Document (PDF, le « carrousel » de LinkedIn)",
      "a": "Se sponsorise, avec une règle d'objectif. Un post document de la Page entre comme Document ad via « parcourir le contenu existant », mais la doc exige l'objectif notoriété de la marque ou engagement. Avec la génération de leads, impossible d'utiliser un post organique ; le document ne tourne alors que comme annonce créée dans Campaign Manager, avec formulaire, donc un dark post. Pour sponsoriser le PDF du profil, demandez engagement ou notoriété.",
      "social": "Un PDF qui recevra du média payant se publie comme document dans le post de la Page. C'est la seule façon de sponsoriser un carrousel sur LinkedIn.",
      "midia": "Document ad avec « parcourir le contenu existant », objectif notoriété ou engagement. La lead gen n'accepte pas de post organique.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn : Posts disponibles au sponsoring",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/a733950",
          "l": "LinkedIn : Créer des Document ads"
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
      "q": "Post à plusieurs images ou repost",
      "a": "Ne se sponsorise pas. La doc LinkedIn est directe : impossible de sponsoriser un post qui est un repost ou qui contient plusieurs images. Si l'idée a besoin de plus d'une image, la voie sponsorisable est le document (PDF) ou une vidéo. Et image plus vidéo dans un même post n'existe pas en organique sur LinkedIn.",
      "social": "Plus d'une image dans un post LinkedIn, seulement s'il reste en organique. Pour sponsoriser : une image, une vidéo ou un PDF.",
      "midia": "Multi-images et reposts n'apparaissent pas dans « parcourir le contenu existant ». Retour au social avec le motif.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn : Posts disponibles au sponsoring",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-link-site",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Contenu et promesses"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post sans lien quand l'objectif est le trafic vers le site",
      "a": "Ça dépend de l'objectif. Pour les visites du site web, les conversions sur le site ou les candidatures, le post sponsorisé doit contenir un lien de destination. Un post sans lien ne se sponsorise qu'en notoriété ou en engagement. Un post avec un lien YouTube entre comme annonce image unique.",
      "social": "Si l'équipe média demandera des clics vers le site, le post naît avec le lien dans le texte.",
      "midia": "Website visits, website conversions et job applicants exigent une URL de destination dans le post. Sans lien, restez en notoriété ou engagement.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn : Posts disponibles au sponsoring",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-post-de-pessoa",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Accès et compte",
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post du profil d'une personne (PDG, salarié)",
      "a": "Se sponsorise en Thought Leader Ad, avec autorisation. L'équipe média demande la permission via Campaign Manager, la personne approuve, et le post tourne avec l'objectif notoriété ou engagement. L'annonce, c'est le post tel quel : pas de titre, pas de texte en plus, pas de bouton CTA ; un lien dans le texte reste cliquable. Seul l'auteur peut le modifier. Un post de personne avec article, newsletter, plusieurs images, sondage ou document n'entre pas.",
      "social": "Vous allez demander du média payant sur un post de votre profil ? Finalisez le texte avant d'approuver ; ensuite, vous seul pourrez le modifier.",
      "midia": "Thought Leader Ads : demande d'approbation dans Campaign Manager, objectif notoriété ou engagement, format image ou vidéo. Sans CTA ni texte supplémentaire.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn : Posts disponibles au sponsoring",
      "more": [
        {
          "u": "https://business.linkedin.com/advertise/ads/sponsored-content/thought-leader-ads/specs",
          "l": "LinkedIn : Specs des Thought Leader Ads"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "tiktok-video-spark",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Format",
        "Musique et audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Vidéo déjà sur le profil TikTok",
      "a": "Se sponsorise via Spark Ads : l'équipe média utilise le post du profil comme annonce dans Ads Manager, avec le compte lié ou un code d'autorisation. Ce qui bloque le plus, c'est le son : il doit être original ou venir de la Commercial Music Library. La musique générale ou tendance ne passe pas en publicité.",
      "social": "Vidéo qui recevra du média payant : son original ou Commercial Music Library.",
      "midia": "Spark Ads via compte lié (sans code) ou post autorisé (code). Vérifiez le son avant.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library",
      "srcLabel": "TikTok : Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
          "l": "TikTok : Guide de création des Spark Ads"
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
      "q": "Post photo sur TikTok (mode photo ou carrousel)",
      "a": "Ne se sponsorise pas. La doc TikTok dit que Spark Ads ne promeut que la vidéo ; le carrousel d'images ne tourne qu'avec une identité personnalisée, c'est-à-dire comme annonce créée dans la campagne. Et même en dark post, il ne sert pas à l'engagement : les objectifs acceptés sont Trafic, Conversions web, Promotion d'application et Génération de leads. Si le client veut de l'engagement ou des vues, la photo est exclue de toute façon. Pour recevoir du média payant sur TikTok, de la vidéo.",
      "social": "Sur TikTok, un post qui recevra du média payant est une vidéo. La photo reste en organique.",
      "midia": "Spark Ads ne prend pas la photo. Carrousel d'images seulement en dark post et seulement en Trafic, Conversion, App ou Leads.",
      "src": "https://ads.tiktok.com/help/article/specifications-for-carousel-ads",
      "srcLabel": "TikTok : Spécifications des Carousel Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/how-to-create-a-carousel-ad-in-tiktok-ads-manager?lang=en",
          "l": "TikTok : Créer un Carousel Ad"
        },
        {
          "u": "https://ads.tiktok.com/resources/help/article/how-to-set-up-an-automotive-ads-campaign",
          "l": "TikTok : « Spark Ads ne promeut que la vidéo » (doc)"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc",
      "specs": {
        "title": "Si un jour ça passe en dark post (Carousel Ad), les specs officielles",
        "items": [
          "Objectifs acceptés : Trafic, Conversions web, Promotion d'application, Génération de leads. Engagement et Vues de vidéo n'entrent pas",
          "De 2 à 35 images, JPG ou PNG, chacune de préférence jusqu'à 100 Ko",
          "Résolution : 1200×628 (horizontal), 640×640 (carré) ou 720×1280 (vertical)",
          "Un texte, un bouton CTA et un seul lien de destination pour toutes les images (le lien est obligatoire, c'est un format au clic)",
          "Musique facultative (bibliothèque TikTok ou import) ; le son doit être libéré pour un usage commercial",
          "Conseil de TikTok : 3 ou 7 à 9 images performent le mieux"
        ]
      }
    },
    {
      "id": "tiktok-autorizar-spark",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Accès et compte"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Autoriser un post pour les Spark Ads",
      "a": "Deux chemins. Compte TikTok lié à Ads Manager (le vôtre ou celui du client) : les posts apparaissent déjà comme Spark Ads, sans code. Post d'un créateur ou d'un compte non lié : le propriétaire ouvre la vidéo dans l'appli, touche les trois points, va dans Paramètres de publicité, active l'autorisation et génère le code. Dans Ads Manager, le chemin est Outils, Bibliothèque de créations, Spark Ads, Autoriser un post TikTok, coller le code. L'autorisation a une échéance (jusqu'à 365 jours) et on peut valider jusqu'à 20 codes à la fois.",
      "social": "Si l'équipe média demande le code : vidéo, trois points, Paramètres de publicité, activer l'autorisation, générer le code.",
      "midia": "Outils › Bibliothèque de créations › Spark Ads › Autoriser un post. Jusqu'à 365 jours, jusqu'à 20 codes par lot.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
      "srcLabel": "TikTok : Guide de création des Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-faq",
          "l": "TikTok : FAQ Spark Ads"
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
        "Musique et audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Musique virale sur un post de marque",
      "a": "Non. Les comptes Business et les publicités ne peuvent utiliser que la Commercial Music Library. Les titres tendance de la bibliothèque générale sont à usage personnel, et TikTok analyse l'audio à l'import : sur du contenu commercial, le titre peut être coupé ou la vidéo retirée.",
      "social": "Compte Business et post qui recevra du média payant : Commercial Music Library.",
      "midia": "Un son hors CML est refusé ou coupé. Vérifiez avant d'autoriser.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library",
      "srcLabel": "TikTok : Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help",
          "l": "TikTok Business : Centre d'aide"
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
        "Contenu et promesses"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Changer la légende après avoir autorisé le Spark Ad",
      "a": "Impossible. La doc TikTok prévient : une fois le post autorisé comme annonce, la légende ne peut plus être modifiée, et Ads Manager affiche le nom et le texte du post tels quels. La légende doit être en version finale avant de générer le code ou de sélectionner le post.",
      "social": "Relisez la légende avant d'autoriser. Ensuite, on n'y touche plus.",
      "midia": "Le texte du Spark Ad, c'est la légende du post. S'il faut la changer : nouveau post et nouvelle autorisation.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
      "srcLabel": "TikTok : Guide de création des Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads",
          "l": "TikTok : À propos des Spark Ads"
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
        "Accès et compte",
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Vidéo privée, vidéo longue ou suppression de la vidéo en cours de campagne",
      "a": "Trois règles de la doc. Une vidéo privée devient publique quand elle entre dans une campagne, et la confidentialité ne peut pas changer pendant la diffusion. Une vidéo pour un Spark Ad fait 10 minutes au plus ; à part ça, aucune restriction de ratio, de résolution, de durée minimale ou de poids. Et pour supprimer la vidéo du compte, il faut d'abord retirer l'autorisation Spark Ad. Un post banni par TikTok est aussi refusé dans Ads Manager.",
      "social": "Ne supprimez pas et ne passez pas en privé une vidéo qui tourne en annonce. Prévenez l'équipe média d'abord.",
      "midia": "La vidéo devient publique en entrant dans la campagne. 10 minutes max. Pour que le social la supprime, désautorisez avant.",
      "src": "https://ads.tiktok.com/help/article/spark-ads",
      "srcLabel": "TikTok : À propos des Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
          "l": "TikTok : Guide de création des Spark Ads"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "kwai-video-perfil",
      "p": "Kwai",
      "v": "dep",
      "tags": [
        "Format",
        "Accès et compte"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Une vidéo du profil Kwai peut-elle recevoir du média payant ?",
      "a": "Vidéo publique uniquement, une par commande. La seule documentation publique de Kwai sur le média payant derrière un post du profil est celle du Booster, dans l'appli : compte créateur ou commercial, inscription et vérification, vidéo publique choisie dans le centre Booster, une vidéo par commande, avec pour objectifs les vues, les abonnés ou les visites du site. Kwai for Business (le gestionnaire) n'a pas de doc publique sur l'utilisation d'une publication existante ; l'accès passe par le service commercial. La photo n'apparaît nulle part.",
      "social": "Sur Kwai, un post qui recevra du média payant est une vidéo publique. La photo reste en organique.",
      "midia": "Seul le Booster dans l'appli est documenté. Via Kwai for Business, confirmez auprès du support avant de promettre.",
      "src": "https://www.kwai.com/pt-BR/support/booster/o-que-e-o-impulsionamento-de-ads",
      "srcLabel": "Kwai : Qu'est-ce que le Booster",
      "more": [
        {
          "u": "https://www.kwai.com/pt-BR/support/booster/why-isnt-there-this-function",
          "l": "Kwai : Pourquoi je n'ai pas cette fonction"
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
        "Contenu et promesses",
        "Format"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Pourquoi Kwai refuse la vidéo à la modération",
      "a": "La doc Kwai liste ce dont la vidéo a besoin pour passer : être publique et déjà approuvée, respecter les règles de la communauté, être originale et sans filigrane d'une autre plateforme, ne contenir ni contenu illégal ni produit réglementé. Et un détail qui piège les marques : elle ne doit pas avoir un caractère marketing ou publicitaire. Une vidéo qui ressemble à une pub échoue à la modération.",
      "social": "Une vidéo qui ressemble à une pub, avec un filigrane TikTok ou un produit réglementé ne passe pas. Contenu natif, original et public.",
      "midia": "Refus à la modération : vérifiez filigrane, originalité et ton commercial avant de réessayer.",
      "src": "https://www.kwai.com/pt-BR/support/booster/por-que-a-revisao-do-trabalho-falhou",
      "srcLabel": "Kwai : Pourquoi la modération a échoué",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    }
  ],
  "BOAS": [
    {
      "grupo": "Avant de publier",
      "itens": [
        {
          "t": "La liste de la semaine",
          "d": "Calez avec l'équipe média quels posts recevront du budget avant de produire. Ça évite de refaire un post pour une musique ou un format."
        },
        {
          "t": "Un dossier de pistes libérées",
          "d": "Un seul dossier avec de l'audio original ou sous licence. Les posts qui recevront du média payant piochent là."
        },
        {
          "t": "Gardez les fichiers originaux",
          "d": "Photos et vidéos à part, en haute définition. S'il faut republier le post, on ne repart pas de zéro."
        }
      ]
    },
    {
      "grupo": "Dans la création",
      "itens": [
        {
          "t": "La première image tient toute seule",
          "d": "Dans un carrousel, c'est elle qui apparaît dans le fil et dans l'annonce. Message et marque dès la première carte."
        },
        {
          "t": "Testez sur téléphone",
          "d": "Texte lisible à 360 px de large. S'il faut zoomer, c'est trop petit."
        },
        {
          "t": "Zone de sécurité sur Reels et Stories",
          "d": "Bas et côté droit sans texte ; c'est là que viennent la légende, le bouton et les icônes."
        }
      ]
    },
    {
      "grupo": "Dans la légende",
      "itens": [
        {
          "t": "La première ligne, c'est l'annonce",
          "d": "C'est ce qui s'affiche avant « plus ». Bénéfice clair, sans question sur la personne."
        },
        {
          "t": "Un appel à l'action explicite",
          "d": "Dites quoi faire : « en savoir plus », « contactez-nous ». Un lien dans une légende Instagram n'est pas cliquable ; le bouton de l'annonce, si."
        }
      ]
    },
    {
      "grupo": "Une fois en ligne",
      "itens": [
        {
          "t": "Ne touchez pas à un post en diffusion",
          "d": "Calez avec l'équipe média avant de modifier ou d'archiver. Toucher au post, c'est toucher à l'annonce."
        },
        {
          "t": "Les commentaires de l'annonce tombent sur le post",
          "d": "C'est le social qui répond. Définissez qui modère et en combien de temps."
        },
        {
          "t": "Signalez la fin d'une offre",
          "d": "Un post avec une date ou une promo doit être mis en pause quand elle se termine. L'équipe média ne le sait pas toute seule."
        }
      ]
    }
  ],
  "UI": {
    "stamp": {
      "ok": "Oui",
      "no": "Non",
      "dep": "Ça dépend"
    },
    "viewSocial": "Vue : contenu / social",
    "viewMidia": "Vue : média payant",
    "best": "★ Meilleure réponse à votre recherche",
    "social": "Social",
    "midia": "Média",
    "verified": "vérifié le",
    "fonteDoc": "doc officielle",
    "fontePratica": "expérience terrain",
    "fonte": "source :",
    "copyLink": "copier le lien",
    "wa": "envoyer sur WhatsApp",
    "copyAns": "copier la réponse",
    "report": "une erreur ?",
    "one": "question",
    "many": "questions",
    "of": "sur",
    "search": "recherche :",
    "officialSrc": "Source officielle :",
    "linkCopied": "lien copié",
    "ansCopied": "réponse copiée",
    "general": "Général",
    "generalLabel": "Suggestion générale (correction ou bonne pratique)",
    "sending": "Envoi…",
    "sendFail": "impossible d'envoyer pour l'instant, réessayez",
    "send": "Envoyer",
    "sendQ": "Envoyer la question",
    "qSent": "question envoyée",
    "version": "version",
    "updated": "mis à jour le",
    "shareTitle": "Peut-on le sponsoriser ?",
    "shareText": "Peut-on le sponsoriser ? Ce qui peut et ne peut pas recevoir de média payant sur Meta, Google/YouTube, LinkedIn, TikTok et Kwai, avec la source officielle :",
    "siteCopied": "lien du guide copié",
    "idxOpen": "Index et filtres",
    "idxClose": "Fermer l'index",
    "dateFmt": "dmy"
  }
};
