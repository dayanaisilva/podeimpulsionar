// Base de dados do guia. Cada pergunta tem fonte oficial, data de verificação e tipo de fonte (doc = documentação da plataforma; pratica = experiência nas contas operadas).
window.GUIA = {
  "META": {
    "version": "1.5.0",
    "updated": "2026-12-03",
    "site": "https://podeimpulsionar.pingadomidia.com.br",
    "formsKey": "9b616795-63bf-4e01-a66f-ca74bf3062c0",
    "lang": "pt-BR",
    "sw": "/sw.js",
    "root": ""
  },
  "CHECK": {
    "social": {
      "title": "Antes de publicar um post que vai receber mídia",
      "items": [
        "Som original ou liberado pra uso comercial. Música em alta, não.",
        "Carrossel só de imagens, até 10 páginas.",
        "Carrossel que vai receber mídia precisa de um link relacionado ao conteúdo, mesmo pra engajamento.",
        "No LinkedIn, carrossel que impulsiona é documento (PDF). Várias imagens no mesmo post, não.",
        "Sem filtro de terceiro, GIF ou figurinha interativa.",
        "Sem marca d'água de outra rede.",
        "No TikTok, só vídeo recebe mídia.",
        "Legenda sem “você” apontando característica da pessoa, sem antes e depois, sem promessa de número.",
        "Avisa a mídia antes de publicar, pra ela checar se passa."
      ],
      "note": "Post que não passa não vira dark post. Ele é republicado do jeito certo."
    },
    "midia": {
      "title": "Antes de impulsionar",
      "items": [
        "Só “usar publicação existente”. Inelegível volta pro social com o motivo.",
        "Carrossel misto ou com mais de 10 páginas, música protegida, filtro, figurinha: inelegível.",
        "Categoria Especial marcada em crédito, financeiro, emprego, moradia e política.",
        "Papel certo na Página e na conta de anúncios.",
        "Spark Ads: só vídeo; conta vinculada ou código, com prazo.",
        "Legenda do post é o texto do anúncio."
      ],
      "note": "Em dúvida, o link oficial da pergunta. A plataforma manda."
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
    },
    {
      "date": "2026-12-02",
      "text": "LinkedIn: documento (PDF) passa a “impulsiona, com regra de objetivo”, conforme a doc de posts disponíveis pra patrocinar; carrossel de imagens segue fora."
    },
    {
      "date": "2026-12-02",
      "text": "Novas perguntas de LinkedIn (documento, várias imagens e repost, link pra tráfego, post de pessoa), TikTok (legenda depois de autorizar, vídeo privado e exclusão), Google/YouTube (vídeo privado, Shorts, capa e título) e Kwai (vídeo do perfil, revisão)."
    },
    {
      "date": "2026-12-03",
      "text": "Doze perguntas novas: live em cada canal (Facebook/Instagram, YouTube, LinkedIn, TikTok), política, financeiro e antes e depois no Google, LinkedIn e TikTok, editar ou apagar post impulsionado na Meta."
    },
    {
      "date": "2026-12-03",
      "text": "Meta: live do Instagram passa a “impulsiona” (anúncios de vídeo ao vivo chegaram ao Instagram em 2026); regra de agendar o anúncio pra hora em que a live sobe na tela, não pra hora do conteúdo."
    },
    {
      "date": "2026-12-03",
      "text": "Novas perguntas sobre link: quais formatos precisam de URL de destino na Meta, no Google/YouTube e no TikTok (o link entra no anúncio, não no post; obrigatório só com objetivo de clique)."
    },
    {
      "date": "2026-12-03",
      "text": "Meta: carrossel existente exige URL de destino em qualquer objetivo, engajamento incluído (experiência nas contas); imagem, Reels e vídeo só nos objetivos de site."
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
      "q": "Carrossel com foto e vídeo misturados",
      "a": "Não impulsiona. Quando a Meta lista o que aceita como publicação existente, carrossel entra só na versão de imagens. Um carrossel que mistura foto e vídeo volta do Gerenciador como inelegível, e não existe botão escondido que resolva isso. Se a ideia precisa de vídeo, o vídeo vai num post próprio (ou num Reels), e é esse post que recebe a verba.",
      "social": "Carrossel que vai receber mídia é só de imagem. Vídeo vai separado.",
      "midia": "Não aparece em “usar publicação existente”. Volta pro social com o motivo; não sobe dark post no lugar.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar posts como anúncio",
      "more": [
        {
          "u": "https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/threads-ads/creation/use-posts-as-ads",
          "l": "Meta: Tipos de mídia de post existente"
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
      "q": "Carrossel com mais de 10 páginas",
      "a": "Não impulsiona. O Instagram deixa publicar até 20 páginas no orgânico, mas o anúncio em carrossel da Meta vai de 2 a 10 cartões. A partir da página 11 o post passa do limite e não entra como publicação existente. Pra impulsionar, o carrossel fecha em 10.",
      "social": "Tem mais de 10 páginas? Divide em dois posts e impulsiona o primeiro.",
      "midia": "Acima de 10 cartões o post não é elegível. Limite do formato: 2 a 10.",
      "src": "https://www.facebook.com/business/help/1114358518575630",
      "srcLabel": "Meta Business: Especificações de carrossel",
      "more": [
        {
          "u": "https://www.facebook.com/business/ads-guide/update/carousel/instagram-feed/link-clicks",
          "l": "Meta: Specs de carrossel no feed do Instagram"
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
      "q": "Imagem única ou carrossel só de fotos",
      "a": "Impulsiona. São os dois formatos de feed que menos dão trabalho. O carrossel entra inteiro, com os cartões na ordem em que estão no perfil. O que derruba é sempre outra coisa: música protegida, figurinha interativa, filtro.",
      "social": "Imagem em boa resolução, texto legível no celular, e nada de música em alta na publicação.",
      "midia": "Seleciona em “usar publicação existente”. O carrossel vem com todos os cartões.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar posts como anúncio",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards",
          "l": "Meta: Padrões de Publicidade"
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
      "q": "Post com música em alta ou com direito autoral",
      "a": "Não impulsiona. As faixas em alta da biblioteca do Instagram são liberadas pra uso pessoal, não pra anúncio. A Meta escaneia o áudio, encontra a faixa protegida e marca o post como inelegível. Não dá pra trocar o som depois de publicado, então um post desses só serve pro orgânico. Pra impulsionar, o post precisa nascer com áudio próprio, faixa livre de direitos ou música licenciada pra publicidade.",
      "social": "Post que vai receber mídia usa áudio próprio ou faixa liberada. Música em alta fica pros posts que vão ficar só no orgânico.",
      "midia": "Vem inelegível. Pede republicação com som liberado; não recria como dark post.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar posts como anúncio",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards",
          "l": "Meta: Padrões de Publicidade"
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
      "a": "Impulsiona, desde que o Reels não carregue nada de terceiro: música com copyright, GIF, figurinha interativa ou filtro de câmera. Elemento clicável também derruba. Um Reels gravado limpo passa sem problema.",
      "social": "Reels pra impulsionar: sem filtro de terceiro, sem GIF, sem figurinha interativa, som liberado.",
      "midia": "Se vier inelegível, é um desses elementos. Pede o Reels republicado sem ele.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar posts como anúncio",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/240208966080581",
          "l": "Meta Business: Sobre posts turbinados"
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
      "a": "Impulsiona enquanto estiver no ar, e só se for de um cartão. Stories de vários cartões não entram. Valem efeitos e figurinhas da própria Instagram; filtro de terceiro tira a elegibilidade. Expirou, acabou.",
      "social": "Story pra impulsionar: um cartão, efeitos nativos, e avisa a mídia antes de ele expirar.",
      "midia": "Em “usar publicação existente” só aparecem Stories ativos e de um cartão.",
      "src": "https://help.instagram.com/2281642782069520/",
      "srcLabel": "Instagram: Impulsionar um story",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
          "l": "Meta: Usar posts como anúncio"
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
      "q": "O Gerenciador não deixa usar o post",
      "a": "Quase sempre é um de dois motivos. O primeiro é o conteúdo: música protegida, filtro, elemento interativo, carrossel misto, mais de 10 páginas, post compartilhado, álbum, IGTV ou post publicado antes de a conta virar profissional. Nesses casos o post não impulsiona e precisa de um novo, publicado do jeito certo. O segundo é acesso: conta que não é profissional, Instagram sem Página vinculada, conta de anúncios faltando ou seu usuário sem o papel certo. Se a conta ou o ativo estiver com restrição da Meta, trava até resolver.",
      "social": "Se a mídia devolver o post com o motivo, não é implicância. Republica do jeito certo.",
      "midia": "Olha o motivo na tela de seleção. Conteúdo: devolve pro social. Acesso: confere papéis na Página e na conta de anúncios.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar posts como anúncio",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/1049406878442523",
          "l": "Meta Business: Problemas ao impulsionar"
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
      "q": "Post com filtro ou figurinha interativa",
      "a": "Não impulsiona. Filtro e qualquer elemento interativo ou clicável deixam o post de fora. Como não dá pra tirar depois de publicado, o jeito é publicar de novo sem o recurso.",
      "social": "Filtro e figurinha interativa só em post que vai ficar no orgânico.",
      "midia": "Inelegível. Pede republicação sem o recurso.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar posts como anúncio",
      "more": [
        {
          "u": "https://help.instagram.com/2281642782069520/",
          "l": "Instagram: Impulsionar um story"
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
      "q": "Post de crédito ou produto financeiro",
      "a": "Impulsiona, com regra. Crédito e serviços financeiros entram nas Categorias Especiais da Meta. Isso corta parte da segmentação (idade restrita, gênero e CEP, por exemplo), obriga a marcar a categoria na campanha e limita o público a maiores de 18.",
      "social": "Esse tema tem menos segmentação disponível. Combina a expectativa de alcance com a mídia antes.",
      "midia": "Marca a Categoria Especial na campanha. Sem idade restrita, gênero ou CEP; público 18+.",
      "src": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
      "srcLabel": "Meta: Categorias Especiais",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards/restricted-goods-services/financial-services/",
          "l": "Meta: Serviços financeiros"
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
      "q": "Pedir dado bancário ou do cartão no post",
      "a": "Não pode, em nenhuma hipótese. Anúncio de produto financeiro não pode pedir dado pessoal nem financeiro: conta, cartão, número de roteamento. A Meta trata como violação de privacidade. Como a legenda do post vira o texto do anúncio, a regra vale pra legenda também.",
      "social": "Nada de “manda seu CPF/conta” na arte nem na legenda. Aponta pro canal oficial.",
      "midia": "Reprova por violação de privacidade. Revisa legenda e destino.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/restricted-goods-services/financial-services/",
      "srcLabel": "Meta: Serviços financeiros",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category",
          "l": "Meta: Categorias Especiais"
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
      "q": "Tema social, eleição ou política",
      "a": "Impulsiona depois de uma burocracia. A Meta exige autorização prévia e o selo “pago por”. No Brasil o processo passa por CPF, comprovante de endereço e verificação em duas etapas. Enquanto não concluir, o anúncio não roda.",
      "social": "Tem autorização antes. Não promete data de veiculação sem checar com a mídia.",
      "midia": "Conclui a autorização de anúncios sobre temas sociais, eleições ou política na conta e usa o selo “pago por”.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/SIEP-advertising/SIEP/",
      "srcLabel": "Meta: Temas sociais, eleições ou política",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards",
          "l": "Meta: Padrões de Publicidade"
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
      "q": "A regra dos 20% de texto na imagem",
      "a": "Acabou em 2020. Texto na arte não reprova mais nem derruba a entrega por regra. O que continua valendo é bom senso: arte entupida de texto some no celular e costuma render menos.",
      "social": "Pode ter texto na arte. Mantém legível no celular e deixa o essencial na legenda.",
      "midia": "Sem bloqueio por texto. Arte carregada tende a entregar pior, mas não é regra.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards",
      "srcLabel": "Meta: Padrões de Publicidade",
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
      "q": "Frases como “você está acima do peso?”",
      "a": "Não pode. A Meta proíbe anúncio que afirme ou insinue uma característica de quem está vendo: idade, saúde, religião, dinheiro, orientação. Frase com “você” apontando pra um atributo cai (“tem mais de 50?”, “cansada de não emagrecer?”). A legenda é o texto do anúncio, então a regra vale pra legenda. O jeito é falar do produto, não da pessoa: “reduz linhas de expressão” em vez de “acabe com suas rugas”.",
      "social": "Evita “você” apontando característica da pessoa, na arte e na legenda. Fala do produto.",
      "midia": "Reprovação clássica por atributos pessoais. A legenda precisa mudar antes de impulsionar.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/",
      "srcLabel": "Meta: Atributos pessoais",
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
      "q": "Foto de antes e depois (emagrecimento, estética)",
      "a": "Não pode. A Meta barra antes e depois e qualquer imagem que gere autopercepção negativa (corpo na balança, dedo beliscando gordura) pra vender dieta, emagrecimento ou estética. Transformação em procedimento estético entra na mesma lista. O que passa é o serviço acontecendo e o resultado sem comparação.",
      "social": "Sem antes e depois, sem balança, sem beliscar gordura.",
      "midia": "Políticas de Saúde e bem-estar e de Saúde e aparência pessoal. Público 18+ pra emagrecimento e estética.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/restricted-goods-services/health-wellness",
      "srcLabel": "Meta: Saúde e bem-estar",
      "more": [
        {
          "u": "https://transparency.meta.com/pt-br/policies/ad-standards/objectionable-content/personal-health-and-appearance",
          "l": "Meta: Saúde e aparência pessoal"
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
      "q": "Prometer resultado (“perca 5 kg em um mês”)",
      "a": "Não pode. Promessa de resultado em saúde, emagrecimento ou ganho de dinheiro (“perca 5% do peso em um mês”, “ganhe R$ 1.000 por mês”) é proibida, e clickbait vai junto. Vale pra arte e pra legenda. Disclaimer não salva promessa impossível.",
      "social": "Nada de número nem prazo. “Acompanhamento pra emagrecer com saúde” no lugar de “5 kg em 30 dias”.",
      "midia": "Política de Resultados irreais. Promessa na legenda reprova o impulsionamento.",
      "src": "https://transparency.meta.com/pt-br/policies/ad-standards/deceptive-content/unrealistic-outcomes",
      "srcLabel": "Meta: Resultados irreais",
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
      "q": "Vídeo com marca d'água do TikTok no Reels",
      "a": "Evita. A Meta pede pra não publicar vídeo com marca d'água de outra rede nem conteúdo visivelmente reciclado. O alcance orgânico cai e, no impulsionamento, o sistema sinaliza como repetido. Exporta sem marca d'água antes de publicar.",
      "social": "Exporta sem marca d'água ou grava direto no app de destino.",
      "midia": "Vídeo com logo de outra rede entrega pior e pode ser sinalizado. Pede republicação limpa.",
      "src": "https://creators.facebook.com/blog/combating-unoriginal-content",
      "srcLabel": "Meta: Conteúdo não original",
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
      "q": "Live do Instagram ou do Facebook",
      "a": "Impulsiona, e hoje a live é o formato em alta. A Meta anunciou em 2026 que os anúncios de vídeo ao vivo chegaram ao Instagram e se expandiram no Facebook, e a Central de Ajuda documenta o impulsionamento da live durante ou depois da transmissão, pelo Gerenciador de Anúncios, pelo Live Producer ou pela Página. No Gerenciador, a mídia escolhe entre live em andamento e live programada, e define início e fim do anúncio. O detalhe que decide o resultado, aprendido nas contas: o anúncio tem que estar agendado pra começar na hora em que a live sobe na tela, não na hora em que o conteúdo começa. Se vai ter contagem regressiva, tela de espera ou cronograma rodando antes, isso já é a live, e o anúncio roda a partir dali. Ao vivo, ele só entrega enquanto a transmissão estiver no ar; live agendada não impulsiona antes de começar; no Facebook, impulsionar vídeo ao vivo e agendado pede Página verificada. Acabou, virou vídeo normal e impulsiona como vídeo.",
      "social": "Live que vai receber mídia: passe pra mídia o horário em que a transmissão vai subir (inclusive tela de espera ou contagem), não o horário do conteúdo. Se mudar, avisa antes.",
      "midia": "Gerenciador › live em andamento ou live programada; início do anúncio = hora em que a live entra no ar, mesmo com contagem regressiva. Facebook: Página verificada. Agende com antecedência pra não atrasar a entrega.",
      "src": "https://www.facebook.com/business/help/326071075057677",
      "srcLabel": "Meta Business: Sobre anúncios de vídeo ao vivo",
      "more": [
        {
          "u": "https://business.meta.com/news/cannes-2026-discovery-into-purchase/",
          "l": "Meta: Live Video Ads no Instagram (Cannes 2026)"
        },
        {
          "u": "https://www.facebook.com/business/help/1575107409431290",
          "l": "Meta Business: Por que o impulsionamento está indisponível"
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
        "Conteúdo e claims",
        "Acesso e conta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Editar ou apagar um post que está impulsionado",
      "a": "Editar, não. Depois que o impulsionamento é analisado e publicado, texto, imagem e vídeo ficam travados; o que a mídia ainda muda é público, orçamento e duração. Errou na legenda, o caminho é novo post e novo impulsionamento. Apagar o post encerra o anúncio junto, com os comentários e o alcance que ele acumulou. É assim nas contas que a gente opera e é o aviso que a própria Central de Ajuda da Meta mostra ao impulsionar.",
      "social": "Revisa legenda e arte antes de pedir mídia. Depois que subiu, não edita nem apaga sem falar com a mídia.",
      "midia": "Post impulsionado não aceita edição de criativo. Correção é post novo. Combine com o social que ninguém apaga post com verba rodando.",
      "src": "https://www.facebook.com/business/help/240208966080581",
      "srcLabel": "Meta Business: Sobre posts turbinados",
      "more": [
        {
          "u": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
          "l": "Meta: Usar publicações como anúncios"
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
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Quais formatos precisam de link na Meta (carrossel, imagem, Reels)",
      "a": "Depende do formato. Imagem, Reels e vídeo: o post não precisa de link; se o objetivo for tráfego, vendas ou cadastro, a mídia adiciona o botão de chamada pra ação com a URL no nível do anúncio, e o post do perfil continua igual. Carrossel é a exceção: nas contas que a gente opera, o Gerenciador não deixa subir um carrossel existente sem URL de destino, qualquer que seja o objetivo, engajamento incluído. O formato de carrossel da Meta é construído em cima de link, e isso vale também pro post orgânico que vira anúncio. O link tem que ter a ver com o conteúdo do post (página do produto, do serviço ou do assunto), senão o anúncio é reprovado ou entrega mal. Um link só, pra todos os cards; link diferente por card só existe como dark post.",
      "social": "Carrossel que vai receber mídia: já manda pra mídia um link relacionado ao conteúdo, mesmo que o pedido seja só engajamento. Imagem e Reels não precisam.",
      "midia": "Carrossel existente exige URL de destino em qualquer objetivo; peça o link ao social antes de montar. Imagem, Reels e vídeo: CTA com URL só nos objetivos de site.",
      "src": "https://developers.facebook.com/docs/instagram/ads-api/guides/use-posts-as-ads/",
      "srcLabel": "Meta: Usar publicações como anúncios",
      "more": [
        {
          "u": "https://www.facebook.com/business/help/1049406878442523",
          "l": "Meta Business: Sobre anúncios em carrossel"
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
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "O que o Google não deixa anunciar",
      "a": "Tem uma lista fechada: produto falsificado, produto ou serviço perigoso, conteúdo que ajude a enganar alguém e material ofensivo. Além disso, práticas proibidas, como tentar enganar o sistema de anúncios. Reincidência pode suspender a conta.",
      "social": "Se o conteúdo cheira a falsificado, perigoso ou enganoso, nem produz.",
      "midia": "Conteúdo proibido reprova e, repetido, suspende a conta.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR",
      "srcLabel": "Google Ads: Visão geral das políticas",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=pt-BR",
          "l": "Google Ads: Direitos autorais"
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
      "q": "Vídeo do canal com música que não é sua",
      "a": "Só com direito de uso. Pra anunciar com conteúdo protegido, música incluída, você precisa ser dono ou ter autorização, e o Google ainda pede certificação pra rodar com conteúdo de terceiro. Sem isso, reprova. Vídeo que vai virar anúncio no YouTube usa trilha própria, de biblioteca licenciada ou com licença pra publicidade.",
      "social": "Vídeo que vai receber mídia: trilha própria ou licenciada.",
      "midia": "Direito ou licença mais certificação. Guarda a comprovação.",
      "src": "https://support.google.com/adspolicy/answer/2679940?hl=pt-BR",
      "srcLabel": "Google Ads: Requisitos de anúncios em vídeo",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6018015?hl=pt-BR",
          "l": "Google Ads: Direitos autorais"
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
      "q": "Serviço financeiro ou crédito no Google",
      "a": "Pode, como conteúdo restrito. Precisa seguir a lei local e, em vários países, mostrar divulgação obrigatória ou ter certificação como anunciante. Dentro disso, roda.",
      "social": "Deixa espaço na arte pra divulgação obrigatória.",
      "midia": "Restrito: certificação do anunciante e disclaimers no destino, conforme o país.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR",
      "srcLabel": "Google Ads: Visão geral das políticas",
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
      "q": "Álcool, aposta, remédio, conteúdo adulto",
      "a": "Restrito, não proibido. Roda só em condição específica: segmentação limitada, certificação ou liberação por região. Nunca solto.",
      "social": "Tema sensível tem limitação de público. Combina antes.",
      "midia": "Checa segmentação, certificação e disponibilidade por país antes de prometer veiculação.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR",
      "srcLabel": "Google Ads: Visão geral das políticas",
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
      "q": "Marca de outra empresa no anúncio",
      "a": "Depende. Marca registrada é assunto restrito no Google, com regra pra quando o termo pode aparecer no texto ou na palavra-chave. Sem autorização do dono, é reprovação quase certa.",
      "social": "Sem nome ou logo de outra marca na arte.",
      "midia": "Com autorização do dono, solicita a liberação. Sem, nem tenta.",
      "src": "https://support.google.com/adspolicy/answer/6008942?hl=pt-BR",
      "srcLabel": "Google Ads: Visão geral das políticas",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "google-video-privado",
      "p": "Google",
      "v": "dep",
      "tags": [
        "Acesso e conta",
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Vídeo precisa estar público no YouTube pra virar anúncio?",
      "a": "Precisa estar no YouTube, público ou não listado. Vídeo privado não roda. A diferença: não listado usado como anúncio não mostra logo, nome nem informações do canal. Vídeo que vai receber mídia no YouTube sobe no canal antes, e a mídia usa o link.",
      "social": "Sobe o vídeo no canal (público ou não listado) e manda o link pra mídia. Privado não serve.",
      "midia": "URL de vídeo do YouTube, público ou não listado. Não listado roda sem a identidade do canal.",
      "src": "https://support.google.com/google-ads/answer/6055025?hl=pt-BR",
      "srcLabel": "Google Ads: Anúncios in-stream puláveis",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6227733?hl=pt-BR",
          "l": "Google Ads: Anúncios de vídeo in-feed"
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
      "q": "Shorts do canal como anúncio",
      "a": "Impulsiona. Shorts entram como anúncio desde que o vídeo esteja no YouTube, público ou não listado. A doc recomenda vídeo vertical e até 60 segundos pro feed de Shorts, e o anúncio sai com o nome e a descrição do canal. Se só existir a versão horizontal, o Google pode gerar a vertical.",
      "social": "Short que vai receber mídia: vertical, curto, no canal como público ou não listado.",
      "midia": "Shorts entram em campanhas de visualizações, alcance e Demand Gen. Vertical e até 60 s.",
      "src": "https://support.google.com/google-ads/answer/16041697?hl=pt-BR",
      "srcLabel": "Google Ads: Anúncios em YouTube Shorts",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6227733?hl=pt-BR",
          "l": "Google Ads: Anúncios de vídeo in-feed"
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
      "q": "Capa e título do vídeo no anúncio in-feed",
      "a": "Impulsiona, e a capa importa. No anúncio in-feed a mídia escolhe entre quatro miniaturas do próprio vídeo; capa personalizada só se já estiver no YouTube Studio. O título do anúncio é escrito pela mídia e precisa refletir o conteúdo do vídeo.",
      "social": "Sobe a capa personalizada no YouTube Studio antes de pedir mídia. Sem isso, a mídia fica com as miniaturas automáticas.",
      "midia": "Miniatura: quatro opções do vídeo ou a personalizada do Studio. Título e descrição são campos do anúncio.",
      "src": "https://support.google.com/google-ads/answer/6227733?hl=pt-BR",
      "srcLabel": "Google Ads: Anúncios de vídeo in-feed",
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
      "q": "Live do YouTube como anúncio",
      "a": "Durante a transmissão, só com a Google. O anúncio de vídeo que a gente cria no Google Ads precisa de um vídeo do YouTube público ou não listado; transmissão ao vivo como criativo existe apenas no Masthead de livestream, formato reservado que passa pelo time comercial do Google, com pré-aprovação de política e acesso liberado por lista. Terminou a live, a gravação fica no canal como vídeo normal e aí entra em qualquer campanha de vídeo.",
      "social": "Pra live com mídia no YouTube, o que dá pra prometer é o replay. A transmissão em si só com acordo direto com o Google.",
      "midia": "Livestream Masthead: reservado, via time de conta, pré-aprovação. No self-service, use o vídeo gravado depois da live.",
      "src": "https://support.google.com/displayvideo/answer/17197680?hl=pt-BR",
      "srcLabel": "Display & Video 360: Masthead de livestream",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/6055025?hl=pt-BR",
          "l": "Google Ads: Anúncios in-stream puláveis"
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
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Conteúdo político ou eleitoral no Google (Brasil)",
      "a": "Não roda. Desde maio de 2024 o Google proíbe no Brasil anúncios de conteúdo político-eleitoral, seguindo a Resolução TSE 23.732/2024: eleições, partidos, federações e coligações, cargos eletivos, propostas e projetos de lei, votação e questões do processo eleitoral. Em outros países há verificação e aviso “pago por”; aqui a regra é bloqueio.",
      "social": "Post com pauta eleitoral ou partidária não vai receber mídia no Google no Brasil. Nem adianta produzir pra isso.",
      "midia": "Política de conteúdo político, restrição regional Brasil. Reprovação na certa; não insista.",
      "src": "https://support.google.com/adspolicy/answer/14777186?hl=pt-BR",
      "srcLabel": "Google Ads: Atualização da política de conteúdo político (Brasil)",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/6014595?hl=pt-BR",
          "l": "Google Ads: Conteúdo político"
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
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Promessa de resultado e saúde no Google",
      "a": "Não passa. A política de alegações não confiáveis do Google barra prometer um resultado improvável como se fosse o esperado: emagrecimento irreal num prazo ou sem esforço, cura de doença incurável, retorno garantido de investimento. E a política de publicidade personalizada proíbe segmentar explorando dificuldades da pessoa ou categorias sensíveis como saúde. Vídeo ou texto do post com esse tipo de frase é reprovado.",
      "social": "Sem “perca X kg em Y dias”, sem cura, sem ganho garantido. Descreva o serviço; não prometa o resultado.",
      "midia": "Misrepresentation / Unreliable claims. Publicidade personalizada: nada de público por condição de saúde ou dificuldade pessoal.",
      "src": "https://support.google.com/adspolicy/answer/15936857?hl=pt-BR",
      "srcLabel": "Google Ads: Alegações não confiáveis",
      "more": [
        {
          "u": "https://support.google.com/adspolicy/answer/143465?hl=pt-BR",
          "l": "Google Ads: Publicidade personalizada"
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
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Precisa de link no vídeo pra anunciar no YouTube?",
      "a": "No vídeo, não; no anúncio, depende do objetivo. O link é um campo do anúncio no Google Ads (a URL final), preenchido pela mídia, e não algo que precise existir na descrição do vídeo. Nos formatos in-stream e Shorts, o botão de chamada leva pra URL final; no in-feed, o clique na capa abre a página do vídeo no YouTube. Com objetivo de tráfego, leads ou vendas, a URL final é obrigatória; com alcance e visualizações, o anúncio roda sem site.",
      "social": "Sobe o vídeo normal. Se a mídia pedir clique pro site, manda a URL; ela vai no anúncio, não na descrição.",
      "midia": "URL final no nível do anúncio. Obrigatória em tráfego, leads e vendas; dispensável em alcance e views. In-feed: clique leva pro vídeo.",
      "src": "https://support.google.com/google-ads/answer/6055025?hl=pt-BR",
      "srcLabel": "Google Ads: Anúncios in-stream puláveis",
      "more": [
        {
          "u": "https://support.google.com/google-ads/answer/17091270?hl=pt-BR",
          "l": "Google Ads: Especificações de anúncios de vídeo"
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
      "q": "Quais posts da Página impulsionam no LinkedIn",
      "a": "Imagem única, vídeo, documento (PDF), evento, artigo e newsletter. A doc do LinkedIn diz que a maioria dos posts da Página pode ser patrocinada como anúncio de imagem única ou de vídeo, e que o formato do anúncio precisa bater com a mídia do post. O que não entra: post com várias imagens e repost. Carrossel de imagens só existe como anúncio criado direto no Gerenciador de Campanhas, isto é, dark post. Na prática, o “carrossel” que impulsiona no LinkedIn é o documento.",
      "social": "Pra impulsionar no LinkedIn: imagem única, vídeo, documento (PDF), evento ou artigo/newsletter. Várias imagens no mesmo post e repost, não.",
      "midia": "Sponsored Content com “procurar conteúdo existente”, no formato igual ao do post. Carrossel de imagens é só Direct Sponsored Content.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn: Posts disponíveis pra patrocinar",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/39575",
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
        "Acesso e conta"
      ],
      "aud": [
        "midia"
      ],
      "q": "Acesso pra impulsionar no LinkedIn",
      "a": "Pra patrocinar post da Página pelo Gerenciador, seu usuário precisa ser super admin, content admin ou Sponsored Content poster na Página, e ter acesso à conta de anúncios.",
      "social": "",
      "midia": "Super admin, content admin ou Sponsored Content poster na Página, mais acesso à conta de anúncios.",
      "src": "https://www.linkedin.com/help/linkedin/answer/39575",
      "srcLabel": "LinkedIn: Sponsored Content",
      "more": [
        {
          "u": "https://business.linkedin.com/advertise/ads/ads-guide",
          "l": "LinkedIn: Guia de formatos"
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
      "q": "Documento (PDF, o “carrossel” do LinkedIn)",
      "a": "Impulsiona, com regra de objetivo. Post de documento da Página entra como Document ad pelo “procurar conteúdo existente”, mas a doc exige objetivo de reconhecimento de marca ou engajamento. Com geração de leads, não dá pra usar post orgânico; aí o documento só roda como anúncio criado no Gerenciador, com formulário, que é dark post. Quem quer impulsionar o PDF do perfil pede engajamento ou reconhecimento.",
      "social": "PDF que vai receber mídia: sobe como documento no post da Página. É o único jeito de carrossel impulsionar no LinkedIn.",
      "midia": "Document ad com “procurar conteúdo existente”, objetivo reconhecimento ou engajamento. Lead gen não aceita post orgânico.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn: Posts disponíveis pra patrocinar",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/a733950",
          "l": "LinkedIn: Criar Document ads"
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
      "q": "Post com várias imagens ou repost",
      "a": "Não impulsiona. A doc do LinkedIn é direta: não dá pra patrocinar post que seja repost nem post com múltiplas imagens. Se a ideia precisa de mais de uma imagem, o caminho que impulsiona é o documento (PDF) ou um vídeo. E imagem com vídeo no mesmo post não existe no LinkedIn orgânico.",
      "social": "Mais de uma imagem no post do LinkedIn, só se for pra ficar no orgânico. Pra impulsionar: uma imagem, um vídeo ou um PDF.",
      "midia": "Multi-image e repost não aparecem em “procurar conteúdo existente”. Devolve pro social com o motivo.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn: Posts disponíveis pra patrocinar",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-link-site",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Quais formatos precisam de link no LinkedIn (post sem link e objetivo de tráfego)",
      "a": "Depende do objetivo. Pra visitas ao site, conversões no site ou candidaturas, o post patrocinado precisa ter um link de destino. Post sem link só impulsiona com reconhecimento ou engajamento. Post com link do YouTube entra como anúncio de imagem única.",
      "social": "Se a mídia vai pedir clique pro site, o post nasce com o link no texto.",
      "midia": "Website visits, website conversions e job applicants exigem URL de destino no post. Sem link, fica em reconhecimento ou engajamento.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn: Posts disponíveis pra patrocinar",
      "more": [],
      "verified": "2026-12-02",
      "fonte": "doc"
    },
    {
      "id": "linkedin-post-de-pessoa",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Acesso e conta",
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Post do perfil de uma pessoa (CEO, funcionário)",
      "a": "Impulsiona como Thought Leader Ad, com autorização. A mídia pede permissão pelo Gerenciador de Campanhas, a pessoa aprova, e o post roda com objetivo de reconhecimento ou engajamento. O anúncio é o post como está: sem título, sem texto extra, sem botão de CTA; link que estiver no texto continua clicável. Só edita quem escreveu. Post de pessoa com artigo, newsletter, várias imagens, enquete ou documento não entra.",
      "social": "Vai pedir mídia num post do seu perfil? Deixa o texto final antes de aprovar; depois só você consegue editar.",
      "midia": "Thought Leader Ads: solicita aprovação no Gerenciador, objetivo reconhecimento ou engajamento, formato imagem ou vídeo. Sem CTA e sem texto adicional.",
      "src": "https://www.linkedin.com/help/lms/answer/a420316",
      "srcLabel": "LinkedIn: Posts disponíveis pra patrocinar",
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
      "q": "LinkedIn Live ou evento da Página",
      "a": "Impulsiona, antes, durante e depois. A doc do LinkedIn diz que o evento pode ser impulsionado nos três momentos, a partir da página do evento ou do Live Studio, e o Gerenciador de Campanhas usa o anúncio de evento com “procurar conteúdo existente”. O criativo muda sozinho: imagem antes, transmissão ao vivo durante, replay depois. Condição: quem publicou o post do evento precisa ser organizador.",
      "social": "Evento ou live que vai receber mídia: crie como Evento do LinkedIn (formato LinkedIn Live) e publique pelo perfil de um organizador.",
      "midia": "Event ad via “procurar conteúdo existente”, autor do post = organizador. Rode antes pra inscrição e depois pra replay.",
      "src": "https://www.linkedin.com/help/linkedin/answer/a8338312",
      "srcLabel": "LinkedIn: Impulsionar um evento LinkedIn Live",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/a420316",
          "l": "LinkedIn: Posts disponíveis pra patrocinar"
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
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Política e eleições no LinkedIn",
      "a": "Proibido. A política de anúncios do LinkedIn veta anúncio político, incluindo os que defendem ou atacam candidato, partido ou proposta. Post com esse conteúdo fica no orgânico.",
      "social": "Pauta política ou eleitoral não recebe mídia no LinkedIn.",
      "midia": "Prohibited Content: Political. Reprovação garantida.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Políticas de publicidade",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "linkedin-saude-antes-depois",
      "p": "LinkedIn",
      "v": "no",
      "tags": [
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Antes e depois e promessa de saúde no LinkedIn",
      "a": "Não passa. A política do LinkedIn proíbe anúncio com alegação irreal ou enganosa de melhora de saúde, dieta e emagrecimento incluídos, e as diretrizes de saúde do LinkedIn citam imagem de antes e depois entre o que não entra. O LinkedIn ainda se reserva o direito de restringir qualquer anúncio de saúde.",
      "social": "Sem antes e depois, sem número de quilos, sem cura. Mesmo em post corporativo.",
      "midia": "Prohibited Content: Health Matters. Reveja arte e texto antes de patrocinar.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Políticas de publicidade",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "linkedin-financeiro",
      "p": "LinkedIn",
      "v": "dep",
      "tags": [
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Crédito e produto financeiro no LinkedIn",
      "a": "Impulsiona, como categoria restrita. A política do LinkedIn trata empréstimo, financiamento, crédito, investimento e consultoria de investimento como conteúdo restrito, e proíbe esquemas, pirâmides e “oportunidades” fraudulentas. Anúncio de produto financeiro precisa cumprir a lei local e pode exigir autorização por país.",
      "social": "Post de crédito pode receber mídia; deixe o texto sem promessa de retorno e sem “aprovação garantida”.",
      "midia": "Restricted Content: Financial. Confira exigência de autorização no país de veiculação.",
      "src": "https://www.linkedin.com/legal/ads-policy",
      "srcLabel": "LinkedIn: Políticas de publicidade",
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
        "Música e áudio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Vídeo que já está no perfil do TikTok",
      "a": "Impulsiona via Spark Ads: a mídia usa o post do perfil como anúncio pelo Ads Manager, com a conta vinculada ou com um código de autorização. O que mais barra é o som: precisa ser original ou da Commercial Music Library. Música geral ou em alta não vale em anúncio.",
      "social": "Vídeo que vai receber mídia: som original ou da Commercial Music Library.",
      "midia": "Spark Ads por conta vinculada (sem código) ou post autorizado (código). Confere o som antes.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library",
      "srcLabel": "TikTok: Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
          "l": "TikTok: Guia de criação de Spark Ads"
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
      "q": "Post de foto no TikTok (modo foto ou carrossel)",
      "a": "Não impulsiona. A doc do TikTok diz que o Spark Ads só promove vídeo; carrossel de imagem só roda com identidade customizada, isto é, como anúncio criado na campanha. E mesmo como dark post ele não serve pra engajamento: os objetivos aceitos são Tráfego, Conversões na web, Promoção de app e Geração de leads. Cliente pedindo engajamento ou visualizações, foto está fora de qualquer jeito. Pra receber mídia no TikTok, vídeo.",
      "social": "No TikTok, post que vai receber mídia é vídeo. Foto fica no orgânico.",
      "midia": "Spark Ads não puxa foto. Carrossel de imagem só como dark post e só em Tráfego, Conversão, App ou Leads.",
      "src": "https://ads.tiktok.com/help/article/specifications-for-carousel-ads",
      "srcLabel": "TikTok: Especificações de Carousel Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/how-to-create-a-carousel-ad-in-tiktok-ads-manager?lang=en",
          "l": "TikTok: Como criar um Carousel Ad"
        },
        {
          "u": "https://ads.tiktok.com/resources/help/article/how-to-set-up-an-automotive-ads-campaign",
          "l": "TikTok: \"Spark Ads só promove vídeo\" (doc)"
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
      "q": "Autorizar um post pra Spark Ads",
      "a": "Dois caminhos. Conta do TikTok vinculada ao Ads Manager (a sua ou a do cliente): os posts já aparecem como Spark Ads, sem código. Post de creator ou de conta não vinculada: o dono abre o vídeo no app, toca nos três pontos, entra em Configurações de anúncio, liga a autorização e gera o código. No Gerenciador, o caminho é Ferramentas, Biblioteca de criativos, Spark Ads, Autorizar post do TikTok, colar o código. A autorização tem prazo (até 365 dias) e dá pra validar até 20 códigos de uma vez.",
      "social": "Se a mídia pedir o código: vídeo, três pontos, Configurações de anúncio, liga a autorização, gera o código.",
      "midia": "Ferramentas › Biblioteca de criativos › Spark Ads › Autorizar post. Até 365 dias, até 20 códigos por lote.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
      "srcLabel": "TikTok: Guia de criação de Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-faq",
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
        "Música e áudio"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Música viral em post de marca",
      "a": "Não. Conta Business e anúncio só podem usar a Commercial Music Library. As músicas em alta da biblioteca geral são de uso pessoal, e o TikTok escaneia o áudio no upload: em conteúdo comercial, a faixa pode ser silenciada ou o vídeo removido.",
      "social": "Conta Business e post que vai receber mídia: Commercial Music Library.",
      "midia": "Som fora da CML reprova ou silencia. Confere antes de autorizar.",
      "src": "https://ads.tiktok.com/help/article/commercial-music-library",
      "srcLabel": "TikTok: Commercial Music Library",
      "more": [
        {
          "u": "https://ads.tiktok.com/help",
          "l": "TikTok Business: Central de Ajuda"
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
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Mudar a legenda depois de autorizar o Spark Ad",
      "a": "Não dá. A doc do TikTok avisa: depois que o post é autorizado como anúncio, a legenda não pode ser editada, e o Ads Manager mostra o nome e o texto do post como estão. A legenda precisa estar na versão final antes de gerar o código ou de selecionar o post.",
      "social": "Revisa a legenda antes de autorizar. Depois não mexe.",
      "midia": "O texto do Spark Ad é a legenda do post. Se precisar mudar, é novo post e nova autorização.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
      "srcLabel": "TikTok: Guia de criação de Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads",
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
        "Acesso e conta",
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Vídeo privado, vídeo longo ou apagar o vídeo durante a campanha",
      "a": "Três regras da doc. Vídeo privado fica público quando entra numa campanha, e a privacidade não pode mudar enquanto o anúncio roda. Vídeo pra Spark Ad tem no máximo 10 minutos; fora isso, não há restrição de proporção, resolução, duração mínima ou tamanho. E pra apagar o vídeo da conta é preciso primeiro tirar a autorização de Spark Ad. Post banido pelo TikTok é recusado no Ads Manager também.",
      "social": "Não apaga nem deixa privado um vídeo que está rodando como anúncio. Avisa a mídia primeiro.",
      "midia": "Vídeo vira público ao entrar na campanha. Até 10 minutos. Pra o social apagar, desautoriza antes.",
      "src": "https://ads.tiktok.com/help/article/spark-ads",
      "srcLabel": "TikTok: Sobre Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
          "l": "TikTok: Guia de criação de Spark Ads"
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
        "Acesso e conta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Live no TikTok",
      "a": "Dá, por dois caminhos no Ads Manager. Sem loja: o objetivo Interação com a comunidade inclui “promover sua transmissão ao vivo”, com a conta vinculada. Com TikTok Shop: LIVE Shopping Ads, que desde julho de 2025 rodam só em campanha GMV Max; exigem a loja conectada à conta de anúncios, a identidade da conta que vai transmitir, público 18+ e a live começando em até 48 horas do horário marcado. Não precisa de vídeo publicado antes: a opção “Real-time LIVE” usa a própria transmissão. O botão Promover dentro do app a gente ignora.",
      "social": "Live que vai receber mídia: avise a mídia com antecedência, conta vinculada e horário fechado (janela de 48 h no caso de loja).",
      "midia": "Sem Shop: Community interaction › promover live. Com Shop: LIVE GMV Max, identidade da conta, 18+, início em até 48 h.",
      "src": "https://ads.tiktok.com/help/article/live-shopping-ads?lang=en",
      "srcLabel": "TikTok: LIVE Shopping Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/choose-right-objective",
          "l": "TikTok: Como escolher o objetivo"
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
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Política e eleições no TikTok",
      "a": "Proibido. O TikTok não aceita publicidade política paga, e a regra vale também pra conteúdo de marca: criador pago pra fazer conteúdo político entra na proibição.",
      "social": "Pauta política ou eleitoral não recebe mídia no TikTok.",
      "midia": "Political advertising: proibido em qualquer formato pago.",
      "src": "https://www.tiktok.com/legal/page/global/bc-policy/en",
      "srcLabel": "TikTok: Política de conteúdo de marca",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-financeiro",
      "p": "TikTok",
      "v": "dep",
      "tags": [
        "Setor regulado"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Crédito e produto financeiro no TikTok",
      "a": "Impulsiona, com exigências. A política de serviços financeiros do TikTok, na seção Brasil, aceita o anúncio se o anunciante tiver licença das autoridades locais, cumprir as exigências de divulgação (disclaimers) e restringir o público a maiores de 18. Promessa de enriquecer rápido, pirâmide e oferta boa demais pra ser verdade estão fora.",
      "social": "Post de crédito pode receber mídia; texto sem “ganhe fácil”, com as informações obrigatórias.",
      "midia": "Financial Services, Brazil: licença, disclaimers, 18+. Guarde o comprovante da licença pra revisão.",
      "src": "https://ads.tiktok.com/help/article/tiktok-ads-policy-financial-services?lang=en",
      "srcLabel": "TikTok: Política de serviços financeiros",
      "more": [],
      "verified": "2026-12-03",
      "fonte": "doc"
    },
    {
      "id": "tiktok-antes-depois",
      "p": "TikTok",
      "v": "no",
      "tags": [
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Antes e depois, corpo e emagrecimento no TikTok",
      "a": "Não passa. A política de gerenciamento de peso e imagem corporal do TikTok proíbe anúncio e página de destino que envergonhem o corpo, sugiram um tipo de corpo ideal ou prometam vida melhor por mudança de peso ou aparência. Produto de emagrecimento, quando permitido, roda com restrição de idade e licença; cirurgia de emagrecimento só com liberação do representante comercial. Vídeo com antes e depois reprova.",
      "social": "No TikTok, nada de antes e depois, balança ou “corpo ideal”. Produto de emagrecimento nem publique pensando em mídia.",
      "midia": "Weight Management and Body Image: reprovação por imagem corporal; produtos restritos, 18+, licença.",
      "src": "https://ads.tiktok.com/help/article/tiktok-ads-policy-weight-management?lang=en",
      "srcLabel": "TikTok: Gerenciamento de peso e imagem corporal",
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
        "Conteúdo e claims"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Quais formatos precisam de link no TikTok",
      "a": "Spark Ads: o link entra no anúncio, não no vídeo. Na criação do Spark Ad a mídia define o destino (página, app ou formulário) depois de escolher o post; com objetivo de tráfego, conversão, app ou leads esse destino é obrigatório, e o botão aparece sobre o vídeo. Com interação com a comunidade ou visualizações, o Spark Ad roda sem link, levando pro perfil ou pro próprio vídeo. Carrossel de imagens (Carousel Ad) é outra história: só existe como dark post, exige um link de destino único pra todas as imagens e só aceita objetivos de clique.",
      "social": "No TikTok, não precisa de link no vídeo nem na legenda. Se o objetivo for clique, manda a URL pra mídia colocar no anúncio.",
      "midia": "Spark Ad: destino definido na etapa Ad details; obrigatório em Traffic, Conversions, App e Lead Gen. Carousel Ad: link único obrigatório.",
      "src": "https://ads.tiktok.com/help/article/spark-ads-creation-guide",
      "srcLabel": "TikTok: Guia de criação de Spark Ads",
      "more": [
        {
          "u": "https://ads.tiktok.com/help/article/specifications-for-carousel-ads",
          "l": "TikTok: Especificações de Carousel Ads"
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
        "Acesso e conta"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Vídeo do perfil no Kwai pode receber mídia?",
      "a": "Só vídeo público, um por pedido. A única documentação pública do Kwai sobre colocar mídia em post do perfil é a do Impulsionar (Booster), dentro do app: conta de criador ou comercial, cadastro e auditoria, vídeo público escolhido na central de Impulsionar, um vídeo por pedido, objetivos de visualizações, seguidores ou visitas ao site. O Kwai for Business (o gerenciador) não tem doc pública sobre usar publicação existente; o acesso é por contato comercial. Foto não aparece em lugar nenhum.",
      "social": "No Kwai, post que vai receber mídia é vídeo público. Foto fica no orgânico.",
      "midia": "Documentado só o Impulsionar no app. Pelo Kwai for Business, confirme com o atendimento antes de prometer.",
      "src": "https://www.kwai.com/pt-BR/support/booster/o-que-e-o-impulsionamento-de-ads",
      "srcLabel": "Kwai: O que é o impulsionamento",
      "more": [
        {
          "u": "https://www.kwai.com/pt-BR/support/booster/why-isnt-there-this-function",
          "l": "Kwai: Por que não há essa função"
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
        "Conteúdo e claims",
        "Formato"
      ],
      "aud": [
        "social",
        "midia"
      ],
      "q": "Por que o Kwai reprova o vídeo na revisão",
      "a": "A doc do Kwai lista o que o vídeo precisa ter pra passar: ser público e já aprovado, seguir os padrões da comunidade, ser original e sem marca d'água de outra plataforma, não ter conteúdo ilegal ou produto regulado. E um detalhe que pega marca: não pode ter caráter de marketing ou publicidade. Vídeo que parece comercial reprova na revisão.",
      "social": "Vídeo com cara de anúncio, marca d'água do TikTok ou produto regulado não passa. Conteúdo nativo, original e público.",
      "midia": "Reprovação na revisão: confere marca d'água, originalidade e tom comercial antes de tentar de novo.",
      "src": "https://www.kwai.com/pt-BR/support/booster/por-que-a-revisao-do-trabalho-falhou",
      "srcLabel": "Kwai: Por que a revisão falhou",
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
          "t": "Lista da semana",
          "d": "Fecha com a mídia quais posts vão receber verba antes de produzir. Evita refazer post por causa de música ou formato."
        },
        {
          "t": "Pasta de trilhas liberadas",
          "d": "Uma pasta só com áudio próprio ou licenciado. Post que vai receber mídia usa dali."
        },
        {
          "t": "Guarda os arquivos originais",
          "d": "Fotos e vídeos soltos, em alta. Se o post precisar ser republicado, não começa do zero."
        }
      ]
    },
    {
      "grupo": "No criativo",
      "itens": [
        {
          "t": "A primeira imagem segura sozinha",
          "d": "No carrossel, é ela que aparece no feed e no anúncio. Mensagem e marca já no primeiro cartão."
        },
        {
          "t": "Testa no celular",
          "d": "Texto legível a 360 px de largura. Se precisa dar zoom, está pequeno."
        },
        {
          "t": "Zona segura em Reels e Stories",
          "d": "Rodapé e lateral direita livres de texto; é onde entram legenda, botão e ícones."
        }
      ]
    },
    {
      "grupo": "Na legenda",
      "itens": [
        {
          "t": "A primeira linha é o anúncio",
          "d": "É o que aparece antes do “mais”. Benefício claro, sem pergunta sobre a pessoa."
        },
        {
          "t": "Chamada pra ação explícita",
          "d": "Diz o que fazer: “saiba mais”, “fale com a gente”. Link na legenda do Instagram não é clicável; o botão do anúncio é."
        }
      ]
    },
    {
      "grupo": "Depois que subiu",
      "itens": [
        {
          "t": "Não mexe em post que está rodando",
          "d": "Combina com a mídia antes de editar ou arquivar. Mexer no post mexe no anúncio."
        },
        {
          "t": "Comentário do anúncio cai no post",
          "d": "Quem responde é o social. Define quem modera e em quanto tempo."
        },
        {
          "t": "Avisa prazo de oferta",
          "d": "Post com data ou promoção precisa ser pausado quando acabar. A mídia não sabe sozinha."
        }
      ]
    }
  ]
};
