// Base de datos de la guía. Cada pregunta tiene fuente oficial, fecha de verificación y tipo de fuente (doc = documentación de la plataforma; pratica = experiencia en las cuentas que operamos).
window.GUIA = {
  "META": {
    "version": "1.5.0",
    "updated": "2026-12-03",
    "site": "https://podeimpulsionar.pingadomidia.com.br/es",
    "formsKey": "9b616795-63bf-4e01-a66f-ca74bf3062c0",
    "lang": "es",
    "sw": "/sw.js",
    "root": "../"
  },
  "CHECK": {
    "social": {
      "title": "Antes de publicar un post que va a recibir pauta",
      "items": [
        "Sonido original o liberado para uso comercial. Música en tendencia, no.",
        "Carrusel solo de imágenes, hasta 10 tarjetas.",
        "Un carrusel que va a recibir pauta necesita un enlace relacionado con el contenido, incluso para interacción.",
        "En LinkedIn, el carrusel que se promociona es un documento (PDF). Varias imágenes en un mismo post, no.",
        "Sin filtro de terceros, GIF ni sticker interactivo.",
        "Sin marca de agua de otra red.",
        "En TikTok, solo el video recibe pauta.",
        "Texto sin un “tú” que señale una característica de la persona, sin antes y después, sin promesa de cifras.",
        "Avisa a medios antes de publicar, para que revisen si califica."
      ],
      "note": "Un post que no califica no se convierte en dark post. Se vuelve a publicar bien."
    },
    "midia": {
      "title": "Antes de promocionar",
      "items": [
        "Solo “usar publicación existente”. Lo no elegible vuelve a social con el motivo.",
        "Carrusel mixto o con más de 10 tarjetas, música protegida, filtro, sticker: no elegible.",
        "Categoría especial marcada en crédito, finanzas, empleo, vivienda y política.",
        "El rol correcto en la Página y en la cuenta publicitaria.",
        "Spark Ads: solo video; cuenta vinculada o código, con vencimiento.",
        "El texto del post es el texto del anuncio."
      ],
      "note": "Ante la duda, el enlace oficial de la pregunta. Manda la plataforma."
    }
  },
  "CHANGELOG": [
    {
      "date": "2026-12-02",
      "text": "Lanzamiento de la guía: Meta, Google/YouTube, LinkedIn y TikTok, con dos vistas (contenido y medios) y fuentes oficiales en cada tarjeta."
    },
    {
      "date": "2026-12-02",
      "text": "Meta: carrusel con foto y video y carrusel con más de 10 tarjetas marcados como \"no se promociona\", según la documentación de Meta."
    },
    {
      "date": "2026-12-02",
      "text": "LinkedIn: carrusel y PDF salen de la promoción; solo imagen única, video, evento y artículo/newsletter entran como post de Página."
    },
    {
      "date": "2026-12-02",
      "text": "TikTok: post de foto marcado como \"no se promociona en la práctica\" (experiencia en las cuentas operadas), aunque la doc describe el Carousel Ad."
    },
    {
      "date": "2026-12-02",
      "text": "TikTok: foto confirmada como \"no se promociona\" por la doc (Spark Ads solo promociona video). La tarjeta ganó las specs oficiales del Carousel Ad por si algún día es dark post."
    },
    {
      "date": "2026-12-02",
      "text": "LinkedIn: documento (PDF) pasa a \"se promociona, con regla de objetivo\", según la doc de posts disponibles para patrocinar; el carrusel de imágenes sigue fuera."
    },
    {
      "date": "2026-12-02",
      "text": "Nuevas preguntas de LinkedIn (documento, varias imágenes y repost, enlace para tráfico, post de una persona), TikTok (texto después de autorizar, video privado y eliminación), Google/YouTube (video privado, Shorts, miniatura y título) y Kwai (video del perfil, revisión)."
    },
    {
      "date": "2026-12-03",
      "text": "Doce preguntas nuevas: live en cada canal (Facebook/Instagram, YouTube, LinkedIn, TikTok), política, finanzas y antes y después en Google, LinkedIn y TikTok, editar o borrar un post promocionado en Meta."
    },
    {
      "date": "2026-12-03",
      "text": "Meta: la live de Instagram pasa a \"se promociona\" (los anuncios de video en vivo llegaron a Instagram en 2026); regla de programar el anuncio para la hora en que la live sube a pantalla, no para la hora del contenido."
    },
    {
      "date": "2026-12-03",
      "text": "Nuevas preguntas sobre enlaces: qué formatos necesitan URL de destino en Meta, Google/YouTube y TikTok (el enlace va en el anuncio, no en el post; obligatorio solo con objetivo de clic)."
    },
    {
      "date": "2026-12-03",
      "text": "Meta: un carrusel existente exige URL de destino con cualquier objetivo, interacción incluida (experiencia en cuentas); imagen, Reels y video solo con objetivos de sitio."
    }
  ],
  "DATA": [
    {
      "id": "meta-carrossel-misto",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Carrusel que mezcla foto y video",
      "a": "No se promociona. Cuando Meta lista lo que acepta como publicación existente, el carrusel entra solo en su versión de imágenes. Un carrusel que mezcla foto y video vuelve del Administrador de anuncios como no elegible, y no hay botón escondido que lo resuelva. Si la idea necesita video, el video va en un post propio (o en un Reel), y ese es el post que recibe el presupuesto.",
      "social": "El carrusel que va a recibir pauta es solo de imágenes. El video va aparte.",
      "midia": "No aparece en “usar publicación existente”. Vuelve a social con el motivo; no se sube un dark post en su lugar.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar publicaciones como anuncios",
      "more": [
        {
          "u": "https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/threads-ads/creation/use-posts-as-ads",
          "l": "Meta: Tipos de medios de publicación existente"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Carrusel con más de 10 tarjetas",
      "a": "No se promociona. Instagram deja publicar hasta 20 tarjetas en orgánico, pero el anuncio de carrusel de Meta va de 2 a 10. A partir de la tarjeta 11 el post supera el límite y no entra como publicación existente. Para promocionar, el carrusel cierra en 10.",
      "social": "¿Tiene más de 10 tarjetas? Divide en dos posts y promociona el primero.",
      "midia": "Con más de 10 tarjetas el post no es elegible. Límite del formato: 2 a 10.",
      "src": "https://www.facebook.com/business/help/1114358518575630?locale=es_LA",
      "srcLabel": "Meta Business: Especificaciones del carrusel",
      "more": [
        {
          "u": "https://www.facebook.com/business/ads-guide/update/carousel/instagram-feed/link-clicks",
          "l": "Meta: Specs de carrusel en el feed de Instagram"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Imagen única o carrusel solo de fotos",
      "a": "Se promociona. Son los dos formatos de feed que menos trabajo dan. El carrusel entra entero, con las tarjetas en el orden en que están en el perfil. Lo que lo tumba siempre es otra cosa: música protegida, sticker interactivo, filtro.",
      "social": "Imagen en buena resolución, texto legible en el celular y nada de música en tendencia en la publicación.",
      "midia": "Selecciona en “usar publicación existente”. El carrusel viene con todas las tarjetas.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar publicaciones como anuncios",
      "more": [
        {
          "u": "https://transparency.meta.com/es-la/policies/ad-standards",
          "l": "Meta: Normas de publicidad"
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
        "Música y audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post con música en tendencia o con derechos de autor",
      "a": "No se promociona. Las pistas en tendencia de la biblioteca de Instagram están liberadas para uso personal, no para anuncios. Meta escanea el audio, encuentra la pista protegida y marca el post como no elegible. No se puede cambiar el sonido después de publicar, así que un post así solo sirve para orgánico. Para promocionar, el post tiene que nacer con audio propio, pista libre de derechos o música licenciada para publicidad.",
      "social": "El post que va a recibir pauta usa audio propio o pista liberada. La música en tendencia queda para los posts que serán solo orgánicos.",
      "midia": "Llega no elegible. Pide republicar con sonido liberado; no lo recrees como dark post.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar publicaciones como anuncios",
      "more": [
        {
          "u": "https://transparency.meta.com/es-la/policies/ad-standards",
          "l": "Meta: Normas de publicidad"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Reels",
      "a": "Se promociona, siempre que el Reel no cargue nada de terceros: música con copyright, GIF, sticker interactivo o filtro de cámara. Un elemento clicable también lo tumba. Un Reel grabado limpio pasa sin problema.",
      "social": "Reel para promocionar: sin filtro de terceros, sin GIF, sin sticker interactivo, sonido liberado.",
      "midia": "Si llega no elegible, es uno de esos elementos. Pide el Reel republicado sin él.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar publicaciones como anuncios",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/240208966080581?locale=es_LA",
          "l": "Meta Business: Sobre publicaciones promocionadas"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Stories",
      "a": "Se promociona mientras esté al aire, y solo si es de una tarjeta. Las Stories de varias tarjetas no entran. Valen efectos y stickers del propio Instagram; un filtro de terceros quita la elegibilidad. Expiró, se acabó.",
      "social": "Story para promocionar: una tarjeta, efectos nativos, y avisa a medios antes de que expire.",
      "midia": "En “usar publicación existente” solo aparecen Stories activas y de una tarjeta.",
      "src": "https://help.instagram.com/2281642782069520?locale=es_LA",
      "srcLabel": "Instagram: Promocionar una historia",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
          "l": "Meta: Usar publicaciones como anuncios"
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
        "Acceso y cuenta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "El Administrador no deja usar el post",
      "a": "Casi siempre es uno de dos motivos. El primero es el contenido: música protegida, filtro, elemento interactivo, carrusel mixto, más de 10 tarjetas, post compartido, álbum, IGTV o post publicado antes de que la cuenta fuera profesional. En esos casos el post no se promociona y necesita uno nuevo, publicado bien. El segundo es el acceso: cuenta que no es profesional, Instagram sin Página vinculada, cuenta publicitaria faltante o tu usuario sin el rol correcto. Si la cuenta o el activo tiene una restricción de Meta, se traba hasta resolverlo.",
      "social": "Si medios te devuelve el post con el motivo, no es capricho. Republica bien.",
      "midia": "Mira el motivo en la pantalla de selección. Contenido: devuelve a social. Acceso: revisa roles en la Página y en la cuenta publicitaria.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar publicaciones como anuncios",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/1049406878442523?locale=es_LA",
          "l": "Meta Business: Problemas al promocionar"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post con filtro o sticker interactivo",
      "a": "No se promociona. El filtro y cualquier elemento interactivo o clicable dejan el post afuera. Como no se puede quitar después de publicado, la salida es publicar de nuevo sin el recurso.",
      "social": "Filtro y sticker interactivo solo en el post que se quedará en orgánico.",
      "midia": "No elegible. Pide republicar sin el recurso.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar publicaciones como anuncios",
      "more": [
        {
          "u": "https://help.instagram.com/2281642782069520?locale=es_LA",
          "l": "Instagram: Promocionar una historia"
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
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post de crédito o producto financiero",
      "a": "Se promociona, con reglas. Crédito y servicios financieros entran en las Categorías especiales de anuncios de Meta. Eso recorta parte de la segmentación (edad restringida, género y código postal, por ejemplo), obliga a marcar la categoría en la campaña y limita el público a mayores de 18.",
      "social": "Este tema tiene menos segmentación disponible. Alinea la expectativa de alcance con medios antes.",
      "midia": "Marca la Categoría especial en la campaña. Sin edad restringida, género ni código postal; público 18+.",
      "src": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
      "srcLabel": "Meta: Categorías especiales de anuncios",
      "more": [
        {
          "u": "https://transparency.meta.com/es-la/policies/ad-standards/restricted-goods-services/financial-services/",
          "l": "Meta: Servicios financieros"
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
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Pedir datos bancarios o de la tarjeta en el post",
      "a": "No se puede, en ningún caso. Un anuncio de producto financiero no puede pedir datos personales ni financieros: cuenta, tarjeta, número de ruta. Meta lo trata como violación de privacidad. Como el texto del post se convierte en el texto del anuncio, la regla vale también para el texto.",
      "social": "Nada de “mándanos tu documento/cuenta” en la pieza ni en el texto. Apunta al canal oficial.",
      "midia": "Se rechaza por violación de privacidad. Revisa texto y destino.",
      "src": "https://transparency.meta.com/es-la/policies/ad-standards/restricted-goods-services/financial-services/",
      "srcLabel": "Meta: Servicios financieros",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
          "l": "Meta: Categorías especiales de anuncios"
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
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Tema social, elecciones o política",
      "a": "Se promociona después de un trámite. Meta exige autorización previa y la etiqueta “pagado por”. En Brasil el proceso pasa por documento de identidad fiscal, comprobante de domicilio y verificación en dos pasos. Hasta que no se complete, el anuncio no corre.",
      "social": "Primero la autorización. No prometas fecha de salida sin consultar con medios.",
      "midia": "Completa la autorización de anuncios sobre temas sociales, elecciones o política en la cuenta y usa la etiqueta “pagado por”.",
      "src": "https://transparency.meta.com/es-la/policies/ad-standards/SIEP-advertising/SIEP/",
      "srcLabel": "Meta: Temas sociales, elecciones o política",
      "more": [
        {
          "u": "https://transparency.meta.com/es-la/policies/ad-standards",
          "l": "Meta: Normas de publicidad"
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
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "La regla del 20 % de texto en la imagen",
      "a": "Terminó en 2020. El texto en la pieza ya no se rechaza ni baja la entrega por regla. Lo que sigue valiendo es el sentido común: una pieza atiborrada de texto desaparece en el celular y suele rendir menos.",
      "social": "Puede haber texto en la pieza. Mantenlo legible en el celular y deja lo esencial en el texto del post.",
      "midia": "Sin bloqueo por texto. Una pieza cargada tiende a entregar peor, pero no es regla.",
      "src": "https://transparency.meta.com/es-la/policies/ad-standards",
      "srcLabel": "Meta: Normas de publicidad",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-atributos-pessoais",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Frases como “¿tienes sobrepeso?”",
      "a": "No se puede. Meta prohíbe anuncios que afirmen o insinúen una característica de quien los ve: edad, salud, religión, dinero, orientación. Una frase con “tú” que apunte a un atributo cae (“¿más de 50?”, “¿cansada de no bajar de peso?”). El texto del post es el texto del anuncio, así que la regla vale para el texto. La salida es hablar del producto, no de la persona: “reduce líneas de expresión” en vez de “acaba con tus arrugas”.",
      "social": "Evita el “tú” que señala una característica de la persona, en la pieza y en el texto. Habla del producto.",
      "midia": "Rechazo clásico por atributos personales. El texto tiene que cambiar antes de promocionar.",
      "src": "https://transparency.meta.com/es-la/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/",
      "srcLabel": "Meta: Atributos personales",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-antes-e-depois",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Contenido y claims",
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Foto de antes y después (adelgazamiento, estética)",
      "a": "No se puede. Meta bloquea el antes y después y cualquier imagen que genere una autopercepción negativa (cuerpo en la báscula, dedo pellizcando grasa) para vender dieta, adelgazamiento o estética. La transformación por un procedimiento estético entra en la misma lista. Lo que pasa es el servicio ocurriendo y el resultado sin comparación.",
      "social": "Sin antes y después, sin báscula, sin pellizcar grasa.",
      "midia": "Políticas de Salud y bienestar y de Salud y apariencia personal. Público 18+ para adelgazamiento y estética.",
      "src": "https://transparency.meta.com/es-la/policies/ad-standards/restricted-goods-services/health-wellness",
      "srcLabel": "Meta: Salud y bienestar",
      "more": [
        {
          "u": "https://transparency.meta.com/es-la/policies/ad-standards/objectionable-content/personal-health-and-appearance",
          "l": "Meta: Salud y apariencia personal"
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
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Prometer resultados (“baja 5 kg en un mes”)",
      "a": "No se puede. Prometer resultados en salud, adelgazamiento o ganancia de dinero (“baja 5 % de tu peso en un mes”, “gana 1.000 al mes”) está prohibido, y el clickbait va junto. Vale para la pieza y para el texto. Un descargo no salva una promesa imposible.",
      "social": "Nada de cifras ni plazos. “Acompañamiento para adelgazar con salud” en lugar de “5 kg en 30 días”.",
      "midia": "Política de Resultados poco realistas. Una promesa en el texto hace rechazar la promoción.",
      "src": "https://transparency.meta.com/es-la/policies/ad-standards/deceptive-content/unrealistic-outcomes",
      "srcLabel": "Meta: Resultados poco realistas",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-marca-dagua",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Video con marca de agua de TikTok en Reels",
      "a": "Evítalo. Meta pide no publicar video con marca de agua de otra red ni contenido visiblemente reciclado. El alcance orgánico cae y, al promocionar, el sistema lo señala como repetido. Exporta sin marca de agua antes de publicar.",
      "social": "Exporta sin marca de agua o graba directo en la app de destino.",
      "midia": "Un video con logo de otra red entrega peor y puede ser señalado. Pide republicarlo limpio.",
      "src": "https://creators.facebook.com/blog/combating-unoriginal-content",
      "srcLabel": "Meta: Contenido no original",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-live",
      "p": "Meta",
      "v": "ok",
      "tags": [
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Live de Instagram o de Facebook",
      "a": "Se promociona, y hoy la live es el formato en alza. Meta anunció en 2026 que los anuncios de video en vivo llegaron a Instagram y se expandieron en Facebook, y el Centro de ayuda documenta la promoción de la live durante o después de la transmisión, desde el Administrador de anuncios, Live Producer o la Página. En el Administrador, medios elige entre live en curso y live programada, y define inicio y fin del anuncio. El detalle que decide el resultado, aprendido en las cuentas: el anuncio tiene que estar programado para empezar a la hora en que la live sube a pantalla, no a la hora en que empieza el contenido. Si va a haber cuenta regresiva, pantalla de espera o un cronograma corriendo antes, eso ya es la live, y el anuncio corre desde ahí. En vivo, solo entrega mientras la transmisión está al aire; una live programada no se promociona antes de empezar; en Facebook, promocionar video en vivo y programado pide Página verificada. Terminó, es un video normal y se promociona como video.",
      "social": "Live que va a recibir pauta: pásale a medios la hora en que la transmisión va a subir (incluida pantalla de espera o cuenta regresiva), no la hora del contenido. Si cambia, avisa antes.",
      "midia": "Administrador › live en curso o live programada; inicio del anuncio = hora en que la live entra al aire, aun con cuenta regresiva. Facebook: Página verificada. Programa con anticipación para no retrasar la entrega.",
      "src": "https://www.facebook.com/business/help/326071075057677?locale=es_LA",
      "srcLabel": "Meta Business: Sobre anuncios de video en vivo",
      "more": [
        {
          "u": "https://business.meta.com/news/cannes-2026-discovery-into-purchase/",
          "l": "Meta: Live Video Ads en Instagram (Cannes 2026)"
        },
        {
          "u": "https://www.facebook.com/business/help/1575107409431290?locale=es_LA",
          "l": "Meta Business: Por qué la promoción no está disponible"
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
        "Contenido y claims",
        "Acceso y cuenta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Editar o borrar un post que está promocionado",
      "a": "Editar, no. Después de que la promoción se revisa y publica, texto, imagen y video quedan bloqueados; lo que medios todavía cambia es público, presupuesto y duración. Un error en el texto se resuelve con post nuevo y promoción nueva. Borrar el post termina el anuncio con él, con los comentarios y el alcance acumulados. Así funciona en las cuentas que operamos y es el aviso que el propio Centro de ayuda de Meta muestra al promocionar.",
      "social": "Revisa texto y pieza antes de pedir pauta. Una vez arriba, no edites ni borres sin hablar con medios.",
      "midia": "Un post promocionado no acepta edición de creativo. La corrección es post nuevo. Acuerda con social que nadie borra un post con presupuesto corriendo.",
      "src": "https://www.facebook.com/business/help/240208966080581?locale=es_LA",
      "srcLabel": "Meta Business: Sobre publicaciones promocionadas",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
          "l": "Meta: Usar publicaciones como anuncios"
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
        "Formato",
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Qué formatos necesitan enlace en Meta (carrusel, imagen, Reels)",
      "a": "Depende del formato. Imagen, Reels y video: el post no necesita enlace; si el objetivo es tráfico, ventas o registro, medios agrega el botón de llamada a la acción con la URL a nivel de anuncio, y el post del perfil sigue igual. El carrusel es la excepción: en las cuentas que operamos, el Administrador no deja subir un carrusel existente sin URL de destino, sea cual sea el objetivo, interacción incluida. El formato de carrusel de Meta está construido sobre un enlace, y eso vale también para el post orgánico que se vuelve anuncio. El enlace tiene que relacionarse con el contenido del post (página del producto, del servicio o del tema); si no, el anuncio se rechaza o entrega mal. Un solo enlace para todas las tarjetas; enlace distinto por tarjeta solo existe como dark post.",
      "social": "Carrusel que va a recibir pauta: mándale a medios desde el inicio un enlace relacionado con el contenido, aunque el pedido sea solo interacción. Imagen y Reels no lo necesitan.",
      "midia": "Un carrusel existente exige URL de destino con cualquier objetivo; pide el enlace a social antes de armar. Imagen, Reels y video: CTA con URL solo en objetivos de sitio.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar publicaciones como anuncios",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/1049406878442523?locale=es_LA",
          "l": "Meta Business: Sobre anuncios en carrusel"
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
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Lo que Google no deja anunciar",
      "a": "Hay una lista cerrada: productos falsificados, productos o servicios peligrosos, contenido que ayude a engañar a alguien y material inapropiado. Además, prácticas prohibidas, como intentar engañar al sistema de anuncios. La reincidencia puede suspender la cuenta.",
      "social": "Si el contenido huele a falsificado, peligroso o engañoso, ni lo produzcas.",
      "midia": "El contenido prohibido se rechaza y, repetido, suspende la cuenta.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=es",
      "srcLabel": "Google Ads: Descripción general de las políticas",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=es",
          "l": "Google Ads: Derechos de autor"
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
        "Música y audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Video del canal con música que no es tuya",
      "a": "Solo con derecho de uso. Para anunciar con contenido protegido, música incluida, necesitas ser dueño o tener autorización, y Google además pide certificación para correr con contenido de terceros. Sin eso, se rechaza. Un video que será anuncio en YouTube usa pista propia, de biblioteca licenciada o con licencia para publicidad.",
      "social": "Video que va a recibir pauta: pista propia o licenciada.",
      "midia": "Derecho o licencia más certificación. Guarda el comprobante.",
      "src": "https://support.google.com/adspolicy/answer/2679940?hl=es",
      "srcLabel": "Google Ads: Requisitos de los anuncios de video",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=es",
          "l": "Google Ads: Derechos de autor"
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
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Servicio financiero o crédito en Google",
      "a": "Se puede, como contenido restringido. Debe cumplir la ley local y, en varios países, mostrar la divulgación obligatoria o tener certificación como anunciante. Dentro de eso, corre.",
      "social": "Deja espacio en la pieza para la divulgación obligatoria.",
      "midia": "Restringido: certificación del anunciante y descargos en el destino, según el país.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=es",
      "srcLabel": "Google Ads: Descripción general de las políticas",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-restritos",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Alcohol, apuestas, medicamentos, contenido adulto",
      "a": "Restringido, no prohibido. Corre solo con condiciones específicas: segmentación limitada, certificación o habilitación por región. Nunca suelto.",
      "social": "Los temas sensibles tienen límite de público. Alinea antes.",
      "midia": "Revisa segmentación, certificación y disponibilidad por país antes de prometer la pauta.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=es",
      "srcLabel": "Google Ads: Descripción general de las políticas",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-marca-terceiro",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Marca de otra empresa en el anuncio",
      "a": "Depende. La marca registrada es un tema restringido en Google, con reglas para cuándo el término puede aparecer en el texto o en la palabra clave. Sin autorización del dueño, el rechazo es casi seguro.",
      "social": "Sin nombre ni logo de otra marca en la pieza.",
      "midia": "Con autorización del dueño, solicita la habilitación. Sin ella, ni lo intentes.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=es",
      "srcLabel": "Google Ads: Descripción general de las políticas",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-video-privado",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Acceso y cuenta",
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "¿El video tiene que estar público en YouTube para ser anuncio?",
      "a": "Tiene que estar en YouTube, público o no listado. Un video privado no corre. La diferencia: el no listado usado como anuncio no muestra logo, nombre ni información del canal. El video que va a recibir pauta en YouTube se sube al canal antes, y medios usa el enlace.",
      "social": "Sube el video al canal (público o no listado) y manda el enlace a medios. Privado no sirve.",
      "midia": "URL de video de YouTube, público o no listado. El no listado corre sin la identidad del canal.",
      "src": "https://support.google.com/google-ads/answer/6055025?hl=es",
      "srcLabel": "Google Ads: Anuncios in-stream saltables",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6227733?hl=es",
          "l": "Google Ads: Anuncios de video in-feed"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Shorts del canal como anuncio",
      "a": "Se promociona. Los Shorts entran como anuncio siempre que el video esté en YouTube, público o no listado. La doc recomienda video vertical y de hasta 60 segundos para el feed de Shorts, y el anuncio sale con el nombre y la descripción del canal. Si solo existe la versión horizontal, Google puede generar la vertical.",
      "social": "Short que va a recibir pauta: vertical, corto, en el canal como público o no listado.",
      "midia": "Los Shorts entran en campañas de visualizaciones, alcance y Demand Gen. Vertical y hasta 60 s.",
      "src": "https://support.google.com/google-ads/answer/16041697?hl=es",
      "srcLabel": "Google Ads: Anuncios en YouTube Shorts",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6227733?hl=es",
          "l": "Google Ads: Anuncios de video in-feed"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Miniatura y título del video en el anuncio in-feed",
      "a": "Se promociona, y la miniatura importa. En el anuncio in-feed medios elige entre cuatro miniaturas del propio video; la miniatura personalizada solo si ya está en YouTube Studio. El título del anuncio lo escribe medios y tiene que reflejar el contenido del video.",
      "social": "Sube la miniatura personalizada en YouTube Studio antes de pedir pauta. Sin eso, medios se queda con las automáticas.",
      "midia": "Miniatura: cuatro opciones del video o la personalizada de Studio. Título y descripción son campos del anuncio.",
      "src": "https://support.google.com/google-ads/answer/6227733?hl=es",
      "srcLabel": "Google Ads: Anuncios de video in-feed",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-live",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Live de YouTube como anuncio",
      "a": "Durante la transmisión, solo con Google. El anuncio de video que creamos en Google Ads necesita un video de YouTube público o no listado; la transmisión en vivo como creativo existe solo en el Masthead de livestream, un formato reservado que pasa por el equipo comercial de Google, con preaprobación de políticas y acceso por lista. Terminada la live, la grabación queda en el canal como video normal y entra en cualquier campaña de video.",
      "social": "Para una live con pauta en YouTube, lo que se puede prometer es el replay. La transmisión en sí, solo con acuerdo directo con Google.",
      "midia": "Livestream Masthead: reservado, vía equipo de cuenta, preaprobación. En autoservicio, usa el video grabado después de la live.",
      "src": "https://support.google.com/displayvideo/answer/17197680?hl=es",
      "srcLabel": "Display & Video 360: Masthead de livestream",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6055025?hl=es",
          "l": "Google Ads: Anuncios in-stream saltables"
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
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Contenido político o electoral en Google (Brasil)",
      "a": "No corre. Desde mayo de 2024 Google prohíbe en Brasil los anuncios de contenido político-electoral, siguiendo la Resolución TSE 23.732/2024: elecciones, partidos, federaciones y coaliciones, cargos electivos, propuestas y proyectos de ley, votación y asuntos del proceso electoral. En otros países hay verificación y aviso de “pagado por”; aquí la regla es bloqueo.",
      "social": "Un post con tema electoral o partidario no va a recibir pauta en Google en Brasil. Ni vale la pena producirlo para eso.",
      "midia": "Política de contenido político, restricción regional Brasil. Rechazo seguro; no insistas.",
      "src": "https://support.google.com/adspolicy/answer/14777186?hl=es",
      "srcLabel": "Google Ads: Actualización de la política de contenido político (Brasil)",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6014595?hl=es",
          "l": "Google Ads: Contenido político"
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
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Promesa de resultado y salud en Google",
      "a": "No pasa. La política de afirmaciones no confiables de Google bloquea prometer un resultado improbable como si fuera el esperado: adelgazamiento irreal en un plazo o sin esfuerzo, cura de una enfermedad incurable, retorno garantizado de inversión. Y la política de publicidad personalizada prohíbe segmentar explotando dificultades de la persona o categorías sensibles como salud. Un video o texto del post con ese tipo de frase se rechaza.",
      "social": "Sin “baja X kg en Y días”, sin cura, sin ganancia garantizada. Describe el servicio; no prometas el resultado.",
      "midia": "Misrepresentation / Unreliable claims. Publicidad personalizada: nada de públicos por condición de salud o dificultad personal.",
      "src": "https://support.google.com/adspolicy/answer/15936857?hl=es",
      "srcLabel": "Google Ads: Afirmaciones no confiables",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/143465?hl=es",
          "l": "Google Ads: Publicidad personalizada"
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
        "Formato",
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "¿Hace falta enlace en el video para anunciar en YouTube?",
      "a": "En el video, no; en el anuncio, depende del objetivo. El enlace es un campo del anuncio en Google Ads (la URL final), que completa medios, y no algo que tenga que existir en la descripción del video. En in-stream y Shorts el botón de llamada lleva a la URL final; en in-feed, el clic en la miniatura abre la página del video en YouTube. Con objetivo de tráfico, leads o ventas la URL final es obligatoria; con alcance y visualizaciones, el anuncio corre sin sitio.",
      "social": "Sube el video normal. Si medios pide clics al sitio, manda la URL; va en el anuncio, no en la descripción.",
      "midia": "URL final a nivel de anuncio. Obligatoria en tráfico, leads y ventas; opcional en alcance y views. In-feed: el clic lleva al video.",
      "src": "https://support.google.com/google-ads/answer/6055025?hl=es",
      "srcLabel": "Google Ads: Anuncios in-stream saltables",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/17091270?hl=es",
          "l": "Google Ads: Especificaciones de anuncios de video"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Qué posts de la Página se promocionan en LinkedIn",
      "a": "Imagen única, video, documento (PDF), evento, artículo y newsletter. La doc de LinkedIn dice que la mayoría de los posts de la Página pueden patrocinarse como anuncio de imagen única o de video, y que el formato del anuncio tiene que coincidir con el medio del post. Lo que no entra: post con varias imágenes y repost. El carrusel de imágenes solo existe como anuncio creado directo en el Administrador de campañas, es decir, dark post. En la práctica, el “carrusel” que se promociona en LinkedIn es el documento.",
      "social": "Para promocionar en LinkedIn: imagen única, video, documento (PDF), evento o artículo/newsletter. Varias imágenes en el mismo post y repost, no.",
      "midia": "Sponsored Content con “buscar contenido existente”, en el mismo formato del post. El carrusel de imágenes es solo Direct Sponsored Content.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=es",
      "srcLabel": "LinkedIn: Posts disponibles para patrocinar",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/39575?lang=es",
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
        "Acceso y cuenta"
      ],
      "aud": [
        "midia"
      ],
      "q": "Acceso para promocionar en LinkedIn",
      "a": "Para patrocinar un post de la Página por el Administrador, tu usuario tiene que ser super admin, content admin o Sponsored Content poster en la Página, y tener acceso a la cuenta publicitaria.",
      "social": "",
      "midia": "Super admin, content admin o Sponsored Content poster en la Página, más acceso a la cuenta publicitaria.",
      "src": "https://www.linkedin.com/help/linkedin/answer/39575?lang=es",
      "srcLabel": "LinkedIn: Sponsored Content",
      "more": [
        {
          "u": "https://business.linkedin.com/advertise/ads/ads-guide",
          "l": "LinkedIn: Guía de formatos"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Documento (PDF, el “carrusel” de LinkedIn)",
      "a": "Se promociona, con regla de objetivo. El post de documento de la Página entra como Document ad por “buscar contenido existente”, pero la doc exige objetivo de reconocimiento de marca o interacción. Con generación de leads no se puede usar post orgánico; ahí el documento solo corre como anuncio creado en el Administrador, con formulario, que es dark post. Quien quiere promocionar el PDF del perfil pide interacción o reconocimiento.",
      "social": "El PDF que va a recibir pauta se sube como documento en el post de la Página. Es la única forma de que un carrusel se promocione en LinkedIn.",
      "midia": "Document ad con “buscar contenido existente”, objetivo reconocimiento o interacción. Lead gen no acepta post orgánico.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=es",
      "srcLabel": "LinkedIn: Posts disponibles para patrocinar",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/a733950?lang=es",
          "l": "LinkedIn: Crear Document ads"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post con varias imágenes o repost",
      "a": "No se promociona. La doc de LinkedIn es directa: no se puede patrocinar un post que sea repost ni un post con múltiples imágenes. Si la idea necesita más de una imagen, el camino que se promociona es el documento (PDF) o un video. E imagen con video en el mismo post no existe en LinkedIn orgánico.",
      "social": "Más de una imagen en el post de LinkedIn, solo si es para quedarse en orgánico. Para promocionar: una imagen, un video o un PDF.",
      "midia": "Multi-imagen y repost no aparecen en “buscar contenido existente”. Devuelve a social con el motivo.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=es",
      "srcLabel": "LinkedIn: Posts disponibles para patrocinar",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-link-site",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Qué formatos necesitan enlace en LinkedIn (post sin enlace y objetivo de tráfico)",
      "a": "Depende del objetivo. Para visitas al sitio web, conversiones en el sitio o candidaturas, el post patrocinado necesita un enlace de destino. Un post sin enlace solo se promociona con reconocimiento o interacción. Un post con enlace de YouTube entra como anuncio de imagen única.",
      "social": "Si medios va a pedir clics al sitio, el post nace con el enlace en el texto.",
      "midia": "Website visits, website conversions y job applicants exigen URL de destino en el post. Sin enlace, queda en reconocimiento o interacción.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=es",
      "srcLabel": "LinkedIn: Posts disponibles para patrocinar",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-post-de-pessoa",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Acceso y cuenta",
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post del perfil de una persona (CEO, empleado)",
      "a": "Se promociona como Thought Leader Ad, con autorización. Medios pide permiso por el Administrador de campañas, la persona aprueba y el post corre con objetivo de reconocimiento o interacción. El anuncio es el post tal cual: sin título, sin texto extra, sin botón de CTA; el enlace que esté en el texto sigue clicable. Solo edita quien lo escribió. Un post de persona con artículo, newsletter, varias imágenes, encuesta o documento no entra.",
      "social": "¿Vas a pedir pauta en un post de tu perfil? Deja el texto final antes de aprobar; después solo tú puedes editarlo.",
      "midia": "Thought Leader Ads: solicita aprobación en el Administrador, objetivo reconocimiento o interacción, formato imagen o video. Sin CTA y sin texto adicional.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316?lang=es",
      "srcLabel": "LinkedIn: Posts disponibles para patrocinar",
      "more": [
        {
          "u": "https://business.linkedin.com/advertise/ads/sponsored-content/thought-leader-ads/specs",
          "l": "LinkedIn: Specs de Thought Leader Ads"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "LinkedIn Live o evento de la Página",
      "a": "Se promociona, antes, durante y después. La doc de LinkedIn dice que el evento se puede promocionar en los tres momentos, desde la página del evento o Live Studio, y el Administrador de campañas usa el anuncio de evento con “buscar contenido existente”. El creativo cambia solo: imagen antes, transmisión en vivo durante, replay después. Condición: quien publicó el post del evento tiene que ser organizador.",
      "social": "Evento o live que va a recibir pauta: créalo como Evento de LinkedIn (formato LinkedIn Live) y publícalo desde el perfil de un organizador.",
      "midia": "Event ad vía “buscar contenido existente”, autor del post = organizador. Corre antes para inscripciones y después para el replay.",
      "src": "https://www.linkedin.com/help/linkedin/answer/a8338312?lang=es",
      "srcLabel": "LinkedIn: Promocionar un evento LinkedIn Live",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/a420316?lang=es",
          "l": "LinkedIn: Posts disponibles para patrocinar"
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
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Política y elecciones en LinkedIn",
      "a": "Prohibido. La política de anuncios de LinkedIn veta el anuncio político, incluidos los que defienden o atacan a un candidato, partido o propuesta. Un post con ese contenido se queda en orgánico.",
      "social": "El tema político o electoral no recibe pauta en LinkedIn.",
      "midia": "Prohibited Content: Political. Rechazo garantizado.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Políticas de publicidad",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "linkedin-saude-antes-depois",
      "p": "LinkedIn",
      "v": "no",
      "tags": [
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Antes y después y promesa de salud en LinkedIn",
      "a": "No pasa. La política de LinkedIn prohíbe anuncios con afirmaciones irreales o engañosas de mejora de salud, dieta y adelgazamiento incluidos, y las directrices de salud de LinkedIn citan la imagen de antes y después entre lo que no entra. LinkedIn además se reserva el derecho de restringir cualquier anuncio de salud.",
      "social": "Sin antes y después, sin número de kilos, sin cura. Incluso en un post corporativo.",
      "midia": "Prohibited Content: Health Matters. Revisa pieza y texto antes de patrocinar.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Políticas de publicidad",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "linkedin-financeiro",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Crédito y producto financiero en LinkedIn",
      "a": "Se promociona, como categoría restringida. La política de LinkedIn trata préstamos, hipotecas, crédito, inversiones y asesoría de inversión como contenido restringido, y prohíbe esquemas, pirámides y “oportunidades” fraudulentas. Un anuncio de producto financiero debe cumplir la ley local y puede exigir autorización por país.",
      "social": "Un post de crédito puede recibir pauta; deja el texto sin promesa de retorno y sin “aprobación garantizada”.",
      "midia": "Restricted Content: Financial. Revisa la exigencia de autorización en el país de pauta.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Políticas de publicidad",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-video-spark",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Formato",
        "Música y audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Video que ya está en el perfil de TikTok",
      "a": "Se promociona vía Spark Ads: medios usa el post del perfil como anuncio por el Ads Manager, con la cuenta vinculada o con un código de autorización. Lo que más traba es el sonido: tiene que ser original o de la Commercial Music Library. La música general o en tendencia no vale en anuncios.",
      "social": "Video que va a recibir pauta: sonido original o de la Commercial Music Library.",
      "midia": "Spark Ads por cuenta vinculada (sin código) o post autorizado (código). Revisa el sonido antes.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library?lang=es",
      "srcLabel": "TikTok: Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=es",
          "l": "TikTok: Guía de creación de Spark Ads"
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
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post de foto en TikTok (modo foto o carrusel)",
      "a": "No se promociona. La doc de TikTok dice que Spark Ads solo promociona video; el carrusel de imágenes solo corre con identidad personalizada, es decir, como anuncio creado en la campaña. Y aun como dark post no sirve para interacción: los objetivos aceptados son Tráfico, Conversiones web, Promoción de app y Generación de leads. Si el cliente pide interacción o visualizaciones, la foto queda fuera de cualquier modo. Para recibir pauta en TikTok, video.",
      "social": "En TikTok, el post que va a recibir pauta es video. La foto se queda en orgánico.",
      "midia": "Spark Ads no toma foto. Carrusel de imágenes solo como dark post y solo en Tráfico, Conversión, App o Leads.",
      "src": "https://ads.tiktok.com/help/article/specifications-for-carousel-ads?lang=es",
      "srcLabel": "TikTok: Especificaciones de Carousel Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/how-to-create-a-carousel-ad-in-tiktok-ads-manager?lang=es",
          "l": "TikTok: Cómo crear un Carousel Ad"
        },
        {
          "u": "https://ads.tiktok.com/resources/help/article/how-to-set-up-an-automotive-ads-campaign?lang=es",
          "l": "TikTok: \"Spark Ads solo promociona video\" (doc)"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc",
      "specs": {
        "title": "Si algún día es dark post (Carousel Ad), las specs oficiales",
        "items": [
          "Objetivos aceptados: Tráfico, Conversiones web, Promoción de app, Generación de leads. Interacción y Visualizaciones de video no entran",
          "De 2 a 35 imágenes, JPG o PNG, cada una preferiblemente hasta 100 KB",
          "Resolución: 1200×628 (horizontal), 640×640 (cuadrada) o 720×1280 (vertical)",
          "Un texto, un botón de CTA y un único enlace de destino para todas las imágenes (el enlace es obligatorio, el formato es de clic)",
          "Música opcional (biblioteca de TikTok o carga propia); el sonido debe estar liberado para uso comercial",
          "Consejo del propio TikTok: 3 o de 7 a 9 imágenes rinden mejor"
        ]
      }
    },
    {
      "id": "tiktok-autorizar-spark",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Acceso y cuenta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Autorizar un post para Spark Ads",
      "a": "Dos caminos. Cuenta de TikTok vinculada al Ads Manager (la tuya o la del cliente): los posts ya aparecen como Spark Ads, sin código. Post de un creador o de una cuenta no vinculada: el dueño abre el video en la app, toca los tres puntos, entra en Configuración de anuncios, activa la autorización y genera el código. En el Administrador, el camino es Herramientas, Biblioteca de creativos, Spark Ads, Autorizar post de TikTok, pegar el código. La autorización tiene vencimiento (hasta 365 días) y se pueden validar hasta 20 códigos a la vez.",
      "social": "Si medios pide el código: video, tres puntos, Configuración de anuncios, activar autorización, generar el código.",
      "midia": "Herramientas › Biblioteca de creativos › Spark Ads › Autorizar post. Hasta 365 días, hasta 20 códigos por lote.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=es",
      "srcLabel": "TikTok: Guía de creación de Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-faq?lang=es",
          "l": "TikTok: Preguntas frecuentes de Spark Ads"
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
        "Música y audio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Música viral en un post de marca",
      "a": "No. Las cuentas Business y los anuncios solo pueden usar la Commercial Music Library. Las músicas en tendencia de la biblioteca general son de uso personal, y TikTok escanea el audio al subir: en contenido comercial, la pista puede silenciarse o el video eliminarse.",
      "social": "Cuenta Business y post que va a recibir pauta: Commercial Music Library.",
      "midia": "Un sonido fuera de la CML se rechaza o se silencia. Revisa antes de autorizar.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library?lang=es",
      "srcLabel": "TikTok: Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help",
          "l": "TikTok Business: Centro de ayuda"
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
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Cambiar el texto después de autorizar el Spark Ad",
      "a": "No se puede. La doc de TikTok avisa: después de que el post se autoriza como anuncio, el texto no se puede editar, y el Ads Manager muestra el nombre y el texto del post tal como están. El texto tiene que estar en su versión final antes de generar el código o de seleccionar el post.",
      "social": "Revisa el texto antes de autorizar. Después no lo toques.",
      "midia": "El texto del Spark Ad es el texto del post. Si hay que cambiarlo, es post nuevo y autorización nueva.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=es",
      "srcLabel": "TikTok: Guía de creación de Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads?lang=es",
          "l": "TikTok: Sobre Spark Ads"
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
        "Acceso y cuenta",
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Video privado, video largo o borrar el video durante la campaña",
      "a": "Tres reglas de la doc. Un video privado pasa a público cuando entra en una campaña, y la privacidad no puede cambiar mientras el anuncio corre. Un video para Spark Ad tiene como máximo 10 minutos; fuera de eso, no hay restricción de proporción, resolución, duración mínima ni tamaño. Y para borrar el video de la cuenta primero hay que quitar la autorización de Spark Ad. Un post baneado por TikTok también se rechaza en el Ads Manager.",
      "social": "No borres ni pongas en privado un video que está corriendo como anuncio. Avisa a medios primero.",
      "midia": "El video pasa a público al entrar en la campaña. Hasta 10 minutos. Para que social lo borre, desautoriza antes.",
      "src": "https://ads.tiktok.com/help/article/spark-ads?lang=es",
      "srcLabel": "TikTok: Sobre Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=es",
          "l": "TikTok: Guía de creación de Spark Ads"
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
        "Formato",
        "Acceso y cuenta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Live en TikTok",
      "a": "Se puede, por dos caminos en el Ads Manager. Sin tienda: el objetivo Interacción con la comunidad incluye “promover tu transmisión en vivo”, con la cuenta vinculada. Con TikTok Shop: LIVE Shopping Ads, que desde julio de 2025 corren solo en campaña GMV Max; exigen la tienda conectada a la cuenta publicitaria, la identidad de la cuenta que va a transmitir, público 18+ y la live empezando dentro de las 48 horas del horario previsto. No hace falta un video publicado antes: la opción “Real-time LIVE” usa la propia transmisión. El botón Promocionar dentro de la app lo ignoramos.",
      "social": "Live que va a recibir pauta: avisa a medios con anticipación, cuenta vinculada y horario cerrado (ventana de 48 h en el caso de tienda).",
      "midia": "Sin Shop: Community interaction › promover live. Con Shop: LIVE GMV Max, identidad de la cuenta, 18+, inicio dentro de 48 h.",
      "src": "https://ads.tiktok.com/help/article/live-shopping-ads?lang=es",
      "srcLabel": "TikTok: LIVE Shopping Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/choose-right-objective?lang=es",
          "l": "TikTok: Cómo elegir el objetivo"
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
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Política y elecciones en TikTok",
      "a": "Prohibido. TikTok no acepta publicidad política pagada, y la regla también vale para el contenido de marca: un creador pagado para hacer contenido político entra en la prohibición.",
      "social": "El tema político o electoral no recibe pauta en TikTok.",
      "midia": "Political advertising: prohibido en cualquier formato pagado.",
      "src": "https://www.tiktok.com/legal/page/global/bc-policy/en",
      "srcLabel": "TikTok: Política de contenido de marca",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-financeiro",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Sector regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Crédito y producto financiero en TikTok",
      "a": "Se promociona, con exigencias. La política de servicios financieros de TikTok, en la sección Brasil, acepta el anuncio si el anunciante tiene licencia de las autoridades locales, cumple las exigencias de divulgación (disclaimers) y restringe el público a mayores de 18. Promesas de enriquecerse rápido, pirámides y ofertas demasiado buenas para ser verdad quedan fuera.",
      "social": "Un post de crédito puede recibir pauta; texto sin “gana fácil”, con la información obligatoria.",
      "midia": "Financial Services, Brazil: licencia, disclaimers, 18+. Guarda el comprobante de la licencia para la revisión.",
      "src": "https://ads.tiktok.com/help/article/tiktok-ads-policy-financial-services?lang=es",
      "srcLabel": "TikTok: Política de servicios financieros",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-antes-depois",
      "p": "TikTok",
      "v": "no",
      "tags": [
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Antes y después, cuerpo y adelgazamiento en TikTok",
      "a": "No pasa. La política de control de peso e imagen corporal de TikTok prohíbe anuncios y páginas de destino que avergüencen el cuerpo, sugieran un tipo de cuerpo ideal o prometan una vida mejor por un cambio de peso o apariencia. Los productos para adelgazar, cuando se permiten, corren con restricción de edad y licencia; la cirugía de adelgazamiento solo con autorización del representante comercial. Un video con antes y después se rechaza.",
      "social": "En TikTok, nada de antes y después, báscula o “cuerpo ideal”. Producto para adelgazar, ni lo publiques pensando en pauta.",
      "midia": "Weight Management and Body Image: rechazo por imagen corporal; productos restringidos, 18+, licencia.",
      "src": "https://ads.tiktok.com/help/article/tiktok-ads-policy-weight-management?lang=es",
      "srcLabel": "TikTok: Control de peso e imagen corporal",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-link-destino",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Formato",
        "Contenido y claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Qué formatos necesitan enlace en TikTok",
      "a": "Spark Ads: el enlace va en el anuncio, no en el video. Al crear el Spark Ad, medios define el destino (página, app o formulario) después de elegir el post; con objetivo de tráfico, conversión, app o leads ese destino es obligatorio, y el botón aparece sobre el video. Con interacción con la comunidad o visualizaciones, el Spark Ad corre sin enlace, llevando al perfil o al propio video. El carrusel de imágenes (Carousel Ad) es otra historia: solo existe como dark post, exige un único enlace de destino para todas las imágenes y solo acepta objetivos de clic.",
      "social": "En TikTok no hace falta enlace en el video ni en el texto. Si el objetivo es clic, manda la URL para que medios la ponga en el anuncio.",
      "midia": "Spark Ad: destino definido en la etapa Ad details; obligatorio en Traffic, Conversions, App y Lead Gen. Carousel Ad: enlace único obligatorio.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=es",
      "srcLabel": "TikTok: Guía de creación de Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/specifications-for-carousel-ads?lang=es",
          "l": "TikTok: Especificaciones de Carousel Ads"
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
        "Formato",
        "Acceso y cuenta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "¿Un video del perfil en Kwai puede recibir pauta?",
      "a": "Solo video público, uno por pedido. La única documentación pública de Kwai sobre poner pauta en un post del perfil es la de Impulsar (Booster), dentro de la app: cuenta de creador o comercial, registro y auditoría, video público elegido en el centro de Impulsar, un video por pedido, objetivos de visualizaciones, seguidores o visitas al sitio. Kwai for Business (el administrador) no tiene doc pública sobre usar publicación existente; el acceso es por contacto comercial. La foto no aparece en ningún lado.",
      "social": "En Kwai, el post que va a recibir pauta es video público. La foto se queda en orgánico.",
      "midia": "Documentado solo el Impulsar en la app. Por Kwai for Business, confirma con atención al cliente antes de prometer.",
      "src": "https://www.kwai.com/pt-BR/support/booster/o-que-e-o-impulsionamento-de-ads",
      "srcLabel": "Kwai: Qué es el impulso",
      "more": [
        {
          "u": "https://www.kwai.com/pt-BR/support/booster/why-isnt-there-this-function",
          "l": "Kwai: Por qué no tengo esta función"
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
        "Contenido y claims",
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Por qué Kwai rechaza el video en la revisión",
      "a": "La doc de Kwai lista lo que el video necesita para pasar: ser público y ya aprobado, seguir las normas de la comunidad, ser original y sin marca de agua de otra plataforma, no tener contenido ilegal ni producto regulado. Y un detalle que atrapa a las marcas: no puede tener carácter de marketing o publicidad. Un video que parece comercial reprueba la revisión.",
      "social": "Un video con cara de anuncio, marca de agua de TikTok o producto regulado no pasa. Contenido nativo, original y público.",
      "midia": "Rechazo en la revisión: revisa marca de agua, originalidad y tono comercial antes de volver a intentar.",
      "src": "https://www.kwai.com/pt-BR/support/booster/por-que-a-revisao-do-trabalho-falhou",
      "srcLabel": "Kwai: Por qué falló la revisión",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    }
  ],
  "BOAS": [
    {
      "grupo": "Antes de publicar",
      "itens": [
        {
          "t": "La lista de la semana",
          "d": "Cierra con medios qué posts van a recibir presupuesto antes de producir. Evita rehacer un post por la música o el formato."
        },
        {
          "t": "Carpeta de pistas liberadas",
          "d": "Una carpeta solo con audio propio o licenciado. El post que va a recibir pauta usa de ahí."
        },
        {
          "t": "Guarda los archivos originales",
          "d": "Fotos y videos sueltos, en alta. Si hay que republicar el post, no se empieza de cero."
        }
      ]
    },
    {
      "grupo": "En la pieza",
      "itens": [
        {
          "t": "La primera imagen se sostiene sola",
          "d": "En el carrusel, es la que aparece en el feed y en el anuncio. Mensaje y marca ya en la primera tarjeta."
        },
        {
          "t": "Prueba en el celular",
          "d": "Texto legible a 360 px de ancho. Si hay que hacer zoom, está chico."
        },
        {
          "t": "Zona segura en Reels y Stories",
          "d": "Pie y lateral derecho libres de texto; ahí entran el texto, el botón y los íconos."
        }
      ]
    },
    {
      "grupo": "En el texto",
      "itens": [
        {
          "t": "La primera línea es el anuncio",
          "d": "Es lo que aparece antes del “más”. Beneficio claro, sin pregunta sobre la persona."
        },
        {
          "t": "Llamada a la acción explícita",
          "d": "Di qué hacer: “más información”, “habla con nosotros”. El enlace en el texto de Instagram no es clicable; el botón del anuncio sí."
        }
      ]
    },
    {
      "grupo": "Después de publicado",
      "itens": [
        {
          "t": "No toques un post que está corriendo",
          "d": "Acuerda con medios antes de editar o archivar. Tocar el post toca el anuncio."
        },
        {
          "t": "Los comentarios del anuncio caen en el post",
          "d": "Responde social. Define quién modera y en cuánto tiempo."
        },
        {
          "t": "Avisa el plazo de la oferta",
          "d": "Un post con fecha o promoción hay que pausarlo cuando termina. Medios no lo sabe solo."
        }
      ]
    }
  ],
  "UI": {
    "stamp": {
      "ok": "Sí",
      "no": "No",
      "dep": "Depende"
    },
    "viewSocial": "Vista: contenido / social",
    "viewMidia": "Vista: medios pagos",
    "best": "★ Mejor respuesta para tu búsqueda",
    "social": "Social",
    "midia": "Medios",
    "verified": "verificado",
    "fonteDoc": "doc oficial",
    "fontePratica": "experiencia en cuentas",
    "fonte": "fuente:",
    "copyLink": "copiar enlace",
    "wa": "enviar por WhatsApp",
    "copyAns": "copiar respuesta",
    "report": "¿viste un error?",
    "one": "pregunta",
    "many": "preguntas",
    "of": "de",
    "search": "búsqueda:",
    "officialSrc": "Fuente oficial:",
    "linkCopied": "enlace copiado",
    "ansCopied": "respuesta copiada",
    "general": "General",
    "generalLabel": "Sugerencia general (corrección o buena práctica)",
    "sending": "Enviando…",
    "sendFail": "no se pudo enviar ahora, intenta de nuevo",
    "send": "Enviar",
    "sendQ": "Enviar pregunta",
    "qSent": "pregunta enviada",
    "version": "versión",
    "updated": "actualizado el",
    "shareTitle": "¿Se puede promocionar?",
    "shareText": "¿Se puede promocionar? Qué puede y qué no puede recibir pauta en Meta, Google/YouTube, LinkedIn, TikTok y Kwai, con la fuente oficial:",
    "siteCopied": "enlace de la guía copiado",
    "idxOpen": "Índice y filtros",
    "idxClose": "Cerrar índice",
    "dateFmt": "dmy"
  }
};
