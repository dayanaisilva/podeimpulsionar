# -*- coding: utf-8 -*-
ES = {
"lang": "es", "ogLocale": "es_LA",
"dataHeader": "Base de datos de la guía. Cada pregunta tiene fuente oficial, fecha de verificación y tipo de fuente (doc = documentación de la plataforma; pratica = experiencia en las cuentas que operamos).",
"ui": {
  "stamp": {"ok": "Sí", "no": "No", "dep": "Depende"},
  "viewSocial": "Vista: contenido / social", "viewMidia": "Vista: medios pagos",
  "best": "★ Mejor respuesta para tu búsqueda", "social": "Social", "midia": "Medios",
  "verified": "verificado", "fonteDoc": "doc oficial", "fontePratica": "experiencia en cuentas", "fonte": "fuente:",
  "copyLink": "copiar enlace", "wa": "enviar por WhatsApp", "copyAns": "copiar respuesta", "report": "¿viste un error?",
  "one": "pregunta", "many": "preguntas", "of": "de", "search": "búsqueda:", "officialSrc": "Fuente oficial:",
  "linkCopied": "enlace copiado", "ansCopied": "respuesta copiada", "general": "General",
  "generalLabel": "Sugerencia general (corrección o buena práctica)", "sending": "Enviando…",
  "sendFail": "no se pudo enviar ahora, intenta de nuevo", "send": "Enviar", "sendQ": "Enviar pregunta", "qSent": "pregunta enviada",
  "version": "versión", "updated": "actualizado el", "shareTitle": "¿Se puede promocionar?",
  "shareText": "¿Se puede promocionar? Qué puede y qué no puede recibir pauta en Meta, Google/YouTube, LinkedIn, TikTok y Kwai, con la fuente oficial:",
  "siteCopied": "enlace de la guía copiado", "idxOpen": "Índice y filtros", "idxClose": "Cerrar índice", "dateFmt": "dmy"
},
"tags": {"Formato": "Formato", "Música e áudio": "Música y audio", "Conteúdo e claims": "Contenido y claims", "Setor regulado": "Sector regulado", "Acesso e conta": "Acceso y cuenta"},
"check": {
  "social": {
    "title": "Antes de publicar un post que va a recibir pauta",
    "items": [
      "Sonido original o liberado para uso comercial. Música en tendencia, no.",
      "Carrusel solo de imágenes, hasta 10 tarjetas.",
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
"changelog": [
  "Lanzamiento de la guía: Meta, Google/YouTube, LinkedIn y TikTok, con dos vistas (contenido y medios) y fuentes oficiales en cada tarjeta.",
  "Meta: carrusel con foto y video y carrusel con más de 10 tarjetas marcados como \"no se promociona\", según la documentación de Meta.",
  "LinkedIn: carrusel y PDF salen de la promoción; solo imagen única, video, evento y artículo/newsletter entran como post de Página.",
  "TikTok: post de foto marcado como \"no se promociona en la práctica\" (experiencia en las cuentas operadas), aunque la doc describe el Carousel Ad.",
  "TikTok: foto confirmada como \"no se promociona\" por la doc (Spark Ads solo promociona video). La tarjeta ganó las specs oficiales del Carousel Ad por si algún día es dark post.",
  "LinkedIn: documento (PDF) pasa a \"se promociona, con regla de objetivo\", según la doc de posts disponibles para patrocinar; el carrusel de imágenes sigue fuera.",
  "Nuevas preguntas de LinkedIn (documento, varias imágenes y repost, enlace para tráfico, post de una persona), TikTok (texto después de autorizar, video privado y eliminación), Google/YouTube (video privado, Shorts, miniatura y título) y Kwai (video del perfil, revisión)."
],
"boas": [
  {"grupo": "Antes de publicar", "itens": [
    {"t": "La lista de la semana", "d": "Cierra con medios qué posts van a recibir presupuesto antes de producir. Evita rehacer un post por la música o el formato."},
    {"t": "Carpeta de pistas liberadas", "d": "Una carpeta solo con audio propio o licenciado. El post que va a recibir pauta usa de ahí."},
    {"t": "Guarda los archivos originales", "d": "Fotos y videos sueltos, en alta. Si hay que republicar el post, no se empieza de cero."}
  ]},
  {"grupo": "En la pieza", "itens": [
    {"t": "La primera imagen se sostiene sola", "d": "En el carrusel, es la que aparece en el feed y en el anuncio. Mensaje y marca ya en la primera tarjeta."},
    {"t": "Prueba en el celular", "d": "Texto legible a 360 px de ancho. Si hay que hacer zoom, está chico."},
    {"t": "Zona segura en Reels y Stories", "d": "Pie y lateral derecho libres de texto; ahí entran el texto, el botón y los íconos."}
  ]},
  {"grupo": "En el texto", "itens": [
    {"t": "La primera línea es el anuncio", "d": "Es lo que aparece antes del “más”. Beneficio claro, sin pregunta sobre la persona."},
    {"t": "Llamada a la acción explícita", "d": "Di qué hacer: “más información”, “habla con nosotros”. El enlace en el texto de Instagram no es clicable; el botón del anuncio sí."}
  ]},
  {"grupo": "Después de publicado", "itens": [
    {"t": "No toques un post que está corriendo", "d": "Acuerda con medios antes de editar o archivar. Tocar el post toca el anuncio."},
    {"t": "Los comentarios del anuncio caen en el post", "d": "Responde social. Define quién modera y en cuánto tiempo."},
    {"t": "Avisa el plazo de la oferta", "d": "Un post con fecha o promoción hay que pausarlo cuando termina. Medios no lo sabe solo."}
  ]}
],
"cards": {
  "meta-carrossel-misto": {
    "q": "Carrusel que mezcla foto y video",
    "a": "No se promociona. Cuando Meta lista lo que acepta como publicación existente, el carrusel entra solo en su versión de imágenes. Un carrusel que mezcla foto y video vuelve del Administrador de anuncios como no elegible, y no hay botón escondido que lo resuelva. Si la idea necesita video, el video va en un post propio (o en un Reel), y ese es el post que recibe el presupuesto.",
    "social": "El carrusel que va a recibir pauta es solo de imágenes. El video va aparte.",
    "midia": "No aparece en “usar publicación existente”. Vuelve a social con el motivo; no se sube un dark post en su lugar.",
    "srcLabel": "Meta: Usar publicaciones como anuncios", "more": ["Meta: Tipos de medios de publicación existente"]
  },
  "meta-carrossel-mais-de-10": {
    "q": "Carrusel con más de 10 tarjetas",
    "a": "No se promociona. Instagram deja publicar hasta 20 tarjetas en orgánico, pero el anuncio de carrusel de Meta va de 2 a 10. A partir de la tarjeta 11 el post supera el límite y no entra como publicación existente. Para promocionar, el carrusel cierra en 10.",
    "social": "¿Tiene más de 10 tarjetas? Divide en dos posts y promociona el primero.",
    "midia": "Con más de 10 tarjetas el post no es elegible. Límite del formato: 2 a 10.",
    "srcLabel": "Meta Business: Especificaciones del carrusel", "more": ["Meta: Specs de carrusel en el feed de Instagram"]
  },
  "meta-imagem-ou-carrossel-fotos": {
    "q": "Imagen única o carrusel solo de fotos",
    "a": "Se promociona. Son los dos formatos de feed que menos trabajo dan. El carrusel entra entero, con las tarjetas en el orden en que están en el perfil. Lo que lo tumba siempre es otra cosa: música protegida, sticker interactivo, filtro.",
    "social": "Imagen en buena resolución, texto legible en el celular y nada de música en tendencia en la publicación.",
    "midia": "Selecciona en “usar publicación existente”. El carrusel viene con todas las tarjetas.",
    "srcLabel": "Meta: Usar publicaciones como anuncios", "more": ["Meta: Normas de publicidad"]
  },
  "meta-musica-direito-autoral": {
    "q": "Post con música en tendencia o con derechos de autor",
    "a": "No se promociona. Las pistas en tendencia de la biblioteca de Instagram están liberadas para uso personal, no para anuncios. Meta escanea el audio, encuentra la pista protegida y marca el post como no elegible. No se puede cambiar el sonido después de publicar, así que un post así solo sirve para orgánico. Para promocionar, el post tiene que nacer con audio propio, pista libre de derechos o música licenciada para publicidad.",
    "social": "El post que va a recibir pauta usa audio propio o pista liberada. La música en tendencia queda para los posts que serán solo orgánicos.",
    "midia": "Llega no elegible. Pide republicar con sonido liberado; no lo recrees como dark post.",
    "srcLabel": "Meta: Usar publicaciones como anuncios", "more": ["Meta: Normas de publicidad"]
  },
  "meta-reels": {
    "q": "Reels",
    "a": "Se promociona, siempre que el Reel no cargue nada de terceros: música con copyright, GIF, sticker interactivo o filtro de cámara. Un elemento clicable también lo tumba. Un Reel grabado limpio pasa sin problema.",
    "social": "Reel para promocionar: sin filtro de terceros, sin GIF, sin sticker interactivo, sonido liberado.",
    "midia": "Si llega no elegible, es uno de esos elementos. Pide el Reel republicado sin él.",
    "srcLabel": "Meta: Usar publicaciones como anuncios", "more": ["Meta Business: Sobre publicaciones promocionadas"]
  },
  "meta-stories": {
    "q": "Stories",
    "a": "Se promociona mientras esté al aire, y solo si es de una tarjeta. Las Stories de varias tarjetas no entran. Valen efectos y stickers del propio Instagram; un filtro de terceros quita la elegibilidad. Expiró, se acabó.",
    "social": "Story para promocionar: una tarjeta, efectos nativos, y avisa a medios antes de que expire.",
    "midia": "En “usar publicación existente” solo aparecen Stories activas y de una tarjeta.",
    "srcLabel": "Instagram: Promocionar una historia", "more": ["Meta: Usar publicaciones como anuncios"]
  },
  "meta-gerenciador-nao-deixa": {
    "q": "El Administrador no deja usar el post",
    "a": "Casi siempre es uno de dos motivos. El primero es el contenido: música protegida, filtro, elemento interactivo, carrusel mixto, más de 10 tarjetas, post compartido, álbum, IGTV o post publicado antes de que la cuenta fuera profesional. En esos casos el post no se promociona y necesita uno nuevo, publicado bien. El segundo es el acceso: cuenta que no es profesional, Instagram sin Página vinculada, cuenta publicitaria faltante o tu usuario sin el rol correcto. Si la cuenta o el activo tiene una restricción de Meta, se traba hasta resolverlo.",
    "social": "Si medios te devuelve el post con el motivo, no es capricho. Republica bien.",
    "midia": "Mira el motivo en la pantalla de selección. Contenido: devuelve a social. Acceso: revisa roles en la Página y en la cuenta publicitaria.",
    "srcLabel": "Meta: Usar publicaciones como anuncios", "more": ["Meta Business: Problemas al promocionar"]
  },
  "meta-filtro-figurinha": {
    "q": "Post con filtro o sticker interactivo",
    "a": "No se promociona. El filtro y cualquier elemento interactivo o clicable dejan el post afuera. Como no se puede quitar después de publicado, la salida es publicar de nuevo sin el recurso.",
    "social": "Filtro y sticker interactivo solo en el post que se quedará en orgánico.",
    "midia": "No elegible. Pide republicar sin el recurso.",
    "srcLabel": "Meta: Usar publicaciones como anuncios", "more": ["Instagram: Promocionar una historia"]
  },
  "meta-credito-financeiro": {
    "q": "Post de crédito o producto financiero",
    "a": "Se promociona, con reglas. Crédito y servicios financieros entran en las Categorías especiales de anuncios de Meta. Eso recorta parte de la segmentación (edad restringida, género y código postal, por ejemplo), obliga a marcar la categoría en la campaña y limita el público a mayores de 18.",
    "social": "Este tema tiene menos segmentación disponible. Alinea la expectativa de alcance con medios antes.",
    "midia": "Marca la Categoría especial en la campaña. Sin edad restringida, género ni código postal; público 18+.",
    "srcLabel": "Meta: Categorías especiales de anuncios", "more": ["Meta: Servicios financieros"]
  },
  "meta-dado-bancario": {
    "q": "Pedir datos bancarios o de la tarjeta en el post",
    "a": "No se puede, en ningún caso. Un anuncio de producto financiero no puede pedir datos personales ni financieros: cuenta, tarjeta, número de ruta. Meta lo trata como violación de privacidad. Como el texto del post se convierte en el texto del anuncio, la regla vale también para el texto.",
    "social": "Nada de “mándanos tu documento/cuenta” en la pieza ni en el texto. Apunta al canal oficial.",
    "midia": "Se rechaza por violación de privacidad. Revisa texto y destino.",
    "srcLabel": "Meta: Servicios financieros", "more": ["Meta: Categorías especiales de anuncios"]
  },
  "meta-politico-social": {
    "q": "Tema social, elecciones o política",
    "a": "Se promociona después de un trámite. Meta exige autorización previa y la etiqueta “pagado por”. En Brasil el proceso pasa por documento de identidad fiscal, comprobante de domicilio y verificación en dos pasos. Hasta que no se complete, el anuncio no corre.",
    "social": "Primero la autorización. No prometas fecha de salida sin consultar con medios.",
    "midia": "Completa la autorización de anuncios sobre temas sociales, elecciones o política en la cuenta y usa la etiqueta “pagado por”.",
    "srcLabel": "Meta: Temas sociales, elecciones o política", "more": ["Meta: Normas de publicidad"]
  },
  "meta-regra-20-texto": {
    "q": "La regla del 20 % de texto en la imagen",
    "a": "Terminó en 2020. El texto en la pieza ya no se rechaza ni baja la entrega por regla. Lo que sigue valiendo es el sentido común: una pieza atiborrada de texto desaparece en el celular y suele rendir menos.",
    "social": "Puede haber texto en la pieza. Mantenlo legible en el celular y deja lo esencial en el texto del post.",
    "midia": "Sin bloqueo por texto. Una pieza cargada tiende a entregar peor, pero no es regla.",
    "srcLabel": "Meta: Normas de publicidad", "more": []
  },
  "meta-atributos-pessoais": {
    "q": "Frases como “¿tienes sobrepeso?”",
    "a": "No se puede. Meta prohíbe anuncios que afirmen o insinúen una característica de quien los ve: edad, salud, religión, dinero, orientación. Una frase con “tú” que apunte a un atributo cae (“¿más de 50?”, “¿cansada de no bajar de peso?”). El texto del post es el texto del anuncio, así que la regla vale para el texto. La salida es hablar del producto, no de la persona: “reduce líneas de expresión” en vez de “acaba con tus arrugas”.",
    "social": "Evita el “tú” que señala una característica de la persona, en la pieza y en el texto. Habla del producto.",
    "midia": "Rechazo clásico por atributos personales. El texto tiene que cambiar antes de promocionar.",
    "srcLabel": "Meta: Atributos personales", "more": []
  },
  "meta-antes-e-depois": {
    "q": "Foto de antes y después (adelgazamiento, estética)",
    "a": "No se puede. Meta bloquea el antes y después y cualquier imagen que genere una autopercepción negativa (cuerpo en la báscula, dedo pellizcando grasa) para vender dieta, adelgazamiento o estética. La transformación por un procedimiento estético entra en la misma lista. Lo que pasa es el servicio ocurriendo y el resultado sin comparación.",
    "social": "Sin antes y después, sin báscula, sin pellizcar grasa.",
    "midia": "Políticas de Salud y bienestar y de Salud y apariencia personal. Público 18+ para adelgazamiento y estética.",
    "srcLabel": "Meta: Salud y bienestar", "more": ["Meta: Salud y apariencia personal"]
  },
  "meta-promessa-resultado": {
    "q": "Prometer resultados (“baja 5 kg en un mes”)",
    "a": "No se puede. Prometer resultados en salud, adelgazamiento o ganancia de dinero (“baja 5 % de tu peso en un mes”, “gana 1.000 al mes”) está prohibido, y el clickbait va junto. Vale para la pieza y para el texto. Un descargo no salva una promesa imposible.",
    "social": "Nada de cifras ni plazos. “Acompañamiento para adelgazar con salud” en lugar de “5 kg en 30 días”.",
    "midia": "Política de Resultados poco realistas. Una promesa en el texto hace rechazar la promoción.",
    "srcLabel": "Meta: Resultados poco realistas", "more": []
  },
  "meta-marca-dagua": {
    "q": "Video con marca de agua de TikTok en Reels",
    "a": "Evítalo. Meta pide no publicar video con marca de agua de otra red ni contenido visiblemente reciclado. El alcance orgánico cae y, al promocionar, el sistema lo señala como repetido. Exporta sin marca de agua antes de publicar.",
    "social": "Exporta sin marca de agua o graba directo en la app de destino.",
    "midia": "Un video con logo de otra red entrega peor y puede ser señalado. Pide republicarlo limpio.",
    "srcLabel": "Meta: Contenido no original", "more": []
  },
  "google-proibido": {
    "q": "Lo que Google no deja anunciar",
    "a": "Hay una lista cerrada: productos falsificados, productos o servicios peligrosos, contenido que ayude a engañar a alguien y material inapropiado. Además, prácticas prohibidas, como intentar engañar al sistema de anuncios. La reincidencia puede suspender la cuenta.",
    "social": "Si el contenido huele a falsificado, peligroso o engañoso, ni lo produzcas.",
    "midia": "El contenido prohibido se rechaza y, repetido, suspende la cuenta.",
    "srcLabel": "Google Ads: Descripción general de las políticas", "more": ["Google Ads: Derechos de autor"]
  },
  "google-musica-youtube": {
    "q": "Video del canal con música que no es tuya",
    "a": "Solo con derecho de uso. Para anunciar con contenido protegido, música incluida, necesitas ser dueño o tener autorización, y Google además pide certificación para correr con contenido de terceros. Sin eso, se rechaza. Un video que será anuncio en YouTube usa pista propia, de biblioteca licenciada o con licencia para publicidad.",
    "social": "Video que va a recibir pauta: pista propia o licenciada.",
    "midia": "Derecho o licencia más certificación. Guarda el comprobante.",
    "srcLabel": "Google Ads: Requisitos de los anuncios de video", "more": ["Google Ads: Derechos de autor"]
  },
  "google-financeiro": {
    "q": "Servicio financiero o crédito en Google",
    "a": "Se puede, como contenido restringido. Debe cumplir la ley local y, en varios países, mostrar la divulgación obligatoria o tener certificación como anunciante. Dentro de eso, corre.",
    "social": "Deja espacio en la pieza para la divulgación obligatoria.",
    "midia": "Restringido: certificación del anunciante y descargos en el destino, según el país.",
    "srcLabel": "Google Ads: Descripción general de las políticas", "more": []
  },
  "google-restritos": {
    "q": "Alcohol, apuestas, medicamentos, contenido adulto",
    "a": "Restringido, no prohibido. Corre solo con condiciones específicas: segmentación limitada, certificación o habilitación por región. Nunca suelto.",
    "social": "Los temas sensibles tienen límite de público. Alinea antes.",
    "midia": "Revisa segmentación, certificación y disponibilidad por país antes de prometer la pauta.",
    "srcLabel": "Google Ads: Descripción general de las políticas", "more": []
  },
  "google-marca-terceiro": {
    "q": "Marca de otra empresa en el anuncio",
    "a": "Depende. La marca registrada es un tema restringido en Google, con reglas para cuándo el término puede aparecer en el texto o en la palabra clave. Sin autorización del dueño, el rechazo es casi seguro.",
    "social": "Sin nombre ni logo de otra marca en la pieza.",
    "midia": "Con autorización del dueño, solicita la habilitación. Sin ella, ni lo intentes.",
    "srcLabel": "Google Ads: Descripción general de las políticas", "more": []
  },
  "linkedin-formatos": {
    "q": "Qué posts de la Página se promocionan en LinkedIn",
    "a": "Imagen única, video, documento (PDF), evento, artículo y newsletter. La doc de LinkedIn dice que la mayoría de los posts de la Página pueden patrocinarse como anuncio de imagen única o de video, y que el formato del anuncio tiene que coincidir con el medio del post. Lo que no entra: post con varias imágenes y repost. El carrusel de imágenes solo existe como anuncio creado directo en el Administrador de campañas, es decir, dark post. En la práctica, el “carrusel” que se promociona en LinkedIn es el documento.",
    "social": "Para promocionar en LinkedIn: imagen única, video, documento (PDF), evento o artículo/newsletter. Varias imágenes en el mismo post y repost, no.",
    "midia": "Sponsored Content con “buscar contenido existente”, en el mismo formato del post. El carrusel de imágenes es solo Direct Sponsored Content.",
    "srcLabel": "LinkedIn: Posts disponibles para patrocinar", "more": ["LinkedIn: Sponsored Content"]
  },
  "linkedin-documento": {
    "q": "Documento (PDF, el “carrusel” de LinkedIn)",
    "a": "Se promociona, con regla de objetivo. El post de documento de la Página entra como Document ad por “buscar contenido existente”, pero la doc exige objetivo de reconocimiento de marca o interacción. Con generación de leads no se puede usar post orgánico; ahí el documento solo corre como anuncio creado en el Administrador, con formulario, que es dark post. Quien quiere promocionar el PDF del perfil pide interacción o reconocimiento.",
    "social": "El PDF que va a recibir pauta se sube como documento en el post de la Página. Es la única forma de que un carrusel se promocione en LinkedIn.",
    "midia": "Document ad con “buscar contenido existente”, objetivo reconocimiento o interacción. Lead gen no acepta post orgánico.",
    "srcLabel": "LinkedIn: Posts disponibles para patrocinar", "more": ["LinkedIn: Crear Document ads"]
  },
  "linkedin-varias-imagens-repost": {
    "q": "Post con varias imágenes o repost",
    "a": "No se promociona. La doc de LinkedIn es directa: no se puede patrocinar un post que sea repost ni un post con múltiples imágenes. Si la idea necesita más de una imagen, el camino que se promociona es el documento (PDF) o un video. E imagen con video en el mismo post no existe en LinkedIn orgánico.",
    "social": "Más de una imagen en el post de LinkedIn, solo si es para quedarse en orgánico. Para promocionar: una imagen, un video o un PDF.",
    "midia": "Multi-imagen y repost no aparecen en “buscar contenido existente”. Devuelve a social con el motivo.",
    "srcLabel": "LinkedIn: Posts disponibles para patrocinar", "more": []
  },
  "linkedin-link-site": {
    "q": "Post sin enlace cuando el objetivo es tráfico al sitio",
    "a": "Depende del objetivo. Para visitas al sitio web, conversiones en el sitio o candidaturas, el post patrocinado necesita un enlace de destino. Un post sin enlace solo se promociona con reconocimiento o interacción. Un post con enlace de YouTube entra como anuncio de imagen única.",
    "social": "Si medios va a pedir clics al sitio, el post nace con el enlace en el texto.",
    "midia": "Website visits, website conversions y job applicants exigen URL de destino en el post. Sin enlace, queda en reconocimiento o interacción.",
    "srcLabel": "LinkedIn: Posts disponibles para patrocinar", "more": []
  },
  "linkedin-post-de-pessoa": {
    "q": "Post del perfil de una persona (CEO, empleado)",
    "a": "Se promociona como Thought Leader Ad, con autorización. Medios pide permiso por el Administrador de campañas, la persona aprueba y el post corre con objetivo de reconocimiento o interacción. El anuncio es el post tal cual: sin título, sin texto extra, sin botón de CTA; el enlace que esté en el texto sigue clicable. Solo edita quien lo escribió. Un post de persona con artículo, newsletter, varias imágenes, encuesta o documento no entra.",
    "social": "¿Vas a pedir pauta en un post de tu perfil? Deja el texto final antes de aprobar; después solo tú puedes editarlo.",
    "midia": "Thought Leader Ads: solicita aprobación en el Administrador, objetivo reconocimiento o interacción, formato imagen o video. Sin CTA y sin texto adicional.",
    "srcLabel": "LinkedIn: Posts disponibles para patrocinar", "more": ["LinkedIn: Specs de Thought Leader Ads"]
  },
  "linkedin-acesso": {
    "q": "Acceso para promocionar en LinkedIn",
    "a": "Para patrocinar un post de la Página por el Administrador, tu usuario tiene que ser super admin, content admin o Sponsored Content poster en la Página, y tener acceso a la cuenta publicitaria.",
    "social": "",
    "midia": "Super admin, content admin o Sponsored Content poster en la Página, más acceso a la cuenta publicitaria.",
    "srcLabel": "LinkedIn: Sponsored Content", "more": ["LinkedIn: Guía de formatos"]
  },
  "tiktok-video-spark": {
    "q": "Video que ya está en el perfil de TikTok",
    "a": "Se promociona vía Spark Ads: medios usa el post del perfil como anuncio por el Ads Manager, con la cuenta vinculada o con un código de autorización. Lo que más traba es el sonido: tiene que ser original o de la Commercial Music Library. La música general o en tendencia no vale en anuncios.",
    "social": "Video que va a recibir pauta: sonido original o de la Commercial Music Library.",
    "midia": "Spark Ads por cuenta vinculada (sin código) o post autorizado (código). Revisa el sonido antes.",
    "srcLabel": "TikTok: Commercial Music Library", "more": ["TikTok: Guía de creación de Spark Ads"]
  },
  "tiktok-foto": {
    "q": "Post de foto en TikTok (modo foto o carrusel)",
    "a": "No se promociona. La doc de TikTok dice que Spark Ads solo promociona video; el carrusel de imágenes solo corre con identidad personalizada, es decir, como anuncio creado en la campaña. Y aun como dark post no sirve para interacción: los objetivos aceptados son Tráfico, Conversiones web, Promoción de app y Generación de leads. Si el cliente pide interacción o visualizaciones, la foto queda fuera de cualquier modo. Para recibir pauta en TikTok, video.",
    "social": "En TikTok, el post que va a recibir pauta es video. La foto se queda en orgánico.",
    "midia": "Spark Ads no toma foto. Carrusel de imágenes solo como dark post y solo en Tráfico, Conversión, App o Leads.",
    "srcLabel": "TikTok: Especificaciones de Carousel Ads", "more": ["TikTok: Cómo crear un Carousel Ad", "TikTok: \"Spark Ads solo promociona video\" (doc)"],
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
  "tiktok-autorizar-spark": {
    "q": "Autorizar un post para Spark Ads",
    "a": "Dos caminos. Cuenta de TikTok vinculada al Ads Manager (la tuya o la del cliente): los posts ya aparecen como Spark Ads, sin código. Post de un creador o de una cuenta no vinculada: el dueño abre el video en la app, toca los tres puntos, entra en Configuración de anuncios, activa la autorización y genera el código. En el Administrador, el camino es Herramientas, Biblioteca de creativos, Spark Ads, Autorizar post de TikTok, pegar el código. La autorización tiene vencimiento (hasta 365 días) y se pueden validar hasta 20 códigos a la vez.",
    "social": "Si medios pide el código: video, tres puntos, Configuración de anuncios, activar autorización, generar el código.",
    "midia": "Herramientas › Biblioteca de creativos › Spark Ads › Autorizar post. Hasta 365 días, hasta 20 códigos por lote.",
    "srcLabel": "TikTok: Guía de creación de Spark Ads", "more": ["TikTok: Preguntas frecuentes de Spark Ads"]
  },
  "tiktok-legenda-depois": {
    "q": "Cambiar el texto después de autorizar el Spark Ad",
    "a": "No se puede. La doc de TikTok avisa: después de que el post se autoriza como anuncio, el texto no se puede editar, y el Ads Manager muestra el nombre y el texto del post tal como están. El texto tiene que estar en su versión final antes de generar el código o de seleccionar el post.",
    "social": "Revisa el texto antes de autorizar. Después no lo toques.",
    "midia": "El texto del Spark Ad es el texto del post. Si hay que cambiarlo, es post nuevo y autorización nueva.",
    "srcLabel": "TikTok: Guía de creación de Spark Ads", "more": ["TikTok: Sobre Spark Ads"]
  },
  "tiktok-privado-apagar": {
    "q": "Video privado, video largo o borrar el video durante la campaña",
    "a": "Tres reglas de la doc. Un video privado pasa a público cuando entra en una campaña, y la privacidad no puede cambiar mientras el anuncio corre. Un video para Spark Ad tiene como máximo 10 minutos; fuera de eso, no hay restricción de proporción, resolución, duración mínima ni tamaño. Y para borrar el video de la cuenta primero hay que quitar la autorización de Spark Ad. Un post baneado por TikTok también se rechaza en el Ads Manager.",
    "social": "No borres ni pongas en privado un video que está corriendo como anuncio. Avisa a medios primero.",
    "midia": "El video pasa a público al entrar en la campaña. Hasta 10 minutos. Para que social lo borre, desautoriza antes.",
    "srcLabel": "TikTok: Sobre Spark Ads", "more": ["TikTok: Guía de creación de Spark Ads"]
  },
  "tiktok-musica-viral": {
    "q": "Música viral en un post de marca",
    "a": "No. Las cuentas Business y los anuncios solo pueden usar la Commercial Music Library. Las músicas en tendencia de la biblioteca general son de uso personal, y TikTok escanea el audio al subir: en contenido comercial, la pista puede silenciarse o el video eliminarse.",
    "social": "Cuenta Business y post que va a recibir pauta: Commercial Music Library.",
    "midia": "Un sonido fuera de la CML se rechaza o se silencia. Revisa antes de autorizar.",
    "srcLabel": "TikTok: Commercial Music Library", "more": ["TikTok Business: Centro de ayuda"]
  },
  "google-video-privado": {
    "q": "¿El video tiene que estar público en YouTube para ser anuncio?",
    "a": "Tiene que estar en YouTube, público o no listado. Un video privado no corre. La diferencia: el no listado usado como anuncio no muestra logo, nombre ni información del canal. El video que va a recibir pauta en YouTube se sube al canal antes, y medios usa el enlace.",
    "social": "Sube el video al canal (público o no listado) y manda el enlace a medios. Privado no sirve.",
    "midia": "URL de video de YouTube, público o no listado. El no listado corre sin la identidad del canal.",
    "srcLabel": "Google Ads: Anuncios in-stream saltables", "more": ["Google Ads: Anuncios de video in-feed"]
  },
  "google-shorts": {
    "q": "Shorts del canal como anuncio",
    "a": "Se promociona. Los Shorts entran como anuncio siempre que el video esté en YouTube, público o no listado. La doc recomienda video vertical y de hasta 60 segundos para el feed de Shorts, y el anuncio sale con el nombre y la descripción del canal. Si solo existe la versión horizontal, Google puede generar la vertical.",
    "social": "Short que va a recibir pauta: vertical, corto, en el canal como público o no listado.",
    "midia": "Los Shorts entran en campañas de visualizaciones, alcance y Demand Gen. Vertical y hasta 60 s.",
    "srcLabel": "Google Ads: Anuncios en YouTube Shorts", "more": ["Google Ads: Anuncios de video in-feed"]
  },
  "google-capa-titulo": {
    "q": "Miniatura y título del video en el anuncio in-feed",
    "a": "Se promociona, y la miniatura importa. En el anuncio in-feed medios elige entre cuatro miniaturas del propio video; la miniatura personalizada solo si ya está en YouTube Studio. El título del anuncio lo escribe medios y tiene que reflejar el contenido del video.",
    "social": "Sube la miniatura personalizada en YouTube Studio antes de pedir pauta. Sin eso, medios se queda con las automáticas.",
    "midia": "Miniatura: cuatro opciones del video o la personalizada de Studio. Título y descripción son campos del anuncio.",
    "srcLabel": "Google Ads: Anuncios de video in-feed", "more": []
  },
  "kwai-video-perfil": {
    "q": "¿Un video del perfil en Kwai puede recibir pauta?",
    "a": "Solo video público, uno por pedido. La única documentación pública de Kwai sobre poner pauta en un post del perfil es la de Impulsar (Booster), dentro de la app: cuenta de creador o comercial, registro y auditoría, video público elegido en el centro de Impulsar, un video por pedido, objetivos de visualizaciones, seguidores o visitas al sitio. Kwai for Business (el administrador) no tiene doc pública sobre usar publicación existente; el acceso es por contacto comercial. La foto no aparece en ningún lado.",
    "social": "En Kwai, el post que va a recibir pauta es video público. La foto se queda en orgánico.",
    "midia": "Documentado solo el Impulsar en la app. Por Kwai for Business, confirma con atención al cliente antes de prometer.",
    "srcLabel": "Kwai: Qué es el impulso", "more": ["Kwai: Por qué no tengo esta función"]
  },
  "kwai-revisao": {
    "q": "Por qué Kwai rechaza el video en la revisión",
    "a": "La doc de Kwai lista lo que el video necesita para pasar: ser público y ya aprobado, seguir las normas de la comunidad, ser original y sin marca de agua de otra plataforma, no tener contenido ilegal ni producto regulado. Y un detalle que atrapa a las marcas: no puede tener carácter de marketing o publicidad. Un video que parece comercial reprueba la revisión.",
    "social": "Un video con cara de anuncio, marca de agua de TikTok o producto regulado no pasa. Contenido nativo, original y público.",
    "midia": "Rechazo en la revisión: revisa marca de agua, originalidad y tono comercial antes de volver a intentar.",
    "srcLabel": "Kwai: Por qué falló la revisión", "more": []
  }
},
"html": [
  ('content="Esse post, do jeito que está no perfil, pode receber mídia? Guia de impulsionamento em', 'content="¿Este post, tal como está en el perfil, puede recibir pauta? Guía de promoción en'),
  ("Meta, Google/YouTube, LinkedIn, TikTok e Kwai, com fonte oficial em cada resposta.", "Meta, Google/YouTube, LinkedIn, TikTok y Kwai, con fuente oficial en cada respuesta."),
  ('content="Pode impulsionar? Descubra em segundos."', 'content="¿Se puede promocionar? Descúbrelo en segundos."'),
  ('content="O que pode e o que não pode receber mídia em Meta, Google/YouTube, LinkedIn, TikTok e Kwai. Resposta direta, o porquê e o link oficial."', 'content="Qué puede y qué no puede recibir pauta en Meta, Google/YouTube, LinkedIn, TikTok y Kwai. Respuesta directa, el porqué y el enlace oficial."'),
  ('content="O que pode e o que não pode receber mídia em Meta, Google/YouTube, LinkedIn, TikTok e Kwai, com fonte oficial."', 'content="Qué puede y qué no puede recibir pauta en Meta, Google/YouTube, LinkedIn, TikTok y Kwai, con fuente oficial."'),
  ('aria-label="Compartilhar o guia" title="Compartilhar"', 'aria-label="Compartir la guía" title="Compartir"'),
  ('aria-label="Mudar tema" title="Claro / escuro"', 'aria-label="Cambiar tema" title="Claro / oscuro"'),
  ("<h1>Pode impulsionar? <em>Descubra em segundos.</em></h1>", "<h1>¿Se puede promocionar? <em>Descúbrelo en segundos.</em></h1>"),
  ("Esse post, do jeito que está no perfil, pode receber mídia? As perguntas que o time de social faz pro time de mídia, respondidas uma vez, com a fonte oficial ao lado.", "¿Este post, tal como está en el perfil, puede recibir pauta? Las preguntas que el equipo de social le hace al de medios, respondidas una vez, con la fuente oficial al lado."),
  ("Escolha sua visão no índice (conteúdo ou mídia), filtre por plataforma ou busque pela dúvida. Cada pergunta tem um link próprio pra mandar no grupo.", "Elige tu vista en el índice (contenido o medios), filtra por plataforma o busca tu duda. Cada pregunta tiene su propio enlace para mandar al grupo."),
  ('placeholder="Buscar dúvida" aria-label="Buscar dúvida"', 'placeholder="Buscar una duda" aria-label="Buscar una duda"'),
  ('aria-expanded="false">Índice e filtros</button>', 'aria-expanded="false">Índice y filtros</button>'),
  ("<h4>Sua visão</h4>", "<h4>Tu vista</h4>"),
  ('aria-label="Escolha sua visão"', 'aria-label="Elige tu vista"'),
  ("<b>Conteúdo / social</b><small>o que publicar</small>", "<b>Contenido / social</b><small>qué publicar</small>"),
  ("<b>Mídia</b><small>como impulsionar</small>", "<b>Medios</b><small>cómo promocionar</small>"),
  ("<h4>Buscar</h4>", "<h4>Buscar</h4>"),
  ('placeholder="carrossel, música, crédito…" aria-label="Buscar dúvida"', 'placeholder="carrusel, música, crédito…" aria-label="Buscar una duda"'),
  ('aria-label="Limpar busca"', 'aria-label="Limpiar búsqueda"'),
  ("<h4>Sumário</h4>", "<h4>Índice</h4>"),
  ('<a href="#antes">Antes de tudo</a>', '<a href="#antes">Antes que nada</a>'),
  ('aria-pressed="true">Todas as perguntas <span', 'aria-pressed="true">Todas las preguntas <span'),
  ('<a href="#boas">Boas práticas</a>', '<a href="#boas">Buenas prácticas</a>'),
  ('<a href="#pergunte">Tem dúvida? Pergunte</a>', '<a href="#pergunte">¿Tienes una duda? Pregunta</a>'),
  ('<a href="#confianca">Por que dá pra confiar</a>', '<a href="#confianca">Por qué se puede confiar</a>'),
  ('<a href="#historico">O que mudou</a>', '<a href="#historico">Qué cambió</a>'),
  ('<div class="lbl">Tema</div>', '<div class="lbl">Tema</div>'),
  ('data-f="all" aria-pressed="true">todos</button>\n        <button type="button" data-f="Formato" aria-pressed="false">formato</button>\n        <button type="button" data-f="Música e áudio" aria-pressed="false">música e áudio</button>\n        <button type="button" data-f="Conteúdo e claims" aria-pressed="false">conteúdo e claims</button>\n        <button type="button" data-f="Setor regulado" aria-pressed="false">setor regulado</button>\n        <button type="button" data-f="Acesso e conta" aria-pressed="false">acesso e conta</button>',
   'data-f="all" aria-pressed="true">todos</button>\n        <button type="button" data-f="Formato" aria-pressed="false">formato</button>\n        <button type="button" data-f="Música y audio" aria-pressed="false">música y audio</button>\n        <button type="button" data-f="Contenido y claims" aria-pressed="false">contenido y claims</button>\n        <button type="button" data-f="Sector regulado" aria-pressed="false">sector regulado</button>\n        <button type="button" data-f="Acceso y cuenta" aria-pressed="false">acceso y cuenta</button>'),
  ('<div class="lbl">Veredito</div>', '<div class="lbl">Veredicto</div>'),
  ('data-f="all" aria-pressed="true">todos</button>\n        <button type="button" class="v-ok" data-f="ok" aria-pressed="false">pode</button>\n        <button type="button" class="v-no" data-f="no" aria-pressed="false">não pode</button>\n        <button type="button" class="v-dep" data-f="dep" aria-pressed="false">depende</button>',
   'data-f="all" aria-pressed="true">todos</button>\n        <button type="button" class="v-ok" data-f="ok" aria-pressed="false">sí</button>\n        <button type="button" class="v-no" data-f="no" aria-pressed="false">no</button>\n        <button type="button" class="v-dep" data-f="dep" aria-pressed="false">depende</button>'),
  ('id="reset" type="button">limpar filtros</button>', 'id="reset" type="button">limpiar filtros</button>'),
  ("<h2>Antes de tudo: o que é impulsionar aqui</h2>", "<h2>Antes que nada: qué es promocionar aquí</h2>"),
  ("<p><b>Impulsionar</b> é colocar mídia num post que já está publicado no perfil. A mídia faz isso no Gerenciador de Anúncios, em “usar publicação existente”. O post continua o mesmo, com as curtidas e os comentários dele; só ganha verba.</p>", "<p><b>Promocionar</b> es poner pauta en un post que ya está publicado en el perfil. Medios lo hace en el Administrador de anuncios, en “usar publicación existente”. El post sigue siendo el mismo, con sus me gusta y comentarios; solo recibe presupuesto.</p>"),
  ("<p><b>Dark post</b> é outra coisa: um criativo que sobe direto no Gerenciador, sem existir no perfil. Este guia não é sobre dark post. Quando um post não passa no impulsionamento, a solução não é subir o criativo por fora. É publicar um post novo, do jeito certo.</p>", "<p>Un <b>dark post</b> es otra cosa: una pieza que se sube directo al Administrador, sin existir en el perfil. Esta guía no es sobre dark posts. Cuando un post no pasa la promoción, la solución no es subir la pieza por fuera. Es publicar un post nuevo, bien hecho.</p>"),
  ("<h2>As perguntas</h2>", "<h2>Las preguntas</h2>"),
  ('padding:5px 8px 4px">Pode</span>', 'padding:5px 8px 4px">Sí</span>'),
  ('padding:5px 8px 4px">Não pode</span>', 'padding:5px 8px 4px">No</span>'),
  ('padding:5px 8px 4px">Depende</span>', 'padding:5px 8px 4px">Depende</span>'),
  ("= impulsiona · não impulsiona ou é proibido · tem condição", "= se promociona · no se promociona o está prohibido · con condiciones"),
  ('Nada com esses filtros.<button type="button" id="emptyReset">limpar</button> ou <a href="#pergunte">pergunte pra gente</a>', 'Nada con estos filtros.<button type="button" id="emptyReset">limpiar</button> o <a href="#pergunte">pregúntanos</a>'),
  ("<h2>Boas práticas</h2>", "<h2>Buenas prácticas</h2>"),
  ("O que a gente aprendeu operando. Não é regra de plataforma; é o que evita retrabalho entre social e mídia.", "Lo que aprendimos operando. No son reglas de plataforma; es lo que evita retrabajo entre social y medios."),
  ("Tem uma prática que funciona na sua equipe e não está aqui? Manda pelo botão de correção no rodapé.", "¿Tienes una práctica que funciona en tu equipo y no está aquí? Mándala por el botón de corrección del pie de página."),
  ("<h2>Tem dúvida? Pergunte</h2>", "<h2>¿Tienes una duda? Pregunta</h2>"),
  ("Não achou o seu caso aqui? Manda a pergunta, dizendo de qual canal é (a regra muda de uma rede pra outra). A gente confere na documentação oficial da plataforma e, se fizer sentido, ela entra no guia com a fonte ao lado. Se deixar seu e-mail, avisamos quando a resposta estiver no ar.", "¿No encontraste tu caso aquí? Manda la pregunta y di de qué canal es (la regla cambia de una red a otra). La revisamos en la documentación oficial de la plataforma y, si tiene sentido, entra en la guía con la fuente al lado. Si dejas tu correo, te avisamos cuando la respuesta esté publicada."),
  ('<label for="aPlat">Plataforma</label>', '<label for="aPlat">Plataforma</label>'),
  ("<option>Não sei / outra</option>", "<option>No sé / otra</option>"),
  ("Toda pergunta linka a documentação da Meta, do Google, do LinkedIn, do TikTok ou do Kwai.", "Cada pregunta enlaza a la documentación de Meta, Google, LinkedIn, TikTok o Kwai."),
  ('<label for="aEmail">Seu e-mail (opcional)</label>', '<label for="aEmail">Tu correo (opcional)</label>'),
  ('placeholder="pra avisar quando responder"', 'placeholder="para avisarte cuando respondamos"'),
  ('<label for="aMsg">Sua pergunta</label>', '<label for="aMsg">Tu pregunta</label>'),
  ('placeholder="Ex.: post de evento no LinkedIn pode receber mídia?"', 'placeholder="Ej.: ¿un post de evento en LinkedIn puede recibir pauta?"'),
  ("Sem e-mail a pergunta vai do mesmo jeito; a resposta aparece aqui no guia.", "Sin correo la pregunta llega igual; la respuesta aparece aquí en la guía."),
  ('<button class="send" type="submit">Enviar pergunta</button>', '<button class="send" type="submit">Enviar pregunta</button>'),
  ("Recebemos. Vamos checar na fonte oficial e, se entrar no guia, aparece na seção de perguntas (e no e-mail, se você deixou).", "Recibido. Lo revisamos en la fuente oficial y, si entra en la guía, aparece en la sección de preguntas (y en tu correo, si lo dejaste)."),
  ("<h2>Por que dá pra confiar</h2>", "<h2>Por qué se puede confiar</h2>"),
  ("<dt>Fonte em cada resposta</dt><dd>Nenhuma resposta é opinião.", "<dt>Fuente en cada respuesta</dt><dd>Ninguna respuesta es opinión."),
  ("<dt>Doc e prática, separados</dt><dd>Quando a resposta vem da experiência nas contas que a gente opera, e não da documentação, está escrito “experiência nas contas”.</dd>", "<dt>Doc y práctica, separadas</dt><dd>Cuando la respuesta viene de la experiencia en las cuentas que operamos, y no de la documentación, dice “experiencia en cuentas”.</dd>"),
  ("<dt>Histórico aberto</dt><dd>Toda correção entra na lista abaixo, com data. O que mudou e por quê fica registrado.</dd>", "<dt>Historial abierto</dt><dd>Toda corrección entra en la lista de abajo, con fecha. Qué cambió y por qué queda registrado.</dd>"),
  ("<dt>Achou erro? Avisa</dt><dd>Cada pergunta tem um link pra reportar. A correção entra no histórico.</dd>", "<dt>¿Viste un error? Avisa</dt><dd>Cada pregunta tiene un enlace para reportar. La corrección entra en el historial.</dd>"),
  ("<h2>O que mudou</h2>", "<h2>Qué cambió</h2>"),
  ("Só mudanças de conteúdo: um veredito que virou, uma regra nova, uma fonte que mudou. Design e recursos do site ficam fora daqui.", "Solo cambios de contenido: un veredicto que cambió, una regla nueva, una fuente que cambió. El diseño y las funciones del sitio quedan fuera de aquí."),
  ("Essas regras mudam com frequência. Use este guia como primeira parada e, antes de rodar algo delicado (crédito, saúde, política), confira o link oficial da pergunta. Em caso de diferença, vale a plataforma. Um projeto da Pingado Mídia.", "Estas reglas cambian seguido. Usa esta guía como primera parada y, antes de correr algo delicado (crédito, salud, política), revisa el enlace oficial de la pregunta. Si hay diferencia, manda la plataforma. Un proyecto de Pingado Mídia."),
  ('rel="noopener">Mandar o guia no WhatsApp</a>', 'rel="noopener">Enviar la guía por WhatsApp</a>'),
  ('id="reportGeneral" type="button">Sugerir correção ou prática</button>', 'id="reportGeneral" type="button">Sugerir una corrección o práctica</button>'),
  ('<h3 id="rTitle">Achou algo errado ou desatualizado?</h3>', '<h3 id="rTitle">¿Viste algo mal o desactualizado?</h3>'),
  ("<p>Conta o que viu. Com link da doc, melhor. A correção entra no histórico do guia.</p>", "<p>Cuéntanos qué viste. Con enlace a la doc, mejor. La corrección entra en el historial de la guía.</p>"),
  ("<p class=\"sr\"><label>Não preencha: <input name=\"bot-field\"></label></p>\n      <input type=\"hidden\" name=\"card\"", "<p class=\"sr\"><label>No completar: <input name=\"bot-field\"></label></p>\n      <input type=\"hidden\" name=\"card\""),
  ("<p class=\"sr\"><label>Não preencha: <input name=\"bot-field\"></label></p>\n        <div class=\"f2\">", "<p class=\"sr\"><label>No completar: <input name=\"bot-field\"></label></p>\n        <div class=\"f2\">"),
  ("<label>Sobre</label>", "<label>Sobre</label>"),
  ('<label for="rMsg">O que está errado ou mudou</label>', '<label for="rMsg">Qué está mal o cambió</label>'),
  ('placeholder="Ex.: a Meta passou a aceitar X; vi aqui: link"', 'placeholder="Ej.: Meta ahora acepta X; lo vi aquí: enlace"'),
  ('<label for="rContato">Seu nome ou e-mail (opcional)</label>', '<label for="rContato">Tu nombre o correo (opcional)</label>'),
  ('placeholder="Pra avisar quando corrigir"', 'placeholder="Para avisarte cuando lo corrijamos"'),
  ('id="reportClose">cancelar</button>', 'id="reportClose">cancelar</button>'),
  ('<button class="send" type="submit">Enviar</button>', '<button class="send" type="submit">Enviar</button>'),
  ("Recebido. Vou conferir e, se procede, entra no histórico.", "Recibido. Lo reviso y, si procede, entra en el historial."),
  ('aria-label="Voltar ao topo"', 'aria-label="Volver arriba"'),
  ('<nav class="lang" aria-label="Idioma">', '<nav class="lang" aria-label="Idioma">'),
]
}

ES["changelog"].append("Doce preguntas nuevas: live en cada canal (Facebook/Instagram, YouTube, LinkedIn, TikTok), política, finanzas y antes y después en Google, LinkedIn y TikTok, editar o borrar un post promocionado en Meta.")
ES["html"] += [
  ('<option value="" selected disabled>Escolha o canal</option>', '<option value="" selected disabled>Elige el canal</option>'),
]
ES["cards"].update({
  "meta-live": {
    "q": "Live de Facebook o de Instagram",
    "a": "Depende de la red y del momento. En Facebook, la doc de Meta dice que la live se puede promocionar durante o después de la transmisión, desde el Administrador de anuncios, Live Producer o la Página; una live programada solo cuando ya empezó; y promocionar durante la transmisión no está habilitado para todos los anunciantes. La página de “promoción no disponible” va más allá: solo las Páginas con la insignia azul de verificación promocionan videos en vivo y programados. Terminó la live, es un video normal y se promociona como tal. En Instagram, Meta anunció anuncios de live en 2026, en despliegue gradual, pero el Centro de ayuda aún no lo documenta; hasta que aparezca en la cuenta, trátalo como no disponible.",
    "social": "Live que va a recibir pauta: en Facebook, con Página verificada y aviso previo a medios. En Instagram, cuenta solo con el replay.",
    "midia": "Facebook: live video ad en el Administrador durante o después; la programada no se promociona antes de empezar; exige Página verificada. Instagram: sin doc, no prometas.",
    "srcLabel": "Meta Business: Sobre anuncios de video en vivo", "more": ["Meta Business: Por qué la promoción no está disponible"]
  },
  "meta-editar-apagar": {
    "q": "Editar o borrar un post que está promocionado",
    "a": "Editar, no. Después de que la promoción se revisa y publica, texto, imagen y video quedan bloqueados; lo que medios todavía cambia es público, presupuesto y duración. Un error en el texto se resuelve con post nuevo y promoción nueva. Borrar el post termina el anuncio con él, con los comentarios y el alcance acumulados. Así funciona en las cuentas que operamos y es el aviso que el propio Centro de ayuda de Meta muestra al promocionar.",
    "social": "Revisa texto y pieza antes de pedir pauta. Una vez arriba, no edites ni borres sin hablar con medios.",
    "midia": "Un post promocionado no acepta edición de creativo. La corrección es post nuevo. Acuerda con social que nadie borra un post con presupuesto corriendo.",
    "srcLabel": "Meta Business: Sobre publicaciones promocionadas", "more": ["Meta: Usar publicaciones como anuncios"]
  },
  "google-live": {
    "q": "Live de YouTube como anuncio",
    "a": "Durante la transmisión, solo con Google. El anuncio de video que creamos en Google Ads necesita un video de YouTube público o no listado; la transmisión en vivo como creativo existe solo en el Masthead de livestream, un formato reservado que pasa por el equipo comercial de Google, con preaprobación de políticas y acceso por lista. Terminada la live, la grabación queda en el canal como video normal y entra en cualquier campaña de video.",
    "social": "Para una live con pauta en YouTube, lo que se puede prometer es el replay. La transmisión en sí, solo con acuerdo directo con Google.",
    "midia": "Livestream Masthead: reservado, vía equipo de cuenta, preaprobación. En autoservicio, usa el video grabado después de la live.",
    "srcLabel": "Display & Video 360: Masthead de livestream", "more": ["Google Ads: Anuncios in-stream saltables"]
  },
  "google-politico": {
    "q": "Contenido político o electoral en Google (Brasil)",
    "a": "No corre. Desde mayo de 2024 Google prohíbe en Brasil los anuncios de contenido político-electoral, siguiendo la Resolución TSE 23.732/2024: elecciones, partidos, federaciones y coaliciones, cargos electivos, propuestas y proyectos de ley, votación y asuntos del proceso electoral. En otros países hay verificación y aviso de “pagado por”; aquí la regla es bloqueo.",
    "social": "Un post con tema electoral o partidario no va a recibir pauta en Google en Brasil. Ni vale la pena producirlo para eso.",
    "midia": "Política de contenido político, restricción regional Brasil. Rechazo seguro; no insistas.",
    "srcLabel": "Google Ads: Actualización de la política de contenido político (Brasil)", "more": ["Google Ads: Contenido político"]
  },
  "google-promessa-atributos": {
    "q": "Promesa de resultado y salud en Google",
    "a": "No pasa. La política de afirmaciones no confiables de Google bloquea prometer un resultado improbable como si fuera el esperado: adelgazamiento irreal en un plazo o sin esfuerzo, cura de una enfermedad incurable, retorno garantizado de inversión. Y la política de publicidad personalizada prohíbe segmentar explotando dificultades de la persona o categorías sensibles como salud. Un video o texto del post con ese tipo de frase se rechaza.",
    "social": "Sin “baja X kg en Y días”, sin cura, sin ganancia garantizada. Describe el servicio; no prometas el resultado.",
    "midia": "Misrepresentation / Unreliable claims. Publicidad personalizada: nada de públicos por condición de salud o dificultad personal.",
    "srcLabel": "Google Ads: Afirmaciones no confiables", "more": ["Google Ads: Publicidad personalizada"]
  },
  "linkedin-live": {
    "q": "LinkedIn Live o evento de la Página",
    "a": "Se promociona, antes, durante y después. La doc de LinkedIn dice que el evento se puede promocionar en los tres momentos, desde la página del evento o Live Studio, y el Administrador de campañas usa el anuncio de evento con “buscar contenido existente”. El creativo cambia solo: imagen antes, transmisión en vivo durante, replay después. Condición: quien publicó el post del evento tiene que ser organizador.",
    "social": "Evento o live que va a recibir pauta: créalo como Evento de LinkedIn (formato LinkedIn Live) y publícalo desde el perfil de un organizador.",
    "midia": "Event ad vía “buscar contenido existente”, autor del post = organizador. Corre antes para inscripciones y después para el replay.",
    "srcLabel": "LinkedIn: Promocionar un evento LinkedIn Live", "more": ["LinkedIn: Posts disponibles para patrocinar"]
  },
  "linkedin-politico": {
    "q": "Política y elecciones en LinkedIn",
    "a": "Prohibido. La política de anuncios de LinkedIn veta el anuncio político, incluidos los que defienden o atacan a un candidato, partido o propuesta. Un post con ese contenido se queda en orgánico.",
    "social": "El tema político o electoral no recibe pauta en LinkedIn.",
    "midia": "Prohibited Content: Political. Rechazo garantizado.",
    "srcLabel": "LinkedIn: Políticas de publicidad", "more": []
  },
  "linkedin-saude-antes-depois": {
    "q": "Antes y después y promesa de salud en LinkedIn",
    "a": "No pasa. La política de LinkedIn prohíbe anuncios con afirmaciones irreales o engañosas de mejora de salud, dieta y adelgazamiento incluidos, y las directrices de salud de LinkedIn citan la imagen de antes y después entre lo que no entra. LinkedIn además se reserva el derecho de restringir cualquier anuncio de salud.",
    "social": "Sin antes y después, sin número de kilos, sin cura. Incluso en un post corporativo.",
    "midia": "Prohibited Content: Health Matters. Revisa pieza y texto antes de patrocinar.",
    "srcLabel": "LinkedIn: Políticas de publicidad", "more": []
  },
  "linkedin-financeiro": {
    "q": "Crédito y producto financiero en LinkedIn",
    "a": "Se promociona, como categoría restringida. La política de LinkedIn trata préstamos, hipotecas, crédito, inversiones y asesoría de inversión como contenido restringido, y prohíbe esquemas, pirámides y “oportunidades” fraudulentas. Un anuncio de producto financiero debe cumplir la ley local y puede exigir autorización por país.",
    "social": "Un post de crédito puede recibir pauta; deja el texto sin promesa de retorno y sin “aprobación garantizada”.",
    "midia": "Restricted Content: Financial. Revisa la exigencia de autorización en el país de pauta.",
    "srcLabel": "LinkedIn: Políticas de publicidad", "more": []
  },
  "tiktok-live": {
    "q": "Live en TikTok",
    "a": "Se puede, por dos caminos en el Ads Manager. Sin tienda: el objetivo Interacción con la comunidad incluye “promover tu transmisión en vivo”, con la cuenta vinculada. Con TikTok Shop: LIVE Shopping Ads, que desde julio de 2025 corren solo en campaña GMV Max; exigen la tienda conectada a la cuenta publicitaria, la identidad de la cuenta que va a transmitir, público 18+ y la live empezando dentro de las 48 horas del horario previsto. No hace falta un video publicado antes: la opción “Real-time LIVE” usa la propia transmisión. El botón Promocionar dentro de la app lo ignoramos.",
    "social": "Live que va a recibir pauta: avisa a medios con anticipación, cuenta vinculada y horario cerrado (ventana de 48 h en el caso de tienda).",
    "midia": "Sin Shop: Community interaction › promover live. Con Shop: LIVE GMV Max, identidad de la cuenta, 18+, inicio dentro de 48 h.",
    "srcLabel": "TikTok: LIVE Shopping Ads", "more": ["TikTok: Cómo elegir el objetivo"]
  },
  "tiktok-politico": {
    "q": "Política y elecciones en TikTok",
    "a": "Prohibido. TikTok no acepta publicidad política pagada, y la regla también vale para el contenido de marca: un creador pagado para hacer contenido político entra en la prohibición.",
    "social": "El tema político o electoral no recibe pauta en TikTok.",
    "midia": "Political advertising: prohibido en cualquier formato pagado.",
    "srcLabel": "TikTok: Política de contenido de marca", "more": []
  },
  "tiktok-financeiro": {
    "q": "Crédito y producto financiero en TikTok",
    "a": "Se promociona, con exigencias. La política de servicios financieros de TikTok, en la sección Brasil, acepta el anuncio si el anunciante tiene licencia de las autoridades locales, cumple las exigencias de divulgación (disclaimers) y restringe el público a mayores de 18. Promesas de enriquecerse rápido, pirámides y ofertas demasiado buenas para ser verdad quedan fuera.",
    "social": "Un post de crédito puede recibir pauta; texto sin “gana fácil”, con la información obligatoria.",
    "midia": "Financial Services, Brazil: licencia, disclaimers, 18+. Guarda el comprobante de la licencia para la revisión.",
    "srcLabel": "TikTok: Política de servicios financieros", "more": []
  },
  "tiktok-antes-depois": {
    "q": "Antes y después, cuerpo y adelgazamiento en TikTok",
    "a": "No pasa. La política de control de peso e imagen corporal de TikTok prohíbe anuncios y páginas de destino que avergüencen el cuerpo, sugieran un tipo de cuerpo ideal o prometan una vida mejor por un cambio de peso o apariencia. Los productos para adelgazar, cuando se permiten, corren con restricción de edad y licencia; la cirugía de adelgazamiento solo con autorización del representante comercial. Un video con antes y después se rechaza.",
    "social": "En TikTok, nada de antes y después, báscula o “cuerpo ideal”. Producto para adelgazar, ni lo publiques pensando en pauta.",
    "midia": "Weight Management and Body Image: rechazo por imagen corporal; productos restringidos, 18+, licencia.",
    "srcLabel": "TikTok: Control de peso e imagen corporal", "more": []
  },
})

ES["cards"]["meta-live"] = {
    "q": "Live de Instagram o de Facebook",
    "a": "Se promociona, y hoy la live es el formato en alza. Meta anunció en 2026 que los anuncios de video en vivo llegaron a Instagram y se expandieron en Facebook, y el Centro de ayuda documenta la promoción de la live durante o después de la transmisión, desde el Administrador de anuncios, Live Producer o la Página. En el Administrador, medios elige entre live en curso y live programada, y define inicio y fin del anuncio. El detalle que decide el resultado, aprendido en las cuentas: el anuncio tiene que estar programado para empezar a la hora en que la live sube a pantalla, no a la hora en que empieza el contenido. Si va a haber cuenta regresiva, pantalla de espera o un cronograma corriendo antes, eso ya es la live, y el anuncio corre desde ahí. En vivo, solo entrega mientras la transmisión está al aire; una live programada no se promociona antes de empezar; en Facebook, promocionar video en vivo y programado pide Página verificada. Terminó, es un video normal y se promociona como video.",
    "social": "Live que va a recibir pauta: pásale a medios la hora en que la transmisión va a subir (incluida pantalla de espera o cuenta regresiva), no la hora del contenido. Si cambia, avisa antes.",
    "midia": "Administrador › live en curso o live programada; inicio del anuncio = hora en que la live entra al aire, aun con cuenta regresiva. Facebook: Página verificada. Programa con anticipación para no retrasar la entrega.",
    "srcLabel": "Meta Business: Sobre anuncios de video en vivo",
    "more": [
        "Meta: Live Video Ads en Instagram (Cannes 2026)",
        "Meta Business: Por qué la promoción no está disponible"
    ]
}
ES["changelog"].append("Meta: la live de Instagram pasa a \"se promociona\" (los anuncios de video en vivo llegaron a Instagram en 2026); regla de programar el anuncio para la hora en que la live sube a pantalla, no para la hora del contenido.")

ES["html"].append(("Criado por <b>Dayana Silva</b> (Pingado Mídia), publicado em 2 de dezembro de 2026. Conteúdo sob <a href=\"https://creativecommons.org/licenses/by-nc-nd/4.0/deed.pt-br\" target=\"_blank\" rel=\"license noopener\">CC BY-NC-ND 4.0</a>: compartilhe à vontade com crédito e link; não republique nem crie versões derivadas, com ou sem IA, sem autorização.", "Creado por <b>Dayana Silva</b> (Pingado Mídia), publicado el 2 de diciembre de 2026. Contenido bajo <a href=\"https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es\" target=\"_blank\" rel=\"license noopener\">CC BY-NC-ND 4.0</a>: comparte con crédito y enlace; no republiques ni crees versiones derivadas, con o sin IA, sin autorización."))

ES["html"] += [["<title>Pode impulsionar? | Pingado Mídia</title>", "<title>¿Se puede promocionar? | Pingado Mídia</title>"], ["<span>Pode impulsionar?</span><span id=\"edicao\">Edição dez/2026</span><a class=\"gm\" href=\"https://guiademidia.pingadomidia.com.br\" target=\"_blank\" rel=\"noopener\">Guia de Mídia completo ↗</a>", "<span>¿Se puede promocionar?</span><span id=\"edicao\">Edición dic/2026</span><a class=\"gm\" href=\"https://guiademidia.pingadomidia.com.br\" target=\"_blank\" rel=\"noopener\">Guía de medios completa (PT) ↗</a>"], ["Pra formatos, specs e planejamento, veja o <a href=\"https://guiademidia.pingadomidia.com.br\" target=\"_blank\" rel=\"noopener\">Guia de Mídia</a>, o guia completo da Pingado.", "Para formatos, specs y planificación, mira el <a href=\"https://guiademidia.pingadomidia.com.br\" target=\"_blank\" rel=\"noopener\">Guia de Mídia</a>, la guía completa de Pingado (en portugués)."]]

ES["cards"].update({
  "meta-link-cta": {
    "q": "Qué formatos necesitan enlace en Meta (carrusel, imagen, Reels)",
    "a": "El post orgánico no necesita enlace; el enlace entra por el anuncio. En Meta, cuando medios usa una publicación existente, agrega el botón de llamada a la acción con la URL a nivel de anuncio, y el post del perfil sigue como estaba. Es así para imagen, carrusel, Reels y video. La diferencia es el objetivo: con tráfico, ventas o registro en el sitio, el anuncio necesita una URL de destino; con interacción, alcance o visualizaciones, no. Un carrusel promocionado lleva un botón con un solo enlace para todas las tarjetas. Un carrusel con enlace distinto en cada tarjeta solo existe como anuncio creado en el Administrador, que es dark post.",
    "social": "No hace falta poner enlace en el texto (en Instagram ni siquiera es clicable). Si medios pide clics al sitio, mándale la URL correcta para el botón.",
    "midia": "Publicación existente + botón de CTA con la URL de destino. Un enlace para todo el carrusel. Los objetivos de sitio exigen URL; interacción y alcance no.",
    "srcLabel": "Meta: Usar publicaciones como anuncios",
    "more": [
      "Meta Business: Sobre anuncios en carrusel"
    ]
  },
  "google-link-final": {
    "q": "¿Hace falta enlace en el video para anunciar en YouTube?",
    "a": "En el video, no; en el anuncio, depende del objetivo. El enlace es un campo del anuncio en Google Ads (la URL final), que completa medios, y no algo que tenga que existir en la descripción del video. En in-stream y Shorts el botón de llamada lleva a la URL final; en in-feed, el clic en la miniatura abre la página del video en YouTube. Con objetivo de tráfico, leads o ventas la URL final es obligatoria; con alcance y visualizaciones, el anuncio corre sin sitio.",
    "social": "Sube el video normal. Si medios pide clics al sitio, manda la URL; va en el anuncio, no en la descripción.",
    "midia": "URL final a nivel de anuncio. Obligatoria en tráfico, leads y ventas; opcional en alcance y views. In-feed: el clic lleva al video.",
    "srcLabel": "Google Ads: Anuncios in-stream saltables",
    "more": [
      "Google Ads: Especificaciones de anuncios de video"
    ]
  },
  "tiktok-link-destino": {
    "q": "Qué formatos necesitan enlace en TikTok",
    "a": "Spark Ads: el enlace va en el anuncio, no en el video. Al crear el Spark Ad, medios define el destino (página, app o formulario) después de elegir el post; con objetivo de tráfico, conversión, app o leads ese destino es obligatorio, y el botón aparece sobre el video. Con interacción con la comunidad o visualizaciones, el Spark Ad corre sin enlace, llevando al perfil o al propio video. El carrusel de imágenes (Carousel Ad) es otra historia: solo existe como dark post, exige un único enlace de destino para todas las imágenes y solo acepta objetivos de clic.",
    "social": "En TikTok no hace falta enlace en el video ni en el texto. Si el objetivo es clic, manda la URL para que medios la ponga en el anuncio.",
    "midia": "Spark Ad: destino definido en la etapa Ad details; obligatorio en Traffic, Conversions, App y Lead Gen. Carousel Ad: enlace único obligatorio.",
    "srcLabel": "TikTok: Guía de creación de Spark Ads",
    "more": [
      "TikTok: Especificaciones de Carousel Ads"
    ]
  }
})
ES["changelog"].append("Nuevas preguntas sobre enlaces: qué formatos necesitan URL de destino en Meta, Google/YouTube y TikTok (el enlace va en el anuncio, no en el post; obligatorio solo con objetivo de clic).")
ES["cards"]["linkedin-link-site"]["q"] = "Qué formatos necesitan enlace en LinkedIn (post sin enlace y objetivo de tráfico)"

ES["cards"]["meta-link-cta"].update({"a": "Depende del formato. Imagen, Reels y video: el post no necesita enlace; si el objetivo es tráfico, ventas o registro, medios agrega el botón de llamada a la acción con la URL a nivel de anuncio, y el post del perfil sigue igual. El carrusel es la excepción: en las cuentas que operamos, el Administrador no deja subir un carrusel existente sin URL de destino, sea cual sea el objetivo, interacción incluida. El formato de carrusel de Meta está construido sobre un enlace, y eso vale también para el post orgánico que se vuelve anuncio. El enlace tiene que relacionarse con el contenido del post (página del producto, del servicio o del tema); si no, el anuncio se rechaza o entrega mal. Un solo enlace para todas las tarjetas; enlace distinto por tarjeta solo existe como dark post.", "social": "Carrusel que va a recibir pauta: mándale a medios desde el inicio un enlace relacionado con el contenido, aunque el pedido sea solo interacción. Imagen y Reels no lo necesitan.", "midia": "Un carrusel existente exige URL de destino con cualquier objetivo; pide el enlace a social antes de armar. Imagen, Reels y video: CTA con URL solo en objetivos de sitio."})
ES["check"]["social"]["items"].insert(2, "Un carrusel que va a recibir pauta necesita un enlace relacionado con el contenido, incluso para interacción.")
ES["changelog"].append("Meta: un carrusel existente exige URL de destino con cualquier objetivo, interacción incluida (experiencia en cuentas); imagen, Reels y video solo con objetivos de sitio.")
