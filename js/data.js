/* ============================================================
   Yidish Velt Brasil · Dados do site
   Edite textos, poetas, links e imagens aqui.

   Imagens: pasta img/  (ex.: img/Kadia.png) · caminhos relativos à raiz
   Vídeos:  pasta video/ (ex.: video/Kadia.mp4) · campo "video" em cada poeta
   Músicas: array songs em data.js · página pages/musica.html?id=...
   Páginas HTML: pasta pages/ · scripts: js/ · estilos: css/
   ============================================================ */

const siteContent = {
  name: "Yiddish Velt Brasil",
  tagline: "Anotações pessoais de estudo",

  hero: {
    eyebrow: "Estudo · Anotações · Pesquisa",
    title: "Meu caderno de estudo yiddish",
    text: "Aqui guardo poetas, músicas, textos e conexões que estudo entre o mundo Yiddish e a cultura brasileira: minhas anotações, no meu ritmo.",
    btnPrimary: "Explorar anotações",
    btnSecondary: "Aprender Yiddish",
  },

  categories: {
    title: "Explore as anotações",
    subtitle: "Navegue pelas categorias e veja o que venho reunindo sobre o mundo Yiddish, em português.",
  },

  poets: {
    title: "Escritores e Poetas em destaque",
    subtitle: "Vozes da poesia Yiddish moderna que estudo e anoto. Clique em um perfil para ver biografia, obras e contexto.",
    btnLabel: "Ver perfil",
    viewAllBtn: "Ver todos",
    backLabel: "← Voltar aos poetas",
  },

  poetsPage: {
    title: "Escritores e Poetas",
    subtitle: "Biografias, obras e contexto das vozes que acompanho no estudo da literatura Yiddish. Use a busca para encontrar um nome.",
    searchPlaceholder: "Buscar por nome…",
    noResults: "Nenhum poeta encontrado com esse nome.",
    backLabel: "← Voltar ao início",
  },

  songsPage: {
    title: "Músicas",
    subtitle: "Canções em Yiddish que estudo: para ouvir, ler e anotar letra, tradução e vocabulário.",
    searchPlaceholder: "Buscar por nome…",
    noResults: "Nenhuma música encontrada com esse nome.",
    backLabel: "← Voltar ao início",
    btnLabel: "Ouvir e ler",
  },

  songPage: {
    backLabel: "← Voltar às músicas",
    videoTitle: "Ouça a música",
    translitTitle: "Transliteração (YIVO)",
    yiddishTitle: "Letra em Yiddish",
    portugueseTitle: "Em português",
    vocabTitle: "Palavras aprendidas",
    noteTitle: "Observação",
    printedLabel: "Letra impressa",
    cursiveLabel: "Letra cursiva",
    vocabHeaders: {
      yiddish: "Yiddish",
      translit: "Transliteração",
      meaning: "Significado",
    },
    notFoundTitle: "Música não encontrada",
    notFoundText: "A música que você procura não existe ou foi removida.",
    notFoundBtn: "Ver todas as músicas",
  },

  brazil: {
    title: "Yiddish no Brasil",
    lead: "Além da literatura, registro aqui conexões que estudo entre a cultura Yiddish e a história judaica no Brasil, passando por comunidades como Curitiba, São Paulo e Porto Alegre.",
    comingSoon: "Em breve",
  },

  beginners: {
    title: "Para iniciantes",
    subtitle: "Uma trilha gentil com o que uso para dar (e revisitar) os primeiros passos no idioma e na cultura Yiddish.",
  },

  gamesPage: {
    title: "Jogos",
    subtitle: "Jogos para praticar Yiddish. Clique em um card para começar.",
    backLabel: "← Voltar aos iniciantes",
    playLabel: "Jogar →",
  },

  grammarPage: {
    title: "Gramática",
    subtitle: "Tópicos de gramática Yiddish que estudo e anoto. Clique em um card para abrir as anotações.",
    backLabel: "← Voltar aos iniciantes",
    comingSoon: "Em breve",
  },

  culturePage: {
    title: "Cultura e contexto",
    subtitle: "Filmes, histórias e outras referências que ajudam a situar a língua e o mundo Yiddish.",
    backLabel: "← Voltar aos iniciantes",
    comingSoon: "Em breve",
  },

  // Página da parashat hashavua em Yiddish (Sefaria / Yehoyesh)
  parshePage: {
    title: "Di parashas hashavua",
    subtitle: "A parashat hashavua em Yiddish (Yehoyesh) e o comentário de Rashi, via API da Sefaria.",
    backLabel: "← Voltar à cultura",
    loading: "Carregando a parashá da semana…",
    error: "Não foi possível carregar a parashá agora. Tente de novo em instantes.",
    retryLabel: "Tentar de novo",
    sourceLabel: "Texto Yiddish: Yehoyesh's Yiddish Tanakh Translation · obtido pela API da Sefaria (CC0)",
    sefariaLinkLabel: "Ver na Sefaria",
    refLabel: "Referência",
    progressLabel: "Leitura",
    verseHint: "Toque num passuk (ou use ← →) para ver o comentário de Rashi ao lado",
    commentaryEyebrow: "Rashi",
    commentaryTitle: "Comentário de Rashi",
    commentaryIdle:
      "Selecione um passuk no texto para ler aqui o comentário de Rashi sobre ele.",
    commentaryLoading: "Carregando o comentário de Rashi…",
    commentaryError: "Não foi possível carregar o comentário de Rashi agora.",
    commentaryEmpty: "Não há comentário de Rashi disponível para esta parashá na Sefaria.",
    commentaryNoneForVerse: "Rashi não comenta este passuk nesta edição.",
    commentaryPassukLabel: "Passuk",
    commentarySourceLabel: "Fonte via API da Sefaria",
    commentaryLangLabel: "Idioma",
    commentaryLangPt: "português",
    commentaryLangEn: "inglês",
    commentarySefariaLinkLabel: "Abrir Rashi na Sefaria",
  },

  filmsPage: {
    title: "Filmes",
    subtitle: "Cinema em Yiddish ou sobre o mundo ashkenazim que estou reunindo neste caderno.",
    backLabel: "← Voltar à cultura",
    searchPlaceholder: "Buscar por nome…",
    noResults: "Nenhum filme encontrado com esse nome.",
    watchBtn: "Assistir",
    closeLabel: "Fechar",
    fileProtocolHint:
      "O player não funciona bem quando a página é aberta como arquivo local (file://). Abra o site por um servidor, por exemplo: npx serve .",
  },

  pronounsPage: {
    title: "Pronomes",
    subtitle: "Pronomes pessoais em Yiddish: tabela, frases de exemplo e um treino rápido.",
    backLabel: "← Voltar à gramática",
    tableTitle: "Pronomes pessoais",
    tableHeaders: {
      yiddish: "Yiddish",
      translit: "Transliteração",
      meaning: "Português",
      person: "Pessoa",
    },
    phrasesTitle: "Frases de exemplo",
    practiceBtn: "Treinar pronomes",
    quiz: {
      title: "Treino de pronomes",
      closeLabel: "Fechar",
      progressLabel: "Pergunta {current} de {total}",
      checkLabel: "Verificar",
      nextLabel: "Próxima",
      resultLabel: "Ver resultado",
      correctLabel: "Correto!",
      wrongLabel: "Quase! A resposta certa é:",
      finishTitle: "Treino concluído",
      finishText: "Você acertou {score} de {total}.",
      restartLabel: "Treinar de novo",
      closeResultLabel: "Fechar",
    },
  },

  verbsPage: {
    title: "Verbos",
    subtitle: "Conjugação no presente: verbos regulares, irregulares e um treino rápido.",
    backLabel: "← Voltar à gramática",
    regularTitle: "Verbos regulares",
    regularNote:
      "No presente, tire o -n / -en do infinitivo para achar o radical e acrescente a terminação da pessoa.",
    endingsTitle: "Terminações do presente",
    endingsHeaders: {
      person: "Pessoa",
      ending: "Terminação",
      example: "Exemplo (lernen)",
      rule: "Regra",
    },
    exampleTitle: "Exemplo completo: lernen (aprender / estudar)",
    irregularTitle: "Verbos irregulares",
    irregularNote: "Alguns verbos mudam o radical ou têm formas próprias. Os mais importantes são zayn (ser/estar) e hobn (ter).",
    otherIrregularTitle: "Outros irregulares frequentes",
    otherHeaders: {
      yiddish: "Yiddish",
      translit: "Transliteração",
      meaning: "Português",
      note: "Observação",
    },
    phrasesTitle: "Frases de exemplo",
    practiceBtn: "Treinar verbos",
    quiz: {
      title: "Treino de verbos",
      closeLabel: "Fechar",
      progressLabel: "Pergunta {current} de {total}",
      checkLabel: "Verificar",
      nextLabel: "Próxima",
      resultLabel: "Ver resultado",
      correctLabel: "Correto!",
      wrongLabel: "Quase! A resposta certa é:",
      finishTitle: "Treino concluído",
      finishText: "Você acertou {score} de {total}.",
      restartLabel: "Treinar de novo",
      closeResultLabel: "Fechar",
    },
  },

  numbersPage: {
    title: "Números",
    subtitle: "Cardinais, dezenas, ordinais e frases do dia a dia em Yiddish.",
    backLabel: "← Voltar à gramática",
    cardinalsTitle: "Cardinais de 0 a 20",
    cardinalsNote:
      "Para contar sozinho, use eyns. Antes de um substantivo, o um vira eyn: eyn bukh (um livro).",
    tensTitle: "Dezenas, centenas e milhares",
    tensNote:
      "A partir de 21, o número menor vem primeiro, ligado por un: eyn un tsvantsik (21), tsvey un draysik (32).",
    compoundsTitle: "Exemplos compostos",
    ordinalsTitle: "Ordinais",
    ordinalsNote:
      "Os ordinais concordam como adjetivos. Na tabela aparece a forma masculina com -er; no feminino costuma ser -e (di ershte).",
    phrasesTitle: "Frases de exemplo",
    gematriaTitle: "Letras como números",
    gematriaNote:
      "Em calendário, datas e páginas, o Yiddish também usa as letras hebraicas como números. Quinze se escreve ט״ו (tet-vov), não י״ה; dezesseis se escreve ט״ז, não י״ו.",
    tableHeaders: {
      number: "Número",
      yiddish: "Yiddish",
      translit: "Transliteração",
      meaning: "Português",
    },
    practiceBtn: "Treinar números",
    quiz: {
      title: "Treino de números",
      closeLabel: "Fechar",
      progressLabel: "Pergunta {current} de {total}",
      checkLabel: "Verificar",
      nextLabel: "Próxima",
      resultLabel: "Ver resultado",
      correctLabel: "Correto!",
      wrongLabel: "Quase! A resposta certa é:",
      finishTitle: "Treino concluído",
      finishText: "Você acertou {score} de {total}.",
      restartLabel: "Treinar de novo",
      closeResultLabel: "Fechar",
    },
  },

  negationPage: {
    title: "Negação e perguntas",
    subtitle: "Nisht, keyn, a ordem V2 e as perguntas, segundo a gramática normativa YIVO.",
    backLabel: "← Voltar à gramática",
    negationTitle: "Negação com nisht",
    negationNote:
      "Na ortografia YIVO a forma padrão é נישט (nisht). ניט (nit) aparece na fala e em alguns textos, mas as anotações daqui seguem nisht. O verbo conjugado fica na segunda posição. Nisht vem depois do verbo conjugado e, se houver infinitivo, particípio ou converbo, fica imediatamente antes dessa forma.",
    nishtTitle: "Onde entra o nisht",
    keynTitle: "O artigo negativo keyn",
    keynNote:
      "Sob negação, o substantivo indefinido troca אַ / אַן por קיין (keyn), no singular e no plural. Substantivos definidos mantêm o artigo definido: ikh hob nisht dos bukh. Também se usa keyn com plurais e com nomes de massa: nisht keyn bikher, nisht keyn vaser.",
    doubleTitle: "Negação dupla",
    doubleNote:
      "O YIVO descreve a negação dupla como regra, não como erro: keyner … nisht, gornisht … nisht, keynmol … nisht. Em português soa como “ninguém não veio”; em Yiddish essa combinação é a forma correta.",
    questionsTitle: "Perguntas de sim ou não",
    questionsNote:
      "A pergunta de sim ou não inverte a ordem: o verbo conjugado vem primeiro e o sujeito logo depois. A partícula צי (tsi) é opcional no começo. Também se pode manter a ordem declarativa e marcar a pergunta só pela entonação.",
    whTitle: "Palavras interrogativas",
    whNote:
      "Nas perguntas diretas, a palavra interrogativa ocupa a primeira posição, o verbo conjugado a segunda e o sujeito a terceira: Vos tut er? Ver iz er? Vu voynstu? Nas perguntas indiretas, depois da palavra interrogativa volta a ordem sujeito + verbo: Ikh veys nisht, vu er voynt.",
    phrasesTitle: "Frases de exemplo",
    wordHeaders: {
      yiddish: "Yiddish",
      translit: "Transliteração",
      meaning: "Português",
      note: "Uso",
    },
    orderHeaders: {
      pattern: "Padrão",
      example: "Exemplo",
      translit: "Transliteração",
      meaning: "Português",
    },
    practiceBtn: "Treinar negação e perguntas",
    quiz: {
      title: "Treino de negação e perguntas",
      closeLabel: "Fechar",
      progressLabel: "Pergunta {current} de {total}",
      checkLabel: "Verificar",
      nextLabel: "Próxima",
      resultLabel: "Ver resultado",
      correctLabel: "Correto!",
      wrongLabel: "Quase! A resposta certa é:",
      finishTitle: "Treino concluído",
      finishText: "Você acertou {score} de {total}.",
      restartLabel: "Treinar de novo",
      closeResultLabel: "Fechar",
    },
  },

  about: {
    title: "Sobre",
    subtitle: "O que é este espaço e para que ele existe.",
    backLabel: "← Voltar ao início",
    author: "Gustavo Damasceno",
    paragraphs: [
      "O Yiddish Velt Brasil é o meu lugar de armazenar estudo e pesquisa sobre a língua, a literatura e a cultura Yiddish.",
      "Não é um acervo institucional nem um portal oficial. É um caderno digital pessoal: anotações, leituras, músicas, ferramentas e caminhos que vou reunindo enquanto aprendo.",
      "Tudo o que está aqui reflete o meu processo de estudo: incompleto, em construção e aberto a revisão. Se você passou por aqui, seja bem-vindo a acompanhar esse percurso.",
    ],
  },

  alefbeys: {
    title: "Alef-beys",
    subtitle: "O alfabeto Yiddish organizado por grupos, com letra e nome na tradição YIVO.",
    backLabel: "← Voltar aos iniciantes",
    printedLabel: "Letra impressa",
    cursiveLabel: "Letra cursiva",
  },

  transliteration: {
    title: "Teclado Fonético de Yiddish",
    subtitle: "Digite usando a transliteração YIVO.",
    helpLink: "Veja como funciona",
    inputPlaceholder: "Digite aqui em transliteração YIVO…",
    printedLabel: "Letra impressa",
    cursiveLabel: "Letra cursiva",
    copyLabel: "Copiar resultado",
    copiedLabel: "Copiado!",
    backLabel: "← Voltar aos iniciantes",
    tutorial: {
      title: "Como usar o teclado fonético",
      closeLabel: "Fechar",
      sections: [
        {
          heading: "O que é este teclado?",
          paragraphs: [
            "Este teclado permite digitar em Yiddish sem instalar nenhum software ou layout adicional no computador.",
            "Basta escrever a transliteração YIVO com o teclado latino, e as letras corretas em Yiddish aparecem automaticamente.",
          ],
        },
        {
          heading: "Como digitar",
          paragraphs: [
            "Digite no campo de cima usando a transliteração YIVO. O resultado em Yiddish aparece no campo de baixo, da direita para a esquerda.",
          ],
          examples: [
            { input: "sh", output: "ש" },
            { input: "ay", output: "ײַ" },
            { input: "kh", output: "כ / ך" },
            { input: "sholem-aleykhem", output: "שאָלעם־אַלײכעם" },
          ],
        },
        {
          heading: "O que o teclado faz sozinho",
          paragraphs: [
            "O shtumer-alef e as formas finais de khof, mem, nun, fey e tsadek são produzidos automaticamente e corretamente.",
            "Você também pode alternar entre letra impressa e letra cursiva (Nachlaot), e copiar o resultado com um clique.",
          ],
        },
        {
          heading: "Importante: é Yiddish, não hebraico",
          paragraphs: [
            "A saída segue a ortografia YIVO do Yiddish. Mesmo palavras de origem hebraica (lashon kodesh) aparecem escritas segundo a tradição Yiddish, e não na grafia do hebraico moderno.",
            "Por exemplo: digite shabbes e você verá שאַבעס, e não שבת, como no hebraico.",
            "Por isso, o resultado pode diferir do que você veria em um teclado hebraico comum. Isso é esperado: o objetivo aqui é escrever em Yiddish.",
          ],
        },
        {
          heading: "Dica rápida",
          paragraphs: [
            "Experimente digitar sholem-aleykhem no campo de entrada e observe o resultado. Depois, teste palavras do seu interesse e alterne entre letra impressa e cursiva.",
          ],
        },
      ],
    },
  },

  footer: {
    desc: "Caderno pessoal de estudo e pesquisa sobre língua, literatura e cultura Yiddish, em português.",
    mission: "Anotações de Gustavo Damasceno · em construção e em constante revisão.",
    copy: "© 2025 Yiddish Velt Brasil. Conteúdos pessoais de estudo.",
  },

  theme: {
    toDark: "Ativar modo escuro",
    toLight: "Ativar modo claro",
  },

  profile: {
    notFoundTitle: "Poeta não encontrado",
    notFoundText: "O perfil que você procura não existe ou foi removido.",
    notFoundBtn: "Ver todos os poetas",
    videoTitle: "Vídeo sobre o poeta",
  },
};

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Poetas", href: "pages/poetas.html" },
  { label: "Músicas", href: "pages/musicas.html" },
  { label: "Filmes", href: "pages/filmes.html" },
  { label: "Yiddish no Brasil", href: "#brasil" },
  { label: "Sobre", href: "pages/sobre.html" },
];

const footerLinks = [
  { label: "Sobre", href: "pages/sobre.html" },
  { label: "Contribuir", href: "#" },
  { label: "Bibliografia", href: "#" },
  { label: "Contato", href: "#" },
  { label: "Créditos", href: "#" },
];

const categories = [
  {
    icon: "✒",
    title: "Poetas",
    description: "Biografias, poemas e contexto de grandes vozes da literatura Yiddish.",
    href: "pages/poetas.html",
  },
  {
    icon: "♪",
    href: "pages/musicas.html",
  },
  {
    icon: "📖",
    title: "Histórias",
    description: "Contos, memórias e narrativas que guardam a experiência judaica europeia e diasporica.",
    href: "#categorias",
  },
  {
    icon: "📚",
    title: "Livros",
    description: "Romances, antologias e obras de referência disponíveis ou traduzidas.",
    href: "#categorias",
  },
  {
    icon: "🇧🇷",
    title: "Cultura Brasileira & Yiddish",
    description: "Encontros entre tradições ashkenazim e a experiência judaica no Brasil.",
    href: "#brasil",
  },
  {
    icon: "🌱",
    title: "Dicas para iniciantes",
    description: "Primeiros passos no idioma, expressões úteis e materiais introdutórios.",
    href: "#iniciantes",
  },
];

const poets = [
  {
    id: "kadia-molodowsky",
    name: "Kadia Molodowsky",
    years: "1894–1975",
    image: "img/Kadia.png",
    imagePosition: "72% 18%",
    featured: true,
    initials: "KM",
    description: "Poetisa, educadora e uma das grandes vozes da literatura Yiddish.",
    biography: `Por Gustavo Damasceno
Introdução
Quando comecei a estudar yiddish no curso de extensão vinculado ao IPEL (Instituto de Pesquisas e Ensino de Língua) e ao projeto "Viver com Yiddish" da PUC-RIO, um nome aparecia repetidamente durante as aulas: Kadia Molodowsky. Inicialmente, era apenas mais uma autora entre tantas da literatura yiddish. Mas, certo dia foi passado um hermabet para pesquisar sobre a kadia e ela acabou se tornando a primeira escritora cuja biografia resolvi pesquisar por conta própria e a primeira cujas obras procurei ler além do que era apresentado em sala.
Foi justamente essa curiosidade que me levou a descobrir uma personalidade muito maior do que imaginava.
Molodowsky não foi apenas uma das maiores poetas da literatura yiddish do século XX. Foi professora, editora, cronista, romancista, autora de literatura infantil, intelectual pública e defensora da continuidade da cultura judaica através da educação. Em uma época marcada por guerras, migrações forçadas e pelo desaparecimento de comunidades inteiras, ela enxergava no ensino da língua e da literatura uma forma de preservar a memória coletiva do povo judeu.[^1][^2]
Ao conhecer sua trajetória, percebi que talvez seu maior legado não seja apenas aquilo que escreveu, mas aquilo que ajudou outras pessoas a continuar lendo.

Uma infância entre dois mundos
Kadia Molodowsky nasceu em 10 de maio de 1894, em um shtetl chamado Bereze (Bereza Kartuska), então pertencente ao Império Russo e atualmente localizada em Belarus.[^1]
Sua formação reuniu influências que poderiam parecer contraditórias, mas que moldariam toda a sua obra.
Sua avó paterna ensinou-lhe a ler em yiddish. Seu pai lhe ensinou Torá, história judaica, hebraico moderno e Guemará. Paralelamente, recebeu educação secular, prestou exames oficiais e obteve certificado de professora.[^1]
Essa convivência entre tradição judaica e educação moderna aparece repetidamente em sua literatura.
Ao contrário de muitos intelectuais de sua época, Molodowsky nunca pareceu enxergar esses mundos como incompatíveis. Em sua trajetória, tradição e modernidade convivem lado a lado.

A professora antes da poeta
É comum encontrar Kadia Molodowsky descrita apenas como poeta. Embora isso seja verdadeiro, a definição é incompleta.
Durante anos ela lecionou yiddish nas escolas da TSYSHO (Central Yiddish School Organization), uma das principais redes de escolas laicas em língua yiddish da Polônia, e ensinou hebraico em cursos noturnos da comunidade judaica de Varsóvia.[^1]
Esse talvez seja o aspecto de sua vida que mais me chamou atenção. Quando pensamos em grandes escritores, normalmente imaginamos alguém isolado, dedicado apenas à produção literária.
Kadia fazia exatamente o oposto, passava o dia cercada por crianças: Ensinava, observava, escutava e depois escrevia. Não parece exagero dizer que sua sala de aula era também seu laboratório literário. Essa ligação entre educação e literatura explica boa parte de sua produção infantil.
Segundo Jordan Kutzik, antes da Segunda Guerra Mundial, Molodowsky era conhecida por muitos leitores justamente por seus poemas destinados às crianças, inspirados diretamente nos alunos que ensinava diariamente.[^3]

A literatura infantil como preservação cultural
Existe um equívoco relativamente comum quando se fala da obra de Kadia, sua literatura infantil costuma ser vista como um capítulo secundário de sua produção. Na realidade, ela ocupa posição central. Molodowsky chamava muitos desses textos de "histórias em versos". São poemas repletos de humor, musicalidade, ironia e imagens do cotidiano judaico da Europa Oriental.
Ao lê-los hoje, percebe-se que eles fazem muito mais do que entreter crianças. Eles preservam um universo inteiro: As roupas, as casas, os animais, o modo de falar, as brincadeiras, os pequenos gestos da vida cotidiana. Depois da Shoá, boa parte desse mundo desapareceu fisicamente. Os poemas permaneceram.
A tradutora Yaira Singer observa que essas obras fazem reviver o universo do judaísmo do Leste Europeu com seu humor, sua ironia e sua profunda Yidishkayt.[^3]
Talvez essa seja uma das maiores contribuições de Kadia: registrar um modo de viver antes que ele desaparecesse.

Uma escritora impossível de rotular
Ao estudar sua biografia, uma característica aparece repetidamente... Molodowsky recusava classificações simples.
Era defensora da cultura yiddish e, ao mesmo tempo, sionista. Acreditava que a literatura precisava dialogar com a realidade social, mas rejeitava transformá-la em instrumento partidário.
Escrevia intensamente sobre a experiência das mulheres judias, mas combatia a ideia de que deveria ser lida apenas como uma "poeta feminina".[^1]
Esse posicionamento aparece também em seus ensaios publicados na revista Literarishe Bleter, nos quais criticou tanto o paternalismo dirigido às escritoras quanto a pressão para que os autores se submetessem às ideologias políticas do período.[^1]
Essa independência intelectual talvez explique por que sua obra continua despertando interesse até hoje.

Guerra, exílio e memória
A Primeira Guerra Mundial alterou profundamente sua vida. Molodowsky trabalhou com crianças refugiadas na Ucrânia, viveu deslocamentos constantes e sobreviveu ao pogrom de Kiev.
Em 1920 publicou seus primeiros poemas na revista Eygns.[^1] No ano seguinte estabeleceu-se em Varsóvia, onde viveu um dos períodos mais férteis de sua carreira.
Entre 1927 e 1935 publicou quatro importantes livros de poesia e participou ativamente da vida literária yiddish da Polônia.[^1]
Em 1935 viajou para Nova York a convite do editor Lipe Lehrer.
A visita, inicialmente temporária, acabou transformando-se em exílio permanente diante da ascensão do nazismo e da destruição das comunidades judaicas da Europa.[^1]
Após a Shoá, sua poesia adquiriu novos contornos. Obras como Der Melekh Dovid Aleyn Iz Geblibn ("Somente o Rei Davi Permaneceu"), publicada em 1946, figuram entre os testemunhos poéticos mais importantes escritos em yiddish sobre o Holocausto.[^2]

O legado de Kadia
Em 1971, Molodowsky recebeu o Prêmio Itzik Manger, um dos maiores reconhecimentos da literatura em língua yiddish.[^1]
Faleceu em 1975, na Filadélfia.
Entretanto, sua obra continua sendo publicada, traduzida e estudada em diversos países.
Nas últimas décadas, novas traduções para o inglês, como Through an Endless Stretch of Land, organizada e traduzida por Yaira Singer, aproximaram sua poesia infantil de um público que antes praticamente não tinha acesso a essa parte de sua produção.[^3]
Isso demonstra que seu legado continua em expansão.

Considerações pessoais
Entre todos os aspectos da trajetória de Kadia Molodowsky, aquele que mais me marcou não foi necessariamente sua poesia. Foi sua dedicação ao ensino. Talvez porque eu a tenha conhecido justamente em uma sala de aula.
Se hoje continuo estudando yiddish, pesquisando autores e construindo um acervo sobre essa língua, parte desse caminho começou quando ouvi seu nome pela primeira vez durante o curso da PUC-RIO.
Quanto mais leio sua obra, mais difícil fica enxergá-la apenas como poeta.
Vejo uma educadora, uma intelectual e uma mulher que compreendeu que preservar uma língua significava preservar uma forma inteira de enxergar o mundo.
A Shoá destruiu inúmeras comunidades judaicas. Mas, não conseguiu destruir completamente sua memória.
Essa memória continua viva em documentos, fotografias, canções e poemas. Também continua viva em professoras como Kadia Molodowsky. Talvez seja esse seu maior legado.
Ela não apenas escreveu em yiddish… Ela ajudou a garantir que ainda existissem pessoas capazes de lê-lo.

Referências
[^1]: HELLERSTEIN, Kathryn. Kadya Molodowsky. Jewish Women's Archive. Biografia de referência sobre a autora, abrangendo sua formação, carreira, obras e atuação intelectual.
[^2]: HELLERSTEIN, Kathryn (org. e trad.). Paper Bridges: Selected Poems of Kadya Molodowsky. Detroit: Wayne State University Press, 1999.
[^3]: KUTZIK, Jordan. A new bilingual edition of Kadya Molodowsky's enchanting Yiddish children's poetry. The Forward, 2 dez. 2020. Artigo sobre a poesia infantil de Molodowsky e a tradução de Yaira Singer.
Bibliografia complementar
GONSHOR, Anna Fishman. Kadye Molodowsky in Literarishe Bleter, 1925–1935: Annotated Bibliography. McGill University, 1997.
KLEPFISZ, Irena. The Mothers, the Language: Feminism, Yidishkayt, and the Politics of Memory. Bridges, v. 4, n. 1, 1994.
Obras de Kadia Molodowsky:
Kheshvndike Nekht (1927)
Geyen Shikhlekh Avek (1930)
Dzhike Gas (1933)
Freydke (1935)
In Land Fun Mayn Gebeyn (1937)
Der Melekh Dovid Aleyn Iz Geblibn (1946)
Likht Fun Dornboym (1965)`,
  },
  {
    id: "anna-margolin",
    name: "Anna Margolin",
    years: "1887–1952",
    image: "img/margolin.png",
    featured: true,
    initials: "AM",
    description:
      "Poetisa modernista de Nova York, voz intensa e original da poesia Yiddish americana.",
    biography: `Por Gustavo Damasceno
## Uma introdução pessoal

Não lembro de ter chegado a Anna Margolin por uma resposta pronta. Foi mais uma curiosidade que me puxou para outra: quem era aquela mulher que escrevia em Yiddish e, ao mesmo tempo, parecia escapar das expectativas que eu imaginava que acompanhariam uma escritora judia de seu tempo? Comecei a pesquisar sua vida e sua obra e, quanto mais descobria, mais me interessava. Não apenas pelos poemas, mas pelas perguntas que eles deixavam comigo.

A que mais ficou foi esta: **como uma mulher pode construir uma identidade própria quando a língua, a religião, a cultura e o meio literário já oferecem modelos prontos de quem ela deveria ser?**

Há algo nessa tensão que me toca. Margolin escreve em Yiddish, mas conversa com repertórios europeus e clássicos. Em alguns poemas, experimenta uma voz que não corresponde simplesmente à identidade da autora. Sua escrita judaica não cabe numa representação previsível da experiência judaica, e sua presença literária parece combinar reconhecimento e certo apagamento. Essas características não são, por si só, uma resposta sobre quem ela era; são justamente parte do que torna sua obra tão instigante e aberto o campo de interpretação. Estudos sobre o ciclo “Mari” e sobre o poema “Ikh bin geven amol a yingling” exploram, por caminhos diferentes, essas questões de persona, gênero e construção do eu [4, 7, 8].

O que me fez gostar tanto de Margolin foi essa sensação de que ela não precisa resolver todas as contradições para escrever a partir delas. Não quero encaixá-la numa definição fechada, nem afirmar que conheço suas intenções. Prefiro acompanhar suas ambiguidades e pensar, a partir delas, sobre a possibilidade de pertencer a uma língua, a uma tradição e a uma cultura sem deixar que nenhuma delas determine por inteiro quem se pode ser.

Este texto nasceu dessa curiosidade pessoal e foi se tornando um percurso de leitura e pesquisa. Reúne informações biográficas, referências literárias e interpretações críticas. Procuro distinguir o que as fontes documentam daquilo que elas me permitem pensar, mantendo visíveis as lacunas que ainda existem na história de Margolin.

---

## Nota de escopo

Este levantamento reúne informações biográficas e bibliográficas encontradas em fontes de referência, arquivos e estudos. Há lacunas documentais: a vida de Margolin é reconstruída em parte por memórias de seu companheiro Reuven Ayzland e por correspondência preservada no YIVO. Por isso, o texto diferencia fatos corroborados, interpretações críticas e pontos ainda pouco documentados. “Contos mais conhecidos” é tratado com cuidado: ao contrário da poesia, a ficção breve não parece ter um cânone amplamente catalogado; apresento o conto que fontes institucionais identificam de modo concreto, sem inventar uma lista.

## Resumo executivo

Anna Margolin foi o pseudônimo literário de Rosa/Roze Lebensboym (também grafado Lebensboym ou Lebensbaum em fontes). Nascida em Brisk/Brest, no então Império Russo, tornou-se uma voz singular da poesia Yiddish moderna em Nova York. Publicou apenas um livro de poemas em vida, *Lider* (1929), mas seus cerca de oitenta poemas consolidaram uma reputação duradoura. Sua escrita articula desejo, alienação, ansiedade, identidade, gênero, memória judaica e busca espiritual, com imagens modernistas e referências culturais transnacionais.

## 1. Vida e trajetória

### Origens, educação e família

Margolin nasceu em 21 de janeiro de 1887 em Brisk (Brest, hoje Belarus), numa família judaica atravessada pelas tensões entre tradição, Haskalá (Iluminismo judaico), secularização e modernidade. A introdução biográfica de Shirley Kumove descreve o pai, Menakhem, como comerciante instruído e ligado à Haskalá e ao sionismo; a mãe, Dvoyre Leye, aparece como mais tradicional. Rosa era filha única, precoce e estudiosa. Frequentou um gymnasium em Odessa (educação secundária relativamente incomum para meninas judias daquele contexto) e recebeu também instrução judaica e em línguas europeias em casa.

### A migração e o circuito intelectual

Em 1906, aos dezenove anos (algumas narrativas arredondam para dezoito), fez sua primeira viagem aos Estados Unidos. Em Nova York, aproximou-se do círculo de intelectuais em torno do filósofo e publicista Chaim Zhitlowsky, para quem trabalhou como secretária. Em vez de seguir uma trajetória acadêmica formal, mergulhou na vida boêmia e intelectual do Lower East Side e começou a colaborar com a imprensa Yiddish.

Entre 1910 e 1911 viveu ou circulou por Londres, Paris e Varsóvia; fontes biográficas também mencionam Odessa e a Palestina em sua trajetória. Essa mobilidade conectou a escritora aos centros judaicos e às correntes culturais europeias e norte-americanas. As fontes divergem um pouco na data de sua instalação definitiva em Nova York: algumas indicam 1913, outras 1914, frequentemente associada ao retorno após a passagem pela Palestina. O mais seguro é dizer que se estabeleceu no período 1913–14.

### Casamentos, maternidade e relações

Margolin casou-se com o escritor Moyshe Stavski (grafias variantes: Stanski/Stanvski) e acompanhou-o à Palestina. O casamento terminou; ela teve um filho, que, segundo a introdução de Joseph Kary e outras sínteses, foi criado pelo pai na Palestina e não falava Yiddish. Depois de retornar a Nova York, casou-se em 1919 com o poeta Reuven/Ruvn Ayzland (também grafado Iceland em algumas enciclopédias). Ayzland foi companheiro de longa duração e deixou memórias importantes sobre ela. As fontes descrevem uma vida afetiva intensa e não convencional, mas convém evitar transformar relatos biográficos parciais em diagnóstico ou fofoca.

### Trabalho jornalístico

A atividade profissional de Margolin não se limitou à poesia. Trabalhou como jornalista, editora, colunista, crítica e tradutora em diferentes periódicos Yiddish. Sua trajetória incluiu Fraye Arbeter Shtime (Free Voice of Labor), Forverts e Der Tog. No Der Tog, escreveu a coluna semanal In der Froyen-Velt (“No mundo das mulheres”), assinando também textos com o pseudônimo Clara Levin. Para a imprensa anarquista, publicou ficção sob o nome Khave/Khave Gros. O YIVO destaca que sua escrita jornalística negociava e questionava os limites impostos às mulheres no espaço público e na imprensa.

## 2. Obra e lugar literário

### A poeta e o pseudônimo

Margolin começou a publicar poemas sob o nome Anna Margolin por volta de 1920–21. O pseudônimo tornou-se uma persona literária distinta: Rosa Lebensboym/ Lebensbaum, jornalista e mulher concreta, e “Anna Margolin”, voz poética, não devem ser simplesmente fundidas. A assinatura permitiu-lhe construir uma posição artística própria no campo literário Yiddish, em que mulheres escritoras enfrentavam expectativas e enquadramentos de gênero.

### Lider (1929)

Seu único volume de poesia publicado em vida foi Lider (“Poemas”), lançado em Nova York em 1929, com aproximadamente 80 poemas. A obra está organizada em seis partes, conforme a introdução de Shirley Kumove: Roots; I Your Calm and I Your Sword; Sealed Lips; Sun, Asphalt, Roads; Mary; e Images. Uma edição crítica/traduzida posterior inclui poemas publicados depois do livro, reunidos como suplemento.

A recepção foi calorosa entre importantes críticos e escritores Yiddish; Chaim Nachman Bialik e Moishe Nadir são citados entre os que a elogiaram. Em Varsóvia, houve reuniões e leituras dedicadas ao livro. Apesar disso, a coleção não alcançou o público amplo que Margolin desejava. A recepção contemporânea combinou admiração e críticas, em parte porque sua poesia não se encaixava facilmente em categorias estéticas ou políticas.

### Modernismo sem filiação exclusiva

Margolin é frequentemente aproximada de Di Yunge (“A Juventude”) e dos Inzikhistn (introspectivistas), mas não pertenceu de maneira exclusiva a um grupo ou partido. Sua escrita cruza impressionismo, simbolismo, pós-simbolismo, imagismo e expressionismo, sem se reduzir a um rótulo. A Posen Library enfatiza que sua poesia se enraíza em tradições intelectuais europeias e americanas e que ela permaneceu independente de agrupamentos literários formais.

### Influências e repertório

A introdução de Kumove menciona seu interesse por Federico García Lorca (chegou a estudar espanhol), Baudelaire, Verlaine, Rimbaud, Else Lasker-Schüler, Rainer Maria Rilke, Itsik Manger e Avrom Sutzkever. Essa constelação ajuda a compreender sua poesia como uma obra em Yiddish que conversa com modernismos transnacionais, não como literatura confinada a uma identidade cultural única.

### Temas recorrentes

Subjetividade e alienação: eu lírico dividido, deslocado, por vezes solitário; desejo e tensão sexual: relações íntimas sem idealização sentimental; gênero e persona: a voz atravessa posições masculinas e femininas, desestabilizando identidades fixas; memória e culpa: lembranças familiares, maternidade, amantes e perdas; busca espiritual: a presença de imagens bíblicas, cristológicas e metafísicas não equivale a uma resposta religiosa simples; arte como afirmação: escrever pode sustentar a dignidade do sujeito, mesmo quando também acentua o isolamento.

### Silêncio literário e últimos anos

O último poema conhecido foi publicado em 1932. Depois da publicação de Lider, Margolin afastou-se progressivamente dos círculos literários; relatos biográficos falam em retraimento e deterioração física e mental, mas a documentação deve ser lida com cautela e sem diagnóstico retrospectivo. Morreu em Nova York em 29 de junho de 1952. Foi enterrada no Mount Carmel Cemetery, em Glendale, Queens; sua lápide traz versos de um poema próprio, convertendo o epitáfio em parte da obra.

## 3. Poemas e ciclos que merecem leitura

### “Ikh bin geven amol a yingling” / “I Once Was a Youth / I Was Once a Handsome Boy”

Poema de abertura de Lider, associado à seção “Roots”. A voz assume uma persona masculina e percorre referências à Grécia, Roma, ao paganismo e ao cristianismo. A troca de voz não é mero disfarce: abre a possibilidade de que o artista mobilize atributos masculinos e femininos e escape às limitações sociais impostas às mulheres. O poema também é discutido por sua apresentação complexa de identidade, memória cultural e desejo.

### “Mari” / ciclo de Mary

Sete poemas que mobilizam a figura de Maria. Melissa Weininger lê o ciclo como uma reflexão sobre gênero, sexualidade, identidade e controle masculino de normas religiosas e poéticas. A persona de Mary pode ser máscara, figura intertextual ou espaço de ambivalência; não é correto afirmar uma interpretação única como definitiva.

### “She of the Cold Marble Breasts”

Um dos epitáfios poéticos publicados por Margolin. O Yiddish Book Center destaca que o poema está inscrito em sua lápide. É um caso raro em que a escritora participa da própria construção memorial: o túmulo torna-se simultaneamente objeto, texto e leitura da persona autoral.

### “Girls in Crotona Park”

O poema é lido como exemplo de visualidade modernista e de repertório cultural não estritamente judaico. A referência a Crotona Park, cenário nova-iorquino, e a Botticelli mostra uma poeta que escreve como indivíduo e artista, não apenas como representante de classe, movimento ou religião. A tensão entre imagem e texto, cultura judaica e repertório europeu é parte de sua potência.

### “Her Smile” e “A Man”

Poemas disponibilizados em tradução por Joseph Kary em In geveb. “A Man” é apresentado pelo tradutor como uma meditação cósmica com humor autodepreciativo e ironia escura; a publicação também discute traços bíblicos de sintaxe e repetição na poesia de Margolin.

Nota: títulos em inglês variam entre tradutores. Para trabalhos acadêmicos, cotejar título/transliteração Yiddish e edição utilizada, sobretudo antes de citar versos.

## 4. Contos e prosa: o que se pode afirmar

Embora seja lembrada sobretudo como poeta, Margolin escreveu ficção, crítica, jornalismo e outros textos. O Yiddish Book Center identifica um conto específico com publicação e pseudônimo verificáveis:

### “During Sleepless Nights” (1909), publicado como Khave Gros

Apareceu no jornal anarquista Di fraye arbeter shtime (“A voz livre do trabalhador”). O conto trata de segredos familiares e do desejo aparentemente frustrado de comunicação entre mãe e filha. A prosa é descrita como atmosférica, onírica e marcada por motivos próximos do decadentismo e simbolismo europeus. A tradução de Daniel Kennedy pode ser consultada no Yiddish Book Center.

Há referências institucionais a “short stories” no plural e à sua produção de ficção, mas as fontes acessíveis consultadas não fornecem uma lista consolidada e confiável de títulos de contos. Portanto, não apresento outros títulos como “os mais conhecidos” sem confirmação bibliográfica. Para levantamento exaustivo, o caminho mais sólido é pesquisar os pseudônimos Khave Gros, Clara Levin e Rosa Lebensboym nos periódicos digitalizados e no catálogo/arquivo YIVO.

### Outras obras e atividade editorial

Dos Yidishe Lid in Amerike (1923), antologia organizada por Margolin, conhecida em tradução como “The Yiddish Poem in America”. Fontes biográficas apontam que a seleção incluiu apenas uma outra mulher, Celia Dropkin, fato que pode ser lido tanto como gesto de curadoria quanto como sintoma da escassa visibilidade de mulheres na poesia Yiddish publicada. A antologia não é livro de poemas autorais, mas evidencia seu papel de editora e agente literária.

## 5. Insights interpretativos e fatos menos óbvios

1) A persona masculina de abertura é um gesto estético e político. O poema “I Once Was a Youth” reivindica repertórios históricos e posições de sujeito que a cultura restringia às mulheres. A leitura de Kumove aproxima esse movimento da ideia de que o artista contém dimensões masculinas e femininas, não como diagnóstico da autora, mas como estratégia poética e crítica de gênero.

2) O Yiddish não a confinou a uma “literatura étnica”. Ela usa a língua de uma cultura minoritária para dialogar com Botticelli, Lorca, Rilke, simbolistas franceses e referências greco-romanas. Isso torna sua obra um exemplo de modernismo multilíngue e transnacional: a língua Yiddish é plataforma de experimentação, não fronteira estética.

3) O arquivo corrige a imagem simplificada de “poeta reclusa”. A narrativa popular tende a reduzir a vida à publicação de um livro e ao retraimento posterior. O trabalho de arquivo e a pesquisa sobre jornalismo revelam uma carreira profissional longa e multifacetada: colunista, correspondente, editora, crítica, tradutora e escritora de ficção. A vida literária pública precedeu e excedeu o livro de poemas.

4) O túmulo é um texto autoral. A inscrição de “She of the Cold Marble Breasts” transforma a lápide numa espécie de última publicação. A autora não apenas é lembrada: escolhe, em alguma medida, a linguagem pela qual será lembrada. Isso oferece uma leitura instigante sobre memória, autoria e controle da própria imagem.

5) A “escassez” de obra publicada é enganosa. Um único volume poético não significa uma produção total mínima. Os poemas foram publicados em periódicos; há prosa e jornalismo, e a edição de 2005/2007 reúne traduções e material suplementar. É necessário distinguir “um livro de poesia em vida” de “uma obra composta por um livro”.

6) A pesquisa biográfica depende de fontes com perspectiva. Parte substancial da reconstrução pessoal vem das memórias de Reuven Ayzland, companheiro por décadas, e de cartas. É fonte preciosa, mas mediada pela visão de alguém próximo. Uma biografia crítica deve cruzá-la com imprensa, correspondência, documentos e estudos acadêmicos.

7) As contradições de datas e nomes fazem parte do problema documental. Encontram-se variantes Lebensboym/Lebensbaum, Roze/Rosa, Stavski/Stanski e Iceland/Ayzland; também 1913 ou 1914 para fixação em Nova York. Em vez de “corrigir” silenciosamente, o dossiê registra variantes e privilegia a convergência entre instituições.

## 6. Cronologia visual

### Cronologia comentada

:::chronology
21 jan. 1887 | Nasce Rosa/Roze Lebensboym em Brisk (Brest), então Império Russo.
Adolescência | Estuda em gymnasium de Odessa; recebe educação secular e judaica.
1906 | Primeira viagem a Nova York; aproxima-se do círculo de Chaim Zhitlowsky.
1909 | “During Sleepless Nights” sai em Di fraye arbeter shtime sob Khave Gros.
1910–1911 | Circula por Londres, Paris e Varsóvia; trajetória também inclui Palestina.
1913–1914 | Retorno e estabelecimento permanente em Nova York (datas divergentes nas fontes).
1919 | Casamento com Reuven/Ruvn Ayzland.
c. 1920–1921 | Passa a publicar poesia sob o nome Anna Margolin.
1923 | Edita Dos Yidishe Lid in Amerike, antologia de poesia Yiddish americana.
1929 | Publica Lider, coleção com cerca de 80 poemas e seis seções.
1932 | Últimos poemas publicados; depois se retrai da vida literária.
29 jun. 1952 | Morre em Nova York; epitáfio poético inscrito em sua lápide.
:::

## 7. Referências e recursos

[1] Jewish Virtual Library / Encyclopaedia Judaica. “Margolin, Anna”. Biografia, carreira, pseudônimos, publicações e bibliografia. https://jewishvirtuallibrary.org/margolin-anna

[2] The Posen Library. “Anna Margolin”. Biografia, contexto modernista e posição independente de grupos literários. https://www.posenlibrary.com/author/anna-margolin

[3] Yiddish Book Center. Ezra Glinter, “Weekly Reader: Remembering Anna Margolin”. Livro Lider, 80 poemas, prosa, conto de 1909 e leituras críticas. https://www.yiddishbookcenter.org/discover/weekly-reader/weekly-reader-remembering-anna-margolin

[4] Yiddish Book Center. “Anna Margolin’s, ‘I Once Was a Youth’”. Kit pedagógico, poema, ciclo Mary e epitáfio. https://www.yiddishbookcenter.org/educational-programs/resources-teachers/resource-kits-teachers/women-and-modernity/anna-margolin-s

[5] Shirley Kumove (trad., ed. e introd.). Drunk from the Bitter Truth: The Poems of Anna Margolin. SUNY Press, 2005. 330 p. (descrição/edição; premiada em 2007). https://muse.jhu.edu/book/4990

[6] Kumove, introdução disponibilizada em preview. Dados sobre organização de Lider, influências, família, recepção e trajetória. https://api.pageplace.de/preview/DT0400.9780791482704_A40634421/preview-9780791482704_A40634421.pdf

[7] Melissa Weininger. “A Poetic Paradox: Gender and Self in Anna Margolin’s Mary Cycle”. In geveb, 2017. https://ingeveb.org/articles/a-poetic-paradox-gender-and-self-in-anna-margolins-mary-cycle

[8] YIVO Archives. “Anna Margolin” (RG 1166), descrição de coleção e história administrativa; manuscritos e correspondência. https://yog-dev.yivo.org/index.php?id=33528&p;=collections/controlcard■=1

[9] YIVO. Ayelet Brinn, “Beyond the Women’s Section: Anna Margolin’s Journalism in the Yiddish Press” (2019). https://www.archives.yivo.org/Beyond-the-Womens-Section

[10] Congress for Jewish Culture. “Margolin, Anna (1887–1952)”. Dados biográficos, periódicos, antologia e recepção crítica. https://congressforjewishculture.org/people/3045/Margolin-Anna

[11] Joseph Kary, trad. “Her Smile” e “A Man”, com introdução biográfica. In geveb, 2016. https://s3.amazonaws.com/ingeveb/downloads/20160616_Kary_Margolin_twopoemsPDF.pdf

[12] Saul Noam Zaritt. “Margolin, Anna (1887–1952)”. Routledge Encyclopedia of Modernism, 2016. https://www.rem.routledge.com/articles/margolin-anna-1887-1952

[13] Online Treasury of Yiddish Poetry, Columbia University. Poemas e notas contextualizadas, incluindo “Girls in Crotona Park”. https://www.columbia.edu/~rah2183/Lider/ana_margolin_0.html

[14] Beila Engelhardt Titelman. Tese sobre o universo poético de Anna Margolin, Åbo Akademi University; notícia institucional de defesa, 2025. https://www.abo.fi/en/news/doctoral-thesis-on-the-yiddish-speaking-anna-margolins-poetic-world/

[15] Yiddishkayt. Perfil biográfico, data de nascimento/morte, percurso e epitáfio. https://yiddishkayt.org/view/anna-margolin/

## Complementos e descobertas posteriores

### Bialik e a surpresa de encontrar uma poeta

Uma reportagem do *Forward* relata que Chaim Nachman Bialik, após ler poemas de Margolin, escreveu-lhe manifestando admiração e surpresa por não a conhecer antes. O episódio é significativo como indício de reconhecimento entre pares, mas deve ser citado a partir da reportagem e da documentação que ela apresenta, não transformado em uma anedota apócrifa ou em prova de consagração ampla.

### Uma carreira pública que a imagem da reclusa apaga

A pesquisa de Ayelet Brinn no YIVO mostra que Margolin atuou por décadas na imprensa Yiddish, como colunista, correspondente, editora, crítica e tradutora. A coluna *In der Froyen-Velt* (“No mundo das mulheres”) e sua presença em jornais como *Forverts* e *Der Tog* evidenciam que sua trajetória pública não pode ser reduzida ao único volume de poesia nem ao retraimento posterior.

### A coleção de prosa em tradução

A coletânea inglesa *During Sleepless Nights and Other Stories*, traduzida por Daniel Kennedy e publicada pela Farlag Press em 2022, contribui para recuperar a ficção de Margolin. Ela é útil como porta de entrada, embora o estudo de cada conto deva conferir publicação original, pseudônimo e título Yiddish sempre que possível.

### Pesquisa ainda em andamento

A existência de uma tese de doutorado defendida na Åbo Akademi em 2025 sobre o universo poético de Margolin é um sinal de que sua obra continua sendo objeto de investigação acadêmica. O arquivo YIVO (RG 1166), a imprensa digitalizada e os documentos pessoais permanecem caminhos importantes para aprofundar sua biografia e bibliografia.

### Uma leitura pessoal: identidade sem resolução

A pergunta que abre este documento permite aproximar vários aspectos sem afirmar que todos derivam de uma intenção consciente única da autora: o pseudônimo; a persona masculina no poema de abertura; o ciclo de Mary; a circulação entre referências judaicas, europeias e clássicas; e a atuação jornalística numa esfera pública que impunha limites às mulheres. Em conjunto, esses elementos sugerem uma obra que não apenas representa uma identidade, mas experimenta como ela pode ser construída, deslocada e contestada.

Isso não significa que Margolin “transcenda” simplesmente sua judaicidade ou seu gênero. Uma leitura mais interessante é que ela escreve a partir dessas condições, mas recusa que sejam moldes fechados.`,
  },
  {
    id: "ida-maze",
    name: "Ida Maze",
    years: "1893–1962",
    image: "img/ida.png",
    featured: true,
    initials: "IdM",
    description:
      "Poetisa e anfitriã literária de Montreal, conhecida como a “mãe dos escritores yiddish”.",
    biography: `Por Gustavo Damasceno
## Introdução pessoal

O que mais me chama atenção em Ida Maze é o espaço de encontro e acolhimento que ela criou em torno de si. Seu apartamento em Montreal tornou-se um salão literário, onde escritores e artistas se reuniam para ler textos, discutir literatura, trocar críticas e encontrar incentivo. Ela também ajudava autores recém-chegados a localizar moradia e trabalho e, durante a guerra, participou de iniciativas de apoio a refugiados. Esse papel de anfitriã, mentora e articuladora aparece em registros arquivísticos e estudos sobre a comunidade yiddish montrealense [6, 3, 9].

Essa dimensão de sua trajetória me toca porque mostra uma forma de contribuição à literatura que vai além da obra individual. Ida Maze aparece como alguém que fez da escuta, da generosidade e do encontro parte da própria vida cultural. Ao conhecê-la, fiquei pensando em como certos espaços e pessoas podem ser decisivos para que outras vozes consigam florescer, e em como acolher também pode ser uma maneira profunda de participar da criação literária [6, 9].

---

## 1. Identidade e origem

Ida Maze nasceu como **Hayeh (ou Ayde) Zhukovsky/Zhukovski**, em 1893, em Ugli/Olgi, localidade próxima a Minsk, então parte do Império Russo. As fontes apresentam variantes na transliteração de seu nome e do lugar de nascimento [6, 11, 7].

Era filha de Shimon (também registrado como Simon) Zhukovsky e Musha Govezniansky. Algumas fontes biográficas mencionam uma ligação familiar com o escritor Mendele Mokher Sforim; esse dado aparece como contexto biográfico, mas não deve ser tomado, por si só, como prova de influência literária direta [11, 8].

## 2. Formação: uma trajetória essencialmente autodidata

Maze recebeu educação judaica tradicional e frequentou um **cheder**. Sua escolarização formal, porém, parece ter sido limitada. Relatos biográficos indicam que aprendeu muito por conta própria, inclusive ouvindo as aulas destinadas aos irmãos e desenvolvendo o hábito de leitura.

É importante distinguir duas coisas:

**Não há registro conhecido de formação universitária** de Ida Maze nas biografias consultadas.

**Isso não significa que fosse desprovida de formação:** sua aprendizagem autodidata, sua leitura e sua participação na vida cultural yiddish constituíram uma formação intelectual real, embora não institucional.

Esse aspecto é especialmente significativo quando se considera que ela viria a se tornar uma das figuras de referência da comunidade literária yiddish de Montreal [3, 7, 8].

## 3. Migração e vida em Montreal

As fontes divergem quanto ao ano exato de sua imigração: algumas apontam 1905, outras 1907. O percurso biográfico costuma ser descrito como passagem pelos Estados Unidos e por Toronto, antes de se estabelecer em Montreal por volta de 1908.

Em 1912, casou-se com Alexander (também referido como Ellie-Gherson) Maze/Massey, comerciante viajante. A família teve três filhos [11, 8]: Bernard (1913–1923); Israel (1918–1962); e Irving (nascido em 1924), que mais tarde escreveu e falou sobre a vida e o legado da mãe.

A perda de Bernard, ainda criança, foi uma experiência dolorosa que aparece no contexto de sua vida e de sua escrita. Deve-se evitar, contudo, reduzir toda a obra de Maze ao luto: sua atuação literária e comunitária foi muito mais ampla.

## 4. Ida Maze e a comunidade literária yiddish

Maze ficou conhecida como uma presença acolhedora e organizadora na vida literária yiddish de Montreal. Sua casa tornou-se um espaço de encontro para escritores, poetas e intelectuais, uma espécie de salão literário informal. Os arquivos descrevem correspondência recebida de numerosos autores, evidência material da amplitude dessas redes [6, 9].

Seu papel não se limitava a receber pessoas. Ela estimulava escritores, ajudava a criar condições para que seus trabalhos circulassem e contribuía para a continuidade de uma cultura literária em língua yiddish no Canadá.

A expressão **“mãe dos escritores yiddish de Montreal”**, associada a ela, sintetiza esse papel de anfitriã, mentora e apoiadora. É uma designação afetiva e cultural, não um cargo institucional.

## 5. Escrita e publicações

Ida Maze escreveu poesia, prosa e textos voltados também ao público infantil. Entre os títulos frequentemente associados à sua bibliografia estão: *A Mame* (1931); *Lider far Kinder*, cuja data de publicação varia em registros consultados; e *Dineh/Dina*, obra autobiográfica publicada postumamente.

A cronologia de seus primeiros textos impressos não é uniforme nas fontes: aparecem referências a publicações em 1926 e 1928. Por isso, é prudente não apresentar uma data única como definitiva sem consultar o exemplar ou registro bibliográfico específico.

### Dineh

O texto autobiográfico *Dineh* foi publicado postumamente em Montreal, em 1970, com edição atribuída a M. M. Shafir. Em 2022, saiu uma tradução inglesa intitulada *Dineh: An Autobiographical Novel*, traduzida por Yermiyahu Ahron Taub.

A obra permite abordar experiência feminina, migração, classe, antissemitismo e vida judaica, embora a leitura deva considerar seu caráter autobiográfico-literário, e não tratá-la automaticamente como relato documental transparente.

## 5A. Percurso biográfico ampliado: da jovem autodidata à mediadora cultural

Os relatos sobre sua infância apontam uma barreira de gênero concreta: Ayde queria frequentar a escola religiosa com os irmãos, mas não foi autorizada por ser menina. Segundo a biografia do Congress for Jewish Culture, ela escutava as aulas do lado de fora para aprender. A imagem é significativa, mas deve ser tratada como relato biográfico atribuído à fonte, não como anedota comprovada por documentação escolar [7]. Miriam Udel também descreve sua escolarização como breve e destaca que a escuta das lições dos irmãos se tornou parte de uma educação autodidata ao longo da vida [8].

As fontes não concordam inteiramente sobre a data da emigração. A Jewish Public Library Archives registra 1907 para a chegada da família aos Estados Unidos e 1908 para Montreal; outras biografias indicam 1905 ou 1906. O que parece consistente é a migração ainda durante a adolescência, a passagem por Nova York e a fixação em Montreal [6, 3, 8].

A vida familiar e a produção literária se entrelaçam, mas não se deve simplificar a autora como “poeta do luto”. A morte de Bernard, seu filho mais velho, em 1923, é associada à composição de poemas elegíacos que circularam antes ou em torno de *A Mame*. O livro saiu em 1931 segundo os registros bibliográficos mais sólidos; alguns textos biográficos confundem a data de escrita, estreia em periódico e publicação em volume [11, 7, 8].

Em paralelo, Maze desenvolveu uma presença pública extensa: publicou em periódicos de diferentes países, coeditou *Heftn* entre 1935 e 1937, ajudou a preparar obras de outros autores e participou de iniciativas de tradução. O Congress for Jewish Culture lista, por exemplo, a publicação de uma antologia de poetisas japonesas em yiddish em 1952. Esse dado revela uma curiosidade cultural que ultrapassava a comunidade local e a própria autoria [7].

Sua atuação durante a Segunda Guerra Mundial também merece ser registrada com precisão. Fontes biográficas relatam apoio a organizações de auxílio e participação em esforços para obter vistos e encaminhar escritores refugiados ao Canadá. É mais rigoroso dizer que ela colaborou nessas redes do que atribuir a ela, isoladamente, todos os processos de resgate ou imigração [3, 7, 9].

## 5B. Leitura crítica da obra: poemas, poesia infantil e Dineh

### Lider vegn mayn kind / poemas de luto

O Congress for Jewish Culture identifica “Lider vegn mayn kind” (“Poemas sobre meu filho”) como sua estreia impressa em 1928 e descreve os textos como elegias relacionadas à morte de uma criança. Essa referência permite uma leitura do poema como lamento materno, mas também como entrada pública de uma experiência íntima na esfera literária yiddish. O título desloca o foco da perda privada para a palavra compartilhável: a dor ganha forma poética e passa a circular entre leitores [7].

A memória de Ida Maza, publicada em *Canadian Jewish Studies*, sugere que a tonalidade melancólica continuou aparecendo em poemas posteriores, inclusive nos textos infantis, às vezes em contraste com ritmos lúdicos. Trata-se de testemunho memorialístico e interpretação crítica, não de uma regra aplicável a cada poema. Para análise linha a linha, será necessário trabalhar com o texto yiddish e uma tradução identificada, comparando ritmo, refrão, imagens e escolhas lexicais [10].

### A Mame (1931)

O título significa “Uma mãe” e o volume é frequentemente relacionado ao luto pelo filho Bernard. O eixo materno pode ser investigado em duas direções: como experiência pessoal transformada em voz lírica e como figura cultural reconhecível na literatura yiddish. Evitemos, porém, concluir que cada poema do livro é autobiográfico ou que a maternidade esgota a identidade literária de Maze. Os catálogos confirmam o volume e sua data; a associação temática aparece nas fontes biográficas e críticas [11, 7, 8, 10].

### Poesia para crianças: Lider far Kinder e Vaksn Mayne Kinderlekh

A poesia infantil constitui parcela central, não periférica, da produção de Maze. A Jewish Public Library Archives informa que a maior parte de seus poemas foi escrita para crianças; o Congress for Jewish Culture a destaca como poeta infantil e descreve sua capacidade de assumir, em alguns textos, a perspectiva brincalhona da criança e, em outros, a voz afetuosa da mãe [6, 7].

Uma leitura próxima pode observar como a voz poética muda de posição: às vezes parece falar com a criança, às vezes brincar junto dela, às vezes representar o mundo a partir de sua imaginação. A crítica enciclopédica destaca ritmo fluido, rimas envolventes e momentos de urgência rítmica. Isso oferece hipóteses de leitura, não substitui a análise dos poemas concretos [12].

*Lider far Kinder* aparece como 1936 em registros arquivísticos e no Congress for Jewish Culture, mas há repertórios que dão 1938. *Vaksn Mayne Kinderlekh: Muter un Kinder-Lider* foi publicado em 1954; uma fonte registra prêmio de literatura infantil em 1955 [6, 11, 7, 4].

### Dineh: romance autobiográfico e retrato social

*Dineh* foi publicado originalmente em yiddish e apareceu em tradução inglesa por Yermiyahu Ahron Taub em 2022. YIVO caracteriza a obra como retrato da vida rural e de pequenas cidades da Belarus no início do século XX, entrelaçando a protagonista a outras mulheres e meninas. A descrição crítica destaca estratificação de classe, romances frustrados, violência doméstica e estatal, riscos do parto, relações entre judeus e não judeus, antissemitismo czarista e movimentos revolucionários [2, 4].

Essa composição sugere que o livro não é apenas uma memória individual: a trajetória de Dineh funciona como ponto de entrada para um universo social. Uma pergunta produtiva para a leitura é como a narrativa distribui atenção entre a protagonista e as histórias de outras mulheres. O foco coletivo pode ser comparado, com cuidado, ao papel que Maze desempenhou na vida literária: em ambos os casos, há interesse por vidas que poderiam permanecer à margem, embora não se deva confundir a estratégia narrativa do romance com a atuação histórica da autora [2].

**Limite documental:** nas fontes consultadas não foi possível localizar um corpus confiável e integral de contos individuais de Maze em tradução aberta. Por isso, este dossiê não inventa títulos nem apresenta análises de contos sem acesso ao texto. Se obtivermos os poemas ou uma edição de *Dineh*, podemos acrescentar uma leitura formal trecho a trecho, com citações breves, transliteração e tradução identificadas.

## 6. Trabalho editorial

Maze também participou da atividade editorial. Entre 1935 e 1937, coeditou o periódico **Heftn: Shrift far Literatur, Kunst un Kultur**, junto de E. Korman e N. Y. Gotlib.

A revista conectava a vida literária e cultural de Montreal com outros centros, incluindo Detroit [7, 9]. Essa atuação mostra que seu trabalho não se restringia ao espaço doméstico: ela também participava de iniciativas concretas de publicação e circulação de literatura.

## 7. Apoio a escritores e refugiados

Uma parte central de seu legado foi o apoio a outros autores. Maze incentivou escritores, colaborou com iniciativas de publicação e ajudou a promover a obra de poetas yiddish.

Durante a Segunda Guerra Mundial e no período posterior, participou de esforços para apoiar escritores e refugiados judeus, incluindo iniciativas de acolhimento e facilitação de chegada e estabelecimento no Canadá [3, 7, 9]. As fontes sustentam seu envolvimento, mas não permitem atribuir a ela, individualmente, a obtenção de todos os vistos ou a resolução de cada caso.

Também é mencionada sua participação em projetos editoriais e culturais que ultrapassavam a literatura yiddish local, incluindo uma antologia de poetas japonesas em tradução yiddish publicada em 1952.

## 8. Atuação cultural e infantil

Maze esteve ligada à Jewish Public Library de Montreal, onde participou de eventos literários e de atividades de contação de histórias para crianças aos sábados [6, 3].

Esse aspecto amplia a compreensão de sua atuação: ela contribuiu para a transmissão cultural e para a formação de leitores, além de apoiar escritores já inseridos no meio literário.

## 9. Ida Maze e as mulheres na literatura yiddish

A trajetória de Maze permite discutir uma forma de autoridade cultural que nem sempre é reconhecida nos cânones literários: a de quem organiza, acolhe, edita, divulga e sustenta a produção de outras pessoas.

Enquanto Anna Margolin e Kadya Molodowsky são frequentemente estudadas sobretudo a partir de suas obras poéticas e de suas trajetórias de escritoras, Ida Maze aparece também, e de modo muito marcante, como articuladora de uma comunidade literária.

Isso não diminui sua autoria. Ao contrário, ajuda a perceber que a história da literatura não é feita apenas por quem publica livros, mas também por quem cria as condições para que uma vida literária exista.

## 10. Últimos anos e legado

Ida Maze morreu em Montreal em junho de 1962. Há divergência entre registros quanto ao dia: fontes arquivísticas e patrimoniais indicam 12 de junho, enquanto outra referência registra 13 de junho. O mais seguro, quando o dia exato não for essencial, é mencionar apenas junho de 1962.

Seu legado permanece associado à poesia e à prosa yiddish, à vida cultural de Montreal, ao apoio a escritores e à construção de redes de solidariedade judaica.

## 11. Linha do tempo resumida

### Cronologia comentada

:::chronology
1893 | Nasce Hayeh/Ayde Zhukovsky, na região de Minsk.
1905–1907 | Período de imigração indicado de forma divergente pelas fontes.
c. 1908 | Estabelece-se em Montreal após passagem por outros lugares.
1912 | Casa-se com Alexander/Ellie-Gherson Maze/Massey.
1931 | Publicação de A Mame.
1935–1937 | Coedita Heftn.
1952 | Participa de iniciativa editorial de tradução de poetas japonesas para o yiddish, segundo fontes bibliográficas.
1962 | Morre em Montreal.
1970 | Publicação póstuma de Dineh/Dina.
2022 | Publicação da tradução inglesa Dineh: An Autobiographical Novel.
:::

## 12. Conclusão pessoal

O que mais me marcou ao conhecer Ida Maze foi perceber que uma trajetória literária pode deixar sua marca não apenas nos livros que alguém escreve, mas também nas pessoas que ajuda a encontrar voz, espaço e comunidade. Sua história me fez pensar em quantas figuras importantes acabam ficando à margem quando contamos a história da literatura apenas a partir de obras consagradas e reconhecimento institucional.

Maze não deixa de ser escritora por ter sido também anfitriã, editora, mediadora e alguém que acolhia outros autores. Pelo contrário, essas dimensões tornam sua presença ainda mais significativa. Ela parece ter compreendido que a literatura não acontece isoladamente: precisa de leitores, encontros, incentivo e, muitas vezes, de alguém disposto a abrir a porta.

Ao terminar esta pesquisa, fico com a impressão de que conhecer Ida Maze é também aprender a olhar de outra maneira para a construção de uma vida cultural. Nem toda contribuição se transforma em fama, bibliografia extensa ou lugar central nos cânones. Algumas permanecem nas obras que ajudaram a existir e nas comunidades que fortaleceram. É justamente essa forma de legado, discreta mas profundamente humana, que tornou sua história tão especial para mim.

---

## Referências e caminhos de pesquisa

As referências abaixo estão organizadas dando prioridade aos materiais do **Yiddish Book Center** e do **YIVO**, especialmente para biografia, história oral e leitura de *Dineh*. Fontes arquivísticas e estudos complementares entram para corroborar dados, oferecer documentação primária ou registrar divergências.

[1] **Yiddish Book Center**. “Dineh: An Autobiographical Novel: Reading Resources”. Biografia extensa de Maze, percurso migratório, autodidatismo, salão, apoio a refugiados e contextualização crítica de *Dineh*. https://www.yiddishbookcenter.org/dineh-autobiographical-novel-reading-resources

[2] **Yiddish Book Center / White Goat Press**. *Dineh: An Autobiographical Novel*, tradução de Yermiyahu Ahron Taub (2022). Nota editorial e biografia; descrição da protagonista, da comunidade e dos temas sociais do romance. https://www.yiddishbookcenter.org/about/white-goat-press-0/ida-maze

[3] **Yiddish Book Center, Wexler Oral History Project**. “Ida Maze: The ‘Den Mother’ of Yiddish Montreal”. Filme baseado em entrevista com Irving Massey e áudio de arquivo; memória oral sobre vida, poesia e papel comunitário. https://www.yiddishbookcenter.org/language-literature-culture/wexler-oral-history-project-films-features-news/wexler-oral-history-project-presents/ida-maze-den-mother-yiddish

[4] **YIVO Institute for Jewish Research**. “Dineh: An Autobiographical Novel” (conversa sobre a tradução inglesa, 10 nov. 2022). Síntese temática sobre mulheres, classe, violência, antissemitismo e vida judaica na Belarus. https://yivo.org/Dineh

[5] **YIVO Online Exhibitions**, Ruth Rubin Legacy Archive of Yiddish Folksongs. “Maze, Ida”. Registro de autoridade com variantes de nome e breve descrição de seu papel na literatura yiddish canadense. https://exhibitions.yivo.org/items/show/6527

[6] **Jewish Public Library Archives (Montreal)**. “Maze, Ida, 1893-1962” e “Ida Maze Fonds, CA JPL-A 1090”. Biografia, catálogo do fundo, correspondência e documentação arquivística. https://jplarchives.org/index.php/maze-ida-1893-1962 ; https://jplarchives.org/ida-maze-fonds

[7] **Congress for Jewish Culture**. “Maze, Ida”. Biografia e bibliografia; útil para informações de estreia impressa, títulos, coedição e atuação cultural. https://www.congressforjewishculture.org/people/3143/Maze-Ayde

[8] **Miriam Udel**, ed. *Honey on the Page: A Treasury of Yiddish Children's Literature*. NYU Press, 2020, seção “Where Stories Come From”, pp. 151-153. DOI: https://doi.org/10.18574/nyu/9781479859139.003.0018

[9] **Rebecca Margolis**. “L’engagement littéraire et communautaire d’Ida Maze, la ‘mère des écrivains yiddish montréalais’”. *Globe: Revue internationale d’études québécoises*, 12(1), 2009. https://www.erudit.org/fr/revues/globe/2009-v12-n1-globe1497373/1000774ar.pdf

[10] **Bella Briansky Kalter**. “Ida Maza (A Memoir)”. *Canadian Jewish Studies*. Testemunho memorialístico, a ser distinguido de documentação contemporânea independente. https://cjs.journals.yorku.ca/index.php/cjs/article/download/19834/18538/20203

[11] **Répertoire du patrimoine culturel du Québec**. “Maze, Ida”. Registro biográfico e patrimonial complementar. https://www.patrimoine-culturel.gouv.qc.ca/detail.do?id=33151&methode=consulter&type=pge

[12] **Encyclopaedia Judaica**, verbete “Maze, Ida”, reproduzido em Encyclopedia.com. Síntese biográfica e comentário sobre ritmo, rima e poesia infantil. https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/maze-ida

### Nota sobre as fontes

Ao longo da pesquisa, encontrei algumas divergências entre as fontes consultadas. Nesses casos, priorizei as informações disponibilizadas pelo **Yiddish Book Center**, utilizando as demais referências como apoio e comparação.`,
  },
  {
    id: "itzik-manger",
    name: "Itzik Manger",
    years: "1901–1969",
    image: "img/Itzik.png",
    featured: true,
    initials: "IM",
    description: "Poeta e contista, celebrado por reinventar temas bíblicos com humor e lirismo popular.",
    biography:
      "Itzik Manger nasceu na Bucovina e viveu entre a Romênia, a Inglaterra e Israel. Suas obras misturam tradição oral, fantasia e ironia, tornando personagens bíblicos personagens de um vilarejo yiddish imaginário.",
    works: ["Khumesh Lider", "Megile Lider", "Shtern afn Dakh"],
    themes: ["Bíblia", "humor", "tradição oral", "vida shtetl", "lirismo popular"],
    context:
      "Um dos poetas mais lidos e cantados do Yiddish moderno. Suas adaptações bíblicas aproximam o sagrado do cotidiano e influenciaram teatro, música e educação cultural ashkenazim.",
  },
  {
    id: "avrom-sutzkever",
    name: "Avrom Sutzkever",
    years: "1913–2010",
    image: "img/Avrom.png",
    featured: true,
    initials: "AS",
    description: "Poeta de Vilna, testemunha do Holocausto e guardião da língua Yiddish no pós-guerra.",
    biography:
      "Sutzkever sobreviveu ao gueto de Vilna e participou da resistência cultural durante a ocupação nazista. Após a guerra, emigrou para Israel, onde continuou escrevendo poesia de extraordinária densidade visual e ética.",
    works: ["Lider fun Geto", "Di Fidlroyz", "Ode to the Dove"],
    themes: ["Holocausto", "Vilna", "natureza", "resistência", "memória"],
    context:
      "Considerado um dos maiores poetas em Yiddish do século XX. Suas obras documentam a destruição e, ao mesmo tempo, afirmam a continuidade da cultura yiddish como forma de sobrevivência espiritual.",
  },
  {
    id: "moyshe-kulbak",
    name: "Moyshe Kulbak",
    years: "1896–1937",
    image: "img/Moyshe.png",
    featured: false,
    initials: "MK",
    description: "Romancista e poeta de Minsk, mestre do realismo lírico e da paisagem urbana yiddish.",
    biography:
      "Kulbak cresceu em Vilna e desenvolveu carreira literária em Minsk. Suas narrativas capturam a vida judaica moderna com sensibilidade cómica e melancólica, entre shtetl e cidade soviética.",
    works: ["Montog", "Zelmenyaner", "Disner Tshayld Harold"],
    themes: ["modernidade", "cidade", "família", "humor", "identidade judaica"],
    context:
      "Sua carreira foi interrompida durante os expurgos stalinistas. Hoje é relido como um dos grandes cronistas da transformação social do mundo ashkenazim no início do século XX.",
  },
];

const brazilCards = [
  {
    icon: "🏙",
    title: "Curitiba",
    description: "Memória de imigração, instituições comunitárias e tradições culturais ashkenazim no Paraná.",
  },
  {
    icon: "🌆",
    title: "São Paulo",
    description: "Centro urbano com editoras, clubes, teatros e forte presença da cultura judaica em português e yiddish.",
  },
  {
    icon: "🌊",
    title: "Porto Alegre",
    description: "Comunidade histórica no Rio Grande do Sul e vínculos entre memória local e herança yiddish.",
  },
  {
    icon: "🤝",
    title: "Comunidades",
    description: "Sinagogas, centros culturais e associações que mantiveram vivas língua, música e costumes.",
  },
  {
    icon: "🎙",
    title: "Memória oral",
    description: "Entrevistas, relatos de família e registros de falantes que conectam gerações.",
  },
  {
    icon: "📕",
    title: "Livros e histórias locais",
    description: "Publicações, crônicas e arquivos que documentam a experiência judaica brasileira.",
  },
];

// ---- Jogos ----
// Adicione novos jogos aqui.
const games = [
  {
    id: "der-fremder",
    title: "Der Fremder",
    description:
      "Você é um fremder num shtetl: converse em Yiddish. Acerto baixa a desconfiança; erro a sobe.",
    externalUrl: "https://der-fremder.vercel.app",
    image: "img/der-fremder.png",
  },
  {
    id: "chao-que-cai",
    title: "Chão que Cai",
    description:
      "Fique no chão da resposta certa. Se errar, o chão cai. Prática offline de Yiddish.",
    href: "chao-que-cai.html",
    image: "img/chao-que-cai.svg",
  },
  {
    id: "forca",
    title: "Jogo da forca",
    description:
      "Uma palavra em Yiddish aparece escondida. Chute letras; cada erro desenha a forca.",
    href: "forca.html",
    image: "img/forca.svg",
  },
];

const learningPath = [
  {
    icon: "אָ",
    title: "Alef-beys",
    description: "Conheça o alfabeto yiddish e os sons básicos da língua escrita.",
    href: "pages/alef-beys.html",
  },
  {
    icon: "⌨",
    title: "Transliterações",
    description: "Digite em YIVO e veja o Yiddish correto aparecer, sem instalar teclado.",
    href: "pages/transliteracao.html",
  },
  {
    icon: "🎮",
    title: "Jogos",
    description: "Jogos para praticar Yiddish enquanto se aprende o idioma e o mundo do shtetl.",
    href: "pages/jogos.html",
  },
  {
    icon: "🎵",
    title: "Músicas",
    description: "Canções simples para fixar ritmo, pronúncia e vocabulário.",
    href: "pages/musicas.html",
  },
  {
    icon: "✎",
    title: "Gramática",
    description: "Pronomes, verbos e outros tópicos essenciais para montar frases em Yiddish.",
    href: "pages/gramatica.html",
  },
  {
    icon: "🌍",
    title: "Cultura e contexto",
    description: "Filmes, histórias, tradições e outras referências que ajudam a compreender o idioma.",
    href: "pages/cultura.html",
  },
];

// ---- Gramática (tópicos) ----
// Adicione novos cards aqui. Depois: href: "pages/seu-topico.html"
const grammarTopics = [
  {
    id: "pronomes",
    icon: "איר",
    title: "Pronomes",
    description: "Pessoais, possessivos e demonstrativos: ikh, du, er, zi, mir, ir, zey…",
    href: "pages/pronomes.html",
  },
  {
    id: "verbos",
    icon: "זײַן",
    title: "Verbos",
    description: "Conjugação no presente, passado e futuro; verbos auxiliares e irregulares.",
    href: "pages/verbos.html",
  },
  {
    id: "artigos",
    icon: "דער",
    title: "Artigos",
    description: "Der, di, dos e o artigo indefinido; gênero e número do substantivo.",
  },
  {
    id: "substantivos",
    icon: "הױז",
    title: "Substantivos",
    description: "Gênero, plural e formação de palavras no Yiddish.",
  },
  {
    id: "adjetivos",
    icon: "שײן",
    title: "Adjetivos",
    description: "Concordância, graus e posição do adjetivo na frase.",
  },
  {
    id: "preposicoes",
    icon: "אין",
    title: "Preposições",
    description: "In, af, mit, fun, tsu e outras preposições frequentes.",
  },
  {
    id: "negacao",
    icon: "נישט",
    title: "Negação e perguntas",
    description: "Nisht, keyn, vos, vu, ven e a ordem das palavras nas perguntas.",
    href: "pages/negacao.html",
  },
  {
    id: "numeros",
    icon: "1",
    title: "Números",
    description: "Cardinais, ordinais e usos no dia a dia.",
    href: "pages/numeros.html",
  },
];

// ---- Cultura e contexto (tópicos) ----
const cultureTopics = [
  {
    id: "filmes",
    title: "Filmes",
    description: "Cinema em Yiddish ou sobre o mundo ashkenazim: títulos, notas e recomendações.",
    href: "pages/filmes.html",
  },
  // Di parashas hashavua = parashat hashavua em Yiddish
  {
    id: "parshe-hashavue",
    title: "Di parashas hashavua",
    description: "A parashat hashavua em Yiddish: para ler e estudar.",
    href: "pages/parshe-hashavue.html",
  },
  {
    id: "teatro",
    title: "Teatro",
    description: "Peças, companhias e a tradição do teatro Yiddish.",
  },
  {
    id: "tradicoes",
    title: "Tradições",
    description: "Costumes, festas e práticas culturais ligadas à vida judaica ashkenazim.",
  },
  {
    id: "historia",
    title: "História",
    description: "Contextos históricos que atravessam a língua e a literatura Yiddish.",
  },
  {
    id: "livros",
    title: "Livros",
    description: "Leituras, antologias e obras de referência para estudar com calma.",
  },
];

// ---- Filmes ----
const films = [
  {
    id: "tevya",
    title: "Tevya",
    year: "1939",
    image: "img/tevya.png",
    driveId: "1OYYtZ3LNIpA3NFT-5j2i-aDHKhqoHMXy",
    description:
      "Criado em 1939 por Maurice Schwartz, Miriam Risselle & Rebecca Weintraub.",
  },
  {
    id: "the-dybbuk",
    title: "The Dybbuk",
    year: "1937",
    image: "img/dybbuk.png",
    youtubeId: "nmvKuukW-I8",
    description:
      "Dirigido em 1937 por Michał Waszyński e coreografado por Judith Berg.",
  },
  {
    id: "der-golem",
    title: "Der Golem",
    year: "1920",
    image: "img/golem.png",
    youtubeId: "Ni_0ehzcZ64",
    description:
      "Em meados do século 19, uma comunidade judaica da cidade de Praga é ameaçada por um decreto do imperador. Na tentativa de salvar seu povo da desgraça, o Rabino Loew dá vida a um Golem.",
  },
  {
    id: "a-brivele-der-mamen",
    title: "A Brivele der Mamen",
    year: "1938",
    image: "img/a_brivele_der_namen.png",
    driveId: "1CKG9JgPHi-DmcXqdgKgc5yO16uDIyo1G",
    description:
      "Aclamado drama musical em Yiddish de 1938, dirigido por Joseph Green e Leon Trystan.",
  },
  {
    id: "der-vilner-shtot-khazn",
    title: "Der Vilner Shtot Khazn",
    year: "1940",
    image: "img/Der_Vilner_Shtot_Khazn.png",
    driveId: "1ImBXW8KDK5dn1Rul1qookIpLnUi4MOxY",
    description:
      "Clássico filme musical dramático em Yiddish de 1940, dirigido por Max Nosseck. Estrelado pelo virtuoso cantor de sinagoga Moishe Oysher, que interpreta um talentoso cantor litúrgico que abandona seus deveres religiosos em busca de fama secular na Ópera de Varsóvia.",
  },
  {
    id: "der-yidisher-nign",
    title: "Der Yidisher Nign",
    year: "1940",
    image: "img/Der_Yidisher_Nign.png",
    driveId: "1Me4bZn460-c69qjGh4pQ2VmKN1sFShGk",
    description:
      "Filme musical em Yiddish lançado em 1940, dirigido por Joseph Seiden nos Estados Unidos. Retrata o cotidiano, o romance e o humor da comunidade judaica da época.",
  },
  {
    id: "freylekhe-kabtsonim",
    title: "Freylekhe kabtsonim",
    year: "1937",
    image: "img/Freylekhe_kabtsonim.png",
    driveId: "19xSJxy5TQBF2IK6jH6f6KMAB4PQv6dtU",
    description:
      "Comédia em preto e branco em Yiddish de 1937, filmada na Polônia entre guerras pela empresa cinematográfica Kinor.",
  },
  {
    id: "motl-der-operator",
    title: "Motl der Operator",
    year: "1939",
    image: "img/MOTL_THE_OPERATOR.png",
    driveId: "1dpmaQz5li_rAGzivnQdX98eZLNFg6oy7",
    description:
      "Clássico melodrama em Yiddish lançado em 1939 nos Estados Unidos. Dirigido por Joseph Seiden e baseado em uma popular peça do teatro Yiddish da Second Avenue.",
  },
  {
    id: "mamele",
    title: "Mamele",
    year: "1938",
    image: "img/Mamele.png",
    driveId: "1ymIUsrJgCrZ4s6ogqsFFxicREcBeh5av",
    description:
      "Clássica comédia dramática musical em Yiddish, dirigida por Joseph Green e Konrad Tom.",
  },
  {
    id: "hester-street",
    title: "Hester Street",
    year: "1975",
    image: "img/Hester.png",
    driveId: "1K5ZCCo5y7vsISfse66yLhbFfHo5Ef94Q",
    description:
      "Filme norte-americano de 1975, do gênero drama, dirigido por Joan Micklin Silver e estrelado por Steven Keats e Carol Kane.",
  },
  {
    id: "got-mentsh-un-tayvl",
    title: "Got, Mentsh, un Tayvl",
    year: "1950",
    image: "img/GotMentshunTayvl.png",
    driveId: "1KSDWIY420THlaQvERnKi1nVD5Q64FxHO",
    description:
      "Drama em Yiddish lançado nos Estados Unidos em 21 de janeiro de 1950. Dirigido por Joseph Seiden e estrelado por Michal Michalesko e Berta Gersten, adapta a peça clássica de Jacob Gordin baseada na lenda de Fausto.",
  },
  {
    id: "amerikaner-shadkhn",
    title: "Amerikaner Shadkhn",
    year: "1940",
    image: "img/AmericanMatchmaker.png",
    driveId: "1dmsKHcZ_iP75LvKfJnpd9oAIPsnXJHNJ",
    description:
      "Comédia romântica musical em Yiddish de 1940, dirigida por Edgar G. Ulmer e estrelada por Leo Fuchs, conhecido como \"o Fred Astaire Yiddish\".",
  },
  {
    id: "yidl-mitn-fidl",
    title: "Yidl Mitn Fidl",
    year: "1936",
    image: "img/yidl.png",
    driveId: "1GtLijbJja3IFPNAGRQnNjqrk0fwAX71c",
    description:
      "Famoso musical de comédia em Yiddish. Dirigido por Joseph Green e Jan Nowina-Przybylski, e estrelado por Molly Picon, foi gravado externamente na Polônia e se tornou um dos maiores sucessos da história do cinema Yiddish.",
  },
  {
    id: "shkheynim",
    title: "Shkheynim",
    year: "1937",
    image: "img/Shkheynim.png",
    driveId: "1-yCBt9Q7tceMp_-4ZjLDJ5yWKE6ssMgF",
    description:
      "Versão dublada em Yiddish do famoso filme polonês de comédia musical de 1937.",
  },
  {
    id: "fishke-der-krumer",
    title: "Fishke der Krumer",
    year: "1939",
    image: "img/Fishke.png",
    driveId: "1skAknQ8blXmmOvvSq6OGLFlDeLDTHmjB",
    description:
      "Clássico filme em Yiddish de 1939, dirigido por Edgar G. Ulmer. Baseado em histórias de Mendele Mocher Sforim, acompanha dois jovens amantes pobres e com deficiência em um shtetl russo do século XIX, que sonham em escapar da pobreza.",
  },
];

// ---- Pronomes ----
const pronounsTable = [
  { person: "1ª sing.", yiddish: "איך", translit: "ikh", meaning: "eu" },
  { person: "2ª sing.", yiddish: "דו", translit: "du", meaning: "você / tu" },
  { person: "3ª sing. m.", yiddish: "ער", translit: "er", meaning: "ele" },
  { person: "3ª sing. f.", yiddish: "זי", translit: "zi", meaning: "ela" },
  { person: "3ª sing. n.", yiddish: "עס", translit: "es", meaning: "isso / ele (neutro)" },
  { person: "1ª plur.", yiddish: "מיר", translit: "mir", meaning: "nós" },
  { person: "2ª plur.", yiddish: "איר", translit: "ir", meaning: "vocês" },
  { person: "3ª plur.", yiddish: "זיי", translit: "zey", meaning: "eles / elas" },
];

const pronounsPhrases = [
  {
    yiddish: "איך בין אַ סטודענט.",
    translit: "Ikh bin a student.",
    portuguese: "Eu sou um estudante.",
  },
  {
    yiddish: "דו לערנסט ייִדיש.",
    translit: "Du lernst yidish.",
    portuguese: "Você estuda Yiddish.",
  },
  {
    yiddish: "ער לייענט אַ בוך.",
    translit: "Er leyent a bukh.",
    portuguese: "Ele lê um livro.",
  },
  {
    yiddish: "זי שרײַבט אַ בריוו.",
    translit: "Zi shraybt a briv.",
    portuguese: "Ela escreve uma carta.",
  },
  {
    yiddish: "מיר זײַנען גוטע פֿרײַנד.",
    translit: "Mir zaynen gute fraynd.",
    portuguese: "Nós somos bons amigos.",
  },
  {
    yiddish: "זיי קומען פֿון בראַזיל.",
    translit: "Zey kumen fun brazil.",
    portuguese: "Eles vêm do Brasil.",
  },
];

const pronounsQuiz = [
  {
    prompt: "O que significa este pronome?",
    yiddish: "איך",
    translit: "ikh",
    options: ["eu", "você", "ele", "nós"],
    answer: "eu",
  },
  {
    prompt: "Como se diz \"você\" em Yiddish (transliteração)?",
    options: ["du", "ikh", "er", "mir"],
    answer: "du",
  },
  {
    prompt: "Qual é o pronome para \"ela\"?",
    yiddish: "?",
    options: ["זי", "ער", "מיר", "דו"],
    answer: "זי",
  },
  {
    prompt: "O que significa \"mir\"?",
    options: ["nós", "eu", "eles", "você"],
    answer: "nós",
  },
  {
    prompt: "Qual transliteração corresponde a זיי?",
    options: ["zey", "zi", "er", "ir"],
    answer: "zey",
  },
  {
    prompt: "Na frase \"Er leyent a bukh\", quem lê o livro?",
    options: ["ele", "ela", "eu", "nós"],
    answer: "ele",
  },
  {
    prompt: "Como se diz \"vocês\" em Yiddish (transliteração)?",
    options: ["ir", "mir", "zey", "du"],
    answer: "ir",
  },
  {
    prompt: "Qual pronome completa: \"___ bin a student\" (eu sou…)?",
    options: ["Ikh", "Du", "Zi", "Zey"],
    answer: "Ikh",
  },
];

// ---- Verbos ----
const regularVerbEndings = [
  {
    person: "ikh",
    ending: "(radical)",
    example: "ikh lern",
    rule: "Usa o radical",
  },
  {
    person: "du",
    ending: "-st",
    example: "du lernst",
    rule: "Radical + -st",
  },
  {
    person: "er / zi / es",
    ending: "-t",
    example: "er lernt",
    rule: "Radical + -t",
  },
  {
    person: "mir",
    ending: "-n / -en",
    example: "mir lernen",
    rule: "Como o infinitivo",
  },
  {
    person: "ir",
    ending: "-t",
    example: "ir lernt",
    rule: "Igual à 3ª pessoa do singular",
  },
  {
    person: "zey",
    ending: "-n / -en",
    example: "zey lernen",
    rule: "Como o infinitivo / mir",
  },
];

const regularVerbExample = [
  { person: "ikh", yiddish: "איך לערן", translit: "ikh lern", meaning: "eu estudo" },
  { person: "du", yiddish: "דו לערנסט", translit: "du lernst", meaning: "você estuda" },
  { person: "er / zi / es", yiddish: "ער לערנט", translit: "er lernt", meaning: "ele estuda" },
  { person: "mir", yiddish: "מיר לערנען", translit: "mir lernen", meaning: "nós estudamos" },
  { person: "ir", yiddish: "איר לערנט", translit: "ir lernt", meaning: "vocês estudam" },
  { person: "zey", yiddish: "זיי לערנען", translit: "zey lernen", meaning: "eles estudam" },
];

const irregularVerbTables = [
  {
    id: "zayn",
    title: "זײַן · zayn · ser / estar",
    rows: [
      { person: "ikh", yiddish: "איך בין", translit: "ikh bin", meaning: "eu sou / estou" },
      { person: "du", yiddish: "דו ביסט", translit: "du bist", meaning: "você é / está" },
      { person: "er / zi / es", yiddish: "ער איז", translit: "er iz", meaning: "ele é / está" },
      { person: "mir", yiddish: "מיר זײַנען", translit: "mir zaynen", meaning: "nós somos / estamos" },
      { person: "ir", yiddish: "איר זײַט", translit: "ir zayt", meaning: "vocês são / estão" },
      { person: "zey", yiddish: "זיי זײַנען", translit: "zey zaynen", meaning: "eles são / estão" },
    ],
  },
  {
    id: "hobn",
    title: "האָבן · hobn · ter",
    rows: [
      { person: "ikh", yiddish: "איך האָב", translit: "ikh hob", meaning: "eu tenho" },
      { person: "du", yiddish: "דו האָסט", translit: "du host", meaning: "você tem" },
      { person: "er / zi / es", yiddish: "ער האָט", translit: "er hot", meaning: "ele tem" },
      { person: "mir", yiddish: "מיר האָבן", translit: "mir hobn", meaning: "nós temos" },
      { person: "ir", yiddish: "איר האָט", translit: "ir hot", meaning: "vocês têm" },
      { person: "zey", yiddish: "זיי האָבן", translit: "zey hobn", meaning: "eles têm" },
    ],
  },
];

const otherIrregularVerbs = [
  { yiddish: "גײן", translit: "geyn", meaning: "ir", note: "ikh gey, du geyst, er geyt…" },
  { yiddish: "קומען", translit: "kumen", meaning: "vir", note: "ikh kum, du kumst, er kumt…" },
  { yiddish: "װיסן", translit: "visn", meaning: "saber", note: "ikh veys, du veyst, er veyst…" },
  { yiddish: "טאָן", translit: "ton", meaning: "fazer", note: "ikh tu, du tust, er tut…" },
  { yiddish: "געבן", translit: "gebn", meaning: "dar", note: "ikh gib, du gibst, er git…" },
  { yiddish: "עסן", translit: "esn", meaning: "comer", note: "ikh es, du est, er est…" },
];

const verbsPhrases = [
  {
    yiddish: "איך לערן ייִדיש.",
    translit: "Ikh lern yidish.",
    portuguese: "Eu estudo Yiddish.",
  },
  {
    yiddish: "דו לערנסט גוט.",
    translit: "Du lernst gut.",
    portuguese: "Você estuda bem.",
  },
  {
    yiddish: "ער איז אַ לערער.",
    translit: "Er iz a lerer.",
    portuguese: "Ele é um professor.",
  },
  {
    yiddish: "זי האָט אַ בוך.",
    translit: "Zi hot a bukh.",
    portuguese: "Ela tem um livro.",
  },
  {
    yiddish: "מיר גײען אין שול.",
    translit: "Mir geyn in shul.",
    portuguese: "Nós vamos à escola.",
  },
  {
    yiddish: "זיי קומען מאָרגן.",
    translit: "Zey kumen morgn.",
    portuguese: "Eles vêm amanhã.",
  },
];

const verbsQuiz = [
  {
    prompt: "Qual é a terminação de \"du\" no presente?",
    options: ["-st", "-t", "-n", "-e"],
    answer: "-st",
  },
  {
    prompt: "Como fica \"lernen\" com \"er\"?",
    options: ["lernt", "lernst", "lernen", "lern"],
    answer: "lernt",
  },
  {
    prompt: "Qual forma corresponde a \"eu sou\"?",
    options: ["ikh bin", "ikh hob", "ikh lern", "ikh gey"],
    answer: "ikh bin",
  },
  {
    prompt: "Complete: du ___ (hobn).",
    options: ["host", "hot", "hob", "hobn"],
    answer: "host",
  },
  {
    prompt: "A 1ª pessoa do plural (mir) nos regulares fica como o…",
    options: ["infinitivo", "radical sozinho", "mesmo que du", "mesmo que er"],
    answer: "infinitivo",
  },
  {
    prompt: "O que significa \"er iz\"?",
    options: ["ele é / está", "ele tem", "ele vai", "ele come"],
    answer: "ele é / está",
  },
  {
    prompt: "Qual é a forma de \"ir\" (vocês) com lernen?",
    options: ["lernt", "lernst", "lernen", "lern"],
    answer: "lernt",
  },
  {
    prompt: "\"ikh hob\" significa:",
    options: ["eu tenho", "eu sou", "eu vou", "eu sei"],
    answer: "eu tenho",
  },
];

// ---- Alef-beys (alfabeto Yiddish por grupos) ----
// Edite títulos e itens aqui. Cada item: { letter, name, translit }
const alefBeysSections = [
  {
    id: "consonants",
    title: "Consoantes Yiddish",
    items: [
      { letter: "ב", name: "beys", translit: "b" },
      { letter: "ג", name: "gimel", translit: "g" },
      { letter: "ד", name: "daled", translit: "d" },
      { letter: "ה", name: "hey", translit: "h" },
      { letter: "װ", name: "tsvey vovn", translit: "v" },
      { letter: "ז", name: "zayin", translit: "z" },
      { letter: "ט", name: "tes", translit: "t" },
      { letter: "י", name: "yud", translit: "y" },
      { letter: "כ", name: "khof", translit: "kh" },
      { letter: "ל", name: "lamed", translit: "l" },
      { letter: "מ", name: "mem", translit: "m" },
      { letter: "נ", name: "nun", translit: "n" },
      { letter: "ס", name: "samekh", translit: "s" },
      { letter: "פּ", name: "pey", translit: "p" },
      { letter: "פֿ", name: "fey", translit: "f" },
      { letter: "צ", name: "tsadek", translit: "ts" },
      { letter: "ק", name: "kuf", translit: "k" },
      { letter: "ר", name: "reysh", translit: "r" },
      { letter: "ש", name: "shin", translit: "sh" },
    ],
  },
  {
    id: "vowels",
    title: "Vogais Yiddish",
    items: [
      { letter: "אַ", name: "pasekh alef", translit: "a" },
      { letter: "אָ", name: "komets alef", translit: "o" },
      { letter: "ײ", name: "tsvey yudn", translit: "ey" },
      { letter: "ײַ", name: "pasekh tsvey yudn", translit: "ay" },
      { letter: "ו", name: "vov", translit: "u" },
      { letter: "י", name: "yud", translit: "i" },
      { letter: "ױ", name: "vov yud", translit: "oy" },
      { letter: "ע", name: "ayin", translit: "e" },
    ],
  },
  {
    id: "courtesy",
    title: "Vogais de cortesia",
    note: "Usadas para dar mais clareza à leitura.",
    items: [
      { letter: "וּ", name: "melupm vov", translit: "u" },
      { letter: "יִ", name: "khirek yud", translit: "i" },
      { letter: "א", name: "shtumer alef", translit: "(mudo)" },
    ],
  },
  {
    id: "finals",
    title: "Formas finais das consoantes",
    note: "Usadas no fim das palavras.",
    items: [
      { letter: "ך", name: "langer khof", translit: "kh" },
      { letter: "ן", name: "langer nun", translit: "n" },
      { letter: "ף", name: "langer fey", translit: "f" },
      { letter: "ץ", name: "langer tsadek", translit: "ts" },
      { letter: "ם", name: "shlos mem", translit: "m" },
    ],
  },
  {
    id: "clusters",
    title: "Grupos consonantais",
    items: [
      { letter: "זש", name: "zayin shin", translit: "zh" },
      { letter: "דזש", name: "daled zayin shin", translit: "dzh" },
      { letter: "טש", name: "tes shin", translit: "tsh" },
    ],
  },
  {
    id: "obsolete",
    title: "Letras obsoletas",
    note: "Usadas principalmente em palavras de origem hebraica (lashon kodesh).",
    items: [
      { letter: "בֿ", name: "veys", translit: "v" },
      { letter: "ח", name: "khes", translit: "kh" },
      { letter: "כּ", name: "kaf", translit: "k" },
      { letter: "שׂ", name: "sin", translit: "s" },
      { letter: "תּ", name: "tof", translit: "t" },
      { letter: "ת", name: "sof", translit: "s" },
    ],
  },
];

// ---- Músicas ----
// Adicione novas músicas neste array. Página: pages/musica.html?id=seu-id
const songs = [
  {
    id: "yome-yome",
    title: "Yome Yome",
    subtitle: "Canção tradicional infantil",
    description: "Uma menina diz à mãe o que deseja, até revelar o que realmente quer.",
    youtubeId: "InrSN76Yxog",
    image: "img/yume.png",
    featured: true,
    transliteration: `- Yome, Yome, shpil mir a lidele,
Vos dos meydele vil;
- Dos meydele vil a hitele hobn,
Muz men geyn dem putserke zogn!

- Neyn, mameshi, neyn!
Du kenst mikh nisht farshteyn,
Du veyst nisht, vos ikh meyn!

Yome, Yome, shpil mir a lidele,
Vos dos meydele vil;
Dos meydele vil a por shikhelekh hobn,
Muz men geyn dem shuster zogn!

- Neyn, mameshi, neyn!
Du kenst mikh nisht farshteyn,
Du veyst nisht, vos ikh meyn!

- Yome, Yome, shpil mir a lidele,
Vos dos meydele vil;
- Dos meydele vil a khosndl hobn,
Muz men geyn dem shadkhn zogn!

- Yo, mameshi, yo!
Du veyst shoyn vos ikh meyn,
Du kenst mikh shoyn farshteyn!`,
    yiddish: `- יאָמע, יאָמע, שפּיל מיר אַ לידעלע,
װאָס דאָס מײדעלע װיל;
- דאָס מײדעלע װיל אַ היטעלע האָבן,
מוז מען גײן דעם פּוצערקע זאָגן!

- נײן, מאַמעשי, נײן!
דו קענסט מיך נישט פֿאַרשטײן,
דו װײסט נישט, װאָס איך מײן!

יאָמע, יאָמע, שפּיל מיר אַ לידעלע,
װאָס דאָס מײדעלע װיל;
דאָס מײדעלע װיל אַ פּאָר שיכעלעך האָבן,
מוז מען גײן דעם שוסטער זאָגן!

- נײן, מאַמעשי, נײן!
דו קענסט מיך נישט פֿאַרשטײן,
דו װײסט נישט, װאָס איך מײן!

- יאָמע, יאָמע, שפּיל מיר אַ לידעלע,
װאָס דאָס מײדעלע װיל;
- דאָס מײדעלע װיל אַ כאָסנדל האָבן,
מוז מען גײן דעם שאַדכן זאָגן!

- יאָ, מאַמעשי, יאָ!
דו װײסט שוין װאָס איך מײן,
דו קענסט מיך שוין פֿאַרשטײן!`,
    portuguese: `- Yome, Yome, toca para mim uma cançãozinha
sobre o que a menininha quer;
- A menininha quer ter um chapeuzinho,
é preciso ir dizer ao chapeleiro!

- Não, mãezinha, não!
Você não consegue me entender,
você não sabe o que eu quero dizer!

Yome, Yome, toca para mim uma cançãozinha
sobre o que a menininha quer;
A menininha quer ter um par de sapatinhos,
é preciso ir dizer ao sapateiro!

- Não, mãezinha, não!
Você não consegue me entender,
você não sabe o que eu quero dizer!

- Yome, Yome, toca para mim uma cançãozinha
sobre o que a menininha quer;
- A menininha quer ter um noivinho,
é preciso ir dizer ao casamenteiro!

- Sim, mãezinha, sim!
Agora você já sabe o que eu quero dizer,
agora você já consegue me entender!`,
    vocabulary: [
      { yiddish: "לידעלע", translit: "lidele", meaning: "cançãozinha" },
      { yiddish: "מײדעלע", translit: "meydele", meaning: "menininha" },
      { yiddish: "װיל", translit: "vil", meaning: "quer" },
      { yiddish: "היטעלע", translit: "hitele", meaning: "chapeuzinho" },
      { yiddish: "שיכעלעך", translit: "shikhelekh", meaning: "sapatinhos" },
      { yiddish: "כאָסנדל", translit: "khosndl", meaning: "noivinho" },
      { yiddish: "מאַמעשי", translit: "mameshi", meaning: "mãezinha" },
      { yiddish: "נײן", translit: "neyn", meaning: "não" },
      { yiddish: "יאָ", translit: "yo", meaning: "sim" },
      { yiddish: "פֿאַרשטײן", translit: "farshteyn", meaning: "entender" },
      { yiddish: "מײן", translit: "meyn", meaning: "querer dizer / significar" },
      { yiddish: "שפּיל", translit: "shpil", meaning: "toca / toque" },
      { yiddish: "שוסטער", translit: "shuster", meaning: "sapateiro" },
      { yiddish: "שאַדכן", translit: "shadkhn", meaning: "casamenteiro" },
    ],
  },
  {
    id: "zol-shoyn-kumen-di-geule",
    title: "Zol Shoyn Kumen di Geule",
    subtitle: "Canção tradicional",
    description: "Um pedido de redenção e esperança: que a geule venha logo, e que Moshiekh não demore.",
    youtubeId: "qy3lztcX8Es",
    image: "img/zolshoyn.png",
    featured: true,
    transliteration: `Ongezolyet oyfn hartsn,
makht men a lekhayim,
Oyb der umes lozt nit ruen,
zingen mir a lid.
Iz nito keyn bisl bronfn,
lomir trinken mayim.
Mayim-khayim iz dokh khayim,
vos darf nokh der yid?

Zol shoyn kumen di geule,
Zol shoyn kumen di geule,
Zol shoyn kumen di geule,
Moshiekh kumt shoyn bald!

S'iz a dor fun kule-khayev,
zayt nit keyn naronim,
Un fun zindikn
Moshiekh gikher kumen vet!
Akh, du tatele in himl,
s'betn bney rakhmonim;
Ze, Moshiekh zol nit kumen
a bisele tsu shpet.

Zol shoyn kumen di geule,
Zol shoyn kumen di geule,
Zol shoyn kumen di geule,
Moshiekh kumt shoyn bald!

S'tantsn beymer in di velder,
shtern oyfn himl.
Reb Yisroel, der mekhutn,
dreyt zikh in der mit.
S'vet zikh oyfvekn Moshiekh
fun zayn tifn driml,
Ven er vet derhern
undzer tfiledike lid.

Zol shoyn kumen di geule,
Zol shoyn kumen di geule,
Zol shoyn kumen di geule,
Moshiekh kumt shoyn bald!`,
    yiddish: `אָנגעזאָליעט אויפֿן האַרצן,
מאַכט מען אַ לחיים,
אויב דער אומעט לאָזט ניט רוען,
זינגען מיר אַ ליד.
איז ניטאָ קײן ביסל בראָנפֿן,
לאָמיר טרינקען מים.
מים־חיים איז דאָך חיים,
װאָס דאַרף נאָך דער ייִד?

זאָל שוין קומען די גאולה,
זאָל שוין קומען די גאולה,
זאָל שוין קומען די גאולה,
משיח קומט שוין באַלד!

ס׳איז אַ דור פֿון כּולע־חייב,
זײַט ניט קײן נאַראָנים,
און פֿון זינדיקן
משיח גיכער קומען װעט!
אַך, דו טאַטעלע אין הימל,
ס׳בעטן בני־רחמנים;
זע, משיח זאָל ניט קומען
אַ ביסעלע צו שפּעט.

זאָל שוין קומען די גאולה,
זאָל שוין קומען די גאולה,
זאָל שוין קומען די גאולה,
משיח קומט שוין באַלד!

ס׳טאַנצן בײמער אין די װעלדער,
שטערן אויפֿן הימל.
רב ישׂראל, דער מחותן,
דרײט זיך אין דער מיט.
ס׳װעט זיך אויפֿװעקן משיח
פֿון זײַן טיפֿן דרימל,
װען ער װעט דערהערן
אונדזער תּפֿילהדיקע ליד.

זאָל שוין קומען די גאולה,
זאָל שוין קומען די גאולה,
זאָל שוין קומען די גאולה,
משיח קומט שוין באַלד!`,
    portuguese: `Com o coração aflito,
fazemos um lekhayim.
Se a tristeza não nos deixa em paz,
cantamos uma canção.
Se não há um pouco de cachaça,
vamos beber água.
Água da vida também é vida:
o que mais precisa o judeu?

Que venha logo a redenção,
Que venha logo a redenção,
Que venha logo a redenção,
Moshiekh já vem logo!

É uma geração em que todos são culpados,
não sejam tolos,
e por causa do pecado
Moshiekh virá mais depressa!
Ah, Paizinho no céu,
pedem os filhos compassivos;
vê, que Moshiekh não venha
um pouquinho tarde demais.

Que venha logo a redenção,
Que venha logo a redenção,
Que venha logo a redenção,
Moshiekh já vem logo!

As árvores dançam nas florestas,
estrelas no céu.
Reb Yisroel, o sogro,
gira bem no meio.
Moshiekh vai despertar
do seu sono profundo
quando ouvir
nossa canção cheia de oração.

Que venha logo a redenção,
Que venha logo a redenção,
Que venha logo a redenção,
Moshiekh já vem logo!`,
    vocabulary: [
      { yiddish: "גאולה", translit: "geule", meaning: "redenção" },
      { yiddish: "משיח", translit: "Moshiekh", meaning: "Messias" },
      { yiddish: "לחיים", translit: "lekhayim", meaning: "brinde / à vida" },
      { yiddish: "אומעט", translit: "umes / umet", meaning: "tristeza" },
      { yiddish: "בראָנפֿן", translit: "bronfn", meaning: "cachaça / bebida forte" },
      { yiddish: "מים", translit: "mayim", meaning: "água" },
      { yiddish: "חיים", translit: "khayim", meaning: "vida" },
      { yiddish: "ייִד", translit: "yid", meaning: "judeu" },
      { yiddish: "נאַראָנים", translit: "naronim", meaning: "tolos" },
      { yiddish: "טאַטעלע", translit: "tatele", meaning: "paizinho" },
      { yiddish: "הימל", translit: "himl", meaning: "céu" },
      { yiddish: "ביסעלע", translit: "bisele", meaning: "um pouquinho" },
      { yiddish: "שפּעט", translit: "shpet", meaning: "tarde" },
      { yiddish: "בײמער", translit: "beymer", meaning: "árvores" },
      { yiddish: "מחותן", translit: "mekhutn", meaning: "sogro / parente por casamento" },
      { yiddish: "דרימל", translit: "driml", meaning: "sono / soneca" },
      { yiddish: "תּפֿילהדיקע", translit: "tfiledike", meaning: "cheia de oração / orante" },
      { yiddish: "ליד", translit: "lid", meaning: "canção" },
    ],
  },
  {
    id: "lomir-bagrisn",
    title: "Lomir bagrisn",
    subtitle: "Canção tradicional infantil",
    description: "Uma canção de boas-vindas: vamos saudar a todos, e também as crianças.",
    youtubeId: "IoOIhmQASdY",
    image: "img/lomir.png",
    featured: true,
    transliteration: `Lomir alemen bagrisn,
Lomir alemen bagrisn,
Lomir, lomir, lomir, lomir,
Lomir, lomir, lomir, lomir,
Lomir alemen bagrisn.

Lomir di kinder bagrisn,
Lomir di kinder bagrisn,
Lomir, lomir, lomir, lomir,
Lomir, lomir, lomir, lomir,
Lomir di kinder bagrisn.`,
    yiddish: `לאָמיר אַלעמען באַגריסן,
לאָמיר אַלעמען באַגריסן,
לאָמיר, לאָמיר, לאָמיר, לאָמיר,
לאָמיר, לאָמיר, לאָמיר, לאָמיר,
לאָמיר אַלעמען באַגריסן.

לאָמיר די קינדער באַגריסן,
לאָמיר די קינדער באַגריסן,
לאָמיר, לאָמיר, לאָמיר, לאָמיר,
לאָמיר, לאָמיר, לאָמיר, לאָמיר,
לאָמיר די קינדער באַגריסן.`,
    portuguese: `Vamos saudar a todos,
Vamos saudar a todos,
Vamos, vamos, vamos, vamos,
Vamos, vamos, vamos, vamos,
Vamos saudar a todos.

Vamos saudar as crianças,
Vamos saudar as crianças,
Vamos, vamos, vamos, vamos,
Vamos, vamos, vamos, vamos,
Vamos saudar as crianças.`,
    vocabulary: [
      { yiddish: "לאָמיר", translit: "lomir", meaning: "vamos" },
      { yiddish: "אַלעמען", translit: "alemen", meaning: "a todos" },
      { yiddish: "באַגריסן", translit: "bagrisn", meaning: "saudar / cumprimentar" },
      { yiddish: "קינדער", translit: "kinder", meaning: "crianças" },
      { yiddish: "די", translit: "di", meaning: "as / os" },
    ],
  },
  {
    id: "a-gut-yor",
    title: "A gut yor",
    subtitle: "Canção tradicional de Rosh Hashaná",
    description: "Um desejo de bom ano: um presentezinho de Rosh Hashaná para pais, amigos e todos os judeus.",
    youtubeId: "e5n2YUD8nmg",
    image: "img/gutyor.png",
    featured: true,
    transliteration: `tatele, mamele,
nat aykh a matone:
a sheyn leshone-toyvele,
a vuntsh tsu rosheshone.

a gut yor vintshn mir,
a gliklekh un tsufridn,
far aykh un yedn gutn fraynd,
un ale, ale yidn!`,
    yiddish: `טאַטעלע, מאַמעלע,
נאַט אײַך אַ מתּנה:
אַ שײן לשנה־טובֿעלע,
אַ װונטש צו ראש־השנה.

אַ גוט יאָר װינטשן מיר,
אַ גליקלעך און צופֿרידן,
פֿאַר אײַך און יעדן גוטן פֿרײַנד,
און אַלע, אַלע ייִדן!`,
    portuguese: `Paizinho, mãezinha,
aqui vai um presente para vocês:
um lindo cartãozinho de Rosh Hashaná,
um desejo para o Ano Novo.

Desejamos um bom ano,
feliz e contente,
para vocês e cada bom amigo,
e para todos, todos os judeus!`,
    vocabulary: [
      { yiddish: "טאַטעלע", translit: "tatele", meaning: "paizinho" },
      { yiddish: "מאַמעלע", translit: "mamele", meaning: "mãezinha" },
      { yiddish: "מתּנה", translit: "matone", meaning: "presente" },
      { yiddish: "לשנה־טובֿעלע", translit: "leshone-toyvele", meaning: "cartãozinho de Ano Novo judaico" },
      { yiddish: "װונטש", translit: "vuntsh", meaning: "desejo" },
      { yiddish: "ראש־השנה", translit: "rosheshone", meaning: "Rosh Hashaná / Ano Novo judaico" },
      { yiddish: "גוט יאָר", translit: "gut yor", meaning: "bom ano" },
      { yiddish: "װינטשן", translit: "vintshn", meaning: "desejar" },
      { yiddish: "גליקלעך", translit: "gliklekh", meaning: "feliz / afortunado" },
      { yiddish: "צופֿרידן", translit: "tsufridn", meaning: "contente / satisfeito" },
      { yiddish: "פֿרײַנד", translit: "fraynd", meaning: "amigo" },
      { yiddish: "ייִדן", translit: "yidn", meaning: "judeus" },
    ],
    note: `leshone-toyve = desejo/saudação de “shaná tová”; o -ele é diminutivo. Em muitas versões infantis isso vira o cartãozinho de Rosh Hashaná. “Cartãozinho” não é a tradução literal, é uma escolha interpretativa para deixar o sentido mais claro em português.`,
  },
];

// ---- Números ----
const numbersCardinals = [
  { number: "0", yiddish: "נול", translit: "nul", meaning: "zero" },
  { number: "1", yiddish: "איינס", translit: "eyns", meaning: "um" },
  { number: "2", yiddish: "צװײ", translit: "tsvey", meaning: "dois" },
  { number: "3", yiddish: "דרײַ", translit: "dray", meaning: "três" },
  { number: "4", yiddish: "פֿיר", translit: "fir", meaning: "quatro" },
  { number: "5", yiddish: "פֿינף", translit: "finf", meaning: "cinco" },
  { number: "6", yiddish: "זעקס", translit: "zeks", meaning: "seis" },
  { number: "7", yiddish: "זיבן", translit: "zibn", meaning: "sete" },
  { number: "8", yiddish: "אַכט", translit: "akht", meaning: "oito" },
  { number: "9", yiddish: "נײַן", translit: "nayn", meaning: "nove" },
  { number: "10", yiddish: "צען", translit: "tsen", meaning: "dez" },
  { number: "11", yiddish: "עלף", translit: "elf", meaning: "onze" },
  { number: "12", yiddish: "צװעלף", translit: "tsvelf", meaning: "doze" },
  { number: "13", yiddish: "דרײַצן", translit: "draytsn", meaning: "treze" },
  { number: "14", yiddish: "פֿערצן", translit: "fertsn", meaning: "quatorze" },
  { number: "15", yiddish: "פֿופֿצן", translit: "fuftsn", meaning: "quinze" },
  { number: "16", yiddish: "זעכצן", translit: "zekhtsn", meaning: "dezesseis" },
  { number: "17", yiddish: "זיבעצן", translit: "zibetsn", meaning: "dezessete" },
  { number: "18", yiddish: "אַכצן", translit: "akhtsn", meaning: "dezoito" },
  { number: "19", yiddish: "נײַנצן", translit: "nayntsn", meaning: "dezenove" },
  { number: "20", yiddish: "צװאַנציק", translit: "tsvantsik", meaning: "vinte" },
];

const numbersTens = [
  { number: "30", yiddish: "דרײַסיק", translit: "draysik", meaning: "trinta" },
  { number: "40", yiddish: "פֿערציק", translit: "fertsik", meaning: "quarenta" },
  { number: "50", yiddish: "פֿופֿציק", translit: "fuftsik", meaning: "cinquenta" },
  { number: "60", yiddish: "זעכציק", translit: "zekhtsik", meaning: "sessenta" },
  { number: "70", yiddish: "זיבעציק", translit: "zibetsik", meaning: "setenta" },
  { number: "80", yiddish: "אַכציק", translit: "akhtsik", meaning: "oitenta" },
  { number: "90", yiddish: "נײַנציק", translit: "nayntsik", meaning: "noventa" },
  { number: "100", yiddish: "הונדערט", translit: "hundert", meaning: "cem" },
  { number: "200", yiddish: "צװײ הונדערט", translit: "tsvey hundert", meaning: "duzentos" },
  { number: "1000", yiddish: "טױזנט", translit: "toyznt", meaning: "mil" },
];

const numbersCompounds = [
  { number: "21", yiddish: "איין און צװאַנציק", translit: "eyn un tsvantsik", meaning: "vinte e um" },
  { number: "22", yiddish: "צװײ און צװאַנציק", translit: "tsvey un tsvantsik", meaning: "vinte e dois" },
  { number: "32", yiddish: "צװײ און דרײַסיק", translit: "tsvey un draysik", meaning: "trinta e dois" },
  { number: "45", yiddish: "פֿינף און פֿערציק", translit: "finf un fertsik", meaning: "quarenta e cinco" },
  { number: "101", yiddish: "הונדערט און איינס", translit: "hundert un eyns", meaning: "cento e um" },
  { number: "2026", yiddish: "צװײ טױזנט זעקס און צװאַנציק", translit: "tsvey toyznt zeks un tsvantsik", meaning: "dois mil e vinte e seis" },
];

const numbersOrdinals = [
  { number: "1º", yiddish: "ערשטער", translit: "ershter", meaning: "primeiro" },
  { number: "2º", yiddish: "צװײטער", translit: "tsveyter", meaning: "segundo" },
  { number: "3º", yiddish: "דריטער", translit: "driter", meaning: "terceiro" },
  { number: "4º", yiddish: "פֿערטער", translit: "ferter", meaning: "quarto" },
  { number: "5º", yiddish: "פֿינפֿטער", translit: "finfter", meaning: "quinto" },
  { number: "6º", yiddish: "זעקסטער", translit: "zekster", meaning: "sexto" },
  { number: "7º", yiddish: "זיבעטער", translit: "zibeter", meaning: "sétimo" },
  { number: "8º", yiddish: "אַכטער", translit: "akhter", meaning: "oitavo" },
  { number: "9º", yiddish: "נײַנטער", translit: "naynter", meaning: "nono" },
  { number: "10º", yiddish: "צענטער", translit: "tsenter", meaning: "décimo" },
  { number: "20º", yiddish: "צװאַנציקסטער", translit: "tsvantsikster", meaning: "vigésimo" },
];

const numbersGematria = [
  { number: "1", yiddish: "א", translit: "alef", meaning: "1" },
  { number: "2", yiddish: "ב", translit: "beys", meaning: "2" },
  { number: "3", yiddish: "ג", translit: "giml", meaning: "3" },
  { number: "4", yiddish: "ד", translit: "daled", meaning: "4" },
  { number: "5", yiddish: "ה", translit: "hey", meaning: "5" },
  { number: "6", yiddish: "ו", translit: "vov", meaning: "6" },
  { number: "7", yiddish: "ז", translit: "zayen", meaning: "7" },
  { number: "8", yiddish: "ח", translit: "khes", meaning: "8" },
  { number: "9", yiddish: "ט", translit: "tes", meaning: "9" },
  { number: "10", yiddish: "י", translit: "yud", meaning: "10" },
  { number: "15", yiddish: "ט״ו", translit: "tet-vov", meaning: "15" },
  { number: "16", yiddish: "ט״ז", translit: "tet-zayen", meaning: "16" },
  { number: "18", yiddish: "ח״י", translit: "khes-yud", meaning: "18 (khay / vida)" },
  { number: "20", yiddish: "כ", translit: "kof", meaning: "20" },
];

const numbersPhrases = [
  {
    yiddish: "איך האָב צװײ ביכער.",
    translit: "Ikh hob tsvey bikher.",
    portuguese: "Eu tenho dois livros.",
  },
  {
    yiddish: "דאָס איז איין בוך.",
    translit: "Dos iz eyn bukh.",
    portuguese: "Isto é um livro.",
  },
  {
    yiddish: "זי איז דרײַסיק יאָר אַלט.",
    translit: "Zi iz draysik yor alt.",
    portuguese: "Ela tem trinta anos.",
  },
  {
    yiddish: "װיפֿל קינדער האָסטו?",
    translit: "Vifl kinder hostu?",
    portuguese: "Quantas crianças você tem?",
  },
  {
    yiddish: "מיר זײַנען פֿינף.",
    translit: "Mir zaynen finf.",
    portuguese: "Nós somos cinco.",
  },
  {
    yiddish: "דאָס איז דער ערשטער טאָג.",
    translit: "Dos iz der ershter tog.",
    portuguese: "Este é o primeiro dia.",
  },
  {
    yiddish: "דער צװײטער בריװ איז דאָ.",
    translit: "Der tsveyter briv iz do.",
    portuguese: "A segunda carta está aqui.",
  },
  {
    yiddish: "עס קאָסט צען דאָלאַר.",
    translit: "Es kost tsen dolar.",
    portuguese: "Custa dez dólares.",
  },
];

const numbersQuiz = [
  {
    prompt: "Como se diz 3 em Yiddish (transliteração)?",
    options: ["dray", "tsvey", "fir", "finf"],
    answer: "dray",
  },
  {
    prompt: "O que significa zibn?",
    yiddish: "זיבן",
    options: ["seis", "sete", "oito", "cinco"],
    answer: "sete",
  },
  {
    prompt: "Qual é a forma de “um” para contar sozinho?",
    options: ["eyns", "eyn", "ershter", "nul"],
    answer: "eyns",
  },
  {
    prompt: "Complete: Dos iz ___ bukh. (Isto é um livro.)",
    options: ["eyn", "eyns", "tsvey", "ershter"],
    answer: "eyn",
  },
  {
    prompt: "Como se diz 12 em Yiddish?",
    options: ["tsvelf", "tsvey", "tsvantsik", "draytsn"],
    answer: "tsvelf",
  },
  {
    prompt: "O que significa tsvantsik?",
    yiddish: "צװאַנציק",
    options: ["doze", "vinte", "trinta", "dez"],
    answer: "vinte",
  },
  {
    prompt: "Como se forma 21 em Yiddish?",
    options: ["eyn un tsvantsik", "tsvantsik un eyn", "eyns tsvantsik", "tsvey un tsvantsik"],
    answer: "eyn un tsvantsik",
  },
  {
    prompt: "O que significa draysik?",
    options: ["treze", "trinta", "três", "quarenta"],
    answer: "trinta",
  },
  {
    prompt: "Qual é o ordinal de “primeiro” (masculino)?",
    options: ["ershter", "eyns", "tsveyter", "driter"],
    answer: "ershter",
  },
  {
    prompt: "O que significa tsveyter?",
    yiddish: "צװײטער",
    options: ["dois", "segundo", "doze", "vinte"],
    answer: "segundo",
  },
  {
    prompt: "Como se pergunta “quantos / quantas”?",
    options: ["vifl", "vos", "vu", "ven"],
    answer: "vifl",
  },
  {
    prompt: "O que significa hundert?",
    options: ["mil", "cem", "dez", "zero"],
    answer: "cem",
  },
];

// ---- Negação e perguntas ----
const negationNishtRows = [
  {
    pattern: "Verbo simples",
    example: "איך רעד נישט.",
    translit: "Ikh red nisht.",
    meaning: "Eu não falo.",
  },
  {
    pattern: "Com infinitivo",
    example: "איך קען נישט שװימען.",
    translit: "Ikh ken nisht shvimen.",
    meaning: "Eu não sei / não posso nadar.",
  },
  {
    pattern: "No passado",
    example: "איך האָב נישט געלייענט.",
    translit: "Ikh hob nisht geleyent.",
    meaning: "Eu não li.",
  },
  {
    pattern: "Com pronome objeto",
    example: "איך זע אים נישט.",
    translit: "Ikh ze im nisht.",
    meaning: "Eu não o vejo.",
  },
  {
    pattern: "Nisht + advérbio",
    example: "איך שװים נישט גוט.",
    translit: "Ikh shvim nisht gut.",
    meaning: "Eu não nado bem.",
  },
];

const negationKeynRows = [
  {
    pattern: "Afirmativa",
    example: "איך האָב אַ בוך.",
    translit: "Ikh hob a bukh.",
    meaning: "Eu tenho um livro.",
  },
  {
    pattern: "Negativa com keyn",
    example: "איך האָב נישט קיין בוך.",
    translit: "Ikh hob nisht keyn bukh.",
    meaning: "Eu não tenho livro.",
  },
  {
    pattern: "Plural indefinido",
    example: "איך האָב נישט קיין ביכער.",
    translit: "Ikh hob nisht keyn bikher.",
    meaning: "Eu não tenho livros.",
  },
  {
    pattern: "Nome de massa",
    example: "זי טרינקט נישט קיין װאַסער.",
    translit: "Zi trinkt nisht keyn vaser.",
    meaning: "Ela não bebe água.",
  },
  {
    pattern: "Artigo definido",
    example: "איך האָב נישט דאָס בוך.",
    translit: "Ikh hob nisht dos bukh.",
    meaning: "Eu não tenho o livro.",
  },
];

const negationDoubleRows = [
  {
    pattern: "Ninguém",
    example: "קיינער איז דאָרטן נישט געװען.",
    translit: "Keyner iz dortn nisht geven.",
    meaning: "Ninguém esteve lá.",
  },
  {
    pattern: "Nada",
    example: "איך האָב גאָרנישט נישט געזען.",
    translit: "Ikh hob gornisht nisht gezen.",
    meaning: "Eu não vi nada.",
  },
  {
    pattern: "Nunca",
    example: "ער קומט קיינמאָל נישט.",
    translit: "Er kumt keynmol nisht.",
    meaning: "Ele nunca vem.",
  },
  {
    pattern: "Ninguém (objeto)",
    example: "איך האָב קיינעם נישט געזען.",
    translit: "Ikh hob keynem nisht gezen.",
    meaning: "Eu não vi ninguém.",
  },
];

const negationYesNoRows = [
  {
    pattern: "Afirmativa",
    example: "דו רעדסט ייִדיש.",
    translit: "Du redst yidish.",
    meaning: "Você fala Yiddish.",
  },
  {
    pattern: "Pergunta com inversão",
    example: "רעדסטו ייִדיש?",
    translit: "Redstu yidish?",
    meaning: "Você fala Yiddish?",
  },
  {
    pattern: "Com a partícula tsi",
    example: "צי רעדסטו ייִדיש?",
    translit: "Tsi redstu yidish?",
    meaning: "Você fala Yiddish?",
  },
  {
    pattern: "Com hobn",
    example: "האָסטו אַ בוך?",
    translit: "Hostu a bukh?",
    meaning: "Você tem um livro?",
  },
  {
    pattern: "Com zayn",
    example: "ביסטו אַ סטודענט?",
    translit: "Bistu a student?",
    meaning: "Você é estudante?",
  },
];

const questionWords = [
  { yiddish: "װאָס", translit: "vos", meaning: "o que / o quê", note: "Coisa ou ação" },
  { yiddish: "װער", translit: "ver", meaning: "quem", note: "Sujeito" },
  { yiddish: "װעמען", translit: "vemen", meaning: "quem", note: "Objeto (acusativo / dativo)" },
  { yiddish: "װעמענס", translit: "vemens", meaning: "de quem", note: "Posse" },
  { yiddish: "װוּ", translit: "vu", meaning: "onde", note: "Lugar" },
  { yiddish: "װוּהין", translit: "vuhin", meaning: "para onde", note: "Direção" },
  { yiddish: "פֿון װאַנען", translit: "fun vanen", meaning: "de onde", note: "Origem" },
  { yiddish: "װען", translit: "ven", meaning: "quando", note: "Tempo" },
  { yiddish: "װי", translit: "vi", meaning: "como", note: "Modo" },
  { yiddish: "װי אַזױ", translit: "vi azoy", meaning: "como", note: "Modo, forma mais explícita" },
  { yiddish: "פֿאַר װאָס", translit: "far vos", meaning: "por que", note: "Causa" },
  { yiddish: "װיפֿל", translit: "vifl", meaning: "quanto / quantos", note: "Quantidade" },
  { yiddish: "װעלכער", translit: "velkher", meaning: "qual", note: "Masculino; װעלכע velkhe no feminino" },
  { yiddish: "צי", translit: "tsi", meaning: "partícula de pergunta", note: "Sim ou não; opcional" },
];

const negationPhrases = [
  {
    yiddish: "איך פֿאַרשטײ נישט.",
    translit: "Ikh farshtey nisht.",
    portuguese: "Eu não entendo.",
  },
  {
    yiddish: "זי װיל נישט גײן.",
    translit: "Zi vil nisht geyn.",
    portuguese: "Ela não quer ir.",
  },
  {
    yiddish: "מיר האָבן נישט קיין צײַט.",
    translit: "Mir hobn nisht keyn tsayt.",
    portuguese: "Nós não temos tempo.",
  },
  {
    yiddish: "װאָס מאַכסטו?",
    translit: "Vos makhstu?",
    portuguese: "Como vai? (literalmente: o que você faz?)",
  },
  {
    yiddish: "װוּ װױנסטו?",
    translit: "Vu voynstu?",
    portuguese: "Onde você mora?",
  },
  {
    yiddish: "װען קומסטו?",
    translit: "Ven kumstu?",
    portuguese: "Quando você vem?",
  },
  {
    yiddish: "פֿאַר װאָס לערנסטו ייִדיש?",
    translit: "Far vos lernstu yidish?",
    portuguese: "Por que você estuda Yiddish?",
  },
  {
    yiddish: "װער איז דאָס?",
    translit: "Ver iz dos?",
    portuguese: "Quem é este / esta?",
  },
  {
    yiddish: "װעמען זוכסטו?",
    translit: "Vemen zukhstu?",
    portuguese: "Quem você procura?",
  },
  {
    yiddish: "איך װײס נישט, װוּ ער װױנט.",
    translit: "Ikh veys nisht, vu er voynt.",
    portuguese: "Eu não sei onde ele mora.",
  },
];

const negationQuiz = [
  {
    prompt: "Qual é a forma padrão de “não” na ortografia YIVO?",
    options: ["nisht", "nit", "keyn", "neyn"],
    answer: "nisht",
  },
  {
    prompt: "Onde fica o verbo conjugado numa oração declarativa em Yiddish?",
    options: ["Na segunda posição", "Sempre no fim", "Sempre no início", "Depois do nisht"],
    answer: "Na segunda posição",
  },
  {
    prompt: "Complete: Ikh ken ___ shvimen. (Eu não sei nadar.)",
    options: ["nisht", "keyn", "tsi", "vos"],
    answer: "nisht",
  },
  {
    prompt: "Na negativa, o artigo indefinido אַ / אַן é substituído por:",
    options: ["keyn", "der", "nisht", "a"],
    answer: "keyn",
  },
  {
    prompt: "Qual frase está correta?",
    options: [
      "Ikh hob nisht keyn bukh.",
      "Ikh hob nisht a bukh.",
      "Ikh hob keyn nisht bukh.",
      "Ikh nisht hob a bukh.",
    ],
    answer: "Ikh hob nisht keyn bukh.",
  },
  {
    prompt: "Com artigo definido, a negativa de “eu tenho o livro” é:",
    options: [
      "Ikh hob nisht dos bukh.",
      "Ikh hob nisht keyn dos bukh.",
      "Ikh hob keyn dos bukh nisht a.",
      "Ikh nisht hob dos bukh.",
    ],
    answer: "Ikh hob nisht dos bukh.",
  },
  {
    prompt: "A negação dupla em Yiddish é:",
    options: [
      "A forma gramatical correta",
      "Um erro a evitar",
      "Usada só no plural",
      "Usada só nas perguntas",
    ],
    answer: "A forma gramatical correta",
  },
  {
    prompt: "Como se forma a pergunta de sim ou não?",
    options: [
      "Verbo conjugado + sujeito",
      "Sujeito + verbo, sem mudança",
      "Nisht no início",
      "Keyn no início",
    ],
    answer: "Verbo conjugado + sujeito",
  },
  {
    prompt: "O que significa vu?",
    yiddish: "װוּ",
    options: ["onde", "quando", "quem", "o que"],
    answer: "onde",
  },
  {
    prompt: "O que significa far vos?",
    options: ["por que", "para onde", "de quem", "quanto"],
    answer: "por que",
  },
  {
    prompt: "Qual é a ordem da pergunta direta Vos tut er?",
    options: [
      "Palavra interrogativa + verbo + sujeito",
      "Sujeito + verbo + palavra interrogativa",
      "Verbo + palavra interrogativa + sujeito",
      "Sujeito + palavra interrogativa + verbo",
    ],
    answer: "Palavra interrogativa + verbo + sujeito",
  },
  {
    prompt: "Na pergunta indireta “eu não sei onde ele mora”, a ordem depois de vu é:",
    options: ["er voynt", "voynt er", "nisht er", "tsi voynt"],
    answer: "er voynt",
  },
];
