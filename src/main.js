/**
 * Portal Juventude Junqueiro
 * Vanilla JS SPA Engine
 */

import "./index.css";

// --- DATABASE / STATE ---

const PLATFORMS = [
  {
    id: "id-jovem",
    name: "ID Jovem",
    category: "Cidadania",
    url: "https://idjovem.juventude.gov.br/",
    description:
      "Documento digital gratuito que garante ao jovem de baixa renda meia-entrada em eventos culturais e esportivos e vagas gratuitas ou com desconto em viagens interestaduais.",
    icon: "id-card",
    color: "blue",
  },
  {
    id: "escola-virtual",
    name: "Escola Virtual Gov",
    category: "Educação",
    url: "https://www.escolavirtual.gov.br/",
    description:
      "Plataforma do Governo Federal com centenas de cursos online gratuitos e certificados nas áreas de gestão, tecnologia, cidadania e desenvolvimento profissional.",
    icon: "graduation-cap",
    color: "emerald",
  },
  {
    id: "oxetech",
    name: "OxeTech",
    category: "Tecnologia",
    url: "https://oxetech.al.gov.br/",
    description:
      "Programa do Governo de Alagoas de formação em tecnologia, com trilhas em programação, dados e inovação, conectando jovens ao mercado digital.",
    icon: "code",
    color: "indigo",
  },
  {
    id: "mec-idiomas",
    name: "MEC Idiomas",
    category: "Idiomas",
    url: "https://www.gov.br/mec/pt-br/mec-idiomas",
    description:
      "Cursos gratuitos de idiomas oferecidos pelo Ministério da Educação para ampliar oportunidades acadêmicas e profissionais.",
    icon: "languages",
    color: "violet",
  },
  {
    id: "mec-enem",
    name: "MEC ENEM",
    category: "Educação",
    url: "https://www.gov.br/mec/pt-br/mec-enem",
    description:
      "Materiais oficiais de preparação para o ENEM: videoaulas, simulados e conteúdo de revisão para conquistar uma vaga no ensino superior.",
    icon: "book-open",
    color: "amber",
  },
  {
    id: "mec-livros",
    name: "MEC Livros",
    category: "Educação",
    url: "https://www.gov.br/mec/pt-br/mec-livros",
    description:
      "Biblioteca digital do MEC com livros e materiais didáticos gratuitos para estudantes de todos os níveis.",
    icon: "library",
    color: "cyan",
  },
  {
    id: "escola-solano",
    name: "Escola Solano Trindade",
    category: "Cultura",
    url: "https://escult.cultura.gov.br/",
    description:
      "Formação gratuita em cultura, arte e economia criativa, voltada à profissionalização de agentes culturais e jovens produtores.",
    icon: "palette",
    color: "rose",
  },
  {
    id: "senac-gratuidade",
    name: "Programa Senac Gratuidade",
    category: "Educação",
    url: "https://www.ead.senac.br/gratuito/",
    description:
      "Cursos técnicos e de qualificação profissional totalmente gratuitos oferecidos pelo Senac na modalidade EAD.",
    icon: "briefcase",
    color: "orange",
  },
];

const NEWS = [
  {
    id: "news-1",
    title:
      "A SECRETARIA DA JUVENTUDE JUNTO COM A SECRETARIA DE SAÚDE DO MUNICÍPIO DE JUNQUEIRO PROMEVERAM NESSA QUINTA-FEIRA UM MOMENTO DE REFLEXÃO E CUIDADO EM RELAÇÃO AO SETEMBRO AMARELO",
    category: "EVENTO",
    date: "17 de setembro de 2026",
    summary:
      "A Secretaria da Juventude e a Secretaria de Saúde de Junqueiro realizaram, nesta quinta-feira, uma palestra de conscientização sobre o Setembro Amarelo na Escola Estadual Maria Liege de Albuquerque Tavares, promovendo um momento essencial de reflexão e cuidado com a saúde mental dos estudante.",
    content:
      "Como parte das mobilizações da campanha Setembro Amarelo, a Secretaria da Juventude, em parceria com a Secretaria de Saúde do Município de Junqueiro, promoveu nesta quinta-feira um importante momento de reflexão e cuidado com a vida. A ação foi realizada às 8:30h na <strong>Escola Estadual Maria Liege de Albuquerque Tavares</strong>.<br><br>O encontro contou com uma palestra voltada para a conscientização sobre a importância da saúde mental, o diálogo aberto e a prevenção ao suicídio. Durante a atividade, os estudantes puderam participar ativamente, receber orientações fundamentais sobre a valorização da vida e conhecer canais de apoio, reforçando o compromisso da gestão municipal com o bem-estar e o acolhimento da comunidade escolar.",
    image: "/setembro_amarelo.webp",
  },

  {
    id: "news-11",
    title:
      "A SECRETARIA DA JUVENTUDE JUNTO COM A PREFEITURA MUNICIPAL DE JUNQUEIRO REALIZOU O II FESTIVAL DA JUVENTUDE",
    category: "EVENTO",
    date: "10 de agosto de 2026",
    summary:
      "O II Festival da Juventude de Junqueiro movimenta o mês de agosto com um extenso cronograma de atividades culturais, esportivas e ações de capacitação, destacando a inclusão social e o protagonismo jovem.",
    content:
      "O II Festival da Juventude de Junqueiro teve sua grande abertura no dia 31 de julho, marcada por um desfile pelas ruas da cidade que reuniu escolas e parceiros em torno do tema da <strong>juventude inclusiva</strong>, com destaque para a participação e valorização das Pessoas com Deficiência (PCD). A programação se estende por todo o mês de agosto e já contou com momentos marcantes como a Gincana Interescolar, realizada no Ginásio de Esportes, além de diversas atividades culturais, competições esportivas e homenagens a personalidades locais.<br><br>Mais do que celebração, o festival também foca no futuro dos jovens. O evento é palco para a entrega de certificados de cursos profissionalizantes promovidos em parceria com o Senac, reafirmando o compromisso do município em capacitar e abrir novas portas para a juventude junqueirense.",
    image: "/juventude_group.webp",
  },
  {
    id: "news-2",
    title:
      "MAIS UM CURSO ENTREGUE AOS JOVENS DE JUNQUEIRO PELA SECRETARIA DA JUVENTUDE",
    category: "Cursos",
    date: "31 de Julho de 2026",
    summary:
      "A parceria entre a Secretaria da Juventude de Junqueiro e o Senac formou novos profissionais através do curso de Técnicas de Maquiagem de 40 horas, cujos certificados foram entregues com destaque durante o II Festival da Juventude.",
    content:
      "O curso de Técnicas de Maquiagem, realizado através de uma sólida parceria entre a Secretaria Municipal de Juventude de Junqueiro e o Senac, ofereceu uma imersão prática com 40 horas de duração voltada para a qualificação profissional e geração de renda rápida. A iniciativa capacita os participantes com as tendências e habilidades práticas exigidas pelo mercado da beleza, incentivando o empreendedorismo e a autonomia financeira. O sucesso e o encerramento dessa jornada de aprendizado foram celebrados em grande estilo durante a programação do II Festival da Juventude, momento em que os alunos formandos participaram da entrega simbólica de seus certificados, marcando um novo e promissor capítulo em suas carreiras profissionais.",
    image: "/assistente_adm_otm.webp",
  },
  {
    id: "news-3",
    title:
      "PARCERIA COM O SENAC TRAZ CURSOS DE ASSISTENTE ADMINISTRATIO E DE MARKETING E VENDAS PARA A JUVENTUDE DE JUNQUEIRO",
    category: "Cursos",
    date: "01 de Julho de 2026",
    summary:
      "Com 160 horas de duração, as novas qualificações oferecidas pelo Senac chegam para preparar os jovens com habilidades essenciais para o mercado de trabalho local e regional.",
    content:
      "A parceria de sucesso entre a Secretaria Municipal de Juventude e o Senac continua a gerar oportunidades transformadoras com a oferta dos cursos de <strong>Assistente Administrativo</strong> e <strong>Assistente de Marketing e Vendas</strong>. Com uma robusta carga horária de 160 horas, as formações foram estruturadas para oferecer um preparo completo, unindo teoria e prática para desenvolver as competências mais exigidas pelo atual mercado de trabalho. Para garantir o sucesso e a acessibilidade da iniciativa, a Secretaria organizou toda a articulação logística necessária para a permanência dos jovens no projeto e planejou as aulas para acontecerem nas instalações da Escola Estadual Padre Aurélio Góis. Essa união de esforços reafirma o compromisso contínuo do município em transformar a realidade dos nossos jovens através da educação e da qualificação profissional de excelência.",
    image: "/marketing_e_vendas.webp",
  },
  {
    id: "news-4",
    title:
      "ARRAIÁ DA JUVENTUDE: TRADIÇÃO JUNINA E TORCIDA VERDE E AMARELA NO DIA DE SÃO JOÃO",
    category: "Educação",
    date: "24 de Junho de 2026",
    summary:
      "O Arraiá da Juventude do dia 24 de junho unirá as tradições do Dia de São João à transmissão do jogo do Brasil na Copa do Mundo, reunindo os jovens com comidas típicas, quadrilhas e muita torcida.",
    content:
      "No dia 24 de junho, o Arraiá da Juventude promete movimentar a galera ao unir a magia do Dia de São João com a emoção contagiante do jogo da Seleção Brasileira na Copa do Mundo. Em uma celebração vibrante que mistura o verde e amarelo às clássicas bandeirinhas coloridas, o evento contará com transmissão ao vivo da partida em telão, comidas típicas, apresentações de quadrilhas e muita música para embalar a torcida. É a fusão perfeita entre a riqueza da nossa cultura popular e a paixão pelo futebol, reunindo os jovens em um ambiente de pura alegria, união e celebração.",
    image: "/arraia.webp",
  },
  {
    id: "news-6",
    title:
      "AULÃO VEM QUE TEM ENEM LOTA TEATRO SÃO JOSÉ COM SUPER TIME DE PROFESSORES",
    category: "Educação",
    date: "13 de Junho de 2026",
    summary:
      "Realizado na manhã do dia 13 de junho, a nova edição do Aulão reuniu especialistas das Ciências da Natureza e Humanas no Teatro São José, oferecendo preparação intensiva e suporte completo aos jovens.",
    content:
      "A manhã do dia 13 de junho de 2026 foi superada por muito aprendizado no Teatro São José, que sediou mais uma edição de sucesso do Aulão Vem Que Tem ENEM. Promovido em forte parceria com a Secretaria da Juventude, o evento mobilizou toda a equipe para garantir um ambiente acolhedor, com controle de acesso organizado, distribuição de materiais didáticos e lanches para os estudantes. No palco, a preparação de excelência ficou por conta de um verdadeiro super time de professores: Jessica Moreira (Biologia), Tryciany (Química), Eudes (Sociologia), Nivaldo (Física), Clézia (Geografia), Davi Silva (História) e Wanderlan (Filosofia). Essa grande maratona de aulas integrou as áreas de Ciências da Natureza e Humanas, proporcionando aos jovens de Junqueiro uma imersão completa de conhecimentos, dicas valiosas e muita motivação para a reta final rumo ao ensino superior.",
    image: "/aulao_1.webp",
  },
  {
    id: "news-7",
    title:
      "PROJETO 'TRILHA DA JUVENTUDE: JUVENTUDE CONECTADA' LEVA MAIS DE MIL ALUNOS À LAGOA DO RETIRO",
    category: "Conscientização",
    date: "22 de maio de 2026",
    summary:
      "Em uma grande imersão ecológica e cultural durante o mês de maio, o projeto mobilizou estudantes para valorizar a fauna, a flora e a tradição do artesanato de junco em Junqueiro.",
    content:
      "A Lagoa do Retiro foi palco de um momento histórico de educação socioambiental com a realização da <strong>Trilha da Juventude: Juventude Conectada</strong>. Durante os dias 13, 14, 15, 20, 21 e 22 de maio, a iniciativa da Secretaria Municipal de Juventude reuniu mais de mil estudantes em uma verdadeira expedição ecológica. O evento foi realizado em forte parceria com a Escola Estadual Padre Aurélio Góis, a Escola Estadual Maria Liege de Albuquerque Tavares e a Escola Municipal de Educação Básica Integral Agrícola São Francisco de Assis, proporcionando aos jovens um aprendizado prático e profundo sobre a rica fauna e flora do município. Indo além da conscientização e preservação ambiental, o projeto resgatou as raízes e a identidade da região ao promover uma vivência especial sobre a cultura do junco e a tradicional criação de balaios, ensinada por artesãos da própria comunidade, conectando o protagonismo da nova geração ao valioso patrimônio histórico da nossa terra.",
    image: "/trilha.webp",
  },
  {
    id: "news-8",
    title:
      "MAIO AMARELO: SECRETARIA DA JUVENTUDE E SEGURANÇA PROMOVEM BLITZ EDUCATIVA DE TRÂNSITO",
    category: "Conscientização",
    date: "11 de Maio de 2026",
    summary:
      "Ação realizada no dia 11 de maio uniu secretarias em uma mobilização com panfletagem e cartazes para conscientizar motoristas e pedestres sobre a prevenção de acidentes.",
    content:
      "Em prol de um trânsito mais seguro e responsável, a Secretaria Municipal da Juventude uniu forças com a Secretaria de Segurança para promover uma grande mobilização da campanha Maio Amarelo no dia 11 de maio de 2026. A ação contou com uma blitz educativa pelas ruas da cidade, na qual foram distribuídos panfletos informativos e exibidos cartazes de conscientização para alertar a população sobre os riscos e a prevenção de acidentes. Durante as abordagens, as equipes reforçaram dicas vitais para o dia a dia: respeitar rigorosamente a sinalização e os limites de velocidade, nunca utilizar o celular ao volante, garantir o uso do cinto de segurança por todos os passageiros e, no caso dos motociclistas, utilizar o capacete corretamente afivelado. A presença ativa da juventude na campanha reforçou a mensagem de que a empatia e as atitudes preventivas são os melhores caminhos para preservar vidas nas vias do nosso município.",
    image: "/maio_amarelo.webp",
  },
  {
    id: "news-9",
    title:
      "SUCESSO DE PÚBLICO: 2ª EDIÇÃO DO AULÃO VEM QUE TEM ENEM FORTALECE PREPARAÇÃO DOS JOVENS",
    category: "Educação",
    date: "25 de Abril de 2026",
    summary:
      "A 2ª edição do Aulão Vem Que Tem ENEM reuniu centenas de jovens no dia 25 de abril para um dia intenso de preparação gratuita com grandes especialistas em Matemática, Redação e História.",
    content:
      "A preparação para o acesso ao ensino superior ganhou um reforço de peso com a realização da 2ª edição do Aulão Vem Que Tem ENEM, ocorrida com grande sucesso no dia 25 de abril de 2026. Organizado com foco total na excelência acadêmica e apoio aos jovens do nosso município, o evento ofereceu aulas estratégicas e dinâmicas com um time de professores de destaque: Fabrício Lima desmistificando a Matemática, Isabel Guedes compartilhando as técnicas essenciais para uma Redação nota mil, e Davi Silva trazendo abordagens aprofundadas em História. Mais do que apenas repassar conteúdos, o aulão foi um momento fundamental de incentivo, troca de experiências e fortalecimento da confiança dos nossos estudantes na reta de preparação para o exame nacional.",
    image: "/aulao_2.webp",
  },
  {
    id: "news-10",
    title:
      "PROJETO 'MÃOS DADAS COM A JUVENTUDE' LEVA LIGA DE BASQUETE PARA RODADA OFICIAL NO SEST SENAT",
    category: "esportes",
    date: "12 de Abril de 2026",
    summary:
      "No dia 12 de abril, uma parceria inédita garantiu que os jovens atletas junqueirenses vivenciassem a experiência de disputar o campeonato em uma quadra profissional de alto padrão.",
    content:
      "O esporte local vivenciou um momento de grande valorização no dia 12 de abril de 2026, impulsionado pelas ações do projeto <strong>'Mãos Dadas com a Juventude'</strong>. Através de uma importante parceria firmada com o SEST SENAT, a Secretaria da Juventude proporcionou à Liga de Basquete junqueirense a oportunidade única de realizar uma rodada oficial do seu campeonato nas instalações esportivas profissionais da instituição, localizada no município vizinho de Teotônio Vilela. Essa iniciativa elevou o nível da competição e garantiu aos nossos atletas a experiência motivadora de atuar em uma quadra de excelência técnica. A ação reforça o compromisso da gestão em incentivar o esporte, apoiar os talentos locais e buscar parcerias regionais que ampliem os horizontes e as vivências da nossa juventude.",
    image: "/maos_dadas.webp",
  },
];

const TESTIMONIALS = [
  {
    name: "Aulão Vem Que tem ENEM",
    location: "Teatro São José",
    program: "Giro da Juventude",
    quote:
      "<strong> Já deu para aprender algo que você acha que vai cair na prova?</strong> R: Com certeza, eu aprendi coisas que não sabia, que vão mudar muito na hora de responder às questões.",
    avatar: "/AULAO_ENEM.webp",
    videoEmbed: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
  },
  {
    name: "Trilha da Juventude",
    location: "Lagoa do Retiro",
    program: "Giro da Juventude",
    quote:
      "<strong> Você participaria novamente da trilha?</strong> R: Com certeza. E esse evento uniu a juventude com a natureza e o meio ambiente e vai ficar marcado para sempre nas escolas daqui de junqueiro. ",
    avatar: "/TRILHA_DA_JUVENTUDE.webp",
    videoEmbed: "https://www.instagram.com/reel/DYU1flnKEhf/embed",
  },
  {
    name: "Trilha da Juventude",
    location: "Lagoa do Retiro",
    program: "Giro da Juventude",
    quote:
      "<strong> O que você acha das ações voltada à juventude? </strong> R: Eu acho que está sendo bastante legal, principalmente a trilha que está tendo. E isso só aproxima mais a juventude da natureza. Dar para ver que o pessoal está tendo muita voz na juventude, principalmente com a secretaria da juventude e isso está sendo bem legal.",
    avatar: "/TRILHA_DA_JUVENTUDE.webp",
    videoEmbed: "https://www.instagram.com/reel/DYU1flnKEhf/embed",
  },
  {
    name: "Trilha da Juventude",
    location: "Lagoa do Retiro",
    program: "Giro da Juventude",
    quote:
      "<strong> Com esta sendo para você essa essa participação da trilha?</strong> R: Está sendo um momento descontraído, diferente com uma energia positiva aqui. o pessoal bem astral coisa boa ",
    avatar: "/TRILHA_DA_JUVENTUDE.webp",
    videoEmbed: "https://www.instagram.com/reel/DYU1flnKEhf/embed",
  },
  {
    name: "Aulão Vem Que tem ENEM",
    location: "Teatro São José",
    program: "Giro da Juventude",
    quote:
      "<strong> O que foi que te motivou esta aqui hoje?</strong> R:  A presença de profissionais qualificados, como também e ter uma preparação ainda maior para o enem",
    avatar: "/AULAO_ENEM.webp",
    videoEmbed: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
  },
  {
    name: "Aulão Vem Que tem ENEM",
    location: "Teatro São José",
    program: "Giro da Juventude",
    quote:
      "<strong> O que te motivou esta nesse aulão hoje?</strong> R: Eu sei que o aulão pode mudar a minha vida e eu não poderia perder essa oportunidade de me preparar melhor",
    avatar: "/AULAO_ENEM.webp",
    videoEmbed: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
  },
  {
    name: "Aulão Vem Que tem ENEM",
    location: "Teatro São José",
    program: "Giro da Juventude",
    quote:
      "<strong>Depois de hoje, você se sente mais preparado para fazer o ENEM?</strong> R: Com certeza, agora estou mais confiante e mais forte para continuar estudando.",
    avatar: "/AULAO_ENEM.webp",
    videoEmbed: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
  },
  {
    name: "Aulão Vem Que tem ENEM",
    location: "Teatro São José",
    program: "Giro da Juventude",
    quote:
      "<strong> Antes de vir para cá, qual era a sua maior dificuldade? </strong> R: Eu estava meio perdido na redação, mas agora, depois daqui, eu estou entendendo melhor. ",
    avatar: "/AULAO_ENEM.webp",
    videoEmbed: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
  },
  {
    name: "Cine Rural",
    location: "Povoado Baixa Fria",
    program: "Giro da Juventude",
    quote:
      "<strong> O que não pode faltar em um evento como esse, secretária? </strong> R: Muita cultura e juventude e um movimento muito importante no audiovisual para a nossa juventude. ",
    avatar: "/CINE_RURAL.webp",
    videoEmbed: "https://www.instagram.com/reel/DXAHT2DChfH/embed",
  },
  {
    name: "Cine Rural",
    location: "Povoado Baixa Fria",
    program: "Giro da Juventude",
    quote:
      "<strong> De uma taxa de 0 a 10, o que você está achando desse evento?</strong> R: Um evento muito incrível é uma iniciativa muito importante, nota mil (1000) para  o evento, para a organização do evento também. CineRural é uma iniciativa muito importante para a comunidade ter toda essa integração. Não só com a comunidade, mas com todos os nossos alunos e eu acredito que foi algo muito maravilhoso para todos que estiveram aqui presente.",
    avatar: "/CINE_RURAL.webp",
    videoEmbed: "https://www.instagram.com/reel/DXAHT2DChfH/embed",
  },
  {
    name: "Semana da Água",
    location: "Lagoa do Retiro",
    program: "Giro da Juventude",
    quote:
      " <strong> Se você pudesse dar um recado para os jovens sobre o meio ambiente, qual seria? </strong> R: Acho que preservar o meio ambiente e cuidar mais da natureza.",
    avatar: "/SEMANA_DA_AGUA.webp",
    videoEmbed: "https://www.instagram.com/reel/DWbh2ShhCz0/embed",
  },
  {
    name: "Semana da Água",
    location: "Lagoa do Retiro",
    program: "Giro da Juventude",
    quote:
      "<strong> Se você pudesse dar um conselho para os jovens em relação ao meio ambiente, qual seria? </strong> R: Cuide do meio ambiente e preserve o nosso futuro.",
    avatar: "/SEMANA_DA_AGUA.webp",
    videoEmbed: "https://www.instagram.com/reel/DWbh2ShhCz0/embed",
  },
  {
    name: "Trilha da Juventude",
    location: "Lagoa do Retiro",
    program: "Giro da Juventude",
    quote:
      "<strong> Para você, qual foi o melhor momento até agora? </strong> R: Eu acho que todos os momentos estão sendo muito importantes. Porque foi um momento diferente onde os alunos saíram da sala de aula e foi um momento coletivo, a gente fez novas amizades e fez a gente dialogar com as pessoas, e conhecer um lugar diferente.",
    avatar: "/TRILHA_DA_JUVENTUDE.webp",
    videoEmbed: "https://www.instagram.com/reel/DYU1flnKEhf/embed",
  },
  {
    name: "Aulão Vem Que tem ENEM",
    location: "Teatro São José",
    program: "Giro da Juventude",
    quote:
      "<strong> O que é que você está achando do aulão vem que tem enem? </strong> R: É muito bom, os professores estão explicando de um jeito que dá para entender muito bem e fica muito mais fácil para gente ficar atento para o ENEM desse ano de 2026 e é mais fácil de aprender com esse aulão que está tendo.",
    avatar: "/AULAO_ENEM.webp",
    videoEmbed: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
  },
  {
    name: "Aulão Vem Que tem ENEM",
    location: "Teatro São José",
    program: "Giro da Juventude",
    quote:
      "<strong> Antes de vir para cá, qual era a sua maior dificuldade? </strong> R: Acho que era vencer eu mesma, e uma das matérias que está sendo falada aqui é matemática, que também  sempre foi uma das minhas maiores dificuldades e que hoje está sendo mostrada de uma forma que não é tão difícil assim",
    avatar: "/AULAO_ENEM.webp",
    videoEmbed: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
  },
  {
    name: "Semana da Água",
    location: "Lagoa do Retiro",
    program: "Giro da Juventude",
    quote:
      "<strong>Secretário, o que o senhor está achando nessa ação da lagoa?</strong> R: Acho uma ação muito importante, além da gente trazer os alunos a gente está conscientizando os alunos. De antemão, quero parabenizar também o secretário de meio ambiente, secretário Arlysson do município, secretário também de recurso hídrico, Keyton Felix. Por essa ação, então a gente precisa fazer mais ações como essa, levar às escolas para que os próprios alunos tenham esse contato com a natureza e que tenham esse contato e esse cuidado com a natureza.",
    avatar: "/SEMANA_DA_AGUA.webp",
    videoEmbed: "https://www.instagram.com/reel/DWbh2ShhCz0/embed",
  },
  {
    name: "CineRural",
    location: "Povoado Baixa Fria",
    program: "giro da juventude",
    quote:
      "<strong> O que você está achando do primeiro CineRural aqui na baixa fria?</strong> R: Estou achando muito legal e muito importante promover esse tipo de atividade para a juventude, promovendo o entrosamento da comunidade junto com a juventude. Uma ideia muito boa em trazer o cinema, porque eu tenho certeza que tem muitas pessoas aqui que nunca tiveram a oportunidade de ir para um cinema e hoje está tendo essa chance.",
    avatar: "/CINE_RURAL.webp",
    videoEmbed: "https://www.instagram.com/reel/DXAHT2DChfH/embed",
  },
  {
    name: "CineRural",
    location: "Povoado Baixa Fria",
    program: "Giro da Juventude",
    quote:
      "<strong> E aí secretário, está achando o que do CineRural?</strong> R: O CineRural está sendo um momento muito importante para a nossa região e para o município de Junqueiro, porque é levar a cultura para os povoados, onde o pessoal está mais distante, porém a prefeitura está presente. Sem contar também com a inclusão porque também está dando acesso a acessibilidade maior as pessoas com deficiência, isso é importante porque é o papel da secretaria da juventude. é uma juventude inclusiva.",
    avatar: "/CINE_RURAL.webp",
    videoEmbed: "https://www.instagram.com/reel/DXAHT2DChfH/embed",
  },
  {
    name: "Semana da Água",
    location: "Lagoa do Retiro",
    program: "giro da juventude",
    quote:
      "<strong>Qual a importância da juventude na natureza?</strong> R: Para mim é importante ter a juventude na natureza, para ajudar a gente se conectar e por sermos mais jovens ajudar entender mais a natureza e criar mais ações para ajudar o meio ambiente.",
    avatar: "/SEMANA_DA_AGUA.webp",
    videoEmbed: "https://www.instagram.com/reel/DWbh2ShhCz0/embed",
  },
];

const ACOES_JUVENTUDE = [
  {
    id: "volta-as-aulas",
    title: "Volta às Aulas 2026",
    logo: "VOLTA_AS_AULAS.webp",
    date: "Fevereiro de 2026",
    location: "Rede Municipal e Estadual",
    stats: "+1.000 Estudantes Impactados",
    videoUrl: "",
    testimonialKey: "Volta às Aulas",
    details:
      "A ação Volta às aulas 2026 consistiu em um circuito de visitas presenciais a todas as escolas das redes municipal e estadual de Junqueiro, marcando o início do ano letivo com uma mensagem de acolhimento. Durante a mobilização, as equipes percorreram as instituições de ensino para dar as boas-vindas aos estudantes, entregando mais de 1.000 canetas personalizadas que traziam citações inspiradoras de grandes pensadores da educação nacional.",
    objectives:
      "O objetivo principal foi incentivar e motivar os alunos para o retorno à rotina escolar, combatendo a evasão e valorizando o ambiente de ensino. A entrega dos materiais simbólicos gerou um impacto positivo direto na autoestima dos jovens, criando um momento de proximidade entre a gestão municipal e os estudantes, e reforçando a mensagem de que a educação é a base para o desenvolvimento do município.",

    // MÚLTIPLOS BLOCOS DE GALERIA PARA ESTA AÇÃO:
    galerias: [
      {
        tituloSecao: "Visitas e Acolhimento Escolar",
        evidences: [
          {
            title: "Mobilização Escolar Presencial",
            image: "/volta_as_aulas_1.webp",
            tag1: "Rede Pública",
            tag2: "+1.000 Kits",
            videoEmbed: "",
          },
          {
            title: "Entrega de Materiais Inspiradores",
            image: "/volta_as_aulas_5.webp",
            tag1: "Fevereiro 2026",
            tag2: "Acolhimento",
          },
          {
            title: "Recepção e Boas-Vindas aos Alunos",
            image: "/volta_as_aulas_3.webp",
            tag1: "Escolas Municipais",
            tag2: "Integração",
          },
          {
            title: "Entrega de Canetas Personalizadas",
            image: "/volta_as_aulas_4.webp",
            tag1: "Mensagens Inspiradoras",
            tag2: "Educação Cidadã",
          },
          {
            title: "Circuito de Visitas nas Escolas Estaduais",
            image: "/volta_as_aulas_2.webp",
            tag1: "Articulação de Rede",
            tag2: "Início do Ano Letivo",
          },
        ],
      },
    ],
  },
  {
    id: "maos-dadas",
    title: "De Mãos Dadas com a Juventude",
    logo: "MAOS_DADAS_LOGO.webp",
    date: "Abril de 2026",
    location: "Junqueiro / Teotônio Vilela",
    stats: "Profissionalização & Esporte",
    videoUrl: "",
    testimonialKey: "Mãos Dadas",
    details:
      "O projeto representou um esforço robusto de investimento financeiro na capacitação profissional e no bem-estar dos jovens junqueirenses. A ação articulou uma parceria com o Senac para a oferta de cursos profissionalizantes gratuitos, incluindo Assistente em Marketing e Vendas, Assistente Administrativo e Técnicas de Maquiagem. Paralelamente, o projeto fomentou o esporte ao viabilizar o uso do espaço do Sest Senat, na cidade de Teotônio Vilela, para a realização de uma rodada de um torneio de basquetebol em conjunto com a Secretaria de Esporte.",
    objectives:
      "A meta central foi inserir a juventude no mercado de trabalho com qualificação prática de excelência, ao mesmo tempo em que se incentivou a saúde e o desenvolvimento humano através do esporte. Essa abordagem dupla impactou as perspectivas locais, impulsionando a geração de renda por meio da profissionalização e fortalecendo a disciplina e o trabalho em equipe proporcionados pelas práticas esportivas.",

    galerias: [
      {
        tituloSecao: "Torneio de Basquete — SEST SENAT",
        evidences: [
          {
            title: "Registro Oficial — De Mãos Dadas com a Juventude",
            image: "/maos_dadas_basquete/maos_dadas_basquete_2.webp",
            tag1: "Abril 2026",
            tag2: "SEST SENAT",
          },
          {
            title: "Mobilização da Equipe Junqueiro Basquetebol",
            image: "/maos_dadas_basquete/maos_dadas_basquete_1.webp",
            tag1: "Teotônio Vilela/AL",
            tag2: "Esporte",
          },
        ],
      },
      {
        tituloSecao:
          "Cursos Profissionalizantes SENAC - Assistente em Marketing e Vendas / Assistente Administrativo",
        evidences: [
          {
            title: "Capacitação em Marketing e Vendas",
            image: "/maos_dadas_assistente/maos_dadas_assistente_6.webp",
            tag1: "Senac / 160h",
            tag2: "Qualificação",
          },
          {
            title: "Capacitação em Marketing e Vendas",
            image: "/maos_dadas_assistente/maos_dadas_assistente_5.webp",
            tag1: "Senac / 160h",
            tag2: "junho 2026",
          },
          {
            title: "Capacitação em Marketing e Vendas",
            image: "/maos_dadas_assistente/maos_dadas_assistente_4.webp",
            tag1: "Senac / 160h",
            tag2: "Qualificação",
          },
          {
            title: "Formação de Assistente Administrativo",
            image: "/maos_dadas_assistente/maos_dadas_assistente_3.webp",
            tag1: "Certificação",
            tag2: "Primeiro Emprego",
          },
          {
            title: "Formação de Assistente Administrativo",
            image: "/maos_dadas_assistente/maos_dadas_assistente_1.webp",
            tag1: "Certificação",
            tag2: "junho 2026",
          },
          {
            title: "Formação de Assistente Administrativo",
            image: "/maos_dadas_assistente/maos_dadas_assistente_2.webp",
            tag1: "Certificação",
            tag2: "Primeiro Emprego",
          },
        ],
      },
      {
        tituloSecao: "Cursos Profissionalizantes SENAC - Técnicas de Maquiagem",
        evidences: [
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_2.webp",
            tag1: "Senac / 40h",
            tag2: "Qualificação",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_11.webp",
            tag1: "Senac / 40h",
            tag2: "julho 2026",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_9.webp",
            tag1: "Senac / 40h",
            tag2: "Qualificação",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_8.webp",
            tag1: "Senac / 40h",
            tag2: "julho 2026",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_3.webp",
            tag1: "Senac / 40h",
            tag2: "Qualificação",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_4.webp",
            tag1: "Senac / 40h",
            tag2: "julho 2026",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_5.webp",
            tag1: "Senac / 40h",
            tag2: "Qualificação",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_6.webp",
            tag1: "Senac / 40h",
            tag2: "julho 2026",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_7.webp",
            tag1: "Senac / 40h",
            tag2: "Qualificação",
          },
          {
            title: "Capacitação em Técnicas de Maquiagem",
            image: "/maos_dadas_maquiagem/maos_dadas_maquiagem_10.webp",
            tag1: "Senac / 40h",
            tag2: "julho 2026",
          },
        ],
      },
    ],
  },

  {
    id: "conexao-maes",
    title: "Conexão Mães",
    logo: "CONEXAO_MAES.webp",
    date: "Maio de 2026",
    location: "Feira livre de Junqueiro",
    stats: "Mobilização Comunitária",
    videoUrl: "",
    testimonialKey: "Conexão Mães",
    details:
      "Idealizada para celebrar o Dia das Mães, a ação promoveu uma blitz interativa e afetiva nas ruas de Junqueiro. A dinâmica envolveu a participação direta dos filhos, que abordaram as mães em espaços públicos para entregar uma flor simbólica, acompanhada de uma mensagem impressa de carinho e reconhecimento.",
    objectives:
      "A meta da ação foi fortalecer os laços familiares e homenagear as mães junqueirenses, valorizando seu papel fundamental na estruturação da juventude. O impacto foi uma mobilização comunitária emocionante, que levou acolhimento para as ruas da cidade e ressaltou a importância do respeito e da afetividade dentro do núcleo familiar.",
    evidences: [
      {
        title: "Ação Afetiva nas Ruas de Junqueiro",
        image: "/conexao_maes/conexao_maes_1.webp",
        tag1: "Maio 2026",
        tag2: "Homenagem",
        videoEmbed: "https://www.instagram.com/reel/DYKFaNpqE3T/embed",
      },
    ],
  },

  {
    id: "cine-rural",
    title: "Cine Rural",
    logo: "CINE_RURAL.webp",
    date: "Junho de 2026",
    location: "Povoado Baixa Fria",
    stats: "Cultura no Campo",
    videoUrl: "https://www.instagram.com/reel/DXAHT2DChfH/embed",
    testimonialKey: "Cine Rural",
    details:
      "Realizado em uma parceria estratégica com a Secretaria Municipal de Cultura, o CineRural levou a experiência da sétima arte para fora do centro urbano, oferecendo sessões de cinema ao ar livre para as comunidades do campo. A estreia ocorreu no povoado Baixa Fria com a exibição do filme (Mussum, o Filmis), contando com a distribuição gratuita de cachorro-quente, refrigerante e pipoca para garantir uma experiência completa.",
    objectives:
      "O objetivo do projeto foi democratizar o acesso ao lazer e à cultura, descentralizando os serviços municipais e integrando a população das áreas rurais. O sucesso e a forte adesão da comunidade na edição inaugural geraram um sentimento de pertencimento e inclusão social, consolidando a viabilidade do projeto para a sua futura expansão a outros povoados do município.",
    evidences: [
      {
        title: "Sessão de Cinema ao Ar Livre",
        image: "/CINE_RURAL.webp",
        tag1: "Baixa Fria",
        tag2: "Cultura & Juventude",
        videoEmbed: "https://www.instagram.com/reel/DXAHT2DChfH/embed",
      },
      {
        title: "Sessão de Cinema ao Ar Livre",
        image: "/cine_rural/cine_rural (1).webp",
        tag1: "Baixa Fria",
        tag2: "secretários",
      },
      {
        title: "Sessão de Cinema ao Ar Livre",
        image: "/cine_rural/cine_rural (3).webp",
        tag1: "Baixa Fria",
        tag2: "Pipoca e diversão",
      },
      {
        title: "Sessão de Cinema ao Ar Livre",
        image: "/cine_rural/cine_rural (4).webp",
        tag1: "Baixa Fria",
        tag2: "Cultura & Pipoca",
      },
      {
        title: "Sessão de Cinema ao Ar Livre",
        image: "/cine_rural/cine_rural (5).webp",
        tag1: "Baixa Fria",
        tag2: "Mussum, o filmis ",
      },
      {
        title: "Sessão de Cinema ao Ar Livre",
        image: "/cine_rural/cine_rural (5).webp",
        tag1: "Baixa Fria",
        tag2: "Mussum, o filmis ",
      },
    ],
  },

  {
    id: "aulao-enem",
    title: "Aulão Vem Que Tem ENEM",
    logo: "AULAO_ENEM.webp",
    date: "Junho de 2026",
    location: "Teatro São José",
    stats: "+250 alunos",
    videoUrl: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
    testimonialKey: "Aulão",
    details:
      "A segunda edição do projeto estruturou uma série de aulas preparatórias focadas em democratizar o acesso aos conteúdos cobrados no Exame Nacional do Ensino Médio (ENEM). Realizada a partir de uma articulação conjunta entre a Secretaria Municipal de Educação, o NUCA e as Escolas Estaduais Padre Aurélio Góis e Maria Liege de Albuquerque Tavares, a ação revisou de forma acessível todas as áreas de conhecimento e disciplinas da prova.",
    objectives:
      "O objetivo do programa foi nivelar as oportunidades e oferecer suporte pedagógico de qualidade para que os estudantes da rede pública ingressem no ensino superior. O impacto direto da iniciativa foi a elevação da confiança e do preparo acadêmico dos alunos, estabelecendo um ambiente de apoio mútuo que incentiva os jovens de Junqueiro a buscarem ativamente o acesso às universidades.",
    galerias: [
      {
        tituloSecao:
          "2ª Edição - Aulão Vem Que Tem ENEM 2026 - Matemática e Redação",
        evidences: [
          {
            title: "Imersão Preparatória no Teatro São José",
            image: "/aulao_enem/aulao_vem_que_tem_enem (2).webp",
            tag1: "ENEM 2026",
            tag2: "Super Time",
            videoEmbed: "",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (1).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (11).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (12).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (13).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (14).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (15).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (16).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (17).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (18).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (19).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (20).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
        ],
      },
      {
        tituloSecao:
          "2ª Edição - Aulão Vem Que Tem ENEM 2026 - Biologia, Química, Filosofia, Sociologia, Geografia e História ",
        evidences: [
          {
            title: "Imersão Preparatória no Teatro São José",
            image: "/aulao_1.webp",
            tag1: "ENEM 2026",
            tag2: "Super Time",
            videoEmbed: "https://www.instagram.com/reel/DXpLXE9ivJT/embed",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (3).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (4).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (5).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (6).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (7).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (8).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (9).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
          {
            title: "Revisão Intensiva com Professores",
            image: "/aulao_enem/aulao_vem_que_tem_enem (10).webp",
            tag1: "Preparação",
            tag2: "Ensino Superior",
          },
        ],
      },
    ],
  },

  {
    id: "maio-amarelo",
    title: "Maio Amarelo",
    logo: "MAIO_AMARELO_LOGO.webp",
    date: "Maio de 2026",
    location: "Vias Públicas de Junqueiro",
    stats: "Blitz Educativa",
    videoUrl: "",
    testimonialKey: "Maio Amarelo",
    details:
      "Inserida na campanha nacional de conscientização, a blitz do Maio Amarelo mobilizou os jovens para uma ação educativa no trânsito de Junqueiro. As equipes distribuíram panfletos informativos focados em prevenção, atitudes corretas ao volante e comportamentos de risco a serem evitados. O projeto contou com a participação ativa dos adolescentes do NUCA, que confeccionaram cartazes de conscientização exibidos durante as abordagens.",
    objectives:
      "A meta primordial foi atuar na educação para o trânsito visando a redução de acidentes, feridos e mortes no município. O envolvimento do NUCA garantiu um impacto ampliado, pois transformou os próprios jovens em agentes de conscientização, educando os motoristas locais e promovendo uma cultura de responsabilidade e respeito à vida nas vias públicas.",
    evidences: [
      {
        title: "Conscientização no Trânsito com o NUCA",
        image: "/maio_amarelo.webp",
        tag1: "Maio Amarelo",
        tag2: "Prevenção",
      },
      {
        title: "Conscientização no Trânsito com o NUCA",
        image: "/maio_amarelo/maio_amarelo (1).webp",
        tag1: "Maio Amarelo",
        tag2: "Junqueiro/AL",
      },
      {
        title: "Conscientização no Trânsito com o NUCA",
        image: "/maio_amarelo/maio_amarelo (2).webp",
        tag1: "Maio Amarelo",
        tag2: "Mobilização",
      },
      {
        title: "Conscientização no Trânsito com o NUCA",
        image: "/maio_amarelo/maio_amarelo (3).webp",
        tag1: "Maio Amarelo",
        tag2: "Sec. Segurança",
      },
      {
        title: "Conscientização no Trânsito com o NUCA",
        image: "/maio_amarelo/maio_amarelo (4).webp",
        tag1: "Maio Amarelo",
        tag2: "NUCA",
      },
    ],
  },

  {
    id: "trilha-juventude",
    title: "Trilha da Juventude",
    logo: "TRILHA_DA_JUVENTUDE.webp",
    date: "Maio a Agosto de 2026",
    location: "Lagoa do Retiro",
    stats: "+1.000 Alunos na Expedição",
    videoUrl: "https://www.instagram.com/reel/DYU1flnKEhf/embed",
    testimonialKey: "Trilha",
    details:
      "A Trilha da Juventude foi um projeto comunitário realizado na Lagoa do Retiro, em Junqueiro, focado em promover o protagonismo e a integração dos jovens locais. A iniciativa exigiu forte articulação com escolas e departamentos municipais, englobando a elaboração de planos oficiais, cronogramas de atividades, roteiros e comunicações institucionais para garantir o sucesso do evento.",
    objectives:
      "Conectar os jovens à natureza, promover a educação ambiental na prática e valorizar as tradições locais, como o artesanato da comunidade. Através da Trilha da Juventude cumprimos com o objetivo de levar os alunos a conhecerem a riqueza local e a importância histórica da nossa lagoa.",
    galerias: [
      {
        tituloSecao:
          "Evidência - Mobilização das Escolas Municipais/Estaduais e Secretaria do Meio Ambiente na preservação da Lagoa do Retiro",
        evidences: [
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (19).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (5).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (8).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (11).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (12).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (14).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (16).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (17).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (18).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (24).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
        ],
      },
      {
        tituloSecao:
          "Aprendizado sobre a fauna e flora local, cultura do balaio e carimbó.",
        evidences: [
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (1).webp",
            tag1: "Cultura",
            tag2: "Trilha da Juventude",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (2).webp",
            tag1: "Cultura",
            tag2: "Trilha da Juventude",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (3).webp",
            tag1: "Fauna",
            tag2: "Trilha da Juventude",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (4).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (6).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (7).webp",
            tag1: "Flora",
            tag2: "Trilha da Juventude",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (10).webp",
            tag1: "Flora",
            tag2: "Trilha da Juventude",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (13).webp",
            tag1: "Flora",
            tag2: "Trilha da Juventude",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (15).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (22).webp",
            tag1: "Flora",
            tag2: "Trilha da Juventude",
            videoEmbed: "",
          },
        ],
      },
      {
        tituloSecao: "Cartazes de conscientização e participação ativa do NUCA",
        evidences: [
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (9).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (20).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (21).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
          {
            title: "Expedição Ecológica na lagoa do Retiro",
            image: "/trilha_da_juventude/trilha_da_juventude (23).webp",
            tag1: "Educação Ambiental",
            tag2: "Trilha",
            videoEmbed: "",
          },
        ],
      },
    ],
  },

  {
    id: "arraia-juventude",
    title: "Arraiá da Juventude",
    logo: "ARRAIA_DA_JUVENTUDE_LOGO.webp",
    date: "Junho de 2026",
    location: "Ginásio Hidemburgo Pereira",
    stats: "+500 pessoas no ginásio",
    videoUrl: "",
    testimonialKey: "Arraiá",
    details:
      "O Arraiá da Juventude conseguiu superar as expectativas esperadas por nós, atingindo um público acima do esperado. Foi transmitido o jogo da Copa do Mundo entre Brasil e Escócia em um telão no Ginásio Hidemburgo Pereira, enquanto eram vendidas comidas típicas do período junino pelos alunos da Escola Padre Aurélio Góis. Logo após o jogo, tivemos apresentação de quadrilha junina e atrações musicais.",
    objectives:
      "Celebração cultural que une as tradições das festas populares ao convívio da juventude. Resgatar e manter vivas as tradições juninas, proporcionando um ambiente seguro de festa, com música, dança e integração entre os jovens de várias escolas.",
    galerias: [
      {
        tituloSecao: "Copa do Mundo 2026 - Brasil X Escócia, torcida animada!",
        evidences: [
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (1).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (2).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (3).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (4).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (13).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (14).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (15).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (16).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (17).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (18).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (19).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (20).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (21).webp",
            tag1: "Copa do Mundo 2026",
            tag2: "Brasil",
          },
        ],
      },
      {
        tituloSecao:
          "Festival da cultura junina, com quadrilha, comidas típicas e muita dança",
        evidences: [
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (6).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (7).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (8).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (9).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (10).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (11).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (12).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (5).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (22).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (23).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
          {
            title: "Torcida Verde e Amarela e Cultura Junina",
            image: "/arraia_da_juventude/arraia_da_juventude (24).webp",
            tag1: "São João 2026",
            tag2: "Cultura",
          },
        ],
      },
    ],
  },

  {
    id: "festival-juventude",
    title: "II Festival da Juventude",
    logo: "logo-do-festival.webp",
    date: "Agosto de 2026",
    location: "Ruas & Ginásio de Junqueiro",
    stats: "Juventude Inclusiva",
    videoUrl: "",
    testimonialKey: "Festival",
    details:
      "O Festival da Juventude foi realizado do período de 31 de julho à 29 de agosto, e contou com ações de integração entre os jovens do município de Junqueiro, fortalecendo a comunidade local e desenvolvendo o espírito desportivo e de conexão com diversas áreas. Realizamos o Desfile da Juventude com a temática da Juventude inclusiva, homenageando os jovens com deficiências do nosso município.",
    objectives:
      "Grande celebração que movimenta o município com um extenso cronograma de atividades culturais, esportivas, inclusão social e ações de capacitação. Promovendo a integração social, valorizar o protagonismo jovem e a inclusão das Pessoas com Deficiência (PCD).",
    galerias: [
      {
        tituloSecao:
          "Abertura oficial do II Festival da Juventude de Junqueiro - Desfile da Juventude",
        evidences: [
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (4).webp",
            tag1: "Agosto 2026",
            tag2: "Inclusão PCD",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (15).webp",
            tag1: "Agosto 2026",
            tag2: "Equipe de Apoio",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (1).webp",
            tag1: "Agosto 2026",
            tag2: "escola Francisco de Jesus",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (2).webp",
            tag1: "Agosto 2026",
            tag2: "banda fanfarra",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (3).webp",
            tag1: "Agosto 2026",
            tag2: "Sec. Educação",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (5).webp",
            tag1: "Agosto 2026",
            tag2: "Equipe EcoBem",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (6).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Padre Aurélio Góis",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (7).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Divina Pastora",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (8).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Maria Liége",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (9).webp",
            tag1: "Agosto 2026",
            tag2: "Escola José Nunes",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (10).webp",
            tag1: "Agosto 2026",
            tag2: "sest senat",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (11).webp",
            tag1: "Agosto 2026",
            tag2: "nuca",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (12).webp",
            tag1: "Agosto 2026",
            tag2: "Serviço Social",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (13).webp",
            tag1: "Agosto 2026",
            tag2: "certificados",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (14).webp",
            tag1: "Agosto 2026",
            tag2: "jovem destaque",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (16).webp",
            tag1: "Agosto 2026",
            tag2: "Atlético Junqueirense",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (17).webp",
            tag1: "Agosto 2026",
            tag2: "Instituto Elos",
          },
          {
            title: "Abertura Oficial e Desfile Temático",
            image:
              "/festival_juventude/desfile_festival/desfile_festival (18).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Agrícola São Francisco de Assis",
          },
        ],
      },
      {
        tituloSecao:
          "II Festival da Juventude de Junqueiro - Torneio de Futsal ",
        evidences: [
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (1).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (2).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (14).webp",
            tag1: "Agosto 2026",
            tag2: "torneio de Futsal",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (3).webp",
            tag1: "Agosto 2026",
            tag2: "lanche",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (4).webp",
            tag1: "Agosto 2026",
            tag2: "nova esperança",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (5).webp",
            tag1: "Agosto 2026",
            tag2: "nova esperança",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (6).webp",
            tag1: "Agosto 2026",
            tag2: "francisco de Jesus",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (7).webp",
            tag1: "Agosto 2026",
            tag2: "Atlético Junqueirense",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (8).webp",
            tag1: "Agosto 2026",
            tag2: "Nova Esperança",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (9).webp",
            tag1: "Agosto 2026",
            tag2: "União Brejo dos Bois",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (10).webp",
            tag1: "Agosto 2026",
            tag2: "Francisco de Jesus",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (11).webp",
            tag1: "Agosto 2026",
            tag2: "torneio de Futsal",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (12).webp",
            tag1: "Agosto 2026",
            tag2: "Sec. Juventude",
          },
          {
            title: "Torneio de Futsal",
            image:
              "/festival_juventude/campeonato_futsal/campeonato_futsal (13).webp",
            tag1: "Agosto 2026",
            tag2: "Sec. Juventude",
          },
        ],
      },
      {
        tituloSecao:
          "II Festival da Juventude de Junqueiro - Torneio de Basquete 3x3 ",
        evidences: [
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (6).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (1).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (2).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (3).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (4).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (5).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (7).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (8).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (9).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (10).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
          {
            title: "Torneio de Basquete 3x3",
            image:
              "/festival_juventude/basquete_festival/basquete_festival (11).webp",
            tag1: "Agosto 2026",
            tag2: "Premiação",
          },
        ],
      },
      {
        tituloSecao:
          "II Festival da Juventude de Junqueiro - Gincana da Juventude com as Escolas",
        evidences: [
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (3).webp",
            tag1: "Agosto 2026",
            tag2: "organização",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (4).webp",
            tag1: "Agosto 2026",
            tag2: "NUCA",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (5).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Padre Aurélio Góis",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (6).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Agrícola São Francisco de Assis",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (7).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Maria das Mercês",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (8).webp",
            tag1: "Agosto 2026",
            tag2: "Escola José Nunes",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (9).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Francisco de Jesus",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (10).webp",
            tag1: "Agosto 2026",
            tag2: "Escola Mônica Rosa",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (1).webp",
            tag1: "Agosto 2026",
            tag2: "2° Lugar",
          },
          {
            title: "Gincana da Juventude",
            image:
              "/festival_juventude/gincana_festival/gincana_festival (2).webp",
            tag1: "Agosto 2026",
            tag2: "3° lugar",
          },
        ],
      },
      {
        tituloSecao:
          "II Festival da Juventude de Junqueiro - Campeonato de Judô em Junqueiro",
        evidences: [
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (1).webp",
            tag1: "Agosto 2026",
            tag2: "Arbitragem",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (2).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (3).webp",
            tag1: "Agosto 2026",
            tag2: "instituto elos",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (4).webp",
            tag1: "Agosto 2026",
            tag2: "superação",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (5).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (6).webp",
            tag1: "Agosto 2026",
            tag2: "kaizen",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (7).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (8).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (9).webp",
            tag1: "Agosto 2026",
            tag2: "almoço",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (10).webp",
            tag1: "Agosto 2026",
            tag2: "medalhas",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (11).webp",
            tag1: "Agosto 2026",
            tag2: "medalhas",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (12).webp",
            tag1: "Agosto 2026",
            tag2: "arbitragem",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (13).webp",
            tag1: "Agosto 2026",
            tag2: "kaizen judô clube",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (14).webp",
            tag1: "Agosto 2026",
            tag2: "instituto elos",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (15).webp",
            tag1: "Agosto 2026",
            tag2: "projeto social de judô faixa preta",
          },
          {
            title: "Campeonato de Judô",
            image: "/festival_juventude/judo_festival/judo_festival (16).webp",
            tag1: "Agosto 2026",
            tag2: "hino nacional",
          },
        ],
      },
      {
        tituloSecao:
          "II Festival da Juventude de Junqueiro - Campeonato de Jiu-jitsu em Junqueiro",
        evidences: [
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (1).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (2).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (3).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (4).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (5).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (6).webp",
            tag1: "Agosto 2026",
            tag2: "arbitragem",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (7).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (8).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (9).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (10).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (11).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (12).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (13).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (14).webp",
            tag1: "Agosto 2026",
            tag2: "saúde",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (15).webp",
            tag1: "Agosto 2026",
            tag2: "competição",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (16).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (17).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (18).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image:
              "/festival_juventude/jiu_jitsu_festival/jiu_jitsu_festival (19).webp",
            tag1: "Agosto 2026",
            tag2: "premiação",
          },
        ],
      },
      {
        tituloSecao:
          "II Festival da Juventude de Junqueiro - Mais Sangue, Mais Vida (coleta de sangue)",
        evidences: [
          {
            title: "Campeonato de Jiu-Jitsu",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (1).webp",
            tag1: "Agosto 2026",
            tag2: "coleta",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (2).webp",
            tag1: "Agosto 2026",
            tag2: "coleta",
          },
          {
            title: "Campeonato de Jiu-Jitsu",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (3).webp",
            tag1: "Agosto 2026",
            tag2: "coleta",
          },
        ],
      },
      {
        tituloSecao:
          "II Festival da Juventude de Junqueiro - Juventude em Cristo",
        evidences: [
          {
            title: "Juventude em Cristo",
            image:
              "/festival_juventude/juventude_em_cristo/1-juventude_em_cristo _1_.webp",
            tag1: "Agosto 2026",
            tag2: "Religião",
          },
          {
            title: "Juventude em Cristo",
            image:
              "/festival_juventude/juventude_em_cristo/2-juventude_em_cristo _2_.webp",
            tag1: "Agosto 2026",
            tag2: "Religião",
          },
        ],
      },
    ],
  },

  {
    id: "mais-sangue-mais-vida",
    title: "Mais Sangue, Mais Vida",
    logo: "mais_sangue_mais_vida.webp",
    date: "Agosto de 2026",
    location: "Hospital Municipal Teófilo Pereira",
    stats: "Parceria com HEMOAL",
    videoUrl: "",
    testimonialKey: "Sangue",
    details:
      "A continuação da ação Mais Sangue Mais Vida foi realizada no mês de agosto como parte da programação do Festival da Juventude. Nela, trouxemos os profissionais do HEMOAL para o Hospital Municipal Teófilo Pereira, no dia 18 de agosto, para realizar a doação de sangue, atingindo a meta esperada ao final do dia.",
    objectives:
      "Campanha de conscientização e mobilização da juventude junqueirense para o incentivo à doação de sangue. Engajar os jovens na causa da doação de sangue, promovendo a solidariedade, salvando vidas e ajudando a manter os estoques dos bancos de sangue da região sempre abastecidos.",
    galerias: [
      {
        tituloSecao:
          "Blitz de conscientização para importância de doação de sangue",
        evidences: [
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (1).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (2).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (3).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (4).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (5).webp",
            tag1: "Sec. Segurança",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (6).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (7).webp",
            tag1: "Sec. Saúde",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (8).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (9).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (10).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (11).webp",
            tag1: "Solidariedade",
            tag2: "Blitz",
          },
        ],
      },
      {
        tituloSecao: "Coleta de Sangue com equipe HEMOAL",
        evidences: [
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (12).webp",
            tag1: "Hospital Municipal",
            tag2: "HEMOAL",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (13).webp",
            tag1: "Hospital Municipal",
            tag2: "HEMOAL",
          },
          {
            title: "Mobilização para Doação de Sangue",
            image: "/mais_sangue_mais_vida/mais_sangue_mais_vida (14).webp",
            tag1: "Hospital Municipal",
            tag2: "HEMOAL",
          },
        ],
      },
    ],
  },

  {
    id: "torneio-de-penaltis",
    title: "2º Torneio de Pênaltis",
    logo: "/torneio_de_penaltis/torneio_de_penaltis_logo.webp",
    date: "Dezembro de 2026",
    location: "Campo do Riachão",
    stats: "Parceria com Secretaria do Esporte",
    videoUrl: "",
    testimonialKey: "Torneio",
    details:
      "A segunda edição do Torneio de Pênaltis foi realizada no Campo do Riachão, no povoado Riachão, por meio de uma parceria entre a Secretaria Municipal de Juventude e a Secretaria Municipal de Esporte. Dando continuidade ao trabalho iniciado na primeira edição, a iniciativa reuniu jovens atletas e moradores da comunidade em um momento marcado pelo espírito esportivo, lazer e integração.",
    objectives:
      "Promover e fortalecer a prática esportiva no povoado Riachão, garantindo a continuidade das ações de incentivo ao esporte iniciadas na edição anterior. O evento busca integrar os jovens da região, valorizar os talentos locais e proporcionar uma programação saudável de lazer e protagonismo juvenil.",
    galerias: [
      {
        tituloSecao: "Disputas e integração esportiva no Campo do Riachão",
        evidences: [
          {
            title: "2º Torneio de Pênaltis no Povoado Riachão",
            image: "/torneio_de_penaltis/torneio_de_penaltis_3.webp",
            tag1: "Esporte",
            tag2: "Riachão",
          },
          {
            title: "Parceria com a Secretaria Municipal de Esporte",
            image: "/torneio_de_penaltis/torneio_de_penaltis_2.webp",
            tag1: "Juventude",
            tag2: "Integração",
          },
          {
            title: "Jovens atletas em ação durante o torneio",
            image: "/torneio_de_penaltis/torneio_de_penaltis_1.webp",
            tag1: "Lazer",
            tag2: "2ª Edição",
          },
        ],
      },
    ],
  },
];

// --- SVG ICON PROVIDER ---

function getSvgIcon(name, customClass = "h-5 w-5") {
  const icons = {
    "id-card": `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.333 0 4 .667 4 2v1H5v-1c0-1.333 2.667-2 4-2z"/></svg>`,
    "graduation-cap": `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-5.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>`,
    code: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>`,
    languages: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 11.37 7.31 16.5 3 18.75" /></svg>`,
    "book-open": `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>`,
    library: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>`,
    palette: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>`,
    briefcase: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>`,
    calendar: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>`,
    phone: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>`,
    mail: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>`,
    "map-pin": `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
    search: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>`,
    "arrow-right": `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>`,
    "check-circle": `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    award: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>`,
    info: `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
    instagram: `<svg class="${customClass}" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
  };
  return (
    icons[name] ||
    `<svg class="${customClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
  );
}

function getColorClasses(colorName) {
  const map = {
    blue: {
      bg: "bg-blue-50 text-blue-700 border-blue-100",
      pill: "bg-[#092986]/10 text-[#092986]",
      hover: "hover:border-blue-300 hover:shadow-blue-50",
    },
    emerald: {
      bg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      pill: "bg-emerald-100 text-emerald-800",
      hover: "hover:border-emerald-300 hover:shadow-emerald-50",
    },
    indigo: {
      bg: "bg-indigo-50 text-indigo-700 border-indigo-100",
      pill: "bg-indigo-100 text-indigo-800",
      hover: "hover:border-indigo-300 hover:shadow-indigo-50",
    },
    violet: {
      bg: "bg-violet-50 text-violet-700 border-violet-100",
      pill: "bg-violet-100 text-violet-800",
      hover: "hover:border-violet-300 hover:shadow-violet-50",
    },
    amber: {
      bg: "bg-amber-50 text-amber-700 border-amber-100",
      pill: "bg-amber-100 text-amber-800",
      hover: "hover:border-amber-300 hover:shadow-amber-50",
    },
    cyan: {
      bg: "bg-cyan-50 text-cyan-700 border-cyan-100",
      pill: "bg-cyan-100 text-cyan-800",
      hover: "hover:border-cyan-300 hover:shadow-cyan-50",
    },
    rose: {
      bg: "bg-rose-50 text-rose-700 border-rose-100",
      pill: "bg-rose-100 text-rose-800",
      hover: "hover:border-rose-300 hover:shadow-rose-50",
    },
    orange: {
      bg: "bg-orange-50 text-orange-700 border-orange-100",
      pill: "bg-orange-100 text-orange-800",
      hover: "hover:border-orange-300 hover:shadow-orange-50",
    },
  };
  return map[colorName] || map.blue;
}

// --- APP ROUTING & CORE ENGINE ---

const appContainer = document.getElementById("app");

// Hamburger Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const hamburgerIcon = document.getElementById("hamburger-icon");
const closeIcon = document.getElementById("close-icon");

if (mobileMenuBtn && mobileMenu && hamburgerIcon && closeIcon) {
  mobileMenuBtn.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.contains("hidden");
    if (isHidden) {
      mobileMenu.classList.remove("hidden");
      hamburgerIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
    } else {
      mobileMenu.classList.add("hidden");
      hamburgerIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    }
  });

  // Close menu on navigation click
  document.addEventListener("click", (e) => {
    if (e.target.closest(".mobile-nav-link")) {
      mobileMenu.classList.add("hidden");
      hamburgerIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    }
  });
}

// --- THEME TOGGLE LOGIC ---
const themeToggleBtn = document.getElementById("theme-toggle");
const darkIcon = document.getElementById("theme-toggle-dark-icon");
const lightIcon = document.getElementById("theme-toggle-light-icon");

if (themeToggleBtn && darkIcon && lightIcon) {
  // Define o ícone inicial correto com base na classe 'dark' no documento
  if (document.documentElement.classList.contains("dark")) {
    lightIcon.classList.remove("hidden");
  } else {
    darkIcon.classList.remove("hidden");
  }

  themeToggleBtn.addEventListener("click", function () {
    // Alterna a exibição dos ícones
    darkIcon.classList.toggle("hidden");
    lightIcon.classList.toggle("hidden");

    // Alterna o tema e salva a preferência
    if (document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  });
}

// Highlight Current Active Navigation Link
function updateNavigationActiveState(route) {
  // Desktop Header Links
  const links = document.querySelectorAll(".nav-link");
  links.forEach((link) => {
    const dataRoute = link.getAttribute("data-route");
    if (dataRoute === route) {
      link.classList.remove("text-slate-600");
      link.classList.add("text-[#092986]", "bg-slate-100/80");
    } else {
      link.classList.add("text-slate-600");
      link.classList.remove("text-[#092986]", "bg-slate-100/80");
    }
  });

  // Mobile Menu Links
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  mobileLinks.forEach((link) => {
    const dataRoute = link.getAttribute("data-route");
    if (dataRoute === route) {
      link.classList.remove("text-slate-700");
      link.classList.add(
        "text-[#092986]",
        "bg-blue-50/50",
        "border-l-4",
        "border-[#092986]",
      );
    } else {
      link.classList.add("text-slate-700");
      link.classList.remove(
        "text-[#092986]",
        "bg-blue-50/50",
        "border-l-4",
        "border-[#092986]",
      );
    }
  });
}

// Show standard elegant toast notifications
function triggerToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const id = "toast-" + Math.random().toString(36).substr(2, 9);
  const color = type === "success" ? "bg-emerald-600" : "bg-red-600";
  const icon = type === "success" ? "check-circle" : "info";

  const toastHtml = `
    <div id="${id}" class="flex items-center gap-3 p-4 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-800 transition-all duration-300 transform translate-y-2 opacity-0 pointer-events-auto max-w-sm">
      <div class="h-6 w-6 text-emerald-400 shrink-0">
        ${getSvgIcon(icon, "h-6 w-6")}
      </div>
      <p class="text-sm font-medium leading-tight">${message}</p>
      <button onclick="document.getElementById('${id}').remove()" class="text-slate-400 hover:text-white font-bold ml-2 text-lg">×</button>
    </div>
  `;

  container.insertAdjacentHTML("beforeend", toastHtml);

  // Trigger Animation Frame
  setTimeout(() => {
    const element = document.getElementById(id);
    if (element) {
      element.classList.remove("translate-y-2", "opacity-0");
    }
  }, 50);

  // Auto Dismiss
  setTimeout(() => {
    const element = document.getElementById(id);
    if (element) {
      element.classList.add("opacity-0", "translate-y-1");
      setTimeout(() => element.remove(), 300);
    }
  }, 4500);
}

// --- AUTHENTICATION & USER STATE ---
let currentUser = null;

function getAuthToken() {
  return localStorage.getItem("smj_auth_token");
}

function setAuthToken(token) {
  if (token) {
    localStorage.setItem("smj_auth_token", token);
  } else {
    localStorage.removeItem("smj_auth_token");
  }
}

window.logoutUser = function () {
  setAuthToken(null);
  currentUser = null;
  renderHeaderUserState(null);
  triggerToast("Você saiu da sua conta.");
  window.location.hash = "#/";
};

function renderHeaderUserState(user) {
  const desktopContainer = document.getElementById("auth-header-desktop");
  const mobileContainer = document.getElementById("auth-header-mobile");

  if (!desktopContainer || !mobileContainer) return;

  if (user) {
    const firstName = user.nome ? user.nome.split(" ")[0] : "Jovem";
    const avatarHtml = user.fotoUrl
      ? `<img src="${user.fotoUrl}" alt="${firstName}" class="h-8 w-8 rounded-full object-cover border border-slate-200" referrerpolicy="no-referrer" />`
      : `<div class="h-8 w-8 rounded-full bg-[#e6af00] text-slate-900 flex items-center justify-center font-black text-xs">${firstName.charAt(0)}</div>`;

    desktopContainer.innerHTML = `
      <a href="#/perfil" class="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700">
        ${avatarHtml}
        <span class="text-sm font-bold text-slate-800 dark:text-white">${firstName}</span>
      </a>
    `;

    mobileContainer.innerHTML = `
      <a href="#/perfil" class="mobile-nav-link flex items-center justify-center gap-3 w-full py-2.5 px-4 bg-slate-100 dark:bg-slate-800 rounded-lg font-bold text-slate-900 dark:text-white">
        ${avatarHtml}
        <span>Meu Perfil (${firstName})</span>
      </a>
    `;
  } else {
    desktopContainer.innerHTML = `
      <a href="#/login" class="px-4 py-2.5 border-2 border-[#092986] text-[#092986] dark:border-blue-400 dark:text-blue-400 hover:bg-[#092986] hover:text-white rounded-lg text-sm font-bold transition-all">
        Entrar
      </a>
    `;

    mobileContainer.innerHTML = `
      <a href="#/login" class="mobile-nav-link w-full py-3 border-2 border-[#092986] text-[#092986] dark:border-blue-400 dark:text-blue-400 rounded-lg text-center font-bold block">
        Entrar na Conta
      </a>
    `;
  }
}

async function initAuth() {
  const token = getAuthToken();
  if (!token) {
    renderHeaderUserState(null);
    return;
  }

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/usuarios/me`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (response.ok) {
      currentUser = await response.json();
      renderHeaderUserState(currentUser);
    } else {
      // Token expirado ou inválido
      setAuthToken(null);
      currentUser = null;
      renderHeaderUserState(null);
    }
  } catch (error) {
    console.error("Erro ao validar sessão:", error);
  }
}

// Acorda o back-end no Render silenciosamente assim que o portal abre
function pingBackendSilencioso() {
  fetch(`${import.meta.env.VITE_API_URL}/api/health`).catch(() => {});
}

// Exibe a tela do próprio portal enquanto aguarda o servidor responder e só então redireciona
window.iniciarLoginSocial = async function (provider) {
  const providerNome = provider === "google" ? "Google" : "Facebook";

  appContainer.innerHTML = `
    <section class="max-w-md mx-auto px-4 py-24 text-center">
      <div class="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6">
        <div class="h-14 w-14 border-4 border-[#092986] border-t-transparent rounded-full animate-spin mx-auto"></div>
        <div class="space-y-2">
          <span class="inline-block px-3 py-1 bg-blue-50 text-[#092986] text-xs font-extrabold uppercase rounded-full tracking-wider">
            Conexão Segura
          </span>
          <h2 class="text-2xl font-black text-slate-900">Conectando com ${providerNome}...</h2>
          <p class="text-sm text-slate-500 leading-relaxed">
            Estamos preparando o acesso seguro ao Portal da Juventude. Isso leva apenas alguns instantes.
          </p>
        </div>
      </div>
    </section>
  `;

  try {
    // Aguarda a resposta do /api/health para garantir que o Render está acordado antes de navegar
    await fetch(`${import.meta.env.VITE_API_URL}/api/health`);
  } catch (e) {
    // Mesmo se falhar, segue com o fluxo OAuth2
  }

  window.location.href = `${import.meta.env.VITE_API_URL}/oauth2/authorization/${provider}`;
};

// Open News Details Modal Popup
window.openNewsModal = function (id) {
  // Open Instagram Video Modal
  const newsItem = NEWS.find((item) => item.id === id);
  if (!newsItem) return;

  const existingModal = document.getElementById("news-modal");
  if (existingModal) existingModal.remove();

  const modalHtml = `
    <!-- DIV PRINCIPAL DO MODAL -->
    <div id="news-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in transition-opacity">
      
      <!-- CAIXA BRANCA DO CONTEÚDO -->
      <div class="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col relative animate-scale-up border border-slate-800/10">
        
        <!-- Botão de Fechar Flutuante -->
        <button onclick="document.getElementById('news-modal').remove()" class="absolute top-4 right-4 z-30 bg-black/30 hover:bg-black/50 text-white rounded-full p-2.5 backdrop-blur-md transition-colors shadow-lg focus:outline-none" aria-label="Fechar Modal">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <!-- Capa da Notícia (Substitui o topo azul antigo) -->
        <div class="relative w-full h-64 sm:h-80 bg-slate-100 shrink-0">
           <img src="${newsItem.image}" alt="${newsItem.title}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/800x600/092986/FFFFFF/webp?text=Notícia'" />
           
           <!-- Degradê para leitura do texto -->
           <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
           
           <!-- Título sobreposto na imagem -->
           <div class="absolute bottom-0 left-0 w-full p-6 md:p-8">
             <span class="inline-block px-3.5 py-1.5 bg-[#e6af00] text-slate-950 text-xs font-black uppercase rounded-lg tracking-wider mb-3 shadow-md">${newsItem.category}</span>
             <h3 class="text-2xl md:text-3xl font-black text-white leading-tight tracking-tight drop-shadow-lg">${newsItem.title}</h3>
           </div>
        </div>

        <!-- Corpo do Texto -->
        <div class="p-6 md:p-8 space-y-6">
          <div class="flex items-center gap-2 text-[#092986] text-sm font-extrabold uppercase tracking-wider">
            ${getSvgIcon("calendar", "h-5 w-5")}
            <span>Publicado em: ${newsItem.date}</span>
          </div>

          <div class="text-slate-700 text-base md:text-lg leading-relaxed space-y-5">
            ${newsItem.content}
          </div>

          <!-- Rodapé do Modal -->
          <div class="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-slate-100 mt-8">
            <span class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Fonte Oficial: Sec. de Juventude</span>
            <button onclick="document.getElementById('news-modal').remove()" class="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-sm font-extrabold transition-colors">
              Fechar Comunicado
            </button>
          </div>
        </div>

      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHtml);

  // Fecha o modal ao clicar fora da caixa branca
  document.getElementById("news-modal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) {
      e.currentTarget.remove();
    }
  });
};
window.openVideoModal = function (embedUrl) {
  const existingModal = document.getElementById("video-modal");
  if (existingModal) existingModal.remove();

  const modalHtml = `
    <div id="video-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fade-in transition-opacity">
      <div class="bg-white rounded-xl w-full max-w-sm sm:max-w-md overflow-hidden shadow-2xl relative flex flex-col animate-scale-up border border-slate-800/10">
        
        <button onclick="document.getElementById('video-modal').remove()" class="absolute top-3 right-3 z-30 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-md transition-colors shadow-md focus:outline-none" aria-label="Fechar Modal">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div class="w-full bg-slate-50 flex items-center justify-center min-h-[500px]">
          <iframe src="${embedUrl}" class="w-full h-[600px] border-0" scrolling="no" allowtransparency="true" allow="encrypted-media"></iframe>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHtml);

  document.getElementById("video-modal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) {
      e.currentTarget.remove();
    }
  });
};

// 1. HOME PAGE RENDERER
function renderHome() {
  updateNavigationActiveState("home");

  // Filter 4 platforms for rapid showcase on Home
  const featuredPlatforms = PLATFORMS.slice(0, 4);

  let platformsGridHtml = "";
  featuredPlatforms.forEach((p) => {
    const colors = getColorClasses(p.color);
    platformsGridHtml += `
      <div class="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between ${colors.hover}">
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="p-3.5 rounded-xl ${colors.bg}">
              ${getSvgIcon(p.icon, "h-6 w-6")}
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${colors.pill}">
              ${p.category}
            </span>
          </div>
          <h4 class="text-xl font-bold text-slate-900 mb-2 leading-tight">${p.name}</h4>
          <p class="text-sm text-slate-500 leading-relaxed line-clamp-3">${p.description}</p>
        </div>
        <div class="pt-6 border-t border-slate-50 mt-5 flex items-center justify-between">
          <span class="text-xs text-slate-400 font-semibold">Inscrições abertas</span>
          <a href="${p.url}" target="_blank" rel="noopener" class="text-sm font-extrabold text-[#092986] hover:text-blue-800 flex items-center gap-1 group/btn">
            <span>Acessar portal</span>
            <span class="transition-transform group-hover/btn:translate-x-1">${getSvgIcon("arrow-right", "h-4 w-4")}</span>
          </a>
        </div>
      </div>
    `;
  });

  let newsHtml = "";
  NEWS.slice(0, 3).forEach((news) => {
    newsHtml += `
      <div onclick="openNewsModal('${news.id}')" class="bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group flex flex-col justify-between">
        <div class="p-6">
          <div class="flex items-center justify-between mb-3 text-xs font-bold uppercase text-slate-400 tracking-wider">
            <span class="text-[#092986] font-extrabold">${news.category}</span>
            <span>${news.date}</span>
          </div>
          <h4 class="text-lg font-bold text-slate-900 mb-2 leading-snug group-hover:text-[#092986] transition-colors">${news.title}</h4>
          <p class="text-sm text-slate-500 leading-relaxed line-clamp-3">${news.summary}</p>
        </div>
        <div class="p-4 bg-slate-50 border-t border-slate-100/50 flex items-center justify-between text-xs font-bold text-slate-600">
          <span>Ver detalhes do comunicado</span>
          <span class="text-[#092986] transition-transform group-hover:translate-x-1">${getSvgIcon("arrow-right", "h-4.5 w-4.5")}</span>
        </div>
      </div>
    `;
  });

  // Lógica atualizada para cartões limpos e estruturados baseados na imagem
  let testimonialHtml = "";
  TESTIMONIALS.slice(0, 2).forEach((t) => {
    // Mantém o strong branco para destacar partes do texto no fundo escuro
    const cleanQuote = t.quote.replace(
      /<strong>(.*?)<\/strong>/g,
      '<span class="font-bold text-white">$1</span>',
    );

    testimonialHtml += `
      <div class="bg-[#15233E] border border-[#2A3B5C] p-6 md:p-8 rounded-2xl flex flex-col justify-between transition-colors hover:border-[#3B4D73]">
        <p class="text-sm leading-relaxed mb-8 text-slate-300 font-light italic">
          "${cleanQuote}"
        </p>
        
        <div class="flex items-center gap-4 mt-auto border-t border-[#2A3B5C] pt-5">
          <div class="h-10 w-10 rounded-full bg-[#e6af00] text-slate-900 flex items-center justify-center font-black text-sm shrink-0">
            ${
              t.avatar.includes(".")
                ? `<img src="${t.avatar}" alt="${t.name}" class="w-full h-full object-cover" />`
                : t.avatar
            }
          </div>
          <div>
            <h5 class="text-sm font-bold text-white">${t.name}</h5>
            <p class="text-[11px] text-slate-400 font-medium mt-0.5">${t.program}</p>
          </div>
        </div>
      </div>
    `;
  });

  appContainer.innerHTML = `
  <!-- HERO SECTION WITH BLUE BANNER -->
      <section class="bg-gradient-to-r from-[#092986] to-[#0d3ba3] text-white py-16 md:py-24 relative overflow-hidden">
        <img src="/juventude_group.webp" alt="Festival da Juventude" class="absolute inset-0 w-full h-full object-cover blur-[1px] opacity-40 mix-blend-overlay z-0" />
      
        <!-- Background overlay design grids -->
        <div class="absolute inset-0 bg-grid-white/[0.04] bg-[size:32px_32px] z-10"></div>
        <div class="absolute -right-10 -bottom-10 w-80 h-80 rounded-full bg-[#e6af00] opacity-10 blur-3xl z-10"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div class="lg:col-span-8 text-lef  t space-y-6">
            <h1 class="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white max-w-4xl">
            Conectando a Juventude às <span class="text-[#e6af00]">Melhores Oportunidades</span>
            </h1>
            <p class="text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl">
              Cursos de capacitação, primeiro emprego, cultura e esporte. Tudo o que você precisa para dar o próximo passo no seu futuro, em um só lugar.
            </p>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a href="#/oportunidades" class="px-8 py-4 bg-[#e6af00] text-slate-900 hover:bg-[#ffc400] rounded-xl text-base font-extrabold text-center shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                <span>Ver Oportunidades Abertas</span>
                ${getSvgIcon("arrow-right", "h-5 w-5 stroke-[2.5]")}
              </a>
              <a href="#/sobre" class="px-8 py-4 bg-transparent border-2 border-white/60 text-white hover:bg-white/10 rounded-xl text-base font-bold text-center transition-colors">
                Conhecer a Secretaria
              </a>
            </div>
          </div>

          <!-- Highlight image representation / visual side section -->
          <div class="lg:col-span-4 hidden lg:block">
            <div class="bg-white/10 p-6 rounded-3xl border border-white/20 backdrop-blur-md shadow-2xl space-y-4 max-w-sm ml-auto relative">
              <div class="flex items-center gap-3">
                <div class="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                  ${getSvgIcon("award", "h-5.5 w-5.5")}
                </div>
                <div>
                  <h3 class="font-bold text-sm leading-tight">Capacitação Gratuita</h3>
                  <p class="text-xs text-blue-200">Trilhas de formação digital</p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <div class="h-10 w-10 rounded-full bg-[#e6af00] flex items-center justify-center text-slate-900">
                  ${getSvgIcon("id-card", "h-5.5 w-5.5")}
                </div>
                <div>
                  <h3 class="font-bold text-sm leading-tight">Cultura e Lazer</h3>
                  <p class="text-xs text-blue-200">ID Jovem e meia-entrada</p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <div class="h-10 w-10 rounded-full bg-cyan-400 flex items-center justify-center text-slate-900">
                  ${getSvgIcon("languages", "h-5.5 w-5.5")}
                </div>
                <div>
                  <h3 class="font-bold text-sm leading-tight">Idiomas Sem Custos</h3>
                  <p class="text-xs text-blue-200">Inglês e Espanhol oficiais</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
    
    <div class="w-full h-4 md:h-6 relative z-10 bg-[url('/barra_prefeitura.webp')] bg-repeat-x bg-contain bg-center"></div>

    <!-- PILARS/QUICK HIGHLIGHTS FASTRACK -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-md flex flex-col items-center text-center space-y-2 group hover:shadow-lg transition-all">
          <div class="p-3 bg-blue-50 text-[#092986] rounded-xl group-hover:bg-[#092986] group-hover:text-white transition-colors">
            ${getSvgIcon("graduation-cap", "h-6 w-6")}
          </div>
          <h3 class="font-bold text-slate-900 text-sm md:text-base leading-tight">Capacitação</h3>
          <p class="text-xs text-slate-400">Cursos com Certificados</p>
        </div>
        <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-md flex flex-col items-center text-center space-y-2 group hover:shadow-lg transition-all">
          <div class="p-3 bg-rose-50 text-rose-600 rounded-xl group-hover:bg-rose-600 group-hover:text-white transition-colors">
            ${getSvgIcon("palette", "h-6 w-6")}
          </div>
          <h3 class="font-bold text-slate-900 text-sm md:text-base leading-tight">Cultura</h3>
          <p class="text-xs text-slate-400">Economia Criativa</p>
        </div>
        <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-md flex flex-col items-center text-center space-y-2 group hover:shadow-lg transition-all">
          <div class="p-3 bg-violet-50 text-violet-600 rounded-xl group-hover:bg-violet-600 group-hover:text-white transition-colors">
            ${getSvgIcon("languages", "h-6 w-6")}
          </div>
          <h3 class="font-bold text-slate-900 text-sm md:text-base leading-tight">Idiomas</h3>
          <p class="text-xs text-slate-400">Aulas Gratuitas</p>
        </div>
        <div class="bg-white rounded-2xl p-5 border border-slate-100 shadow-md flex flex-col items-center text-center space-y-2 group hover:shadow-lg transition-all">
          <div class="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-600 group-hover:text-white transition-colors">
            ${getSvgIcon("book-open", "h-6 w-6")}
          </div>
          <h3 class="font-bold text-slate-900 text-sm md:text-base leading-tight">ENEM</h3>
          <p class="text-xs text-slate-400">Preparação Completa</p>
        </div>
      </div>
    </section>

    <!-- AÇÕES DA JUVENTUDE & CAMINHOS DIGITAIS -->
    <section id="acoes-wrapper" class="relative z-20 h-auto md:h-[300vh] bg-slate-50">
      
      <!-- sticky ativado apenas no desktop -->
      <div class="md:sticky md:top-20 pt-8 pb-4 flex flex-col justify-start overflow-hidden md:min-h-screen">
        
        <!-- PARTE 1: Ações da Juventude -->
        <div>
          <div class="text-center mb-6 px-4 sm:px-6 lg:px-8">
            <span class="text-sm font-extrabold text-[#092986] uppercase tracking-wider">Iniciativas e Eventos</span>
            <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-1 leading-tight">Ações da Juventude</h2>
            <p class="text-slate-500 mt-2">Conheça os principais eventos e campanhas promovidos pela nossa Secretaria.</p>
          </div>

          <!-- Scroll horizontal nativo para celular via overflow-x-auto e snap -->
          <div class="w-full overflow-x-auto snap-x snap-mandatory md:overflow-visible">
            <div id="acoes-track" class="flex items-center gap-6 md:gap-10 px-4 sm:px-6 lg:px-8 w-max md:transition-transform md:duration-75 md:ease-out md:will-change-transform pb-4">
              <a href="#/acao/volta-as-aulas" class="shrink-0 h-32 md:h-48 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
              <img src="VOLTA_AS_AULAS.webp" alt="Volta às Aulas 2026" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
              </a>
              <a href="#/acao/maos-dadas" class="shrink-0 h-32 md:h-48 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
              <img src="MAOS_DADAS_LOGO.webp" alt="De Mãos Dadas com a Juventude" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
              </a>
              <a href="#/acao/conexao-maes" class="shrink-0 h-32 md:h-48 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
              <img src="CONEXAO_MAES.webp" alt="Conexão Mães" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
              </a>
              <a href="#/acao/cine-rural" class="shrink-0 h-32 md:h-48 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
              <img src="CINE_RURAL.webp" alt="Cine Rural" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
            </a>
            <a href="#/acao/aulao-enem" class="shrink-0 h-32 md:h-48 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
            <img src="AULAO_ENEM.webp" alt="Aulão Vem Que Tem ENEM" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
            </a>
            <a href="#/acao/maio-amarelo" class="shrink-0 h-32 md:h-48 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
            <img src="MAIO_AMARELO_LOGO.webp" alt="Maio Amarelo" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
            </a>
            <a href="#/acao/trilha-juventude" class="shrink-0 h-32 md:h-48 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
            <img src="TRILHA_DA_JUVENTUDE.webp" alt="Trilha da Juventude" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
            </a>
            <a href="#/acao/arraia-juventude" class="shrink-0 h-32 md:h-48 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
            <img src="ARRAIA_DA_JUVENTUDE_LOGO.webp" alt="Arraiá da Juventude" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
            <a href="#/acao/festival-juventude" class="shrink-0 h-32 md:h-50 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
            <img src="logo-do-festival.webp" alt="II Festival da Juventude" class="max-h-full w-auto object-contain hover:scale-110 transition-transform duration-300 drop-shadow-md" />
            </a>
            <a href="#/acao/mais-sangue-mais-vida" class="shrink-0 h-26 md:h-40 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
            <img src="mais_sangue_mais_vida.webp" alt="Mais Sangue Mais Vida" class="max-h-full w-auto object-contain hover:scale-90 transition-transform duration-300 drop-shadow-md" />
            </a>
            </a>
            <a href="#/acao/torneio-de-penaltis" class="shrink-0 h-26 md:h-40 flex items-center justify-center snap-center focus:outline-none focus:ring-4 focus:ring-blue-500/30 rounded-2xl">
            <img src="/torneio_de_penaltis/torneio_de_penaltis_logo.webp" alt="2º Torneio de Penaltis" class="max-h-full w-auto object-contain hover:scale-90 transition-transform duration-300 drop-shadow-md" />
            </a>
            </div>
          </div>
        </div>

        <!-- PARTE 2: Caminhos Digitais (Movida para dentro do sticky) -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 w-full">
          <div class="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
            <div>
              <span class="text-sm font-extrabold text-[#092986] uppercase tracking-wider">Caminhos Digitais</span>
              <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-1 leading-tight">Principais Plataformas</h2>
              <p class="text-slate-500 mt-2">Explore e inscreva-se nos programas parceiros nacionais e estaduais recomendados pela Secretaria.</p>
            </div>
            <a href="#/oportunidades" class="px-5 py-3 bg-blue-50 text-[#092986] hover:bg-[#092986] hover:text-white rounded-xl text-sm font-extrabold transition-all shrink-0 flex items-center gap-1.5">
              <span>Ver todas as 8 oportunidades</span>
              ${getSvgIcon("arrow-right", "h-4.5 w-4.5")}
            </a>
          </div>

          <!-- Grid Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${platformsGridHtml}
          </div>
        </div>

      </div>
    </section>

    <!-- DESTAQUES NOTICIAS E COMPROMISSOS -->
    <section class="bg-slate-100 py-20 border-y border-slate-200/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-12 flex-wrap gap-4">
          <div>
            <span class="text-sm font-extrabold text-[#e6af00] uppercase tracking-wider">Mural Informativo</span>
            <h2 class="text-3xl md:text-4xl font-black text-slate-900 mt-1">Avisos e Notícias Recentes</h2>
            <p class="text-slate-500 mt-2">Acompanhe as ações presenciais, prazos e novidades institucionais da nossa secretaria.</p>
          </div>
          <a href="#/noticias" class="text-sm font-extrabold text-[#092986] hover:underline flex items-center gap-1">
            <span>Ver arquivo de comunicados</span>
            ${getSvgIcon("arrow-right", "h-4.5 w-4.5")}
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          ${newsHtml}
        </div>
      </div>
    </section>

<!-- TESTIMONIALS CALL & CALLOUT - DESIGN FLAT E SÓLIDO -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#0B1528] rounded-3xl p-8 md:p-14 shadow-sm">
        
        <!-- Conteúdo Textual Esquerdo -->
        <div class="lg:col-span-5 space-y-6">
          <span class="inline-block px-3 py-1.5 bg-[#e6af00] text-slate-900 text-[11px] font-black uppercase rounded-full tracking-wider">
            Histórias Reais
          </span>
          
          <h2 class="text-3xl md:text-4xl lg:text-[2.75rem] font-black leading-tight text-white tracking-tight">
            Quem faz parte, aprova as oportunidades!
          </h2>
          
          <p class="text-slate-400 leading-relaxed text-base font-light">
            Diversos jovens do município já deram sua opinião sobre as ações realizadas pela juventude, vem deixar a sua também e fazer parte dessa história!
          </p>
          
          <div class="pt-4">
            <a href="#/depoimentos" class="inline-flex items-center gap-2 px-6 py-3 bg-[#00A859] hover:bg-[#008C4A] text-white font-bold rounded-lg text-sm transition-colors">
              <span>Ler mais depoimentos</span>
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </a>
          </div>
        </div>

        <!-- Cartões de Depoimento -->
        <div class="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          ${testimonialHtml}
        </div>
      </div>
    </section>
    
  `;

  initHorizontalScroll();
}

// 2. OPORTUNIDADES PAGE RENDERER
function renderOportunidades() {
  updateNavigationActiveState("oportunidades");

  // Local Category Filter State & Search
  let activeCategory = "Todos";
  let searchQuery = "";

  function getFilteredPlatforms() {
    return PLATFORMS.filter((p) => {
      const matchCat =
        activeCategory === "Todos" || p.category === activeCategory;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  function renderGrid() {
    const list = getFilteredPlatforms();
    const gridContainer = document.getElementById("oportunidades-grid");
    if (!gridContainer) return;

    if (list.length === 0) {
      gridContainer.innerHTML = `
        <div class="col-span-full py-16 text-center space-y-4 bg-white rounded-2xl border border-slate-100">
          <div class="text-slate-400 max-w-xs mx-auto flex flex-col items-center">
            ${getSvgIcon("info", "h-12 w-12 text-slate-300 mb-2")}
            <h4 class="text-lg font-bold text-slate-950">Nenhuma oportunidade encontrada</h4>
            <p class="text-sm text-slate-500 mt-1">Experimente alterar os filtros de categoria ou busque por outro termo relevante.</p>
          </div>
          <button id="clear-filters-btn" class="px-5 py-2.5 bg-[#092986] text-white font-extrabold text-sm rounded-xl">
            Limpar todos os filtros
          </button>
        </div>
      `;
      const clearBtn = document.getElementById("clear-filters-btn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          activeCategory = "Todos";
          searchQuery = "";
          const searchInput = document.getElementById("oportunidades-search");
          if (searchInput) searchInput.value = "";
          renderCategories();
          renderGrid();
        });
      }
      return;
    }

    let gridHtml = "";
    list.forEach((p) => {
      const colors = getColorClasses(p.color);
      gridHtml += `
        <div class="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${colors.hover}">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div class="p-3.5 rounded-xl ${colors.bg}">
                ${getSvgIcon(p.icon, "h-6 w-6")}
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${colors.pill}">
                ${p.category}
              </span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-2 leading-snug">${p.name}</h3>
            <p class="text-sm text-slate-500 leading-relaxed mb-4">${p.description}</p>
          </div>

          <div class="pt-6 border-t border-slate-50 mt-5 space-y-3">
            <a href="${p.url}" target="_blank" rel="noopener" class="w-full py-3 bg-[#092986] hover:bg-blue-800 text-white rounded-xl text-center text-sm font-extrabold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1.5">
              <span>Acessar portal oficial</span>
              ${getSvgIcon("arrow-right", "h-4 w-4")}
            </a>
            <div class="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
              <span class="h-2 w-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span>Acesso Gratuito com Certificado</span>
            </div>
          </div>
        </div>
      `;
    });
    gridContainer.innerHTML = gridHtml;
  }

  function renderCategories() {
    const categories = [
      "Todos",
      "Tecnologia",
      "Educação",
      "Cultura",
      "Cidadania",
      "Idiomas",
    ];
    const container = document.getElementById("oportunidades-categories");
    if (!container) return;

    let html = "";
    categories.forEach((cat) => {
      const isActive = cat === activeCategory;
      const activeClass =
        "bg-[#092986] text-white shadow-md shadow-blue-900/10";
      const inactiveClass =
        "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-100";

      html += `
        <button class="px-5 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 cursor-pointer ${isActive ? activeClass : inactiveClass}" data-category="${cat}">
          ${cat}
        </button>
      `;
    });
    container.innerHTML = html;

    // Attach listeners
    container.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category");
        renderCategories();
        renderGrid();
      });
    });
  }

  // Inject Initial Scaffold for Opportunities Page
  appContainer.innerHTML = `
    <!-- Header Banner -->
    <section class="relative overflow-hidden bg-gradient-to-r from-[#092986] to-[#0d3ba3] text-white py-12 border-b border-blue-900/10">
      <img src="/juventude_group.webp" alt="Fundo do Banner" class="absolute inset-0 w-full h-full object-cover blur-[2px] opacity-40 mix-blend-overlay z-0" />
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <h1 class="text-3xl md:text-5xl font-black tracking-tight leading-none">Plataformas Gratuitas</h1>
        <p class="text-sm md:text-base text-blue-100 leading-relaxed max-w-2xl mx-auto">
          Conecte-se com as principais centrais oficiais de formação e incentivos gratuitas do Governo Federal, Estadual e Serviços Parceiros do SENAC.
        </p>
      </div>
    </section>
    <div class="w-full h-4 md:h-6 relative z-10 bg-[url('/barra_prefeitura.webp')] bg-repeat-x bg-contain bg-center"></div>

    <!-- Filters & Search Toolbar -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        <!-- Category Pill Tabs -->
        <div id="oportunidades-categories" class="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          <!-- Categories render dynamically -->
        </div>

        <!-- Search Bar Input -->
        <div class="relative max-w-md w-full shrink-0">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            ${getSvgIcon("search", "h-5 w-5")}
          </div>
          <input type="text" id="oportunidades-search" placeholder="Buscar oportunidade por nome ou palavra-chave..." class="block w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#092986] focus:border-transparent shadow-sm">
        </div>

      </div>

      <!-- Opportunity Cards Grid -->
      <div id="oportunidades-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Render grid dynamically -->
      </div>
    </section>

  `;

  // Attach search listener
  const searchInput = document.getElementById("oportunidades-search");
  if (searchInput) {
    searchInput.value = searchQuery;
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderGrid();
    });
  }

  // Kickstart Render
  renderCategories();
  renderGrid();
}

// 3. SOBRE PAGE RENDERER
function renderSobre() {
  updateNavigationActiveState("sobre");

  appContainer.innerHTML = `
    <!-- Animações CSS Customizadas -->
    <style>
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in-up {
        animation: fadeInUp 0.8s ease-out forwards;
        opacity: 0;
      }
      .delay-100 { animation-delay: 0.1s; }
      .delay-200 { animation-delay: 0.2s; }
      .delay-300 { animation-delay: 0.3s; }
    </style>

    <!-- Header Hero banner -->
    <section class="relative overflow-hidden bg-gradient-to-r from-[#092986] to-[#0d3ba3] text-white py-16 md:py-20">
      <img src="juventude_group.webp" alt="Fundo do Banner" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover blur-[2px] opacity-30 mix-blend-overlay z-0 transition-transform duration-1000 hover:scale-105" />  
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 animate-fade-in-up">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">A Secretaria de Juventude</h1>
        <p class="text-base md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto font-medium">
          Saiba quem somos, nossa missão institucional e como atuamos diariamente para transformar o futuro dos jovens de Junqueiro/AL.
        </p>
      </div>
    </section>
    <div class="w-full h-4 md:h-6 relative z-10 bg-[url('/barra_prefeitura.webp')] bg-repeat-x bg-contain bg-center"></div>

    <!-- Institutional Sections -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
      
      <!-- Split visual description -->
<!-- Descrição visual centralizada -->
      <div class="max-w-5xl mx-auto space-y-12">
        
        <div class="space-y-6 animate-fade-in-up delay-100">
          <h2 class="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-none text-center mb-10">Quem somos e o que fazemos</h2>
          
          <p class="text-slate-600 leading-relaxed text-base md:text-lg">
            A <strong>Secretaria Municipal de Juventude de Junqueiro/AL</strong> consolida-se como o órgão da administração pública dedicado exclusivamente ao desenvolvimento, representação e fomento de políticas públicas voltadas para os jovens do município. Atuando como uma via de comunicação direta entre a gestão municipal e a população jovem, a Secretaria funciona como um núcleo de planejamento e execução de projetos que visam garantir direitos, promover a cidadania e assegurar a participação ativa das novas gerações nas esferas de decisão e no cotidiano da comunidade.
          </p>
          <p class="text-slate-600 leading-relaxed text-sm md:text-base">
            Nossa atuação fundamenta-se na criação, organização e implementação de opportunities concretas que impactam a formação cidadã, cultural e socioambiental da juventude junqueirense. O trabalho realizado transcende a formulação teórica, materializando-se em ações de infraestrutura, logística e articulação intersetorial. Atuamos em rede, estabelecendo parcerias institucionais que viabilizam o acesso à educação complementar, à integração social e ao desenvolvimento de lideranças locais de forma estruturada e acessível.
          </p>

          <!-- Imagem Otimizada Integrada no Texto -->
          <div class="rounded-2xl overflow-hidden shadow-lg group relative my-8 border border-slate-100 max-w-4xl mx-auto">
             <img src="juventude_group.webp" alt="Equipe da Juventude de Junqueiro" loading="lazy" decoding="async" class="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
             <div class="absolute inset-0 bg-gradient-to-t from-[#092986]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                 <span class="text-white font-bold text-sm md:text-base drop-shadow-md">Equipe da Secretaria Municipal de Juventude</span>
             </div>
          </div>

          <p class="text-slate-600 leading-relaxed text-sm md:text-base">
            Entre as realizações que ilustram nossa frente de atuação operacional, destaca-se a organização do Festival da Juventude. Em edições recentes, a Secretaria assumiu a coordenação integral deste evento de grande porte, gerenciando desde a logística de transporte para garantir a presença das escolas da região até a formulação dos roteiros cerimoniais oficiais. Este nível de organização assegura que os estudantes de diversas localidades tenham acesso a um espaço democrático, focado na troca de experiências, no debate produtivo e no acesso à cultura.
          </p>
          <p class="text-slate-600 leading-relaxed text-sm md:text-base">
            Paralelamente às grandes mobilizações urbanas, a Secretaria atua no fortalecimento da identidade regional e da consciência ecológica, promovendo iniciativas como a Trilha da Juventude. Projetos dessa natureza, exemplificados pela expedição à Lagoa do Retiro, integram a vivência ambiental com o reconhecimento das tradições artesanais de Junqueiro. O gerenciamento dessas ações envolve o planejamento minucioso de cronogramas e parcerias, garantindo uma imersão segura e educativa que conecta os jovens ao patrimônio natural e histórico do município.
          </p>
          <p class="text-slate-600 leading-relaxed text-sm md:text-base">
            Em síntese, a Secretaria Municipal da Juventude de Junqueiro é uma plataforma institucional de transformação e suporte. Nosso compromisso contínuo é formular e executar iniciativas que conectem a juventude a oportunidades reais de crescimento, seja por meio da integração escolar em festivais ou do resgate cultural em expedições formativas. Trabalhamos com o rigor logístico e administrativo necessário para entregar projetos que estruturem um caminho sólido para o desenvolvimento dos jovens em nosso município.
          </p>
            
          <div class="p-5 border-l-4 border-[#e6af00] bg-amber-50 rounded-r-2xl shadow-sm transform hover:-translate-y-1 transition-transform duration-300 max-w-4xl mx-auto">
            <p class="text-sm md:text-base italic text-slate-700 font-medium">
              "Trabalhamos incansavelmente para descentralizar e democratizar as melhores oportunidades nacionais para que nenhum jovem de Junqueiro fique para trás."
            </p>
          </div>
        </div>

        <!-- Video Section Otimizado e Centralizado -->
        <div class="animate-fade-in-up delay-200 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-white p-2 max-w-3xl mx-auto">
           <video 
             controls 
             preload="auto" 
             class="w-full h-auto rounded-2xl bg-slate-900"
             aria-label="Vídeo institucional sobre a Secretaria da Juventude"
           >
             <source src="VIDEO_LOOP_JUVENTUDE_SITE.webm" type="video/webm">
             Seu navegador não suporta a tag de vídeo.
           </video>
        </div>

      </div>
      <!-- Mission, Vision, Values Tri-card layout -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up delay-300">
        
        <div class="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 space-y-5">
          <div class="h-14 w-14 rounded-2xl bg-blue-50 text-[#092986] flex items-center justify-center shadow-inner">
            ${getSvgIcon("award", "h-7 w-7")}
          </div>
          <h3 class="text-2xl font-bold text-slate-950">Nossa Missão</h3>
          <p class="text-sm lg:text-base text-slate-500 leading-relaxed">
            Garantir aos jovens de Junqueiro o acesso integrado e de qualidade a políticas públicas inovadoras de qualificação, profissionalização, cultura, lazer e inclusão socioeconômica ativa.
          </p>
        </div>

        <div class="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 space-y-5">
          <div class="h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner">
            ${getSvgIcon("info", "h-7 w-7")}
          </div>
          <h3 class="text-2xl font-bold text-slate-950">Nossa Visão</h3>
          <p class="text-sm lg:text-base text-slate-500 leading-relaxed">
            Tornar o município de Junqueiro uma referência estadual na implementação de políticas públicas integradas e ágeis de empoderamento e emancipação sustentável da juventude periférica e rural.
          </p>
        </div>

        <div class="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 space-y-5">
          <div class="h-14 w-14 rounded-2xl bg-amber-50 text-[#e6af00] flex items-center justify-center shadow-inner">
            ${getSvgIcon("check-circle", "h-7 w-7")}
          </div>
          <h3 class="text-2xl font-bold text-slate-950">Nossos Valores</h3>
          <p class="text-sm lg:text-base text-slate-500 leading-relaxed">
            Transparência absoluta, inclusão e respeito à diversidade, integridade pública, compromisso social contínuo, inovação digital contínuo e foco nas vocações produtivas locais.
          </p>
        </div>

      </div>
    </section>
  `;
}

// 4. NOTICIAS PAGE RENDERER
function renderNoticias() {
  updateNavigationActiveState("noticias");

  let cardsHtml = "";
  NEWS.forEach((news) => {
    cardsHtml += `
      <div class="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
        <div class="h-48 md:h-56 w-full overflow-hidden relative">
          <img src="${news.image}" alt="${news.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.src='https://placehold.co/600x400/092986/FFFFFF/webp?text=Sem+Imagem'" />
        </div>        
          <div class="p-6 md:p-8 space-y-4">
          <div class="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
            <span class="text-[#092986] font-extrabold bg-blue-50 px-2.5 py-1 rounded-md">${news.category}</span>
            <span class="flex items-center gap-1">
              ${getSvgIcon("calendar", "h-4 w-4")}
              <span>${news.date}</span>
            </span>
          </div>
          
          <h3 class="text-xl md:text-2xl font-black text-slate-900 leading-tight group-hover:text-[#092986] transition-colors">
            ${news.title}
          </h3>
          
          <p class="text-slate-500 text-sm leading-relaxed line-clamp-4">
            ${news.summary}
          </p>
        </div>

        <div class="p-6 bg-slate-50 border-t border-slate-100/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span class="text-xs text-slate-400 font-bold uppercase tracking-wider">Autor: Adryan Victor SMJ</span>
          <button type="button" onclick="openNewsModal('${news.id}')" class="px-5 py-2.5 bg-[#092986] hover:bg-blue-800 text-white font-extrabold rounded-xl text-sm transition-colors flex items-center justify-center gap-1 shrink-0">
            <span class="pointer-events-none">Ler notícia completa</span>
            <span class="pointer-events-none flex items-center">${getSvgIcon("arrow-right", "h-4 w-4")}</span>
          </button>
        </div>
      </div>
    `;
  });

  appContainer.innerHTML = `
    <!-- Header Hero Banner -->
    <section class="relative overflow-hidden bg-gradient-to-r from-[#092986] to-[#0d3ba3] text-white py-12">
      <img src="/juventude_group.webp" alt="Fundo do Banner" class="absolute inset-0 w-full h-full object-cover blur-[2px] opacity-40 mix-blend-overlay z-0" />
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <h1 class="text-3xl md:text-5xl font-black tracking-tight leading-none">Notícias e Comunicados</h1>
        <p class="text-sm md:text-base text-blue-100 leading-relaxed max-w-2xl mx-auto">
          Mantenha-se informado sobre as últimas ações, caravanas, aberturas de editais e prazos importantes coordenados pela Secretaria.
        </p>
      </div>
    </section>
    <div class="w-full h-4 md:h-6 relative z-10 bg-[url('/barra_prefeitura.webp')] bg-repeat-x bg-contain bg-center"></div>

    <!-- News Cards Grid -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        ${cardsHtml}
      </div>
    </section>

  `;
}

// 5. DEPOIMENTOS PAGE RENDERER
function renderDepoimentos() {
  updateNavigationActiveState("depoimentos");

  let testimonialsHtml = "";
  TESTIMONIALS.forEach((t) => {
    testimonialsHtml += `
      <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-all duration-300">
        <div class="absolute -right-2 -top-4 text-slate-100 text-8xl font-black select-none pointer-events-none group-hover:text-blue-50 transition-colors">“</div>
        
        <div class="relative z-10 flex flex-col flex-grow">
          <div class="flex items-center gap-3">
            <div class="h-12 w-12 rounded-full bg-[#092986] text-white flex items-center justify-center font-black text-lg shrink-0 border border-blue-100 shadow-sm">
            ${
              t.avatar.includes(".")
                ? `<img src="${t.avatar}" alt="${t.name}" class="w-full h-full object-cover" />`
                : t.avatar
            } 
            </div>
            <div>
              <h4 class="text-base font-bold text-slate-900 leading-none">${t.name}</h4>
              <p class="text-xs text-[#092986] font-bold mt-1 uppercase tracking-wider">${t.program}</p>
            </div>
          </div>

          <p class="mt-5 text-slate-600 text-sm md:text-base leading-relaxed italic">
            "${t.quote}"
          </p>

          ${
            t.videoEmbed
              ? `
          <div class="mt-auto pt-2">
            <button onclick="window.openVideoModal('${t.videoEmbed}')" class="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-lg text-sm font-bold transition-all">
              ${getSvgIcon("instagram", "h-4.5 w-4.5 text-pink-600")}
              Assistir Vídeo da Entrevista
            </button>
          </div>
          `
              : ""
          }
        </div>

        <div class="pt-6 border-t border-slate-50 mt-6 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
          <span>Local: ${t.location}</span>
        </div>
      </div>
    `;
  });

  appContainer.innerHTML = `
    <section class="relative overflow-hidden bg-gradient-to-r from-[#092986] to-[#0d3ba3] text-white py-12">
      <img src="juventude_group.webp" alt="Fundo do Banner" class="absolute inset-0 w-full h-full object-cover blur-[2px] opacity-40 mix-blend-overlay z-0" />
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <h1 class="text-3xl md:text-5xl font-black tracking-tight leading-none">Depoimentos</h1>
        <p class="text-sm md:text-base text-blue-100 leading-relaxed max-w-2xl mx-auto">
          Confira o relato real de jovens de Junqueiro/AL que estão trilhando caminhos incríveis a partir dos cursos e ferramentas gratuitas de apoio.
        </p>
      </div>
    </section>
    <div class="w-full h-4 md:h-6 relative z-10 bg-[url('/barra_prefeitura.webp')] bg-repeat-x bg-contain bg-center"></div>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        ${testimonialsHtml}
      </div>
    </section>

  `;
}

// 6. CONTATO PAGE RENDERER
function renderContato() {
  updateNavigationActiveState("contato");

  appContainer.innerHTML = `
    <!-- Header Hero Banner -->
    <section class="relative overflow-hidden bg-gradient-to-r from-[#092986] to-[#0d3ba3] text-white py-12">
      <img src="/juventude_group.webp" alt="Fundo do Banner" class="absolute inset-0 w-full h-full object-cover blur-[2px] opacity-40 mix-blend-overlay z-0" />
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <h1 class="text-3xl md:text-5xl font-black tracking-tight leading-none">Fale Conosco</h1>
        <p class="text-sm md:text-base text-blue-100 leading-relaxed max-w-2xl mx-auto">
          Mande suas dúvidas, dê sugestões de cursos ou solicite agendamento para usar os computadores do Espaço Juventude Tech.
        </p>
      </div>
    </section>

    <div class="w-full h-4 md:h-6 relative z-10 bg-[url('/barra_prefeitura.webp')] bg-repeat-x bg-contain bg-center"></div>


    <!-- Split forms and contact parameters -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        <!-- Contact Form Card -->
        <div class="lg:col-span-7 bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
          <div class="border-b border-slate-100 pb-4">
            <h3 class="text-xl font-bold text-slate-950">Enviar Mensagem Online</h3>
            <p class="text-sm text-slate-400 mt-1">Preencha os dados abaixo com atenção. Retornamos em até 48 horas úteis.</p>
          </div>

          <form id="contact-form" class="space-y-5">
            <!-- Full Name -->
            <div class="space-y-1">
              <label for="name" class="block text-sm font-bold text-slate-700">Seu Nome Completo *</label>
              <input type="text" id="name" required placeholder="Digite seu nome completo..." class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#092986] focus:border-transparent transition-all">
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <!-- Email -->
              <div class="space-y-1">
                <label for="email" class="block text-sm font-bold text-slate-700">E-mail de Contato *</label>
                <input type="email" id="email" required placeholder="seuemail@exemplo.com" class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#092986] focus:border-transparent transition-all">
              </div>

              <!-- Phone -->
              <div class="space-y-1">
                <label for="phone" class="block text-sm font-bold text-slate-700">Telefone / WhatsApp *</label>
                <input type="tel" id="phone" required placeholder="(82) 99999-9999" class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#092986] focus:border-transparent transition-all">
              </div>
            </div>

            <!-- Subject Area -->
            <div class="space-y-1">
              <label for="subject" class="block text-sm font-bold text-slate-700">Assunto Principal *</label>
              <select id="subject" class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#092986] focus:border-transparent transition-all">
                <option value="duvidas">Tirar dúvidas sobre as plataformas</option>
                <option value="idjovem">Cadastro / Orientação para os Cursos</option>
                <option value="tech">Agendamento de reunião com o Secretario da Juventude</option>
                <option value="depoimento">Enviar história de sucesso / depoimento</option>
                <option value="outros">Outras solicitações institucionais</option>
              </select>
            </div>

            <!-- Message Area -->
            <div class="space-y-1">
              <label for="message" class="block text-sm font-bold text-slate-700">Mensagem Detalhada *</label>
              <textarea id="message" required rows="5" placeholder="Escreva aqui tudo o que você precisa..." class="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#092986] focus:border-transparent transition-all"></textarea>
            </div>

            <!-- Submit Button -->
            <button type="submit" class="w-full py-4 bg-[#092986] hover:bg-blue-800 text-white font-extrabold rounded-xl text-sm tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer">
              <span>Enviar Solicitação por E-mail</span>
              ${getSvgIcon("mail", "h-5 w-5")}
            </button>
          </form>
        </div>

        <!-- Right info panel details -->
        <div class="lg:col-span-5 space-y-8">
          
          <!-- Quick info contact info -->
          <div class="bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-sm space-y-6">
            <h3 class="text-xl font-bold text-slate-950 border-b border-slate-100 pb-3">Canais de Contato</h3>
            
            <ul class="space-y-4">
              <li class="flex items-start gap-3">
                <div class="p-2.5 bg-blue-50 text-[#092986] rounded-xl shrink-0 mt-0.5">
                  ${getSvgIcon("map-pin", "h-5 w-5")}
                </div>
                <div>
                  <h4 class="font-bold text-sm text-slate-900">Sede Física da Secretaria</h4>
                  <p class="text-xs text-slate-500 mt-1 leading-relaxed">
                    Rua João de Deus, 76, Junqueiro - AL, 57270-000
                  </p>
                </div>
              </li>

              <li class="flex items-start gap-3">
                <div class="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl shrink-0 mt-0.5">
                  ${getSvgIcon("phone", "h-5 w-5")}
                </div>
                <div>
                  <h4 class="font-bold text-sm text-slate-900">Telefone e WhatsApp</h4>
                  <p class="text-xs text-slate-500 mt-1 leading-relaxed">
                    (82) 99130-1648
                  </p>
                </div>
              </li>

              <li class="flex items-start gap-3">
                <div class="p-2.5 bg-amber-50 text-[#e6af00] rounded-xl shrink-0 mt-0.5">
                  ${getSvgIcon("mail", "h-5 w-5")}
                </div>
                <div>
                  <h4 class="font-bold text-sm text-slate-900">E-mail de Suporte</h4>
                  <p class="text-xs text-slate-500 mt-1 leading-relaxed">
                    juventudejunqueiro@gmail.com
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <!-- Instagram & Social widgets -->
          <div class="bg-slate-900 text-white rounded-2xl p-6 md:p-8 border border-slate-800 shadow-lg space-y-4 relative overflow-hidden">
            <div class="absolute right-0 bottom-0 w-48 h-48 bg-[#092986] opacity-30 rounded-full blur-2xl"></div>
            <h3 class="text-xl font-bold tracking-tight">Acompanhe no Instagram</h3>
            <p class="text-slate-400 text-xs leading-relaxed">
              Fique sabendo de novos editais, eventos culturais na praça, competições de esporte e caravanas ID Jovem em tempo real nos seguindo nas redes sociais!
            </p>
            <div class="pt-2">
              <a href="https://www.instagram.com/sec.juventudejunqueiro/" target="_blank" rel="noopener" class="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-xs rounded-xl inline-flex items-center gap-1.5 transition-colors">
                ${getSvgIcon("instagram", "h-4 w-4")}
                <span>@JuventudeJunqueiro</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  `;

  // Attach Phone Auto Mask
  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let v = e.target.value.replace(/\D/g, "");
      if (v.length > 11) v = v.slice(0, 11);

      if (v.length > 10) {
        // (XX) XXXXX-XXXX
        v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
      } else if (v.length > 6) {
        // (XX) XXXX-XXXX
        v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
      } else if (v.length > 2) {
        // (XX) XXX
        v = v.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
      } else if (v.length > 0) {
        // (XX
        v = v.replace(/^(\d*)$/, "($1");
      }
      e.target.value = v;
    });
  }

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const subjectSelect = document.getElementById("subject");
      const subjectText =
        subjectSelect.options[subjectSelect.selectedIndex].text;
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !phone || !message) {
        triggerToast(
          "Por favor, preencha todos os campos obrigatórios marcados com *",
          "error",
        );
        return;
      }

      // Desativa o botão temporariamente para evitar duplo clique
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = "Enviando...";
      submitBtn.disabled = true;

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/contato`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              nome: name,
              email: email,
              telefone: phone,
              assunto: subjectText,
              mensagem: message,
            }),
          },
        );

        if (response.ok) {
          triggerToast("Mensagem enviada com sucesso para a Secretaria!");
          form.reset();
        } else {
          triggerToast("Erro ao processar o envio. Tente novamente.", "error");
        }
      } catch (error) {
        triggerToast("Falha na comunicação com o servidor.", "error");
      } finally {
        // Restaura o botão
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }
}

// Modal Lightbox para ampliar fotos de evidência
window.openImageLightbox = function (imgSrc, caption) {
  const existing = document.getElementById("image-lightbox");
  if (existing) existing.remove();

  const html = `
    <div id="image-lightbox" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
      <div class="relative max-w-5xl w-full flex flex-col items-center">
        <button onclick="document.getElementById('image-lightbox').remove()" class="self-end mb-3 px-4 py-2 bg-white text-slate-950 font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#e6af00] transition-colors cursor-pointer">
          [ Fechar ESC ]
        </button>
        <div class="w-full max-h-[80vh] overflow-hidden border-2 border-white/20 bg-slate-900">
          <img src="${imgSrc}" alt="${caption}" class="w-full h-full max-h-[78vh] object-contain mx-auto" />
        </div>
        <div class="w-full bg-slate-900 border-x-2 border-b-2 border-white/20 p-4 flex items-center justify-between text-white">
          <span class="font-display font-bold text-sm uppercase tracking-wider">${caption}</span>
          <span class="font-mono text-xs text-[#e6af00]">EVIDÊNCIA OFICIAL // SMJ</span>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", html);
  document.getElementById("image-lightbox").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) e.currentTarget.remove();
  });
};

// 7. AÇÃO DETAILS PAGE RENDERER (DINÂMICO PARA N BLOCOS DE GALERIA)
function renderAcaoDetails(id) {
  updateNavigationActiveState("");
  window.scrollTo({ top: 0, behavior: "smooth" });

  const acaoIndex = ACOES_JUVENTUDE.findIndex((item) => item.id === id);
  const acao = ACOES_JUVENTUDE[acaoIndex];

  if (!acao) {
    appContainer.innerHTML = `
      <div class="max-w-md mx-auto py-24 px-4 text-center space-y-6">
        <h2 class="text-3xl font-black text-slate-900 tracking-tight uppercase">Ação não encontrada</h2>
        <a href="#/" class="px-6 py-3 bg-[#092986] text-white font-extrabold rounded-none text-sm hover:bg-blue-800 transition-colors inline-block uppercase tracking-wider">
          Voltar para o Início
        </a>
      </div>
    `;
    return;
  }

  const prevAcao =
    ACOES_JUVENTUDE[
      (acaoIndex - 1 + ACOES_JUVENTUDE.length) % ACOES_JUVENTUDE.length
    ];
  const nextAcao = ACOES_JUVENTUDE[(acaoIndex + 1) % ACOES_JUVENTUDE.length];

  const keywordMap = {
    "aulao-enem": "Aulão",
    "trilha-juventude": "Trilha",
    "cine-rural": "Cine",
  };
  const searchKey = acao.testimonialKey || keywordMap[acao.id] || acao.title;

  let relatedTestimonials = TESTIMONIALS.filter(
    (t) =>
      t.name.toLowerCase().includes(searchKey.toLowerCase()) ||
      acao.title.toLowerCase().includes(t.name.toLowerCase()),
  );
  if (relatedTestimonials.length === 0)
    relatedTestimonials = TESTIMONIALS.slice(0, 2);

  const defaultEvidences = [
    {
      title: "Registro Oficial — " + acao.title,
      image: acao.logo,
      tag1: acao.date || "Execução 2026",
      tag2: "Identidade Visual",
      videoEmbed: acao.videoUrl || "",
    },
    {
      title: "Mobilização da Equipe e Jovens",
      image: "/juventude_group.webp",
      tag1: acao.location || "Junqueiro / AL",
      tag2: "Campo & Prática",
      videoEmbed: relatedTestimonials[0]?.videoEmbed || "",
    },
  ];

  // Sistema Inteligente de Galerias Múltiplas Dinâmicas
  const listaGalerias =
    acao.galerias && acao.galerias.length > 0
      ? acao.galerias
      : [
          {
            tituloSecao: "Evidências — na prática.",
            evidences: acao.evidences || defaultEvidences,
          },
        ];

  let galeriasHtml = "";
  listaGalerias.forEach((galeria, gIndex) => {
    const carouselId = `proof-carousel-${gIndex + 1}`;
    const tituloGaleria = galeria.tituloSecao || "Evidências — na prática.";
    const itensEvidencias = galeria.evidences || [];

    let cardsHtml = "";
    itensEvidencias.forEach((ev, idx) => {
      const safeTitle = ev.title.replace(/'/g, "");
      const actionClick = ev.videoEmbed
        ? `window.openVideoModal('${ev.videoEmbed}')`
        : `window.openImageLightbox('${ev.image}', '${safeTitle}')`;
      const videoBadgeHtml = ev.videoEmbed
        ? `<div class="absolute inset-0 flex items-center justify-center pointer-events-none"><div class="px-4 py-2 bg-[#e6af00] text-slate-950 font-mono text-xs font-black uppercase tracking-widest shadow-xl transform group-hover:scale-110 transition-transform flex items-center gap-2 clip-tag"><span>▶ Assistir Reel</span></div></div>`
        : "";

      cardsHtml += `
        <article onclick="${actionClick}" class="group relative h-[420px] sm:h-[460px] w-[290px] sm:w-[340px] shrink-0 bg-slate-900 overflow-hidden cursor-pointer select-none border border-slate-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
          <img src="${ev.image}" alt="${safeTitle}" class="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" onerror="this.src='/juventude_group.webp'" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-slate-950/60 group-hover:via-slate-950/10 transition-all duration-500"></div>
          <div class="absolute top-5 left-5 right-5 flex items-start justify-between gap-2">
            <div class="space-y-1">
              <span class="font-mono text-[10px] text-[#e6af00] uppercase tracking-widest block">REGISTRO // 0${idx + 1}</span>
              <h4 class="text-white font-display font-bold text-lg leading-snug drop-shadow-sm">${ev.title}</h4>
            </div>
          </div>
          ${videoBadgeHtml}
          <div class="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2">
            <span class="px-3 py-1.5 bg-slate-950/80 backdrop-blur-md text-white font-mono text-[11px] font-semibold tracking-wider uppercase border border-white/15">${ev.tag1}</span>
            <span class="px-3 py-1.5 bg-white/15 backdrop-blur-md text-slate-100 font-mono text-[11px] tracking-wider uppercase border border-white/10">${ev.tag2}</span>
          </div>
        </article>
      `;
    });

    galeriasHtml += `
      <section id="evidencias-${gIndex + 1}" class="py-16 ${gIndex % 2 === 1 ? "bg-slate-50" : "bg-white"} border-b border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between mb-6">
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 underline decoration-[#e6af00] decoration-2 underline-offset-4">
              ${tituloGaleria} (${itensEvidencias.length} registros)
            </span>
            <div class="flex items-center gap-2">
              <button type="button" onclick="document.getElementById('${carouselId}').scrollBy({left: -360, behavior: 'smooth'})" class="h-10 w-10 border border-slate-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white flex items-center justify-center transition-colors cursor-pointer" aria-label="Anterior">←</button>
              <button type="button" onclick="document.getElementById('${carouselId}').scrollBy({left: 360, behavior: 'smooth'})" class="h-10 w-10 border border-slate-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white flex items-center justify-center transition-colors cursor-pointer" aria-label="Próximo">→</button>
            </div>
          </div>
          <div id="${carouselId}" class="flex items-stretch gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4">
            ${cardsHtml}
          </div>
        </div>
      </section>
    `;
  });

  const bannerCoverImg =
    listaGalerias[0].evidences[0]?.image || "/juventude_group.webp";
  const acaoLocation = acao.location || "Junqueiro - AL";
  const acaoStats = acao.stats || "Comunidade Escolar";
  const titleWords = acao.title.split(" ");
  const titleFirstPart = titleWords.slice(0, -1).join(" ");
  const titleLastWord = titleWords.slice(-1).join("");
  const testimonialsHeadingText = "O que dizem sobre as ações";

  let testimonialsCardsHtml = "";
  relatedTestimonials.forEach((t, i) => {
    const avatarInnerHtml = t.avatar.includes(".")
      ? `<img src="${t.avatar}" alt="${t.name}" class="w-full h-full object-cover" />`
      : t.avatar;
    const videoBtnHtml = t.videoEmbed
      ? `<button type="button" onclick="window.openVideoModal('${t.videoEmbed}')" class="px-4 py-2 bg-slate-900 hover:bg-[#092986] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer">${getSvgIcon("instagram", "h-3.5 w-3.5 text-[#e6af00]")}<span>Ver Vídeo Prova</span></button>`
      : "";

    testimonialsCardsHtml += `
      <div class="bg-white border-2 border-slate-900 p-6 md:p-8 flex flex-col justify-between relative group hover:shadow-[8px_8px_0px_0px_#092986] transition-all duration-300 clip-chamfer">
        <div>
          <div class="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <div class="flex items-center gap-3">
              <div class="h-12 w-12 bg-[#092986] text-white font-black flex items-center justify-center shrink-0 overflow-hidden border border-slate-900">${avatarInnerHtml}</div>
              <div>
                <span class="font-mono text-[10px] uppercase tracking-widest text-[#092986] font-bold block">${t.program}</span>
                <h4 class="font-display font-black text-slate-900 text-base uppercase">${t.name}</h4>
              </div>
            </div>
            <span class="font-mono text-xs text-slate-400 font-bold">#0${i + 1}</span>
          </div>
          <p class="text-slate-600 text-sm md:text-base leading-relaxed mb-6">"${t.quote}"</p>
        </div>
        <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-4 flex-wrap">
          <span class="font-mono text-[11px] text-slate-500 uppercase tracking-wider flex items-center gap-1">${getSvgIcon("map-pin", "h-3.5 w-3.5 text-[#092986]")} ${t.location}</span>
          ${videoBtnHtml}
        </div>
      </div>
    `;
  });

  appContainer.innerHTML = `
    <div class="border-b border-slate-200 bg-white sticky top-[57px] sm:top-[65px] z-30 transition-colors">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between text-xs font-mono uppercase tracking-wider">
        <a href="#/" class="inline-flex items-center gap-2 text-slate-600 hover:text-[#092986] font-bold group transition-colors">
          <span class="transform group-hover:-translate-x-1 transition-transform">←</span>
          <span>Voltar ao Portal</span>
        </a>
        <div class="hidden md:flex items-center gap-6 text-slate-400">
          <button type="button" onclick="document.getElementById('contexto').scrollIntoView({behavior: 'smooth'})" class="hover:text-slate-900 transition-colors cursor-pointer">01. Contexto</button>
          <button type="button" onclick="document.getElementById('manifesto').scrollIntoView({behavior: 'smooth'})" class="hover:text-slate-900 transition-colors cursor-pointer">02. Síntese</button>
          <button type="button" onclick="document.getElementById('evidencias-1').scrollIntoView({behavior: 'smooth'})" class="hover:text-slate-900 transition-colors cursor-pointer">03. Evidências</button>
          <button type="button" onclick="document.getElementById('depoimentos-acao').scrollIntoView({behavior: 'smooth'})" class="hover:text-slate-900 transition-colors cursor-pointer">04. Relatos</button>
        </div>
        <div class="flex items-center gap-2">
          <a href="#/acao/${prevAcao.id}" class="px-2.5 py-1 border border-slate-200 hover:border-slate-900 text-slate-700 hover:bg-slate-900 hover:text-white transition-all">‹ Ant</a>
          <span class="text-slate-400 font-bold">${acaoIndex + 1}/${ACOES_JUVENTUDE.length}</span>
          <a href="#/acao/${nextAcao.id}" class="px-2.5 py-1 border border-slate-200 hover:border-slate-900 text-slate-700 hover:bg-slate-900 hover:text-white transition-all">Próx ›</a>
        </div>
      </div>
    </div>
    
    <section id="contexto" class="bg-white pt-12 pb-16 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-5 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-[#092986] text-white font-mono text-[11px] font-bold uppercase tracking-widest clip-tag">
              <span>Dossiê de Ação Oficial</span>
            </div>
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.03] uppercase">
              ${titleFirstPart} <span class="underline decoration-[#e6af00] decoration-4 underline-offset-8">${titleLastWord}</span>
            </h1>
          </div>
          <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
            <div class="space-y-3 border-t-2 border-slate-900 pt-4">
              <span class="font-mono text-xs font-bold uppercase tracking-widest text-[#092986]">01 // A Iniciativa</span>
              <h3 class="text-lg font-extrabold text-slate-900">Execução e Mobilização</h3>
              <p class="text-sm text-slate-600 leading-relaxed">${acao.details}</p>
            </div>
            <div class="space-y-3 border-t-2 border-[#e6af00] pt-4">
              <span class="font-mono text-xs font-bold uppercase tracking-widest text-[#e6af00]">02 // O Impacto Real</span>
              <h3 class="text-lg font-extrabold text-slate-900">Resultados para o Município</h3>
              <p class="text-sm text-slate-600 leading-relaxed">${acao.objectives}</p>
            </div>
          </div>
        </div>

        <div class="mt-12 relative w-full min-h-[460px] lg:min-h-[520px] bg-slate-900 border-2 border-slate-200 group flex flex-col justify-between">
          <!-- Camada de fundo isolada -->
          <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <img src="${bannerCoverImg}" alt="${acao.title}" class="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000" onerror="this.src='/juventude_group.webp'" />
            <div class="absolute inset-0 bg-gradient-to-r from-[#092986]/90 via-slate-950/50 to-transparent"></div>
          </div>

          <!-- Conteúdo em fluxo natural -->
          <div class="relative z-10 flex-1 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 p-6 sm:p-10">
            <!-- Logo da Ação -->
            <div class="self-start bg-white p-4 border-2 border-slate-900 shadow-2xl clip-chamfer">
              <img src="${acao.logo}" alt="${acao.title}" class="h-20 sm:h-28 w-auto object-contain" onerror="this.src='https://placehold.co/300x150/092986/FFFFFF/webp?text=SMJ'" />
            </div>

            <!-- Quadro Branco: Ficha Técnica -->
            <div class="w-full sm:w-96 shrink-0 bg-white text-slate-900 p-6 sm:p-8 shadow-2xl border-2 border-slate-900 clip-chamfer lg:ml-auto">
              <span class="font-mono text-[10px] font-bold uppercase tracking-widest text-[#092986] block mb-1">Ficha Técnica // Evidência</span>
              <h4 class="font-display font-black text-xl text-slate-900 leading-tight mb-3">Transparência em cada entrega.</h4>
              <p class="text-xs text-slate-600 leading-relaxed mb-5">Documentamos nossas ações com fotos, vídeos e relatos reais dos jovens participantes em Junqueiro/AL.</p>
              
              <div class="space-y-2.5 border-t border-slate-100 pt-4 font-mono text-xs">
                <div class="flex items-start justify-between gap-4">
                  <span class="text-slate-500 shrink-0">STATUS:</span>
                  <span class="font-bold text-emerald-600 text-right">CONCLUÍDO ✓</span>
                </div>
                <div class="flex items-start justify-between gap-4">
                  <span class="text-slate-500 shrink-0">LOCAL:</span>
                  <span class="font-bold text-slate-800 text-right">${acaoLocation}</span>
                </div>
                <div class="flex items-start justify-between gap-4">
                  <span class="text-slate-500 shrink-0">ALCANCE:</span>
                  <span class="font-bold text-[#092986] text-right">${acaoStats}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. TIPOGRAFIA EXPRESSIVA -->
    <section id="manifesto" class="py-20 md:py-28 bg-white border-b border-slate-200 overflow-hidden">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="font-mono text-xs uppercase tracking-[0.25em] text-slate-500 mb-3">Padrão de Qualidade da Secretaria</p>
        <p class="text-base md:text-lg text-slate-700 font-medium mb-10">Por isso documentamos a ação <strong class="text-[#092986] font-black">${acao.title}</strong> em detalhes.</p>
        <div class="font-display font-black text-2xl sm:text-4xl md:text-5xl leading-[1.18] tracking-tight uppercase text-slate-900 select-none">
          UMA FORMA DE TRABALHAR ONDE PLANEJAMENTO E IMPACTO SOCIAL RECEBEM O MESMO CUIDADO — PARA QUE A JUVENTUDE SINTA A TRANSFORMAÇÃO.
        </div>
      </div>
    </section>

    <!-- INSERÇÃO DINÂMICA DE TODOS OS BLOCOS DE GALERIAS CONFIGURADOS -->
    ${galeriasHtml}

    <!-- 6. DEPOIMENTOS E VOZES DA JUVENTUDE -->
    <section id="depoimentos-acao" class="py-20 bg-slate-100 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span class="inline-block px-3 py-1 bg-[#e6af00] text-slate-950 font-mono text-[11px] font-black uppercase tracking-widest mb-2 clip-tag">Prova Social // Giro da Juventude</span>
            <h2 class="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight uppercase">${testimonialsHeadingText}</h2>
          </div>
          <a href="#/depoimentos" class="font-mono text-xs font-bold uppercase tracking-wider text-[#092986] hover:underline flex items-center gap-1.5">
            <span>Ver todos os ${TESTIMONIALS.length} depoimentos do portal</span><span>→</span>
          </a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">${testimonialsCardsHtml}</div>
      </div>
    </section>

    <!-- 7. RODAPÉ DE NAVEGAÇÃO ENTRE AÇÕES -->
    <section class="bg-slate-950 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-center justify-between gap-8 border border-white/15 p-8 md:p-12 bg-slate-900/60 clip-chamfer-lg">
          <div class="space-y-2 text-center md:text-left">
            <span class="font-mono text-xs text-[#e6af00] uppercase tracking-widest block">Continue Explorando o Portfólio da Secretaria</span>
            <h3 class="text-2xl sm:text-4xl font-black tracking-tight uppercase">Próxima Ação: ${nextAcao.title}</h3>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <a href="#/noticias" class="px-6 py-4 border border-white/30 hover:bg-white/10 text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors">Mural de Notícias</a>
            <a href="#/acao/${nextAcao.id}" class="px-8 py-4 bg-[#e6af00] hover:bg-amber-400 text-slate-950 font-mono text-xs font-black uppercase tracking-widest transition-all transform hover:-translate-y-0.5 flex items-center gap-2 clip-tag"><span>Acessar Dossiê</span><span>→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}

// 8. LOGIN PAGE RENDERER
function renderLogin() {
  updateNavigationActiveState("");

  appContainer.innerHTML = `
    <section class="max-w-md mx-auto px-4 py-16 sm:py-24">
      <div class="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6 text-center">
        <div class="space-y-2">
          <span class="inline-block px-3 py-1 bg-blue-50 text-[#092986] text-xs font-extrabold uppercase rounded-full tracking-wider">
            Acesso Rápido e Seguro
          </span>
          <h1 class="text-2xl sm:text-3xl font-black text-slate-900">Entrar no Portal</h1>
          <p class="text-sm text-slate-500 leading-relaxed">
            Conecte-se com um clique usando sua conta Google ou Facebook. Não pedimos senha nem dados sensíveis.
          </p>
        </div>

        <div class="space-y-3 pt-2">
          <!-- Botão Google -->
          <button type="button" onclick="iniciarLoginSocial('google')" class="w-full py-3.5 px-4 bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 rounded-xl font-bold text-sm flex items-center justify-center gap-3 transition-all shadow-sm hover:shadow cursor-pointer">
            <svg class="h-5 w-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/>
            </svg>
            <span>Continuar com Google</span>
          </button>

          <!-- Botão Facebook -->
          <button type="button" onclick="iniciarLoginSocial('facebook')" class="w-full py-3.5 px-4 bg-[#1877F2] hover:bg-[#166FE5] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-3 transition-all shadow-sm hover:shadow cursor-pointer">
            <svg class="h-5 w-5 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <span>Continuar com Facebook</span>
          </button>
        </div>

        <p class="text-xs text-slate-400 pt-4 border-t border-slate-100 leading-relaxed">
          Ao continuar, você concorda com nossos <a href="#/termos" class="text-[#092986] font-bold hover:underline">Termos de Uso</a> e <a href="#/privacidade" class="text-[#092986] font-bold hover:underline">Política de Privacidade</a>.
        </p>
      </div>
    </section>
  `;
}

// 9. OAUTH CALLBACK HANDLER
async function handleOAuthCallback() {
  const hashParts = window.location.hash.split("?");
  const params = new URLSearchParams(hashParts[1] || "");
  const token = params.get("token");

  if (token) {
    setAuthToken(token);
    await initAuth();
    triggerToast("Bem-vindo(a) ao Portal da Juventude!");
    window.location.hash = "#/";
  } else {
    triggerToast("Falha na autenticação. Tente novamente.", "error");
    window.location.hash = "#/login";
  }
}

// 10. PERFIL DO JOVEM & EXCLUSÃO DE CONTA (LGPD)
window.deleteUserAccount = async function () {
  const confirmed = confirm(
    "Tem certeza que deseja excluir permanentemente seu cadastro do Portal da Juventude? Esta ação não pode ser desfeita.",
  );
  if (!confirmed) return;

  const token = getAuthToken();
  if (!token) return;

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/usuarios/me`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (response.ok) {
      setAuthToken(null);
      currentUser = null;
      renderHeaderUserState(null);
      triggerToast("Seu cadastro foi excluído com sucesso.");
      window.location.hash = "#/";
    } else {
      triggerToast("Não foi possível excluir a conta agora.", "error");
    }
  } catch (error) {
    triggerToast("Erro de conexão com o servidor.", "error");
  }
};

function renderPerfil() {
  updateNavigationActiveState("");

  if (!currentUser) {
    window.location.hash = "#/login";
    return;
  }

  const avatarHtml = currentUser.fotoUrl
    ? `<img src="${currentUser.fotoUrl}" alt="${currentUser.nome}" class="h-20 w-20 rounded-full object-cover border-4 border-blue-50 shadow-md mx-auto" referrerpolicy="no-referrer" />`
    : `<div class="h-20 w-20 rounded-full bg-[#092986] text-white flex items-center justify-center font-black text-3xl mx-auto">${currentUser.nome.charAt(0)}</div>`;

  appContainer.innerHTML = `
    <section class="max-w-xl mx-auto px-4 py-16">
      <div class="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg space-y-6 text-center">
        ${avatarHtml}
        
        <div>
          <span class="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase rounded-full tracking-wider mb-2">
            ${currentUser.role === "ROLE_ADMIN" ? "Administrador" : "Jovem Cadastrado"}
          </span>
          <h1 class="text-2xl font-black text-slate-900">${currentUser.nome}</h1>
          <p class="text-sm text-slate-500 mt-1">${currentUser.email}</p>
        </div>

        <div class="p-4 bg-slate-50 rounded-2xl text-xs text-slate-500 text-left space-y-1 border border-slate-100">
          <p class="font-bold text-slate-700">Privacidade Garantida (LGPD):</p>
          <p>O Portal da Juventude armazena exclusivamente seu nome público, e-mail e foto de perfil para identificação nas ações do município.</p>
        </div>

        <div class="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button onclick="logoutUser()" class="w-full sm:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-sm transition-colors cursor-pointer">
            Sair da Conta
          </button>
          <button onclick="deleteUserAccount()" class="w-full sm:w-auto px-6 py-3 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white font-bold rounded-xl text-sm transition-colors cursor-pointer">
            Excluir Meu Cadastro
          </button>
        </div>
      </div>
    </section>
  `;
}

// 11. PRIVACIDADE & TERMOS (Exigência Google Cloud e Meta)
function renderPrivacidade() {
  updateNavigationActiveState("");
  appContainer.innerHTML = `
    <section class="max-w-4xl mx-auto px-4 py-16 space-y-6">
      <h1 class="text-3xl font-black text-slate-900">Política de Privacidade</h1>
      <div class="bg-white p-8 rounded-2xl border border-slate-100 space-y-4 text-sm text-slate-600 leading-relaxed">
        <p>A <strong>Secretaria Municipal de Juventude de Junqueiro/AL</strong> respeita a sua privacidade e segue rigorosamente a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).</p>
        <h3 class="text-lg font-bold text-slate-900 pt-2">1. Dados Coletados</h3>
        <p>Ao optar por conectar sua conta via Google ou Facebook, coletamos exclusivamente os dados públicos básicos autorizados por você: <strong>Nome, E-mail e Foto de Perfil</strong>. Não coletamos senhas, CPF, endereço ou dados bancários.</p>
        <h3 class="text-lg font-bold text-slate-900 pt-2">2. Finalidade</h3>
        <p>Os dados são utilizados unicamente para identificar você como usuário cadastrado no Portal da Juventude e facilitar sua participação em cursos, eventos e iniciativas municipais.</p>
        <h3 class="text-lg font-bold text-slate-900 pt-2">3. Exclusão de Dados</h3>
        <p>Você pode revogar o acesso e excluir permanentemente seus dados do nosso banco a qualquer momento acessando a área <strong>Meu Perfil</strong> e clicando em <em>"Excluir Meu Cadastro"</em>.</p>
      </div>
    </section>
  `;
}

function renderTermos() {
  updateNavigationActiveState("");
  appContainer.innerHTML = `
    <section class="max-w-4xl mx-auto px-4 py-16 space-y-6">
      <h1 class="text-3xl font-black text-slate-900">Termos de Uso</h1>
      <div class="bg-white p-8 rounded-2xl border border-slate-100 space-y-4 text-sm text-slate-600 leading-relaxed">
        <p>Bem-vindo ao <strong>Portal Juventude Junqueiro</strong>, plataforma oficial da Secretaria Municipal de Juventude de Junqueiro/AL.</p>
        <p>O acesso ao portal é gratuito e destinado à divulgação de cursos, programas governamentais, eventos esportivos, culturais e educacionais voltados aos jovens do município.</p>
        <p>O usuário compromete-se a utilizar as ferramentas de contato e cadastro de forma ética e respeitosa.</p>
      </div>
    </section>
  `;
}

// 12. BANCO DE IDEIAS / OUVIDORIA (PROPOSTAS E APOIOS)
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getStatusBadge(status) {
  const map = {
    EM_VOTACAO: { label: "Em Votação", cls: "bg-blue-50 text-[#092986]" },
    EM_ANALISE: {
      label: "Em Análise pela Secretaria",
      cls: "bg-amber-50 text-amber-800",
    },
    APROVADA: { label: "Aprovada", cls: "bg-emerald-50 text-emerald-700" },
    REJEITADA: { label: "Arquivada", cls: "bg-slate-100 text-slate-600" },
  };
  const info = map[status] || map.EM_VOTACAO;
  return `<span class="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide ${info.cls}">${info.label}</span>`;
}

function renderPropostaCard(p) {
  const meta = 20;
  const pct = Math.min(100, Math.round((p.totalApoios / meta) * 100));
  const dataFmt = p.dataCriacao
    ? new Date(p.dataCriacao).toLocaleDateString("pt-BR")
    : "";
  const avatar = p.autorFotoUrl
    ? `<img src="${p.autorFotoUrl}" alt="${escapeHtml(p.autorNome)}" class="h-8 w-8 rounded-full object-cover border border-slate-200" referrerpolicy="no-referrer" />`
    : `<div class="h-8 w-8 rounded-full bg-[#092986] text-white flex items-center justify-center font-bold text-xs">${escapeHtml((p.autorNome || "J").charAt(0))}</div>`;

  const podeApoiar = p.status === "EM_VOTACAO";
  const isAdmin = currentUser && currentUser.role === "ROLE_ADMIN";
  const isDono =
    currentUser &&
    ((p.autorId && currentUser.id === p.autorId) ||
      (!p.autorId && currentUser.nome === p.autorNome));
  const podeExcluir =
    currentUser && (isAdmin || (isDono && p.status === "EM_VOTACAO"));

  return `
    <article id="proposta-card-${p.id}" class="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-5">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          ${getStatusBadge(p.status)}
          <div class="flex items-center gap-3">
            <span class="text-xs text-slate-400 font-medium">${dataFmt}</span>
            ${
              podeExcluir
                ? `<button type="button" onclick="excluirProposta(${p.id})" class="text-xs font-bold text-red-600 hover:underline cursor-pointer">Excluir</button>`
                : ""
            }
          </div>
        </div>
        <h3 class="text-lg font-black text-slate-900 leading-snug">${escapeHtml(p.titulo)}</h3>
        <p class="text-sm text-slate-600 leading-relaxed whitespace-pre-line">${escapeHtml(p.descricao)}</p>
      </div>

      <div class="space-y-4 pt-4 border-t border-slate-100">
        <!-- Barra de progresso para 20 apoios -->
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-bold">
            <span class="text-slate-700">${p.totalApoios} ${p.totalApoios === 1 ? "apoio" : "apoios"}</span>
            <span class="text-slate-400">Meta: ${meta} apoios</span>
          </div>
          <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div class="h-full bg-[#092986] transition-all duration-300" style="width: ${pct}%"></div>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            ${avatar}
            <span class="text-xs font-bold text-slate-700 truncate">${escapeHtml(p.autorNome || "Jovem")}</span>
          </div>

          ${
            podeApoiar
              ? `<button type="button" onclick="apoiarProposta(${p.id})" class="shrink-0 px-4 py-2 bg-[#092986] hover:bg-blue-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer">
                  Apoiar Ideia
                </button>`
              : `<span class="text-xs font-bold text-slate-400">Votação encerrada</span>`
          }
        </div>
      </div>
    </article>
  `;
}

window.excluirProposta = async function (propostaId) {
  const confirmed = confirm("Tem certeza que deseja excluir esta proposta?");
  if (!confirmed) return;

  const token = getAuthToken();
  if (!token) return;

  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/api/propostas/${propostaId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (res.ok) {
      const card = document.getElementById(`proposta-card-${propostaId}`);
      if (card) card.remove();

      const lista = document.getElementById("lista-propostas");
      if (lista && lista.children.length === 0) {
        lista.innerHTML = `<p id="propostas-empty" class="text-sm text-slate-500 col-span-full">Nenhuma proposta cadastrada ainda. Seja o primeiro a enviar uma ideia!</p>`;
      }

      triggerToast("Proposta excluída com sucesso.");
    } else {
      const err = await res.json().catch(() => ({}));
      triggerToast(
        err.mensagem ||
          err.message ||
          "Não foi possível excluir esta proposta.",
        "error",
      );
    }
  } catch (error) {
    triggerToast("Erro de conexão com o servidor.", "error");
  }
};

window.apoiarProposta = async function (propostaId) {
  const token = getAuthToken();
  if (!token) {
    triggerToast("Faça login para apoiar uma proposta.", "error");
    window.location.hash = "#/login";
    return;
  }

  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/api/propostas/${propostaId}/apoiar`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (res.ok) {
      const atualizada = await res.json();
      const card = document.getElementById(`proposta-card-${propostaId}`);
      if (card) card.outerHTML = renderPropostaCard(atualizada);
      triggerToast(
        atualizada.status === "EM_ANALISE"
          ? "Meta atingida! A proposta foi enviada para análise da Secretaria."
          : "Apoio registrado com sucesso!",
      );
    } else {
      const err = await res.json().catch(() => ({}));
      triggerToast(
        err.mensagem ||
          err.message ||
          "Você já apoiou esta proposta ou não pode votar nela.",
        "error",
      );
    }
  } catch (error) {
    triggerToast("Erro de conexão com o servidor.", "error");
  }
};

window.submitNovaProposta = async function (event) {
  event.preventDefault();
  const token = getAuthToken();
  if (!token) {
    window.location.hash = "#/login";
    return;
  }

  const titulo = document.getElementById("proposta-titulo").value.trim();
  const descricao = document.getElementById("proposta-descricao").value.trim();
  const btn = document.getElementById("btn-enviar-proposta");

  btn.disabled = true;
  btn.textContent = "Enviando...";

  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/propostas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ titulo, descricao }),
    });

    if (res.ok) {
      const criada = await res.json();
      document.getElementById("form-nova-proposta").reset();
      const lista = document.getElementById("lista-propostas");
      const emptyState = document.getElementById("propostas-empty");
      if (emptyState) emptyState.remove();
      lista.insertAdjacentHTML("afterbegin", renderPropostaCard(criada));
      triggerToast("Proposta publicada com sucesso!");
    } else {
      const err = await res.json().catch(() => ({}));
      triggerToast(
        err.mensagem ||
          err.message ||
          "Verifique o tamanho do título e da descrição.",
        "error",
      );
    }
  } catch (error) {
    triggerToast("Erro de conexão com o servidor.", "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Publicar Proposta";
  }
};

async function renderPropostas() {
  updateNavigationActiveState("propostas");

  const formArea = currentUser
    ? `
      <form id="form-nova-proposta" onsubmit="submitNovaProposta(event)" class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-md space-y-4">
        <h2 class="text-xl font-black text-slate-900">Envie sua Proposta para Junqueiro</h2>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Título da Ideia (5 a 150 caracteres)</label>
          <input id="proposta-titulo" type="text" required minlength="5" maxlength="150" placeholder="Ex: Oficina gratuita de programação e robótica" class="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#092986]" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Descrição Detalhada (15 a 2000 caracteres)</label>
          <textarea id="proposta-descricao" rows="3" required minlength="15" maxlength="2000" placeholder="Explique como essa iniciativa beneficia os jovens do município..." class="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#092986]"></textarea>
        </div>
        <button id="btn-enviar-proposta" type="submit" class="px-6 py-3 bg-[#092986] hover:bg-blue-800 text-white font-bold rounded-xl text-sm transition-colors cursor-pointer">
          Publicar Proposta
        </button>
      </form>
    `
    : `
      <div class="bg-blue-50/80 border border-blue-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 class="text-base font-black text-slate-900">Quer propor uma ideia ou apoiar projetos?</h2>
          <p class="text-sm text-slate-600">Conecte-se com sua conta Google ou Facebook em 1 clique. Ideias com 20 apoios vão direto para análise da Secretaria.</p>
        </div>
        <a href="#/login" class="shrink-0 px-5 py-3 bg-[#092986] hover:bg-blue-800 text-white font-bold rounded-xl text-sm transition-colors">
          Entrar para Participar
        </a>
      </div>
    `;

  appContainer.innerHTML = `
    <section class="max-w-6xl mx-auto px-4 py-12 sm:py-16 space-y-10">
      <div class="space-y-2 max-w-2xl">
        <span class="inline-block px-3 py-1 bg-blue-50 text-[#092986] text-xs font-extrabold uppercase rounded-full tracking-wider">
          Participação Juvenil
        </span>
        <h1 class="text-3xl sm:text-4xl font-black text-slate-900">Banco de Ideias da Juventude</h1>
        <p class="text-slate-600 text-sm sm:text-base">
          Sugira políticas públicas, cursos e eventos. Ao atingir <strong>20 apoios</strong>, a proposta é encaminhada automaticamente à Secretaria Municipal de Juventude.
        </p>
      </div>

      ${formArea}

      <div id="lista-propostas" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <p class="text-sm text-slate-500 col-span-full">Carregando propostas...</p>
      </div>
    </section>
  `;

  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/propostas`);
    const propostas = res.ok ? await res.json() : [];
    const lista = document.getElementById("lista-propostas");
    if (!lista) return;

    if (!propostas.length) {
      lista.innerHTML = `<p id="propostas-empty" class="text-sm text-slate-500 col-span-full">Nenhuma proposta cadastrada ainda. Seja o primeiro a enviar uma ideia!</p>`;
      return;
    }

    lista.innerHTML = propostas.map(renderPropostaCard).join("");
  } catch (error) {
    const lista = document.getElementById("lista-propostas");
    if (lista)
      lista.innerHTML = `<p class="text-sm text-red-600 col-span-full">Erro ao carregar propostas.</p>`;
  }
}

// --- GLOBAL ROUTER SWITCHER ---

function resolveRoute() {
  const hash = window.location.hash || "#/";

  // Scroll to top on navigation change
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (hash === "#/" || hash === "#") {
    renderHome();
  } else if (hash.startsWith("#/oportunidades")) {
    renderOportunidades();
  } else if (hash.startsWith("#/sobre")) {
    renderSobre();
  } else if (hash.startsWith("#/noticias")) {
    renderNoticias();
  } else if (hash.startsWith("#/depoimentos")) {
    renderDepoimentos();
  } else if (hash.startsWith("#/contato")) {
    renderContato();
  } else if (hash.startsWith("#/acao/")) {
    const acaoId = hash.split("#/acao/")[1];
    renderAcaoDetails(acaoId);
  } else if (hash.startsWith("#/login")) {
    renderLogin();
  } else if (hash.startsWith("#/oauth-callback")) {
    handleOAuthCallback();
  } else if (hash.startsWith("#/perfil")) {
    renderPerfil();
  } else if (hash.startsWith("#/propostas")) {
    if (typeof renderPropostas === "function") {
      renderPropostas();
    }
  } else if (hash.startsWith("#/privacidade")) {
    renderPrivacidade();
  } else if (hash.startsWith("#/termos")) {
    renderTermos();
  } else {
    // Fallback 404
    appContainer.innerHTML = `
      <div class="max-w-md mx-auto py-24 px-4 text-center space-y-6">
        <div class="h-20 w-20 bg-blue-50 text-[#092986] rounded-full flex items-center justify-center mx-auto text-4xl font-black">
          404
        </div>
        <h2 class="text-3xl font-black text-slate-900 tracking-tight">Página Não Encontrada</h2>
        <p class="text-slate-500 text-sm">
          A rota informada não foi localizada em nosso portal municipal. Use os links de navegação superiores para retornar com segurança.
        </p>
        <a href="#/" class="px-6 py-3 bg-[#092986] text-white font-extrabold rounded-xl text-sm hover:bg-blue-800 transition-colors inline-block">
          Voltar para o Início
        </a>
      </div>
    `;
  }
}

// Listen for hash modifications
window.addEventListener("hashchange", resolveRoute);

// Função para lidar com o scroll horizontal da seção Ações da Juventude
function initHorizontalScroll() {
  const wrapper = document.getElementById("acoes-wrapper");
  const track = document.getElementById("acoes-track");

  if (!wrapper || !track) return;

  const handleScroll = () => {
    if (window.innerWidth < 768) {
      track.style.transform = "none";
      return;
    }

    const rect = wrapper.getBoundingClientRect();
    const scrollableDistance = rect.height - window.innerHeight;

    let progress = -rect.top / scrollableDistance;
    progress = Math.max(0, Math.min(1, progress));

    const maxScroll = track.scrollWidth - window.innerWidth + 64;
    track.style.transform = `translateX(-${progress * maxScroll}px)`;
  };

  window.removeEventListener("scroll", handleScroll);
  window.addEventListener("scroll", handleScroll);

  window.removeEventListener("resize", handleScroll);
  window.addEventListener("resize", handleScroll);

  handleScroll();
}

// Arranque único: valida primeiro a sessão JWT e só depois renderiza a rota
async function bootstrapApp() {
  pingBackendSilencioso();
  await initAuth();
  resolveRoute();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrapApp);
} else {
  bootstrapApp();
}
