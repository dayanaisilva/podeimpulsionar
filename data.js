// Base de dados do guia. Cada card tem fonte oficial, data de verificação e tipo de fonte (doc = documentação da plataforma; pratica = experiência nas contas operadas).
window.GUIA = {
  "META": {
    "version": "1.1.0",
    "updated": "2026-12-02",
    "site": "https://podeimpulsionar.pingadomidia.com.br"
  },
  "CHECK": {
    "social": {
      "title": "Antes de publicar um post que vai receber mídia, confere",
      "items": [
        "Som: original ou liberado pra uso comercial (música em alta não)",
        "Carrossel: só imagens e no máximo 10 páginas. Misto ou com mais de 10 não impulsiona",
        "Sem filtro de terceiro, GIF ou figurinha interativa",
        "Sem marca d'água de outra rede (logo do TikTok, por exemplo)",
        "No TikTok, só vídeo recebe mídia; foto e carrossel de imagem ficam no orgânico",
        "Legenda sem “você” apontando característica da pessoa, sem antes e depois, sem promessa de número",
        "Vai impulsionar? Avisa a mídia antes de publicar, pra checar se o post passa"
      ],
      "note": "Post que não passa não vira dark post: ele precisa ser republicado do jeito certo."
    },
    "midia": {
      "title": "Antes de impulsionar, confere",
      "items": [
        "Só “usar publicação existente”. Se vier inelegível, devolve pro conteúdo com o motivo (sem dark post)",
        "Carrossel misto ou com mais de 10 páginas, música protegida, filtro ou figurinha interativa: inelegível, nem tenta",
        "Categoria Especial marcada quando for crédito, financeiro, emprego, moradia ou política",
        "Acesso: papel certo na Página e na conta de anúncios",
        "Spark Ads (TikTok): só vídeo; conta vinculada ou código de autorização, com prazo",
        "A legenda do post é o texto do anúncio: sem atributo pessoal, promessa irreal ou pedido de dado bancário"
      ],
      "note": "Cada card tem o link oficial. Em dúvida, a plataforma manda."
    }
  },
  "CHANGELOG": [
    {
      "date": "2026-12-02",
      "text": "Lançamento do guia: Meta, Google/YouTube, LinkedIn e TikTok, com duas visões (conteúdo e mídia) e fontes oficiais em cada card."
    },
    {
      "date": "2026-12-02",
      "text": "Meta: carrossel com foto e vídeo e carrossel com mais de 10 páginas marcados como \"não impulsiona\", com base na documentação da Meta."
    },
    {
      "date": "2026-12-02",
      "text": "LinkedIn: carrossel e PDF saem do impulsionamento; só imagem única, vídeo, evento e artigo/newsletter entram como post da Página."
    },
    {
      "date": "2026-12-02",
      "text": "TikTok: post de foto marcado como \"não impulsiona na prática\" (experiência nas contas operadas), apesar de a doc descrever o Carousel Ad."
    },
    {
      "date": "2026-12-02",
      "text": "TikTok: foto confirmada como \"não impulsiona\" pela doc (Spark Ads só promove vídeo). Card ganhou as specs oficiais do Carousel Ad caso um dia seja dark post."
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
      "q": "Dá pra impulsionar um carrossel que mistura foto e vídeo?",
      "a": "Não. Pra impulsionar post existente, a Meta aceita carrossel só de imagens. Carrossel com foto e vídeo juntos não entra como publicação existente, e o Gerenciador devolve o post como inelegível. Isso só rodaria como anúncio criado na campanha (dark post), que não é o nosso fluxo. Se o conteúdo precisa de vídeo, publica o vídeo separado (ou um Reels) e impulsiona ele.",
      "social": "Vai impulsionar? Carrossel só de imagens. Se tem vídeo, publica separado ou faz um Reels.",
      "midia": "Em “usar publicação existente”, carrossel misto não aparece como elegível. Sem dark post: devolve pro conteúdo com esse motivo.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta — Usar posts como anúncio",
      "more": [
        {
          "u": "https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/threads-ads/creation/use-posts-as-ads",
          "l": "Meta — Tipos de mídia de post existente"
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
      "q": "Carrossel com mais de 10 páginas dá pra impulsionar?",
      "a": "Não. O Instagram deixa publicar carrossel com até 20 páginas no orgânico, mas o formato de anúncio em carrossel da Meta vai de 2 a 10 cartões. Post com 11 páginas ou mais passa do limite e não entra como publicação existente. Se o post vai receber mídia, fecha em no máximo 10 páginas, todas em imagem.",
      "social": "Carrossel pra impulsionar: no máximo 10 páginas. O resto do conteúdo vai pra outro post.",
      "midia": "Carrossel orgânico acima de 10 cartões não é elegível; o formato de anúncio aceita de 2 a 10. Devolve pro conteúdo com esse motivo.",
      "src": "https://www.facebook.com/business/help/1114358518575630",
      "srcLabel": "Meta Business — Especificações de carrossel",
      "more": [
        {
          "u": "https://www.facebook.com/business/ads-guide/update/carousel/instagram-feed/link-clicks",
          "l": "Meta — Specs de carrossel no feed do Instagram"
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
      "q": "Post de imagem única ou carrossel só de fotos, dá pra impulsionar?",
      "a": "Dá. Foto única e carrossel de imagens são os formatos de feed que mais passam tranquilo, desde que o post esteja sem música protegida e sem elemento interativo. O carrossel entra inteiro, cada cartão do jeito que está no perfil.",
      "social": "Carrossel pra impulsionar: todas as peças em imagem, com texto legível no celular.",
      "midia": "Seleciona o post em “usar publicação existente”; o carrossel vem com todos os cartões do orgânico.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta — Usar posts como anúncio",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards",
          "l": "Meta — Padrões de Publicidade"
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
        "Música e áudio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "O post tem música em alta ou com direito autoral. Consigo impulsionar?",
      "a": "Não. As faixas em alta da biblioteca do Instagram são liberadas só pra uso pessoal, então o post com elas não entra como publicação existente. A Meta escaneia o áudio e marca como inelegível. Pra impulsionar, o post precisa estar com áudio próprio, faixa livre de direitos ou música licenciada pra publicidade. Se já publicou com música em alta, não tem jeito: precisa de um post novo com som liberado.",
      "social": "Se o post vai receber mídia, publica com áudio próprio ou faixa liberada. Música em alta só no post que fica orgânico.",
      "midia": "Vem como inelegível no “usar publicação existente”. Sem dark post: pede republicação com som liberado.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta — Usar posts como anúncio",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards",
          "l": "Meta — Padrões de Publicidade"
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
      "q": "Consigo impulsionar um Reels?",
      "a": "Consegue, desde que ele esteja limpo de coisa de terceiro: música com copyright, GIF, figurinha interativa ou filtro de câmera. E se tiver elemento clicável, também não passa. Reels gravado sem isso impulsiona tranquilo.",
      "social": "Reels pra impulsionar: sem filtro de terceiro, sem GIF, sem figurinha interativa, som liberado.",
      "midia": "Reels com elemento tocável ou música protegida vem inelegível. Pede o Reels republicado limpo.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta — Usar posts como anúncio",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/240208966080581",
          "l": "Meta Business — Sobre posts turbinados"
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
      "q": "E Stories, dá pra colocar verba?",
      "a": "Dá, enquanto o Story tá no ar e é de um cartão só. Só valem efeitos e figurinhas da própria Instagram, filtro de terceiro derruba. Story de vários cartões não é suportado. Depois que expira, acabou.",
      "social": "Story pra impulsionar: um cartão só, efeitos nativos, e avisa a mídia antes das 24h.",
      "midia": "Só Stories ativos entram em “usar publicação existente”, e só de um cartão. Expirou, não dá mais.",
      "src": "https://help.instagram.com/2281642782069520/",
      "srcLabel": "Instagram — Impulsionar um story",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
          "l": "Meta — Usar posts como anúncio"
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
        "Acesso e conta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "O Gerenciador não deixa usar esse post. E agora?",
      "a": "Quase sempre é uma de duas coisas. Ou é o conteúdo do post (música protegida, filtro, elemento interativo, carrossel misto, post compartilhado, álbum, IGTV, ou post publicado antes de a conta virar profissional), e aí o post não impulsiona: precisa de um novo, publicado do jeito certo. Ou é acesso: conta não profissional, Instagram sem Página vinculada, sem conta de anúncios, ou teu usuário sem o papel certo. E se a conta ou o ativo tiver restrição da Meta, trava até resolver.",
      "social": "Se a mídia devolver o post com o motivo, é regra da plataforma, não implicância. Republica do jeito certo.",
      "midia": "Checa o motivo na seleção do post. Conteúdo: devolve pro social com o motivo. Acesso: confere papel na Página e na conta de anúncios.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta — Usar posts como anúncio",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/1049406878442523",
          "l": "Meta Business — Problemas ao impulsionar"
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
      "q": "O post tem filtro ou figurinha interativa. Atrapalha?",
      "a": "Atrapalha. Filtro e qualquer coisa interativa ou clicável deixam o post de fora do impulsionamento. Não tem como tirar depois: o post precisa ser publicado sem esses recursos.",
      "social": "Filtro e figurinha interativa só no post que vai ficar orgânico.",
      "midia": "Inelegível em “usar publicação existente”; pede republicação sem o recurso.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta — Usar posts como anúncio",
      "more": [
        {
          "u": "https://help.instagram.com/2281642782069520/",
          "l": "Instagram — Impulsionar um story"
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
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post de crédito ou produto financeiro, posso impulsionar normal?",
      "a": "Pode, só tem regra. Esse tipo de conteúdo entra nas Categorias Especiais da Meta (crédito e serviços financeiros), e isso corta parte da segmentação: nada de filtrar por idade restrita, gênero ou CEP, por exemplo. A mídia marca a categoria na campanha e fala só com maiores de 18.",
      "social": "Conteúdo de crédito ou financeiro tem regra extra de segmentação. Combina com a mídia antes de prometer alcance pra esse tema.",
      "midia": "Marca a Categoria Especial (crédito / produtos e serviços financeiros) no nível da campanha. Remove segmentação por idade restrita, gênero e CEP; público 18+.",
      "src": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
      "srcLabel": "Meta — Categorias Especiais",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards/restricted-goods-services/financial-services/",
          "l": "Meta — Serviços financeiros"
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
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "O post pode pedir dado bancário ou do cartão da pessoa?",
      "a": "Não, em hipótese nenhuma. Anúncio de produto financeiro não pode pedir dado pessoal nem financeiro, tipo conta, cartão ou número de roteamento. Pra Meta isso é violação de privacidade, e vale pra legenda do post também, porque ela vira o texto do anúncio.",
      "social": "Nada de “manda seu CPF/conta” na arte ou na legenda. Direciona pra canal oficial.",
      "midia": "Reprovação por violação de privacidade. Revisa legenda e destino: nenhum pedido de dado bancário ou cartão.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/restricted-goods-services/financial-services/",
      "srcLabel": "Meta — Serviços financeiros",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
          "l": "Meta — Categorias Especiais"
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
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Conteúdo de tema social ou político dá pra impulsionar?",
      "a": "Dá, mas tem burocracia primeiro. Precisa de autorização e do selo “pago por”. No Brasil isso passa por CPF, comprovante de endereço e verificação em duas etapas. Enquanto esse processo não tá fechado, o anúncio não roda.",
      "social": "Tema social ou político tem processo de autorização antes. Não promete prazo de veiculação sem checar com a mídia.",
      "midia": "Conclui a autorização de anúncios sobre temas sociais, eleições ou política na conta (CPF, endereço, 2FA) e usa o selo “pago por”.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/SIEP-advertising/SIEP/",
      "srcLabel": "Meta — Temas sociais, eleições ou política",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards",
          "l": "Meta — Padrões de Publicidade"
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
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Aquela regra dos 20% de texto na imagem ainda existe?",
      "a": "Não reprova mais. A regra antiga que barrava imagem com mais de 20% de texto caiu lá em 2020, virou só recomendação. Então texto na arte não derruba o impulsionamento. Fica só a dica de não exagerar: arte muito carregada de texto costuma entregar menos e some fácil em tela pequena.",
      "social": "Pode ter texto na arte. Só mantém legível no celular e deixa o essencial na legenda.",
      "midia": "Sem bloqueio por texto. Ainda assim, arte carregada tende a custar mais.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards",
      "srcLabel": "Meta — Padrões de Publicidade",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-atributos-pessoais",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Posso escrever “você está acima do peso?” ou “sabemos que você tem X”?",
      "a": "Não. A Meta não deixa o anúncio afirmar nem insinuar característica pessoal de quem vê: idade, saúde, religião, situação financeira, orientação, essas coisas. Na prática, frase com “você” apontando pra um atributo cai (tipo “tem mais de 50?” ou “cansada de não emagrecer?”). E como a legenda do post vira o texto do anúncio, isso vale pra legenda também. O certo é falar do produto, não da pessoa: “nossa linha reduz linhas de expressão” no lugar de “acabe com SUAS rugas”.",
      "social": "Evita “você” apontando característica da pessoa, na arte e na legenda. Fala do produto e do benefício.",
      "midia": "Reprovação clássica por atributos pessoais. A legenda é o texto do anúncio: se tiver, o post precisa de legenda ajustada antes de impulsionar.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/",
      "srcLabel": "Meta — Atributos pessoais",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "meta-antes-e-depois",
      "p": "Meta",
      "v": "no",
      "tags": [
        "Conteúdo e claims",
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Posso usar foto de antes e depois (emagrecimento, estética)?",
      "a": "Melhor não. A Meta barra imagem de antes e depois e qualquer coisa que gere autopercepção negativa (corpo na balança, dedo beliscando gordura) pra vender dieta, emagrecimento ou estética. Transformação de antes e depois em procedimento estético também entra na lista de restrição. Mostra o produto ou o serviço em uso, sem prometer transformação no corpo.",
      "social": "Sem antes e depois, sem balança, sem beliscar gordura. Mostra o serviço acontecendo e o resultado sem comparação.",
      "midia": "Políticas de Saúde e bem-estar e Saúde e aparência pessoal. Público 18+ pra emagrecimento e estética; evita imagem de comparação.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/restricted-goods-services/health-wellness",
      "srcLabel": "Meta — Saúde e bem-estar",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards/objectionable-content/personal-health-and-appearance",
          "l": "Meta — Saúde e aparência pessoal"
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
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Posso prometer resultado tipo “perca 5kg em um mês”?",
      "a": "Não. A Meta proíbe promessa de resultado irreal em saúde, emagrecimento e oportunidade de ganho, tipo “perca 5% do peso em um mês” ou “ganhe R$1.000 por mês”. Clickbait e exagero entram junto. Vale pra arte e pra legenda. Fala do que o produto faz de verdade, sem garantir número ou prazo mágico.",
      "social": "Não promete número nem prazo. Troca “perca 5kg em 30 dias” por “acompanhamento pra emagrecer com saúde”.",
      "midia": "Política de Resultados irreais. Promessa na legenda reprova o impulsionamento; disclaimer não salva promessa impossível.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/deceptive-content/unrealistic-outcomes",
      "srcLabel": "Meta — Resultados irreais",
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
      "q": "Posso publicar um vídeo do TikTok com a marca d'água e impulsionar no Reels?",
      "a": "Evita. A Meta pede pra não usar marca d'água de outra rede (o logo do TikTok, por exemplo) nem conteúdo que parece reciclado de outro app. Isso derruba o alcance e, no impulsionamento, o sistema sinaliza como conteúdo repetido. Exporta sem marca d'água antes de publicar.",
      "social": "Exporta sem marca d'água (ou grava direto no app de destino) antes de publicar. Conteúdo reciclado perde alcance.",
      "midia": "Vídeo com logo de outra rede tende a entregar pior e pode ser sinalizado como reciclado. Pede republicação limpa.",
      "src": "https://creators.facebook.com/blog/combating-unoriginal-content",
      "srcLabel": "Meta — Conteúdo não original",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-proibido",
      "p": "Google",
      "v": "no",
      "tags": [
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "O que o Google simplesmente não deixa anunciar?",
      "a": "Tem coisa que é não e acabou: produto falsificado, coisa perigosa, conteúdo feito pra enganar os outros e material ofensivo. Além disso tem as práticas proibidas, tipo tentar enganar o próprio sistema de anúncios.",
      "social": "Se o conteúdo cheira a falsificado, perigoso ou enganoso, nem produz: não vai rodar.",
      "midia": "Conteúdo proibido pode suspender a conta em reincidência. Checa a política antes de subir.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR",
      "srcLabel": "Google Ads — Visão geral das políticas",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=pt-BR",
          "l": "Google Ads — Direitos autorais"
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
        "Música e áudio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "No YouTube, posso promover um vídeo do canal que usa música que não é minha?",
      "a": "Só se você tiver o direito. Pra anunciar com conteúdo protegido, música incluída, você precisa ser dono ou ter autorização legal pra usar aquilo no anúncio, e o Google ainda pede certificação pra rodar com conteúdo de terceiro. Sem isso, reprova. Na real: vídeo do canal que vai virar anúncio precisa de trilha própria, de biblioteca licenciada ou com licença pra uso publicitário.",
      "social": "Vídeo do canal que vai receber mídia: trilha própria ou licenciada. Música “em alta” não.",
      "midia": "Google exige direito ou licença e certificação pra conteúdo de terceiro. Guarda a comprovação de licença.",
      "src": "https://support.google.com/adspolicy/answer/2679940?hl=pt-BR",
      "srcLabel": "Google Ads — Requisitos de anúncios em vídeo",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=pt-BR",
          "l": "Google Ads — Direitos autorais"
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
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Serviço financeiro ou crédito no Google, pode?",
      "a": "Pode, mas é conteúdo restrito. Na prática você segue as leis locais e, em vários países, precisa mostrar divulgação obrigatória ou ter certificação como anunciante. Dentro disso, tá liberado.",
      "social": "Conteúdo financeiro no Google tem exigência de divulgação. Deixa espaço na arte pra isso.",
      "midia": "Serviços financeiros é conteúdo restrito; em vários países exige certificação do anunciante e disclaimers no destino.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR",
      "srcLabel": "Google Ads — Visão geral das políticas",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-restritos",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "E álcool, aposta, remédio, conteúdo adulto?",
      "a": "Tudo isso é restrito. Não é proibido, mas só roda em condição específica, com limite de segmentação, certificação ou liberado só em certas regiões. Solto, nunca.",
      "social": "Temas sensíveis (álcool, aposta, saúde, adulto) têm limitação de público. Combina antes.",
      "midia": "Conteúdo restrito: segmentação limitada, certificação e disponibilidade por país. Checa antes de prometer veiculação.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR",
      "srcLabel": "Google Ads — Visão geral das políticas",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-marca-terceiro",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Posso usar a marca de outra empresa no anúncio?",
      "a": "Depende. Marca registrada é assunto restrito no Google, tem regra pra quando o termo pode aparecer no texto ou na palavra-chave. Usar sem autorização é quase garantia de reprovação.",
      "social": "Não usa nome ou logo de outra marca na arte sem autorização.",
      "midia": "Política de marcas registradas: pode reprovar texto e palavra-chave. Com autorização do dono, solicita a liberação.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR",
      "srcLabel": "Google Ads — Visão geral das políticas",
      "more": [],
      "verified": "2026-12-02",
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
      "q": "Quais posts da Página dá pra impulsionar no LinkedIn?",
      "a": "Usando um post que já existe na Página, dá pra patrocinar imagem única, vídeo, evento e artigo ou newsletter. Carrossel e documento (PDF) não entram como post existente: eles só rodam como conteúdo criado direto no Gerenciador de Campanhas (dark post), que não é o nosso fluxo. Então, se o post vai receber mídia, ele precisa ser de um desses quatro formatos.",
      "social": "Post do LinkedIn que vai receber mídia: imagem única, vídeo, evento ou artigo/newsletter. Carrossel e PDF não impulsionam.",
      "midia": "Sponsored Content com “procurar conteúdo existente”. Carrossel e documento são Direct Sponsored Content, fora do impulsionamento.",
      "src": "https://www.linkedin.com/help/lms/answer/39575",
      "srcLabel": "LinkedIn — Sponsored Content",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/126392",
          "l": "LinkedIn — Posts que dá pra impulsionar"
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
        "Acesso e conta"
      ],
      "aud": [
        "midia"
      ],
      "q": "Preciso de algum acesso pra impulsionar no LinkedIn?",
      "a": "Precisa. Pra patrocinar um post da Página pelo Gerenciador, seu usuário tem que ter papel de super admin, content admin ou Sponsored Content poster na Página, além de acesso à conta de anúncios. Sem isso, não sobe.",
      "social": "",
      "midia": "Pra patrocinar post da Página: super admin, content admin ou Sponsored Content poster na Página, mais acesso à conta de anúncios.",
      "src": "https://www.linkedin.com/help/linkedin/answer/39575",
      "srcLabel": "LinkedIn — Sponsored Content",
      "more": [
        {
          "u": "https://business.linkedin.com/advertise/ads/ads-guide",
          "l": "LinkedIn — Guia de formatos"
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
        "Formato",
        "Música e áudio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Posso impulsionar um vídeo que já está no perfil do TikTok?",
      "a": "Pode, e no TikTok isso se chama Spark Ads: a mídia usa o post do perfil como anúncio pelo Ads Manager, com a conta vinculada ou com um código de autorização do post. A regra que mais pega é o som: tem que ser som original ou da Commercial Music Library. Música geral ou em alta não vale em anúncio.",
      "social": "Se o vídeo pode receber mídia, grava com som original ou da Commercial Music Library.",
      "midia": "Spark Ads via conta vinculada (sem código) ou post autorizado (código). Verifica o som antes de pedir autorização.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library",
      "srcLabel": "TikTok — Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
          "l": "TikTok — Guia de criação de Spark Ads"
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
      "q": "Post de foto no TikTok (modo foto / carrossel) dá pra impulsionar?",
      "a": "Não. Na própria doc do TikTok está escrito que o Spark Ads só promove vídeo; carrossel de imagem só roda com identidade customizada, ou seja, como anúncio criado na campanha (dark post). E mesmo como dark post ele não serve pra engajamento: os objetivos aceitos são Tráfego, Conversões na web, Promoção de app e Geração de leads. Se o cliente pede engajamento ou visualizações, foto não entra de jeito nenhum. Pra receber mídia no TikTok, publica vídeo.",
      "social": "Post do TikTok que vai receber mídia: vídeo. Foto e carrossel de imagem ficam só no orgânico.",
      "midia": "Spark Ads não puxa post de foto. Carrossel de imagem só como dark post e só em Tráfego, Conversão, App ou Leads (nada de Engajamento/Views). Se o objetivo é engajamento, nem propõe.",
      "src": "https://ads.tiktok.com/help/article/specifications-for-carousel-ads",
      "srcLabel": "TikTok — Especificações de Carousel Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/how-to-create-a-carousel-ad-in-tiktok-ads-manager?lang=en",
          "l": "TikTok — Como criar um Carousel Ad"
        },
        {
          "u": "https://ads.tiktok.com/resources/help/article/how-to-set-up-an-automotive-ads-campaign",
          "l": "TikTok — \"Spark Ads só promove vídeo\" (doc)"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc",
      "specs": {
        "title": "Se um dia for dark post (Carousel Ad), as specs oficiais",
        "items": [
          "Objetivos aceitos: Tráfego, Conversões na web, Promoção de app, Geração de leads. Engajamento e Visualizações de vídeo não entram",
          "De 2 a 35 imagens, JPG ou PNG, cada uma de preferência até 100 KB",
          "Resolução: 1200×628 (horizontal), 640×640 (quadrada) ou 720×1280 (vertical)",
          "Um texto, um botão de CTA e um único link de destino pra todas as imagens (link é obrigatório, o formato é de clique)",
          "Música opcional (biblioteca do TikTok ou upload próprio); som precisa ser liberado pra uso comercial",
          "Dica do próprio TikTok: 3 ou de 7 a 9 imagens rendem melhor"
        ]
      }
    },
    {
      "id": "tiktok-autorizar-spark",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Acesso e conta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Como autorizo um post pra ser impulsionado (Spark Ads)?",
      "a": "Dois caminhos. Se a conta do TikTok já tá vinculada ao Ads Manager (a sua ou a do cliente), os posts dela ficam disponíveis como Spark Ads sem precisar de código. Se o post é de um creator ou de uma conta não vinculada, vai por código: o dono do post abre o vídeo no app, toca nos três pontos, entra em Configurações de anúncio, liga a autorização e gera o código. Com o código na mão, no Gerenciador você vai em Ferramentas, Biblioteca de criativos, Spark Ads, clica em Autorizar post do TikTok e cola. A autorização tem prazo (chega a 365 dias) e dá pra validar vários códigos de uma vez.",
      "social": "Se a mídia pedir o código: no app, abre o vídeo, três pontos, Configurações de anúncio, liga a autorização e gera o código.",
      "midia": "Ferramentas, Biblioteca de criativos, Spark Ads, Autorizar post do TikTok, cola o código. Autorização até 365 dias; até 20 códigos por vez.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
      "srcLabel": "TikTok — Guia de criação de Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-faq",
          "l": "TikTok — Spark Ads FAQ"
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
        "Música e áudio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Posso usar aquela música viral num post de marca?",
      "a": "Melhor não. Conta Business e anúncio só podem usar a Commercial Music Library. As músicas em alta da biblioteca geral são pra uso pessoal, e o TikTok escaneia o áudio no upload: em conteúdo comercial elas podem ser silenciadas ou até derrubar o vídeo.",
      "social": "Música da biblioteca geral só no pessoal. Conta Business e post que vai receber mídia: Commercial Music Library.",
      "midia": "Som fora da CML reprova ou silencia. Confere a trilha antes de autorizar o Spark.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library",
      "srcLabel": "TikTok — Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help",
          "l": "TikTok Business — Central de Ajuda"
        }
      ],
      "verified": "2026-12-02",
      "fonte": "doc"
    }
  ]
};
