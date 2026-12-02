// Base de dados do guia. Cada pergunta tem fonte oficial, data de verificação e tipo de fonte (doc = documentação da plataforma; pratica = experiência nas contas operadas).
window.GUIA = {
  "META": {
    "version": "1.2.1",
    "updated": "2026-12-02",
    "site": "https://podeimpulsionar.pingadomidia.com.br"
  },
  "CHECK": {
    "social": {
      "title": "Antes de publicar um post que vai receber mídia",
      "items": [
        "Som original ou liberado pra uso comercial. Música em alta, não.",
        "Carrossel só de imagens, até 10 páginas.",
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
      "text": "v1.2: redesign no formato de manual editorial, texto reescrito e seção de boas práticas."
    },
    {
      "date": "2026-12-02",
      "text": "v1.2.1: seção Tem dúvida? Pergunte, pra mandar uma pergunta que ainda não está no guia (com aviso por e-mail opcional)."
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
      "a": "Imagem única, vídeo, evento e artigo ou newsletter. Carrossel e documento (PDF) não entram como post existente; só existem como conteúdo criado direto no Gerenciador de Campanhas, que é dark post. Post do LinkedIn que vai receber mídia nasce em um desses quatro formatos.",
      "social": "Pra impulsionar no LinkedIn: imagem única, vídeo, evento ou artigo/newsletter. Carrossel e PDF não.",
      "midia": "Sponsored Content com “procurar conteúdo existente”. Carrossel e documento são Direct Sponsored Content.",
      "src": "https://www.linkedin.com/help/lms/answer/39575",
      "srcLabel": "LinkedIn: Sponsored Content",
      "more": [
        {
          "u": "https://www.linkedin.com/help/lms/answer/126392",
          "l": "LinkedIn: Posts que dá pra impulsionar"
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
