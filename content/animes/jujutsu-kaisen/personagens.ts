import type { Character } from "@/content/tipos";

const imageBase = "/characters/jujutsu-kaisen";

export const characters: Character[] = [
  {
    slug: "yuji-itadori",
    name: "Yuji Itadori",
    aliases: ["Yuji", "Itadori"],
    role: "Protagonista e receptaculo de Sukuna",
    spoilerLevel: 0,
    avatarGradient: "from-[#ff9259] to-[#f44336]",
    imageSrc: `${imageBase}/yuji-itadori.jpg`,
    tagline:
      "O garoto que queria salvar pessoas e acabou virando o ponto de colisao entre maldicoes, culpa e humanidade.",
    story: [
      {
        level: 0,
        text:
          "Yuji entra no mundo jujutsu por impulso e coracao. Ele ve gente em perigo, age primeiro e so depois entende o tamanho do monstro em que se meteu."
      },
      {
        level: 1,
        text:
          "Ao engolir o dedo de Sukuna, ele vira mais do que um aluno novo: vira um recipiente vivo para a pior ameaca da historia recente."
      },
      {
        level: 2,
        text:
          "Depois de Shibuya, a visao heroica dele quebra. Yuji passa a lutar tambem contra o peso de seguir vivo enquanto tanta gente cai ao redor."
      }
    ],
    personality:
      "Empatico, explosivo e absurdamente sincero. O que faz o Yuji funcionar e justamente essa mistura de bondade real com teimosia de tanque.",
    powers: [
      "Manipulacao de energia amaldicoada",
      "Black Flash",
      "Resistencia fisica absurda",
      "Compatibilidade como receptaculo"
    ],
    dossier: {
      birthplace: "Sendai, no Japao. Antes de entrar no mundo jujutsu, Yuji vivia uma rotina escolar comum ao lado do avo.",
      affiliation: "Escola Tecnica Superior de Magia de Toquio, com o time central formado por Megumi, Nobara e Gojo.",
      family: ["Wasuke Itadori (avo)", "Ligacao biologica distorcida com Choso via Kenjaku"],
      currentStatus: "Peca central da guerra contra Sukuna e contra o colapso do mundo jujutsu.",
      notes: [
        "Yuji comeca o anime como um estudante absurdamente atletico que prefere usar a forca para ajudar os outros, nao para se exibir.",
        "A frase final do avo dele vira base emocional da jornada: morrer cercado por pessoas e ajudar os outros sempre que puder.",
        "Ele conhece Megumi quando uma maldicao ligada aos dedos de Sukuna coloca seus colegas em risco. E nesse choque que o mundo comum dele acaba.",
        "Depois de engolir o dedo para salvar gente, Yuji vira receptaculo de Sukuna e passa a ser ao mesmo tempo aluno, arma e risco ambulante para o proprio sistema.",
        "A amizade com Megumi e Nobara da a ele uma familia improvisada dentro da escola. Gojo vira o mentor que aposta nele quando quase todo mundo preferia executar o garoto.",
        "Nanami, Todo, Choso, Yuta e Hakari ampliam o arco do Yuji em fases diferentes: mentor, parceiro de guerra, irmao improvavel, aliado de elite e reforco da nova geracao.",
        "Os interesses do Yuji sempre giram em torno de proteger, impedir mais mortes e encontrar um sentido moral para continuar vivendo mesmo sendo o recipiente de Sukuna.",
        "Os conflitos centrais dele sao culpa, perda de controle, luto e a pergunta constante sobre quanto de si mesmo ainda existe enquanto Sukuna usa seu corpo como territorio de guerra.",
        "Depois de Shibuya, Yuji deixa de ser so o garoto bondoso do inicio e vira alguem que luta com culpa, responsabilidade e um senso muito mais duro de sacrificio."
      ]
    },
    relationSlugs: [
      "yuji-sukuna",
      "yuji-megumi",
      "yuji-nobara",
      "yuji-gojo",
      "yuji-yuta",
      "yuji-todo",
      "yuji-nanami",
      "yuji-choso",
      "yuji-mahito",
      "yuji-hakari"
    ]
  },
  {
    slug: "yuta-okkotsu",
    name: "Yuta Okkotsu",
    aliases: ["Yuta", "Okkotsu"],
    role: "Feiticeiro especial",
    spoilerLevel: 1,
    avatarGradient: "from-[#b4f1ff] to-[#3b82f6]",
    imageSrc: `${imageBase}/yuta-okkotsu.jpg`,
    tagline:
      "O cara quieto que parece suave ate voce lembrar que ele esta entre os monstros bons mais perigosos da obra.",
    story: [
      {
        level: 1,
        text:
          "Yuta entra na historia carregando um trauma absurdo: a morte de Rika, sua amiga de infancia, se transforma numa maldicao poderosa que gruda nele e faz sua vida parecer uma condenacao ambulante."
      },
      {
        level: 1,
        text:
          "Em Jujutsu Kaisen 0, Yuta comeca isolado, assustado e com medo do proprio poder. A partir do convivio com Maki, Inumaki, Panda e Gojo, ele deixa de ser so uma vitima da maldicao e comeca a se construir como feiticeiro."
      },
      {
        level: 2,
        text:
          "A virada do Yuta acontece quando ele entende que Rika nao era apenas um peso externo: a ligacao entre os dois tambem revelava o proprio potencial absurdo dele. A partir dai, Yuta vira alguem capaz de lutar no nivel mais alto da obra."
      },
      {
        level: 2,
        text:
          "Quando ele retorna ao tabuleiro principal, ja nao e so o garoto traumatizado do passado. Ele volta como uma das cartas mais fortes da nova geracao, respeitado por Gojo e temido por muita gente do proprio sistema."
      },
      {
        level: 2,
        text:
          "A relacao com Yuji comeca tensa por causa da execucao determinada pelos superiores, mas vira alianca pesada. Quando Yuta escolhe confiar em alguem, ele nao entra pela metade: ele entra para carregar a guerra junto."
      }
    ],
    personality:
      "Gentil, introspectivo e muito mais perigoso do que a postura sugere. Ele parece contido, mas quando precisa agir, age sem tremer.",
    powers: ["Energia amaldicoada massiva", "Copia de tecnicas", "Ligacao com Rika"],
    dossier: {
      birthplace: "Japao. Yuta cresce como um garoto comum ate a morte de Rika transformar sua vida em um caso extremo dentro do mundo jujutsu.",
      affiliation: "Escola Tecnica Superior de Magia de Toquio, ligado diretamente a Gojo e ao grupo do 2º ano com Maki, Inumaki e Panda.",
      family: ["Descendencia ligada a linhagens importantes do universo jujutsu", "Rika Orimoto como vinculo emocional central da sua historia"],
      currentStatus: "Feiticeiro especial e uma das pecas mais confiaveis da nova geracao na guerra atual.",
      notes: [
        "Yuta e apresentado primeiro como protagonista de Jujutsu Kaisen 0, o que faz dele uma figura importantissima para entender a expansao do mundo antes do foco total em Yuji.",
        "A relacao dele com Rika define o inicio da sua trajetoria: o que parecia so uma maldicao monstruosa tambem era a prova da profundidade do trauma e do poder dele.",
        "Gojo enxerga Yuta como uma das grandes apostas do futuro, no mesmo grupo de nomes capazes de mudar a estrutura do mundo jujutsu.",
        "Maki, Inumaki e Panda sao a primeira base afetiva real que permite a Yuta existir como pessoa, e nao apenas como caso perigoso a ser monitorado.",
        "Os interesses do Yuta passam por proteger seus amigos, honrar a memoria de Rika e cumprir o papel de suporte pesado quando o mundo jujutsu desaba.",
        "Os conflitos dele giram em torno de culpa, medo de ferir os outros, expectativa absurda em cima do seu talento e a necessidade de continuar humano mesmo operando num nivel quase monstruoso.",
        "No combate, Yuta mistura energia absurda, leitura rapida de situacao e uma pressao que faz ele parecer muito mais opressor do que sua personalidade deixa imaginar.",
        "Mesmo quando ganha peso de lenda, Yuta continua escrito como alguem humano, inseguro em pontos especificos e extremamente leal a quem ele considera importante."
      ]
    },
    relationSlugs: ["yuji-yuta", "gojo-yuta", "yuta-maki", "yuta-inumaki", "yuta-panda"]
  },
  {
    slug: "satoru-gojo",
    name: "Satoru Gojo",
    aliases: ["Gojo", "Satoru"],
    role: "Professor e pilar do sistema",
    spoilerLevel: 0,
    avatarGradient: "from-[#87e3ff] to-[#3b82f6]",
    imageSrc: `${imageBase}/satoru-gojo.jpg`,
    tagline:
      "Parece brincadeira ambulante, mas a existencia dele obriga o mundo inteiro a jogar em volta da sua sombra.",
    story: [
      {
        level: 0,
        text:
          "Gojo apresenta o mundo jujutsu pelo angulo mais desequilibrado possivel: o de um professor que zomba do sistema porque sabe que e forte demais para ele."
      },
      {
        level: 1,
        text:
          "Ele protege Yuji, Megumi, Nobara e os outros porque quer quebrar a velha ordem por dentro. O problema e que todo mundo tambem se acostumou a depender dele."
      },
      {
        level: 3,
        text:
          "Quando Gojo cai, a serie escancara o vazio que ele deixava ocupado sozinho. Nao era so o mais forte; era a trava que impedia o caos total."
      }
    ],
    personality:
      "Brincalhao, teatral e brilhante. Por baixo do deboche, Gojo entende melhor que quase todo mundo o apodrecimento do proprio mundo.",
    powers: ["Ilimitado", "Seis Olhos", "Vazio Roxo", "Expansao de Dominio"],
    dossier: {
      birthplace: "Nascido no clã Gojo, uma das linhagens mais importantes do mundo jujutsu.",
      affiliation: "Professor da Escola Tecnica Superior de Magia de Toquio e principal pilar militar da nova geracao.",
      family: ["Clã Gojo", "Laço fraturado com Suguru Geto como amizade central do passado"],
      currentStatus: "Figura ausente mas decisiva, cuja queda reorganiza o peso da guerra.",
      notes: [
        "Gojo e a imagem do poder absoluto, mas a historia dele nunca foi so sobre ser invencivel. Foi sobre perceber que um sistema inteiro se acomodou em cima da existencia dele.",
        "A amizade com Geto define o lado mais tragico do personagem. E dali que nasce parte da sua raiva contra a estrutura antiga do mundo jujutsu.",
        "Como mentor, Gojo investe em Yuji, Megumi, Nobara e Yuta porque enxerga neles a chance de quebrar a estagnação das elites jujutsu.",
        "Os interesses do Gojo giram em torno de reformar a ordem jujutsu, proteger os alunos e derrubar a dependencia do sistema em figuras autoritarias e arcaicas.",
        "Os conflitos dele sao paradoxais: ele e forte demais para ser parado com facilidade, mas isso o isola, o torna alvo de planos especificos e impede que seja apenas humano.",
        "Mesmo quando sorri e debocha, Gojo opera o tempo todo sob pressao politica, luto antigo e a consciencia de que todo erro dele custa caro demais."
      ]
    },
    relationSlugs: [
      "yuji-gojo",
      "megumi-gojo",
      "gojo-geto",
      "gojo-yuta",
      "gojo-toji",
      "gojo-sukuna"
    ],
    fate: {
      spoilerLevel: 3,
      statusLabel: "Morto",
      how:
        "Gojo cai na luta decisiva contra Sukuna, depois que o rei das maldicoes encontra uma forma de atravessar seu Ilimitado com um corte adaptado.",
      episodeOrArc: "Arco do Jogo do Abate / confronto final contra Sukuna",
      killer: "Ryomen Sukuna",
      importance:
        "A morte dele muda a sensacao da obra inteira. E a prova brutal de que ate o pilar maximo pode ruir, deixando os alunos com a responsabilidade final."
    }
  },
  {
    slug: "ryomen-sukuna",
    name: "Ryomen Sukuna",
    aliases: ["Sukuna", "Ryomen"],
    role: "Rei das maldicoes",
    spoilerLevel: 0,
    avatarGradient: "from-[#7f1d1d] to-[#111827]",
    imageSrc: `${imageBase}/ryomen-sukuna.jpg`,
    tagline:
      "Nao e so o monstro dentro do heroi. E a lembranca de que poder absoluto nao negocia com empatia nenhuma.",
    story: [
      {
        level: 0,
        text:
          "Sukuna surge como parasita, tirano e prazer puro na destruicao. Cada aparicao dele lembra que Yuji nunca tem paz completa dentro do proprio corpo."
      },
      {
        level: 2,
        text:
          "Conforme a serie avanca, ele deixa de ser so uma ameaca interna e vira estrategista ativo, olhando para Megumi, para os pactos e para o colapso do mundo jujutsu."
      },
      {
        level: 3,
        text:
          "No fim do jogo, Sukuna vira a regua maxima do terror. Ele mata simbolos, quebra segurancas e faz cada vitoria custar caro demais."
      }
    ],
    personality:
      "Sardonico, cruel e absolutamente convencido da propria superioridade.",
    powers: ["Cortes amaldicoados", "Santuario Malevolente", "Tecnicas roubadas por posse"],
    dossier: {
      birthplace: "Figura lendaria do periodo antigo do jujutsu, tratada como calamidade viva transformada em lenda e fragmentos.",
      affiliation: "Nao pertence a ninguem. Sukuna opera em nome do proprio prazer, poder e curiosidade destrutiva.",
      family: ["Nenhum vinculo afetivo relevante", "Ligacao forcada com Yuji como receptaculo"],
      currentStatus: "Ameaca maxima do tabuleiro.",
      notes: [
        "Sukuna representa a ideia de soberania absoluta pela violencia. Ele nao precisa de justificativa moral, politica ou emocional para agir.",
        "O interesse dele esta em dominio, possibilidade de combate e oportunidade de exercer poder sobre os outros sem qualquer empatia.",
        "Yuji e o primeiro grande conflito porque resiste a ser apagado dentro do proprio corpo. Megumi se torna obsessao estrategica quando Sukuna percebe o valor das Dez Sombras.",
        "Sukuna nao funciona como vilao comum. Ele nao quer convencer, nao quer reformar o mundo e nem provar ponto ideologico. Ele quer impor vontade.",
        "A relacao dele com Mahito e outros antagonistas deixa claro que mesmo entre monstros Sukuna continua acima como parametro de medo."
      ]
    },
    relationSlugs: [
      "yuji-sukuna",
      "megumi-sukuna",
      "gojo-sukuna",
      "sukuna-mahito",
      "sukuna-uraume",
      "sukuna-kenjaku"
    ]
  },
  {
    slug: "kenjaku",
    name: "Kenjaku",
    aliases: ["Kenjaku", "Pseudo-Geto"],
    role: "Arquiteto do caos e manipulador central",
    spoilerLevel: 2,
    avatarGradient: "from-[#6d28d9] to-[#111827]",
    imageSrc: `${imageBase}/kenjaku.webp`,
    tagline:
      "Kenjaku nao entra na historia para causar bagunca aleatoria. Ele entra para mover eras inteiras como se o mundo fosse experimento dele.",
    story: [
      {
        level: 2,
        text:
          "Kenjaku e uma das presencas mais perigosas de Jujutsu porque seu terror nao vem so de forca. Vem de paciencia, de planejamento e da capacidade de atravessar seculos tratando gente como materia-prima."
      },
      {
        level: 2,
        text:
          "A tecnica dele permite trocar de corpo, e isso transforma sua existencia em algo muito mais perturbador do que um vilao comum. Quando ele assume o corpo de Geto, a serie mistura luto, profanacao e estrategia num unico golpe."
      },
      {
        level: 3,
        text:
          "A historia do Yuji, a tragedia das Pinturas da Morte, a presenca de Choso e a escalada do Jogo do Abate se conectam ao rastro de Kenjaku. Ele nao esta na borda da historia; ele esta mexendo nos alicerces dela."
      },
      {
        level: 3,
        text:
          "A relacao dele com Sukuna nunca e de devocao pura. Kenjaku e utilitario. Ele entende o valor de uma calamidade e sabe como posiciona-la dentro do plano maior, mas a mente dele esta sempre a servico do proprio experimento."
      }
    ],
    personality:
      "Frio, curioso e assustadoramente calmo. Kenjaku fala como pesquisador, mas age como alguem que perdeu qualquer limite moral ha muito tempo.",
    powers: [
      "Transferencia de cerebro",
      "Tecnicas herdadas dos corpos ocupados",
      "Manipulacao estrategica de maldicoes",
      "Planejamento secular"
    ],
    dossier: {
      birthplace: "Origem exata envolta em seculos de obscuridade, mas sempre ligada ao passado profundo do mundo jujutsu e a experimentos proibidos.",
      affiliation: "Opera por conta propria, usando corpos, faccoes e maldicoes como ferramentas para um plano de escala historica.",
      family: [
        "Ligacao biologica distorcida com Yuji Itadori",
        "Responsavel pela origem macabra das Pinturas da Morte e do vinculo de Choso com Yuji",
        "Uso do corpo de Suguru Geto como instrumento"
      ],
      currentStatus: "Uma das mentes mais perigosas da obra, responsavel por empurrar o colapso do mundo jujutsu.",
      notes: [
        "Kenjaku e o tipo de antagonista que apavora porque pensa grande demais. Ele nao quer apenas vencer batalha. Ele quer reorganizar a propria natureza do mundo.",
        "O interesse dele esta em evolucao forcada, fusao, experimento e ruptura das barreiras entre humano, feiticeiro e maldicao.",
        "O maior conflito que ele gera nao e so fisico. E existencial. Quando a serie revela o quanto ele esta ligado ao nascimento do Yuji e ao sofrimento de Choso, a historia inteira fica mais doente.",
        "A utilizacao do corpo de Geto e uma violencia narrativa enorme. Nao e apenas disfarce: e uma forma de transformar a memoria de um personagem tragico em arma de manipulação.",
        "Kenjaku conversa com Yuki, Choso, Gojo, Yuji e Sukuna de maneiras diferentes, mas em todas existe a mesma base: ele usa pessoas como etapas de um processo, nunca como fins em si.",
        "Mesmo quando parece cooperar com alguem, como no caso de Sukuna, a relacao dele e pragmaticamente inclinada para o proprio plano. Lealdade nunca foi a linguagem dele.",
        "Ele funciona como espelho feio do cientista sem etica, do estrategista sem empatia e do visionario que aceita destruir tudo para provar uma ideia."
      ]
    },
    relationSlugs: [
      "kenjaku-geto",
      "kenjaku-yuji",
      "kenjaku-choso",
      "kenjaku-yuki",
      "kenjaku-uraume",
      "sukuna-kenjaku"
    ]
  },
  {
    slug: "uraume",
    name: "Uraume",
    aliases: ["Uraume"],
    role: "Serva ancestral de Sukuna",
    spoilerLevel: 2,
    avatarGradient: "from-[#dbeafe] to-[#1d4ed8]",
    imageSrc: `${imageBase}/uraume.jpg`,
    tagline:
      "Uraume entra fria, elegante e letal. Toda cena dela passa a sensacao de alguem que ja escolheu de vez a quem pertence.",
    story: [
      {
        level: 2,
        text:
          "Uraume aparece como uma figura de apoio ao lado antagonista, mas rapidamente fica claro que nao se trata de ajudante qualquer. Existe devoção, historia antiga e uma fidelidade que atravessa eras quando o assunto e Sukuna."
      },
      {
        level: 2,
        text:
          "Enquanto outros personagens se aproximam de Sukuna por medo, estrategia ou conveniencia, Uraume parece movida por uma lealdade muito mais pura e muito mais inquietante. A presenca dela reforca a ideia de que o reinado de Sukuna nao e uma lenda vazia; ele deixou gente marcada de verdade."
      },
      {
        level: 3,
        text:
          "Ao mesmo tempo, Uraume nao vive isolada da logica de guerra atual. Sua parceria com Kenjaku revela uma camada pratica: ela coopera com o plano porque isso favorece o retorno pleno de Sukuna. A fidelidade maior e pessoal, mas a atuacao no presente passa por conveniencia estrategica."
      }
    ],
    personality:
      "Fria, disciplinada e extremamente devota. Uraume quase nunca desperdiça gesto, palavra ou intencao.",
    powers: [
      "Tecnicas de gelo",
      "Controle de area",
      "Suporte tatico de alto nivel",
      "Frieza absoluta em combate"
    ],
    dossier: {
      birthplace: "Ligada ao passado antigo do mundo jujutsu e ao periodo em que Sukuna existia como presenca soberana.",
      affiliation: "Aliada direta de Sukuna e cooperadora importante dos movimentos antagonistas que empurram a guerra atual.",
      family: [
        "Nao ha familia enfatizada em tela",
        "Sukuna e o eixo absoluto da sua lealdade",
        "Cooperacao calculada com Kenjaku"
      ],
      currentStatus: "Peca fiel do lado de Sukuna e antagonista perigosa no tabuleiro atual.",
      notes: [
        "Uraume e importante porque personifica devocao sem romantizacao. Nao e amizade leve, nao e admiracao distante. E fidelidade severa a uma figura monstruosa.",
        "O interesse principal dela e a restauracao e protecao da vontade de Sukuna. Todo o resto parece secundario.",
        "O conflito do personagem nao esta em duvida moral aberta, mas na tensao entre lealdade ancestral e o pragmatismo necessario para agir no caos moderno.",
        "A relacao com Kenjaku e especialmente interessante porque mostra os dois lados da alianca antagonista: de um lado, a servidao fiel; do outro, a colaboracao por utilidade.",
        "Em cena, Uraume ajuda a vender a ideia de que Sukuna nao e apenas um monstro solto. Ele e centro de gravidade de uma historia muito maior, com ecos antigos e seguidores reais."
      ]
    },
    relationSlugs: ["sukuna-uraume", "kenjaku-uraume", "uraume-hakari"]
  },
  {
    slug: "megumi-fushiguro",
    name: "Megumi Fushiguro",
    aliases: ["Megumi", "Fushiguro"],
    role: "Feiticeiro estrategista",
    spoilerLevel: 0,
    avatarGradient: "from-[#1d4ed8] to-[#111827]",
    imageSrc: `${imageBase}/megumi-fushiguro.jpg`,
    tagline:
      "O cara quieto que parece frio, mas vive fazendo escolhas morais muito mais emocionais do que admite.",
    story: [
      {
        level: 0,
        text:
          "Megumi entra como aluno racional e fechado, mas logo fica claro que o senso de justica dele e seletivo porque vem de feridas antigas, nao de teoria."
      },
      {
        level: 1,
        text:
          "A amizade dele com Yuji funciona porque um puxa o outro para frente: Yuji lembra Megumi de salvar pessoas, e Megumi lembra Yuji de pensar no peso das escolhas."
      },
      {
        level: 3,
        text:
          "Quando Sukuna mira Megumi de verdade, ele deixa de ser so promessa e vira o coracao de uma das viradas mais crueis do manga."
      }
    ],
    personality:
      "Reservado, afiado e mais gentil do que parece. Ele ajuda sem fazer propaganda disso.",
    powers: ["Tecnica das Dez Sombras", "Invocacao de shikigamis", "Dominio incompleto"],
    dossier: {
      birthplace: "Japao. Cresce carregando as marcas da familia Fushiguro e da sombra do clã Zenin.",
      affiliation: "Escola Tecnica Superior de Magia de Toquio, aluno direto de Gojo e membro do trio inicial com Yuji e Nobara.",
      family: ["Toji Fushiguro (pai)", "Tsumiki Fushiguro (irma de criacao)", "Ligacao indireta com o clã Zenin"],
      currentStatus: "Peca central da trama e alvo de uma das maiores tensoes do manga.",
      notes: [
        "Megumi parece frio porque aprendeu cedo a proteger o que sente. O filtro emocional dele e forma de sobrevivencia, nao falta de afeto.",
        "O interesse do personagem esta em salvar quem ele considera digno, o que revela uma justica muito pessoal e nada neutra.",
        "Yuji, Nobara e Gojo funcionam como familia improvisada e forcam Megumi a abrir espacos que ele normalmente deixaria fechados.",
        "O conflito mais profundo do Megumi envolve expectativa, heranca familiar, sacrificio e o peso de ter um potencial que atrai ate monstros como Sukuna.",
        "As Dez Sombras fazem dele nao so um estrategista forte, mas alguem narrativamente central para o futuro do tabuleiro."
      ]
    },
    relationSlugs: [
      "yuji-megumi",
      "megumi-gojo",
      "megumi-sukuna",
      "megumi-toji",
      "megumi-mai",
      "megumi-maki"
    ]
  },
  {
    slug: "nobara-kugisaki",
    name: "Nobara Kugisaki",
    aliases: ["Nobara", "Kugisaki"],
    role: "Feiticeira ofensiva",
    spoilerLevel: 0,
    avatarGradient: "from-[#f472b6] to-[#7c3aed]",
    imageSrc: `${imageBase}/nobara-kugisaki.jpg`,
    tagline:
      "Nobara ocupa a cena sem pedir licenca. Quando ela aparece, a energia muda na hora.",
    story: [
      {
        level: 0,
        text:
          "Nobara chega equilibrando sarcasmo, vaidade e violencia de combate com uma naturalidade que faz ela parecer sempre maior que o quadro."
      },
      {
        level: 2,
        text:
          "A situacao dela em Shibuya vira uma das grandes feridas emocionais da obra porque desmonta a seguranca do trio inicial."
      }
    ],
    personality:
      "Confiante, afiada e divertida. Nobara nunca perde tempo tentando ser agradavel para caber na expectativa dos outros.",
    powers: ["Tecnica do boneco de palha", "Ressonancia", "Pregos amaldicoados"],
    dossier: {
      birthplace: "Interior do Japao. Nobara sai de uma realidade pequena e sufocante querendo viver com liberdade e estilo proprio.",
      affiliation: "Escola Tecnica Superior de Magia de Toquio, integrante do trio principal ao lado de Yuji e Megumi.",
      family: ["Sem foco familiar direto na trama", "Laços afetivos marcados por amizades da infancia e pela busca de autonomia"],
      currentStatus: "Figura crucial do trio inicial, marcada por um dos momentos mais traumaticos da serie.",
      notes: [
        "Nobara e importante porque entra no elenco recusando o papel de personagem feminina escrita para ser apagada ou puramente suporte.",
        "Os interesses dela passam por autonomia, dignidade, liberdade de se afirmar no proprio corpo e no proprio jeito de existir.",
        "A amizade com Yuji e Megumi funciona porque os tres se tratam com naturalidade, implicancia e afeto, sem forcar uma dinamica artificial.",
        "O conflito da Nobara e muito ligado a espaco, identidade e reconhecimento. Ela quer viver do seu jeito sem abrir mao da propria intensidade.",
        "Mesmo com menos tempo de tela que alguns nomes do elenco, ela deixa marca desproporcional porque sua energia reorganiza a dinamica da historia."
      ]
    },
    relationSlugs: ["yuji-nobara", "nobara-momo"],
    fate: {
      spoilerLevel: 2,
      statusLabel: "Estado incerto por boa parte da obra",
      how:
        "Nobara e atingida de forma devastadora por Mahito em Shibuya, deixando sua situacao em suspenso por um longo periodo dentro da narrativa.",
      episodeOrArc: "Arco do Incidente de Shibuya",
      killer: "Mahito",
      importance:
        "Esse momento quebra o trio central e funciona como um dos golpes emocionais mais fortes sobre o Yuji, que ja estava no limite."
    }
  },
  {
    slug: "kinji-hakari",
    name: "Kinji Hakari",
    aliases: ["Hakari", "Kinji"],
    role: "Veterano rebelde",
    spoilerLevel: 2,
    avatarGradient: "from-[#ff8f3f] to-[#7c2d12]",
    imageSrc: `${imageBase}/kinji-hakari.png`,
    tagline:
      "Hakari luta como se cada combate fosse uma aposta absurda que ele ja decidiu ganhar no carisma e na loucura.",
    story: [
      {
        level: 2,
        text:
          "Hakari representa a ala mais indomavel da escola. Quando entra no jogo, ele traz a sensacao de que a nova geracao nao vai pedir permissao para salvar o mundo."
      }
    ],
    personality:
      "Irreverente, calculista no caos e cheio de confianca. O tipo de cara que parece desorganizado ate voce perceber que ele leu a mesa toda.",
    powers: ["Expansao de Dominio baseada em jackpot", "Recuperacao extrema", "Pressao ofensiva"],
    dossier: {
      birthplace: "Japao. Surge como veterano fora da linha, mais ligado a instinto e autonomia do que a obediencia institucional.",
      affiliation: "Ligado a Toquio, mas operando muitas vezes na margem do sistema formal da escola.",
      family: ["Kirara Hoshi como parceria central", "Nova geracao rebelde da escola jujutsu"],
      currentStatus: "Reforco de altissimo impacto na linha de frente.",
      notes: [
        "Hakari existe para mostrar que a escola jujutsu nao produz so figuras comportadas; ela tambem gera talentos que recusam obediencia cega.",
        "Os interesses dele passam por liberdade, adrenalina, resultado e lealdade a quem ele considera do proprio lado.",
        "O conflito do Hakari nao e inseguranca interna como em outros personagens. O conflito dele e com a instituicao, com autoridade e com limites impostos de fora.",
        "Kirara e a principal ancora afetiva e operacional do personagem, formando com ele um nucleo de confianca muito forte.",
        "Em luta, Hakari transforma sorte, risco e ritmo em uma forma de combate que parece brincadeira ate ficar impossivel de parar."
      ]
    },
    relationSlugs: ["yuji-hakari", "hakari-kirara"]
  },
  {
    slug: "suguru-geto",
    name: "Suguru Geto",
    aliases: ["Geto", "Suguru"],
    role: "Ex-feiticeiro e antagonista ideologico",
    spoilerLevel: 2,
    avatarGradient: "from-[#14532d] to-[#0f172a]",
    imageSrc: `${imageBase}/suguru-geto.jpg`,
    tagline:
      "Mais do que inimigo, ele e a lembranca viva de que um ideal bonito pode apodrecer junto com a dor.",
    story: [
      {
        level: 2,
        text:
          "Geto representa a ruptura mais dolorosa do passado jujutsu. A amizade dele com Gojo vira tragedia porque os dois entendem o mundo de formas que deixaram de caber juntas."
      }
    ],
    personality:
      "Calmo, articulado e perigosamente convicto. Ele fala baixo e ainda assim pesa a cena inteira.",
    powers: ["Manipulacao de espiritos amaldicoados"],
    dossier: {
      birthplace: "Feiticeiro de alto nivel formado dentro do proprio sistema jujutsu.",
      affiliation: "No passado, aliado de Gojo. Depois, figura central de ruptura ideologica e antagonismo.",
      family: ["Nao ha nucleo familiar centralizado na trama", "Gojo e a ligacao mais importante do seu passado emocional"],
      currentStatus: "Figura morta, mas ainda central para a memoria e a tragedia da obra.",
      notes: [
        "Geto e um personagem construido em cima do desencanto. Ele nao nasce monstruoso; ele vai apodrecendo enquanto observa o custo humano do mundo jujutsu.",
        "A amizade com Gojo faz dele um dos personagens mais tristes da obra, porque os dois tinham poder e visao para mudar o mundo, mas quebraram em direcoes opostas.",
        "O interesse de Geto deixa de ser convivencia e passa a ser purificacao do mundo sob sua propria logica distorcida.",
        "O conflito dele mistura nojo, cansaço, elitismo e dor. E isso torna sua queda mais humana e mais feia ao mesmo tempo."
      ]
    },
    relationSlugs: ["gojo-geto"],
    fate: {
      spoilerLevel: 2,
      statusLabel: "Morto",
      how:
        "Depois dos eventos de Jujutsu Kaisen 0, Geto perde o confronto final e e executado por Gojo, que encerra pessoalmente a historia do antigo amigo.",
      episodeOrArc: "Jujutsu Kaisen 0",
      killer: "Satoru Gojo",
      importance:
        "A morte de Geto vira cicatriz permanente em Gojo e ainda abre espaco para que o proprio corpo seja usado depois como ferramenta de manipulação."
    }
  },
  {
    slug: "aoi-todo",
    name: "Aoi Todo",
    aliases: ["Todo", "Aoi"],
    role: "Aliado brutalmente carismatico",
    spoilerLevel: 1,
    avatarGradient: "from-[#ffb347] to-[#b45309]",
    imageSrc: `${imageBase}/aoi-todo.jpg`,
    tagline:
      "Todo e o caos util em forma humana. Entra gritando e sai deixando o Yuji mais forte.",
    story: [
      {
        level: 1,
        text:
          "A conexao dele com Yuji e uma das mais divertidas da obra. Todo pega o protagonista no meio do trauma e, no estilo mais torto possivel, ajuda a reconstruir sua confianca em combate."
      }
    ],
    personality:
      "Exagerado, leal e absurdamente intuitivo. Ele parece piada ate o combate comecar.",
    powers: ["Boogie Woogie", "Combate corpo a corpo excepcional"],
    dossier: {
      birthplace: "Aluno de Kyoto, construido como uma forca da natureza dentro do lado rival da historia escolar.",
      affiliation: "Escola de Kyoto, depois aliado decisivo de Yuji em momentos-chave.",
      family: ["Ligacao de admiracao com Yuki Tsukumo", "Irmandade escolhida com Yuji"],
      currentStatus: "Aliado marcante e uma das presencas mais carismaticas do elenco.",
      notes: [
        "Todo e escrito para parecer absurdo, mas sua funcao vai muito alem do alivio cômico. Ele reposiciona emocionalmente o Yuji em um dos momentos mais críticos da obra.",
        "O interesse dele esta em intensidade, combate, reconhecimento e na leitura quase instintiva de quem vale a pena respeitar.",
        "Yuji vira amigo e irmao ideologico porque Todo identifica nele uma autenticidade rara.",
        "O conflito do personagem esta menos em drama interno e mais em se provar no campo, reafirmar sua propria visao de forca e se impor como aliado decisivo."
      ]
    },
    relationSlugs: ["yuji-todo", "todo-mahito"]
  },
  {
    slug: "maki-zenin",
    name: "Maki Zenin",
    aliases: ["Maki", "Zenin"],
    role: "Feiticeira e ruptura do clã Zenin",
    spoilerLevel: 1,
    avatarGradient: "from-[#16a34a] to-[#14532d]",
    imageSrc: `${imageBase}/maki-zenin.jpg`,
    tagline:
      "Maki e a resposta furiosa de alguem que cansou de pedir espaco para um sistema que nasceu para humilhar ela.",
    story: [
      {
        level: 1,
        text:
          "Maki comeca subestimada pela propria familia e cresce ate virar uma das figuras mais intimidantes da nova geracao."
      },
      {
        level: 2,
        text:
          "A virada dela passa por perda, ruptura e uma reconstrucao brutal da propria identidade."
      }
    ],
    personality:
      "Seca, disciplinada e feroz. Maki nao pede validacao, ela arranca a conversa inteira para outro lugar.",
    powers: ["Combate com armas amaldicoadas", "Capacidade fisica extrema", "Percepcao refinada"],
    dossier: {
      birthplace: "Nascida no clã Zenin, uma das estruturas mais violentas e opressivas do universo jujutsu.",
      affiliation: "Escola Tecnica Superior de Magia de Toquio e grupo do 2º ano, com forte ligacao a Yuta, Panda e Inumaki.",
      family: ["Mai Zenin (irma gemea)", "Clã Zenin como origem e alvo de ruptura"],
      currentStatus: "Uma das figuras mais perigosas da nova geracao e simbolo de ruptura contra a ordem antiga.",
      notes: [
        "Maki e construída em cima da recusa. Ela recusa o lugar de inferioridade que o clã tenta impor e transforma essa recusa em projeto de vida.",
        "O interesse dela esta em provar valor sem depender da validacao das elites jujutsu e em reconstruir a propria identidade fora do clã.",
        "Yuta e um dos nomes que mais reconhecem sua forca e complexidade. Panda e Inumaki tambem funcionam como companheiros de um nucleo de confianca.",
        "O conflito central da Maki envolve humilhacao estrutural, desigualdade, trauma familiar e a violencia necessaria para quebrar a heranca que a moldou.",
        "A relacao com Mai e essencial porque concentra afeto, ressentimento, culpa e toda a crueldade do clã Zenin em uma dinamica de irmas."
      ]
    },
    relationSlugs: ["maki-mai", "megumi-maki", "yuta-maki"],
    fate: {
      spoilerLevel: 2,
      statusLabel: "Viva",
      how:
        "Maki sobrevive aos eventos mais brutais e continua em combate, apesar das perdas fisicas e emocionais que transformam completamente sua jornada.",
      episodeOrArc: "Pos-Shibuya / conflito do clã Zenin",
      killer: "Nao se aplica",
      importance:
        "Ela e uma das maiores provas de que a nova geracao nao vai repetir a velha ordem do mundo jujutsu."
    }
  },
  {
    slug: "toge-inumaki",
    name: "Toge Inumaki",
    aliases: ["Inumaki", "Toge"],
    role: "Feiticeiro da fala amaldicoada",
    spoilerLevel: 1,
    avatarGradient: "from-[#d1fae5] to-[#047857]",
    imageSrc: `${imageBase}/toge-inumaki.jpg`,
    tagline:
      "Fala pouco porque cada palavra tem peso literal. Em Jujutsu, silencio as vezes e responsabilidade.",
    story: [
      {
        level: 1,
        text:
          "Inumaki funciona como o tipo de apoio que nao precisa roubar cena para marcar presenca. A tecnica dele ja faz cada frase parecer um gatilho."
      }
    ],
    personality:
      "Contido, gentil e muito consciente do risco que representa para os outros.",
    powers: ["Fala amaldicoada"],
    dossier: {
      birthplace: "Ligado ao clã Inumaki e ao legado da tecnica da fala amaldicoada.",
      affiliation: "Escola Tecnica Superior de Magia de Toquio e grupo do 2º ano.",
      family: ["Clã Inumaki", "Laços fortes com Yuta, Maki e Panda"],
      currentStatus: "Aliado importante do grupo veterano de Toquio.",
      notes: [
        "Inumaki e um personagem de contenção. Sua principal qualidade narrativa esta em como o limite da propria fala constrói sua presença.",
        "O interesse dele esta em proteger, colaborar e agir sem gerar dano desnecessario aos companheiros.",
        "O conflito dele vem do proprio poder: falar ja e arriscado, entao sua existencia e marcada por autocontrole.",
        "Mesmo quieto, ele passa forte sensacao de lealdade e estabilidade dentro do grupo do 2º ano."
      ]
    },
    relationSlugs: ["yuta-inumaki", "inumaki-sukuna"]
  },
  {
    slug: "kento-nanami",
    name: "Kento Nanami",
    aliases: ["Nanami", "Kento"],
    role: "Mentor pragmatico",
    spoilerLevel: 1,
    avatarGradient: "from-[#f8d58b] to-[#9a6700]",
    imageSrc: `${imageBase}/kento-nanami.jpg`,
    tagline:
      "Nanami e o adulto funcional num mundo que vive obrigando adultos a falhar com os mais novos.",
    story: [
      {
        level: 1,
        text:
          "Ele entra como contraponto perfeito ao exagero do universo jujutsu: profissional, cansado e ainda assim disposto a fazer o necessario."
      },
      {
        level: 2,
        text:
          "A relacao dele com Yuji pesa porque Nanami trata o garoto como alguem que merece ser protegido, nao explorado."
      }
    ],
    personality:
      "Serio, seco e profundamente confiavel. Nanami passa seguranca ate quando esta visivelmente exausto.",
    powers: ["Tecnica da Proporcao", "Black Flash", "Experiencia de combate"],
    dossier: {
      birthplace: "Feiticeiro formado pelo sistema, mas emocionalmente marcado pelo desgaste do trabalho e pela perda de ilusoes.",
      affiliation: "Feiticeiro jujutsu profissional e aliado direto da escola de Toquio em missoes decisivas.",
      family: ["Nao ha familia centralizada em tela", "Yuji como principal laço afetivo em cena na fase mais forte da sua participacao"],
      currentStatus: "Figura ausente, mas essencial para o amadurecimento do Yuji.",
      notes: [
        "Nanami funciona como o adulto que ainda tenta agir com etica num sistema que normaliza sacrificar os mais jovens.",
        "O interesse dele esta em cumprir trabalho com responsabilidade e limitar o dano humano sempre que possivel.",
        "O conflito de Nanami e o cansaço: ele conhece bem a feiura do mundo jujutsu e nao romantiza nada, mas escolhe continuar mesmo assim.",
        "Yuji encontra nele um mentor confiavel porque Nanami nao o trata como simbolo, e sim como garoto real que merece cuidado."
      ]
    },
    relationSlugs: ["yuji-nanami"],
    fate: {
      spoilerLevel: 2,
      statusLabel: "Morto",
      how:
        "Depois de ser brutalmente desgastado em Shibuya, Nanami encontra Mahito e cai em um dos momentos mais pesados do arco.",
      episodeOrArc: "Arco do Incidente de Shibuya",
      killer: "Mahito",
      importance:
        "A morte dele desmonta o emocional do Yuji e simboliza o fim da fase em que ainda existia algum adulto estavel segurando a linha de frente."
    }
  },
  {
    slug: "choso",
    name: "Choso",
    aliases: ["Choso"],
    role: "Pintura da Morte e aliado improvavel",
    spoilerLevel: 1,
    avatarGradient: "from-[#ef4444] to-[#7f1d1d]",
    imageSrc: `${imageBase}/choso.jpg`,
    tagline:
      "Choso comeca como inimigo e vira uma das ligacoes emocionais mais estranhas e mais sinceras do Yuji.",
    story: [
      {
        level: 1,
        text:
          "Choso e um dos Ventre Amaldicoados: Pinturas da Morte. Ele luta primeiro por vinganca, mas depois enxerga em Yuji uma ligacao de sangue fabricada por manipulacao antiga."
      },
      {
        level: 2,
        text:
          "Quando a historia aprofunda o papel de Kenjaku e Noritoshi Kamo historico, fica claro por que Choso insiste tanto em chamar Yuji de irmao. Nao e simbolico; existe uma raiz biologica e macabra por tras disso."
      }
    ],
    personality:
      "Intenso, protetor e dramatico. Depois que escolhe um lado, ele vai ate o fim.",
    powers: ["Manipulacao de sangue", "Supernova", "Resistencia anormal"],
    dossier: {
      birthplace: "Gerado como uma das Pinturas da Morte, resultado direto de experimentos desumanos ligados a Kamo/Kenjaku.",
      affiliation: "Comeca como inimigo, depois se torna um dos aliados mais emocionais do lado do Yuji.",
      family: ["Seus irmaos das Pinturas da Morte", "Yuji como irmao biologicamente distorcido", "Ligacao indireta e brutal com Kenjaku"],
      currentStatus: "Aliado marcado por perda e por lealdade radical ao Yuji.",
      notes: [
        "Choso e um personagem que muda muito de posicao sem perder coerencia. Quando decide proteger, ele protege com a mesma intensidade com que antes buscava vingar.",
        "O interesse dele passa por familia, pertencimento e preservacao dos poucos laços que reconhece como reais.",
        "Yuji se torna centro do arco dele porque oferece um novo eixo afetivo depois da perda dos irmaos e da descoberta da manipulação por tras da propria origem.",
        "O conflito do Choso mistura luto, identidade artificial, culpa e a necessidade de encontrar um lugar fora da funcao de arma."
      ]
    },
    relationSlugs: ["yuji-choso", "choso-kamo"]
  },
  {
    slug: "noritoshi-kamo",
    name: "Noritoshi Kamo",
    aliases: ["Kamo", "Noritoshi"],
    role: "Herdeiro do clã Kamo",
    spoilerLevel: 1,
    avatarGradient: "from-[#dc2626] to-[#450a0a]",
    imageSrc: `${imageBase}/noritoshi-kamo.jpg`,
    tagline:
      "Kamo e o cara que parece puro protocolo no inicio, mas aos poucos mostra o peso de viver preso ao nome da familia.",
    story: [
      {
        level: 1,
        text:
          "Noritoshi e um herdeiro criado para representar o clã Kamo, entao muito do que ele faz passa pelo dever. Isso deixa o personagem mais interessante quando ele comeca a agir por vontade propria."
      },
      {
        level: 2,
        text:
          "A historia dele conversa com Choso e com o passado do nome Kamo, porque a obra usa esse sobrenome para ligar linhagem, experimentos desumanos e a podridao dos clas."
      }
    ],
    personality:
      "Formal, disciplinado e mais sensivel do que a postura inicial deixa parecer.",
    powers: ["Manipulacao de sangue", "Tiro de sangue condensado"],
    dossier: {
      birthplace: "Criado no clã Kamo, com educacao fortemente orientada por dever, honra e pressao de representacao.",
      affiliation: "Escola de Kyoto e eixo politico do lado Kamo dentro da nova geracao.",
      family: ["Clã Kamo", "Peso do nome Noritoshi Kamo historico sobre sua existencia"],
      currentStatus: "Figura importante para compreender o lado mais politico e genealógico do mundo jujutsu.",
      notes: [
        "Noritoshi funciona como personagem de contraste: parece so protocolo, mas revela bastante fragilidade humana quando o dever entra em choque com afeto e autonomia.",
        "O interesse dele passa por proteger a mae, sustentar seu lugar no clã e agir com dignidade dentro de uma estrutura opressiva.",
        "O conflito dele esta entre identidade propria e o peso de representar um sobrenome que carrega tanto prestigio quanto horror."
      ]
    },
    relationSlugs: ["choso-kamo", "kamo-momo"]
  },
  {
    slug: "mahito",
    name: "Mahito",
    aliases: ["Mahito"],
    role: "Maldicao antagonista",
    spoilerLevel: 1,
    avatarGradient: "from-[#94a3b8] to-[#1e293b]",
    imageSrc: `${imageBase}/mahito.jpg`,
    tagline:
      "Mahito e o inimigo que mais sabe apertar ferida humana. Ele nao quer so matar; quer deformar por dentro.",
    story: [
      {
        level: 1,
        text:
          "Mahito entende a alma como brinquedo e faz disso um horror permanente. Ele se torna o grande espelho perverso da humanidade do Yuji."
      },
      {
        level: 2,
        text:
          "A escalada dele em Shibuya e um festival de crueldade direcionada. Nao e so destruicao; e tortura emocional com alvo certo."
      }
    ],
    personality:
      "Sadico, brincalhao e monstruosamente curioso. Ele sorri como quem esta abrindo um presente errado.",
    powers: ["Transfiguracao ociosa", "Manipulacao da alma", "Expansao de Dominio"],
    dossier: {
      birthplace: "Maldicao nascida da relacao humana com medo, odio e deformacao da propria natureza.",
      affiliation: "Ala antagonista das maldicoes especiais que pressionam o mundo jujutsu.",
      family: ["Nao possui familia no sentido humano", "Ligacoes estrategicas com outros antagonistas e confronto direto com Yuji"],
      currentStatus: "Uma das figuras mais importantes da fase mais cruel da obra.",
      notes: [
        "Mahito e o inimigo mais pessoal do Yuji porque nao representa apenas forca. Ele representa violacao da identidade e da dignidade humana.",
        "O interesse do Mahito esta em experimentar, distorcer e provar ate onde vai a maleabilidade da alma.",
        "Os conflitos dele se organizam em torno de Yuji, Todo, Nanami e Nobara, porque e nesses encontros que a crueldade dele atinge o publico com mais força."
      ]
    },
    relationSlugs: ["yuji-mahito", "todo-mahito", "sukuna-mahito", "mahito-jogo"]
  },
  {
    slug: "jogo",
    name: "Jogo",
    aliases: ["Jogo"],
    role: "Maldicao especial vulcanica",
    spoilerLevel: 1,
    avatarGradient: "from-[#fb923c] to-[#7c2d12]",
    imageSrc: `${imageBase}/jogo.jpg`,
    tagline:
      "Jogo parece so um vulcao ambulante irritado, mas ele e uma das pecas que melhor mostram o orgulho, a revolta e a ilusao de grandeza do lado das maldicoes.",
    story: [
      {
        level: 1,
        text:
          "Jogo entra como uma das maldicoes especiais mais agressivas da obra. Ele age com a conviccao de que as maldicoes devem ocupar o lugar dominante do mundo, e isso faz dele muito mais do que um bruto explosivo."
      },
      {
        level: 1,
        text:
          "O confronto dele com Gojo serve para medir o abismo entre um grande monstro e o verdadeiro topo do sistema jujutsu. Jogo sai esmagado ali, mas nao some da historia; ele volta ainda mais obcecado em provar valor."
      },
      {
        level: 2,
        text:
          "Dentro do grupo antagonista, Jogo representa a ala que realmente acredita num futuro para as maldicoes. Mahito brinca, Kenjaku calcula, mas Jogo parece sentir orgulho de especie e rancor antigo contra os humanos."
      },
      {
        level: 2,
        text:
          "A parte mais marcante do arco dele vem com Sukuna. Jogo ajuda a empurrar a situacao dos dedos e tenta servir ao rei das maldicoes como se estivesse finalmente diante de uma divindade capaz de liderar o mundo novo que ele imaginava."
      },
      {
        level: 2,
        text:
          "So que Jujutsu e cruel com quem confunde devoção com importância. Sukuna o usa como entretenimento, o ultrapassa com facilidade e encerra sua jornada provando que, no fim, Jogo nunca esteve no mesmo patamar do monstro que admirava."
      }
    ],
    personality:
      "Orgulhoso, impaciente e profundamente ressentido. Jogo e movido por raiva, conviccao e pela necessidade de ser levado a serio.",
    powers: [
      "Manipulacao de fogo e magma",
      "Erupcoes vulcanicas",
      "Pressao destrutiva em larga escala",
      "Expansao de Dominio"
    ],
    dossier: {
      birthplace: "Maldicao especial nascida do medo humano ligado a desastres naturais e destruicao em escala brutal.",
      affiliation: "Nucleo das maldicoes especiais antagonistas, operando ao lado de Mahito e sob articulacao maior de Kenjaku.",
      family: [
        "Mahito como parceiro antagonista de campo",
        "Sukuna como figura de veneracao e parametro de poder",
        "Kenjaku como articulador do lado antagonista"
      ],
      currentStatus: "Figura morta, mas essencial para entender o auge das maldicoes especiais antes do tabuleiro migrar para uma guerra ainda maior.",
      notes: [
        "Jogo e importante porque da rosto a uma das grandes ideias da serie: as maldicoes nao sao apenas monstros sem discurso. Algumas delas carregam ideologia, orgulho e uma noção propria de legitimidade.",
        "O interesse dele esta em derrubar a supremacia humana e ver as maldicoes ocupando o centro do mundo. Ele quer poder, mas tambem quer reconhecimento historico para a sua especie.",
        "O conflito do Jogo passa por frustração constante. Ele e forte o bastante para parecer calamidade diante de quase todo mundo, mas vive se comparando a monstros ainda maiores como Gojo e Sukuna.",
        "Mahito funciona como espelho torto dentro do grupo antagonista: os dois estao do mesmo lado, mas nao carregam o mesmo tipo de seriedade nem o mesmo motivo para lutar.",
        "Sukuna e a grande humilhacao do personagem. Jogo admira o rei das maldicoes, mas descobre do pior jeito que admirar um desastre nao significa ser reconhecido por ele.",
        "Narrativamente, Jogo ajuda muito a elevar a escala do anime. Quando ele entra em cena, o publico sente que as maldicoes especiais nao sao apenas obstaculos de episodio, e sim ameacas de guerra."
      ]
    },
    relationSlugs: ["jogo-gojo", "jogo-sukuna", "mahito-jogo"],
    fate: {
      spoilerLevel: 2,
      statusLabel: "Morto",
      how:
        "Depois de ajudar a escalada que leva Sukuna a agir em Shibuya, Jogo enfrenta o proprio rei das maldicoes e e derrotado sem conseguir alcancar o patamar que idealizava.",
      episodeOrArc: "Arco do Incidente de Shibuya",
      killer: "Ryomen Sukuna",
      importance:
        "A morte de Jogo resume muito bem a logica cruel da obra: ate uma calamidade pode virar nota de rodape quando encontra algo ainda mais monstruoso."
    }
  },
  {
    slug: "momo-nishimiya",
    name: "Momo Nishimiya",
    aliases: ["Momo", "Nishimiya"],
    role: "Feiticeira de Kyoto",
    spoilerLevel: 1,
    avatarGradient: "from-[#f9a8d4] to-[#ec4899]",
    imageSrc: `${imageBase}/momo-nishimiya.jpg`,
    tagline:
      "Momo parece suporte discreto, mas ajuda a revelar como o sistema trata as mulheres dentro do mundo jujutsu.",
    story: [
      {
        level: 1,
        text:
          "Mesmo sem ser uma das figuras mais explosivas, Momo cumpre um papel importante quando o assunto e mostrar preconceitos, expectativa e sacrificios dentro da escola de Kyoto."
      }
    ],
    personality:
      "Observadora, falante e muito marcada pelo ambiente conservador em que foi treinada.",
    powers: ["Voo em vassoura", "Manipulacao de ferramentas amaldicoadas"],
    dossier: {
      birthplace: "Integrante de Kyoto, moldada por um ambiente bem mais protocolar e duro nas expectativas sociais.",
      affiliation: "Escola de Kyoto.",
      family: ["Laços mais importantes aparecem pela escola e pela visao compartilhada de desigualdade no sistema"],
      currentStatus: "Suporte importante para leitura social da obra.",
      notes: [
        "Momo e menos sobre protagonismo de combate e mais sobre visao de mundo. Ela verbaliza dores que outras personagens carregam em silencio.",
        "O interesse dela passa por reconhecimento, sobrevivencia institucional e defesa de quem e esmagado por expectativas injustas.",
        "O conflito com Nobara ajuda a iluminar como duas respostas muito diferentes podem nascer da mesma pressao estrutural sobre mulheres no mundo jujutsu."
      ]
    },
    relationSlugs: ["nobara-momo", "kamo-momo"]
  },
  {
    slug: "mai-zenin",
    name: "Mai Zenin",
    aliases: ["Mai"],
    role: "Feiticeira do clã Zenin",
    spoilerLevel: 1,
    avatarGradient: "from-[#fb7185] to-[#881337]",
    imageSrc: `${imageBase}/mai-zenin.jpg`,
    tagline:
      "Mai e uma personagem feita de ressentimento, dor e tudo aquilo que o clã Zenin cobra sem nunca acolher.",
    story: [
      {
        level: 1,
        text:
          "A relacao dela com Maki e amarga porque as duas foram moldadas pela mesma violencia estrutural, mas responderam a isso de jeitos opostos."
      }
    ],
    personality:
      "Mordaz, ferida e muito mais tragica do que parece no primeiro impacto.",
    powers: ["Construcao", "Combate com revolver amaldicoado"],
    dossier: {
      birthplace: "Nascida no clã Zenin, sob o mesmo ambiente brutal que molda Maki.",
      affiliation: "Escola de Kyoto e clã Zenin.",
      family: ["Maki Zenin (irma gemea)", "Clã Zenin"],
      currentStatus: "Figura tragica cuja ausencia redefine a jornada da Maki.",
      notes: [
        "Mai e importante porque mostra o outro lado da violencia estrutural do clã: nem toda resposta ao trauma vira rebeldia aberta; as vezes vira ressentimento e cansaço.",
        "O interesse dela e sobreviver sem precisar carregar um ideal heroico. Isso a diferencia muito da Maki.",
        "O conflito dela esta em amar e odiar ao mesmo tempo a pessoa que mais espelha a propria dor."
      ]
    },
    relationSlugs: ["maki-mai", "megumi-mai"],
    fate: {
      spoilerLevel: 2,
      statusLabel: "Morta",
      how:
        "Mai se sacrifica no contexto do conflito interno do clã Zenin, deixando para Maki a ultima ruptura necessaria para seguir adiante.",
      episodeOrArc: "Conflito do clã Zenin",
      killer: "Consequencia direta da violencia do clã Zenin",
      importance:
        "A morte de Mai redefine Maki por completo e vira o ponto de nao retorno da historia das irmas Zenin."
    }
  },
  {
    slug: "toji-fushiguro",
    name: "Toji Fushiguro",
    aliases: ["Toji"],
    role: "Assassino e fantasma do passado",
    spoilerLevel: 2,
    avatarGradient: "from-[#4b5563] to-[#111827]",
    imageSrc: `${imageBase}/toji-fushiguro.png`,
    tagline:
      "Toji aparece pouco, mas cada aparicao dele faz a historia inteira dobrar de peso.",
    story: [
      {
        level: 2,
        text:
          "Toji amarra violencia, legado e familia de um jeito que nunca some da obra. Mesmo ausente, ele continua empurrando o destino de Megumi e a memoria de Gojo."
      }
    ],
    personality:
      "Frio, predatorio e guiado por interesses muito proprios.",
    powers: ["Capacidade fisica extrema", "Armas amaldicoadas", "Ausencia de energia amaldicoada"],
    dossier: {
      birthplace: "Ligado ao clã Zenin, mas construído pela rejeicao total dessa estrutura.",
      affiliation: "Mercenario e agente de caos no passado jujutsu.",
      family: ["Megumi Fushiguro (filho)", "Ligacao passada com o clã Zenin"],
      currentStatus: "Figura morta cujo impacto continua estruturando o presente da obra.",
      notes: [
        "Toji e importante porque representa a vinganca do corpo e da materialidade contra um sistema que valoriza linhagem e energia amaldicoada acima de tudo.",
        "O interesse dele e pragmático: dinheiro, autonomia e afirmação por meio da violencia.",
        "Os conflitos de Toji atravessam Gojo, Geto, Megumi e o proprio clã Zenin. Ele e menos um personagem de conversa e mais um terremoto humano."
      ]
    },
    relationSlugs: ["megumi-toji", "gojo-toji"],
    fate: {
      spoilerLevel: 2,
      statusLabel: "Morto",
      how:
        "Toji e derrotado por Gojo no passado e, mais tarde, quando retorna de forma anomala, encerra a propria trajetoria ao reconhecer Megumi.",
      episodeOrArc: "Passado de Gojo / Incidente de Shibuya",
      killer: "Satoru Gojo e depois ele mesmo encerra o retorno",
      importance:
        "Toji deixa cicatrizes em Gojo, Geto e Megumi. Ele e uma das chaves para entender como o passado contamina o presente em Jujutsu."
    }
  },
  {
    slug: "yuki-tsukumo",
    name: "Yuki Tsukumo",
    aliases: ["Yuki", "Tsukumo"],
    role: "Feiticeira especial",
    spoilerLevel: 2,
    avatarGradient: "from-[#fde68a] to-[#f97316]",
    imageSrc: `${imageBase}/yuki-tsukumo.webp`,
    tagline:
      "Yuki entra com energia de quem olha para o sistema e pergunta por que ninguem tentou quebrar isso antes.",
    story: [
      {
        level: 2,
        text:
          "Ela opera mais como figura de visao ampla do que como professora constante. Quando entra em cena de verdade, traz ideias e forca para um patamar muito acima da media."
      }
    ],
    personality:
      "Livre, provocadora e intelectualmente perigosa. Ela pensa o mundo jujutsu por fora dele.",
    powers: ["Tecnica de massa virtual", "Combate de nivel especial"],
    dossier: {
      birthplace: "Feiticeira especial que se manteve por muito tempo orbitando o sistema sem se prender totalmente a ele.",
      affiliation: "Figura de alto nivel fora da ortodoxia central jujutsu.",
      family: ["Nao ha familia enfatizada em cena", "Laços de admiracao e impacto sobre personagens como Todo e Choso"],
      currentStatus: "Figura ausente cuja queda expõe o nivel do inimigo central.",
      notes: [
        "Yuki serve como voz de ruptura. Ela nao compra facil a logica institucional e busca respostas estruturais para o problema das maldicoes.",
        "O interesse dela vai alem de combater sintomas. Ela quer entender a raiz do ciclo.",
        "O conflito dela e o choque entre pensamento radical, tempo curto e um inimigo grande demais."
      ]
    },
    relationSlugs: ["yuki-choso"],
    fate: {
      spoilerLevel: 3,
      statusLabel: "Morta",
      how:
        "Yuki cai enfrentando Kenjaku em uma luta de altissimo nivel, tentando impedir o plano maior por tras do colapso do mundo jujutsu.",
      episodeOrArc: "Pos-Shibuya / confronto com Kenjaku",
      killer: "Kenjaku",
      importance:
        "A morte dela mostra o tamanho real do inimigo central e entrega a Choso mais uma perda que redefine seu lado na guerra."
    }
  },
  {
    slug: "kirara-hoshi",
    name: "Kirara Hoshi",
    aliases: ["Kirara", "Hoshi"],
    role: "Aliada de Hakari",
    spoilerLevel: 2,
    avatarGradient: "from-[#f5d0fe] to-[#a21caf]",
    imageSrc: `${imageBase}/kirara-hoshi.webp`,
    tagline:
      "Kirara nao e so apoio do Hakari. E parte da energia alternativa que faz esse nucleo funcionar fora da velha cartilha.",
    story: [
      {
        level: 2,
        text:
          "Ela aparece no momento em que a serie abre espaco para figuras que escapam do modelo certinho da escola jujutsu, e isso por si so ja muda o tom do grupo."
      }
    ],
    personality:
      "Esperta, afiada e muito alinhada com quem merece sua lealdade.",
    powers: ["Tecnica de marcacao e repelencia espacial"],
    dossier: {
      birthplace: "Ligada ao nucleo alternativo de Toquio ao lado de Hakari.",
      affiliation: "Parceria direta com Hakari e operacao fora do centro da ortodoxia jujutsu.",
      family: ["Hakari como principal vinculo afetivo e operacional em cena"],
      currentStatus: "Aliada tecnica e estrategica importante em apoio ao grupo.",
      notes: [
        "Kirara existe para mostrar que a nova geracao do jujutsu nao e homogênea. Existe espaco para comportamento, visual e postura fora do molde.",
        "O interesse dela esta em lealdade, protecao do proprio circulo e controle inteligente de situacao.",
        "O conflito da Kirara passa por permanencia, pertencimento e enfrentamento de uma estrutura que costuma excluir o que nao cabe no padrao."
      ]
    },
    relationSlugs: ["hakari-kirara"]
  },
  {
    slug: "panda",
    name: "Panda",
    aliases: ["Panda"],
    role: "Cadaver amaldicoado mutante abrupto",
    spoilerLevel: 1,
    avatarGradient: "from-[#f3f4f6] to-[#6b7280]",
    imageSrc: `${imageBase}/panda.png`,
    tagline:
      "Panda parece alivio comico ate voce lembrar que ele tambem carrega uma historia de identidade e perda bem pesada.",
    story: [
      {
        level: 1,
        text:
          "Panda nao e um boneco comum. Ele e um Cadaver Amaldicoado Mutante Abrupto criado por Masamichi Yaga, com vontade propria, emocoes reais e independencia total dentro do mundo jujutsu."
      },
      {
        level: 1,
        text:
          "A grande sacada do personagem esta nos seus tres nucleos. A forma que a gente mais ve e a do Panda equilibrado, mas ele tambem carrega o nucleo do Gorila, focado em forca bruta, e um terceiro nucleo ligado a sua irma mais nova, revelado mais adiante."
      },
      {
        level: 1,
        text:
          "Isso faz do Panda uma especie de familia ambulante. Ele nao e so um ser vivo estranho: ele e um personagem construido em volta de irmandade, identidade e da pergunta sobre o que significa ser alguem de verdade."
      },
      {
        level: 2,
        text:
          "A amizade dele com Maki, Inumaki e Yuta funciona como ancora emocional. Panda entende muito bem os humanos mesmo sem ser humano, e justamente por isso acaba sendo um dos personagens mais maduros do grupo."
      },
      {
        level: 2,
        text:
          "No Jogo do Abate, a historia dele fica muito mais dolorosa. O peso sobre os nucleos, a perda ligada a Yaga e o medo de ficar sozinho empurram o Panda para um arco tragico que muda como a gente olha para ele."
      }
    ],
    personality:
      "Amigavel, sensato e surpreendentemente maduro nos momentos certos.",
    powers: ["Nucleos independentes", "Combate fisico", "Mudanca de forma por nucleo"],
    dossier: {
      birthplace: "Criado por Masamichi Yaga dentro do contexto do mundo jujutsu, como a obra-prima dos Cadaveres Amaldicoados.",
      affiliation: "Escola Tecnica Superior de Magia de Toquio, especialmente ligado ao grupo do 2º ano com Yuta, Maki e Inumaki.",
      family: ["Masamichi Yaga (criador)", "Nucleo do Panda", "Nucleo do Gorila", "Nucleo do Triceratops"],
      currentStatus: "Sobrevive marcado por perdas profundas e pela responsabilidade de continuar mesmo depois do colapso da propria estrutura afetiva.",
      notes: [
        "Panda e especial porque nao depende de um feiticeiro o controlando como os corpos amaldicoados comuns. Ele pensa, sente, escolhe e evolui por conta propria.",
        "O nucleo do Panda e a forma mais equilibrada e analitica. O nucleo do Gorila amplifica sua brutalidade fisica e libera golpes como o Unblockable Drumming Beat.",
        "O terceiro nucleo, ligado a sua irma mais nova, amplia ainda mais a carga dramatica do personagem porque transforma sua estrutura interna em algo proximo de uma familia real.",
        "Apesar da aparencia fofa, Panda e um lutador de elite. O contraste entre visual macio e presenca de combate e parte central do carisma dele.",
        "No anime, detalhes como as braçadeiras e pequenas mudancas visuais ajudam a mostrar qual nucleo esta assumindo mais peso em combate.",
        "Os interesses do Panda passam por proteger os amigos, entender melhor a propria existencia e manter os vinculos que fazem dele mais do que uma criacao util.",
        "Os conflitos do personagem giram em torno de identidade, humanidade, pertencimento e do medo devastador de perder os nucleos afetivos que sustentam quem ele e.",
        "A grande dor do Panda nao e apenas lutar: e entender o que significa continuar existindo quando as presencas que sustentavam sua identidade comecam a ruir."
      ]
    },
    relationSlugs: ["yuta-panda"]
  }
];
