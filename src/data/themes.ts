// Theme word pools. Display words keep accents; the grid uses normalized letters.

export type ThemeGroup = 'geral' | 'infantil' | 'sazonal' | 'religioso';

export interface Theme {
  slug: string;
  name: string;
  group: ThemeGroup;
  /** Short line used in meta descriptions and cards. */
  blurb: string;
  /** Paragraph for the theme page intro. */
  intro: string;
  /** Theme-specific ideas for class, home and events (unique text per page). */
  ideas: string;
  /** About the word list itself: meanings, origins, spelling and grid difficulty (unique per page). */
  vocab: string;
  /** Page label with correct Portuguese grammar, e.g. "Caça Palavras do Folclore". Defaults to "Caça Palavras de {name}". */
  label?: string;
  /** Seasonal themes: when to use it (shown on the page). */
  season?: string;
  /** Seasonal themes: answer to "best time to use it", written to follow "A melhor época é…". */
  when?: string;
  words: string[];
}

export const THEMES: Theme[] = [
  {
    slug: 'animais',
    name: 'Animais',
    group: 'infantil',
    blurb: 'Bichos da fazenda, da floresta e do mar.',
    intro:
      'Encontre cachorro, onça, tucano, baleia e outros bichos neste caça-palavras. Um dos temas preferidos das crianças e ótimo para trabalhar vocabulário em sala de aula.',
    ideas:
      'Depois de achar cada bicho, peça para a criança separar os animais em três grupos: os que vivem na fazenda, na floresta e no mar. Outra ideia é imitar o som de cada um antes de procurar. Na sala de aula, a lista ajuda a apresentar a fauna brasileira: onça, tucano, arara e jacaré são ótimos pontos de partida para uma pesquisa curta.',
    vocab:
      'A lista mistura bichos domésticos, selvagens e marinhos. Gato, vaca e pato são palavras curtas, boas para quem está começando a ler. Elefante, tartaruga e golfinho têm mais letras e costumam aparecer primeiro na grade. Alguns nomes guardam curiosidades: a baleia e o golfinho vivem no mar, mas são mamíferos e respiram ar, como nós. A onça-pintada é o maior felino das Américas, e o tucano usa o bico enorme para alcançar frutas nos galhos finos. A abelha é o único inseto da lista e tem um papel importante na polinização das flores. Na versão difícil, nomes como jacaré e tubarão podem aparecer de trás para frente, então vale procurar também pela última letra. A lista também ajuda a ensinar como os animais se agrupam. Mamíferos têm pelos e mamam quando filhotes, como o cavalo e o macaco. Aves têm penas e bico, como a coruja e o papagaio. Répteis, como o jacaré e a tartaruga, têm escamas ou casco. O sapo é um anfíbio: nasce na água e depois vive também na terra. E o tubarão, apesar do tamanho, é um peixe.',
    words: ['Cachorro', 'Gato', 'Cavalo', 'Vaca', 'Porco', 'Galinha', 'Pato', 'Coelho', 'Leão', 'Tigre', 'Elefante', 'Girafa', 'Macaco', 'Zebra', 'Urso', 'Lobo', 'Raposa', 'Coruja', 'Tucano', 'Arara', 'Onça', 'Jacaré', 'Tartaruga', 'Baleia', 'Golfinho', 'Tubarão', 'Camelo', 'Ovelha', 'Cabra', 'Papagaio', 'Sapo', 'Abelha'],
  },
  {
    slug: 'frutas',
    name: 'Frutas',
    group: 'infantil',
    blurb: 'Frutas brasileiras e do mundo todo.',
    intro:
      'De açaí a jabuticaba: um caça-palavras de frutas com sabor de Brasil. Ideal para aulas sobre alimentação saudável.',
    ideas:
      'Aproveite a lista para montar uma feira de faz de conta: cada criança escolhe uma fruta encontrada e conta se já provou, qual é a cor e se é doce ou azeda. Na aula sobre alimentação saudável, peça para a turma circular as frutas típicas do Brasil, como caju, açaí e jabuticaba, e descobrir de qual região cada uma vem.',
    vocab:
      'Há frutas conhecidas no país inteiro, como banana, laranja e manga, e outras mais regionais. Açaí e cupuaçu vêm da Amazônia. A jabuticaba nasce grudada no tronco da árvore, um caso raro entre as plantas, e a pitanga é comum nos quintais do Sul e do Sudeste. Graviola, acerola e caju aparecem muito em sucos e sorvetes. Também entram frutas que chegaram de outros países, como kiwi, pera e cereja. A lista ajuda a falar sobre a época de cada uma: no verão há muita manga e melancia, e no inverno chegam a tangerina e o morango. Palavras com acento, til ou cedilha, como maçã, maracujá e açaí, aparecem sem esses sinais na grade, mas a lista ao lado mostra a escrita correta. Algumas frutas têm nomes diferentes conforme a região. A tangerina também é chamada de mexerica, bergamota ou mimosa. Os nomes maracujá, caju, jabuticaba e pitanga vêm do tupi e já eram usados pelos povos indígenas muito antes da chegada dos portugueses. O abacate, que no Brasil costuma virar vitamina doce, é comido com sal em muitos outros países. Essas diferenças mostram como a língua e a cozinha mudam de um lugar para outro.',
    words: ['Banana', 'Maçã', 'Laranja', 'Uva', 'Manga', 'Abacaxi', 'Melancia', 'Mamão', 'Goiaba', 'Caju', 'Acerola', 'Morango', 'Pera', 'Limão', 'Kiwi', 'Cereja', 'Açaí', 'Maracujá', 'Jabuticaba', 'Pitanga', 'Coco', 'Abacate', 'Amora', 'Figo', 'Melão', 'Tangerina', 'Graviola', 'Cupuaçu', 'Pêssego', 'Ameixa'],
  },
  {
    slug: 'cores',
    name: 'Cores',
    group: 'infantil',
    blurb: 'Do vermelho ao turquesa.',
    intro: 'Um caça-palavras colorido para aprender e revisar o nome das cores, das primárias às mais diferentes.',
    ideas:
      'Para os pequenos, entregue lápis da mesma cor de cada palavra: quem acha VERMELHO pinta a palavra de vermelho. Com crianças maiores, desafie a turma a encontrar no próprio estojo um objeto de cada cor da lista. As cores menos comuns, como anil, ciano e magenta, rendem uma boa conversa sobre mistura de tintas.',
    vocab:
      'A lista vai das cores básicas, como vermelho, azul e amarelo, até tons menos comuns, como turquesa, anil, ciano e magenta. Por isso o mesmo tema serve para crianças pequenas e para turmas maiores. Ciano, magenta e amarelo são as cores das tintas de impressora; misturadas, formam quase todas as outras. Muitos nomes de tons são emprestados de outras coisas: salmão, vinho, creme e caramelo são alimentos, dourado e prateado lembram metais, e violeta e lilás são nomes de flores. Laranja e rosa também são nomes de fruta e de flor, o que rende boas perguntas. Na grade, as palavras curtas, como anil e rosa, se escondem entre as letras e costumam ser as últimas a aparecer. Os nomes também mudam de um país para outro: o marrom do Brasil costuma ser chamado de castanho em Portugal. Branco e preto, segundo a física, não são cores como as outras: o branco junta todas as cores da luz, e o preto é a ausência dela. Essa curiosidade costuma render perguntas sobre o arco-íris e sobre por que vemos as cores.',
    words: ['Vermelho', 'Azul', 'Amarelo', 'Verde', 'Roxo', 'Rosa', 'Laranja', 'Preto', 'Branco', 'Cinza', 'Marrom', 'Bege', 'Dourado', 'Prateado', 'Lilás', 'Violeta', 'Turquesa', 'Creme', 'Vinho', 'Salmão', 'Anil', 'Ciano', 'Magenta', 'Caramelo'],
  },
  {
    slug: 'brinquedos',
    label: 'Caça Palavras de Brinquedos e Brincadeiras',
    name: 'Brinquedos e Brincadeiras',
    group: 'infantil',
    blurb: 'Pipa, pião, amarelinha e muito mais.',
    intro: 'Um caça-palavras com brinquedos e brincadeiras tradicionais brasileiras. Perfeito para conversar com as crianças sobre as brincadeiras de antigamente.',
    ideas:
      'Use a folha para começar uma conversa entre gerações: peça para as crianças perguntarem em casa quais destas brincadeiras os avós conheciam. No recreio seguinte, a turma pode escolher uma brincadeira da lista, como amarelinha ou pião, e brincar de verdade. É um jeito simples de ligar o jogo de papel ao movimento.',
    vocab:
      'A lista junta brinquedos de loja, como boneca, patins e quebra-cabeça, e brincadeiras que não precisam de nada além de amigos, como pega-pega, esconde-esconde e amarelinha. Também aparecem peças do parquinho, como balanço, escorregador e gangorra. Alguns nomes têm uma longa história. A peteca tem origem indígena, e o nome vem do tupi. O ioiô e o pião existem há séculos em vários países. A bolinha de gude também é chamada de bola de gude, bolita ou bila, dependendo da região. Palavras compostas, como pega-pega e bolinha de gude, aparecem na grade sem hífen e sem espaço. Na lista, elas mantêm a escrita certa, o que ajuda a mostrar quando usar o hífen. A lista também ajuda a falar de brinquedos que podem ser feitos em casa. A pipa pode ser montada com varetas, papel de seda e linha, e a peteca, com palha de milho e penas. A massinha pode ser feita com farinha, sal e água. Construir o próprio brinquedo ensina medidas, paciência e cuidado com os materiais. Na pipa, vale lembrar a regra de segurança: soltar longe da rede elétrica e nunca usar linha com cerol.',
    words: ['Boneca', 'Bola', 'Pipa', 'Pião', 'Carrinho', 'Ioiô', 'Peteca', 'Ursinho', 'Bambolê', 'Corda', 'Dominó', 'Blocos', 'Patins', 'Amarelinha', 'Esconde-esconde', 'Pega-pega', 'Balanço', 'Escorregador', 'Gangorra', 'Tambor', 'Apito', 'Fantoche', 'Bolinha de gude', 'Quebra-cabeça', 'Massinha', 'Bicicleta'],
  },
  {
    slug: 'material-escolar',
    name: 'Material Escolar',
    group: 'infantil',
    blurb: 'Lápis, caderno, mochila e companhia.',
    intro: 'Tudo o que vai na mochila, em um caça-palavras. Ótimo para a volta às aulas em fevereiro e para a primeira semana de escola.',
    ideas:
      'Na primeira semana de aula, a lista funciona como quebra-gelo: cada aluno marca na folha os itens que trouxe na mochila. Depois, os alunos podem montar juntos um cartaz com o material de uso coletivo. Para os alunos em alfabetização, leia cada palavra em voz alta e mostre o objeto antes de procurar na grade.',
    vocab:
      'A lista reúne o que vai na mochila, como lápis, borracha, estojo e apontador, e o que existe na sala, como quadro, giz, mesa e cadeira. Também entram pessoas e momentos da rotina: professora, aluno, recreio e lanche. Para os anos iniciais, compasso, globo e mapa abrem espaço para falar de matemática e geografia. As palavras têm tamanhos bem diferentes, de giz, com três letras, a cartolina, com nove. Isso permite uma comparação rápida: quais são as mais longas e as mais curtas? Lápis e régua levam acento agudo, um bom exemplo para revisar acentuação. Na grade, os acentos somem, mas a lista mostra a grafia correta. Algumas palavras têm histórias curiosas. Lápis vem do latim lapis, que quer dizer pedra: a ponta de grafite lembra uma pedrinha escura. A borracha de apagar tem o nome do material de que era feita no início, o látex da seringueira, árvore nativa da Amazônia. Em Portugal, o apontador costuma ser chamado de apara-lápis. Essas pequenas diferenças mostram que o português tem variações de um país para outro.',
    words: ['Lápis', 'Caneta', 'Borracha', 'Caderno', 'Livro', 'Régua', 'Tesoura', 'Cola', 'Mochila', 'Estojo', 'Apontador', 'Quadro', 'Giz', 'Mesa', 'Cadeira', 'Professora', 'Aluno', 'Recreio', 'Lanche', 'Agenda', 'Compasso', 'Mapa', 'Globo', 'Cartolina', 'Pincel', 'Tinta', 'Uniforme'],
  },
  {
    slug: 'corpo-humano',
    label: 'Caça Palavras do Corpo Humano',
    name: 'Corpo Humano',
    group: 'geral',
    blurb: 'Partes do corpo e órgãos.',
    intro: 'Cabeça, joelho, coração e cérebro: um caça-palavras do corpo humano para aulas de ciências ou para se divertir.',
    ideas:
      'Combine o jogo com uma brincadeira de apontar: a cada palavra encontrada, todos tocam a parte do corpo correspondente. Nas aulas de Ciências, separe as palavras em partes externas, como joelho e cotovelo, e órgãos internos, como coração, pulmão e cérebro. A atividade fixa o vocabulário antes de estudar os sistemas do corpo.',
    vocab:
      'A lista tem partes que vemos, como cabeça, braço, joelho e calcanhar, e órgãos que ficam por dentro, como coração, pulmão, cérebro, estômago e fígado. Assim o mesmo tema serve para a educação infantil e para as aulas de ciências. Algumas palavras rendem perguntas que as crianças adoram. Quantos dentes tem um adulto? São 32, contando os sisos. Qual é o maior órgão do corpo? É a pele. O coração bate cerca de cem mil vezes por dia, e o fígado é o maior órgão interno. Palavras curtas, como pé, mão e osso, se escondem com facilidade na grade. As longas, como calcanhar e estômago, aparecem logo e ajudam a ganhar confiança no começo da partida. Várias expressões do dia a dia usam essas palavras. Quem é muito atento tem olho de águia, quem fala demais tem a língua solta, e quem ajuda alguém dá uma mãozinha. Explicar essas expressões depois do jogo amplia o vocabulário e diverte a turma. Também vale lembrar os cuidados com o corpo: escovar os dentes, lavar as mãos e beber água ao longo do dia.',
    words: ['Cabeça', 'Olho', 'Nariz', 'Boca', 'Orelha', 'Pescoço', 'Ombro', 'Braço', 'Cotovelo', 'Mão', 'Dedo', 'Unha', 'Peito', 'Barriga', 'Perna', 'Joelho', 'Pé', 'Calcanhar', 'Coração', 'Pulmão', 'Cérebro', 'Estômago', 'Fígado', 'Osso', 'Músculo', 'Pele', 'Cabelo', 'Dente', 'Língua', 'Testa'],
  },
  {
    slug: 'profissoes',
    name: 'Profissões',
    group: 'geral',
    blurb: 'Médico, bombeiro, professor...',
    intro: 'O que você quer ser quando crescer? Encontre profissões do dia a dia neste caça-palavras.',
    ideas:
      'Depois do jogo, cada criança escolhe uma profissão da lista e conta o que essa pessoa faz no dia a dia. Dá para propor um mural “O que eu quero ser” com desenhos e uma frase. Também vale convidar pais ou responsáveis para contar na escola como é o próprio trabalho e perguntar quais profissões da grade a turma já conhecia.',
    vocab:
      'São quase 30 profissões, de médico e professor a padeiro, pescador e cientista. A lista mistura trabalhos que as crianças veem todo dia, como motorista, carteiro e garçom, e outros que conhecem pela televisão, como piloto, juiz e jornalista. Cada nome também lembra uma ferramenta de trabalho: o bombeiro usa a mangueira, o dentista usa o espelhinho, o pedreiro usa a colher de pedreiro. Também vale notar o masculino e o feminino. A lista traz costureira e professor, mas qualquer pessoa pode exercer qualquer profissão: médica, pedreira, engenheira. Em 1º de maio, Dia do Trabalho, o tema combina com uma conversa sobre os trabalhadores da própria escola, da merendeira ao porteiro. Os nomes também mostram como as palavras se formam. Muitas profissões terminam em -eiro, como bombeiro, padeiro, pedreiro e carteiro. Esse final indica quem trabalha com alguma coisa: o padeiro faz pão, o carteiro leva cartas. Outras terminam em -ista, como dentista, eletricista e jornalista. Um bom exercício é pedir que a turma invente uma profissão nova com essas terminações e explique o que ela faria. Na grade, palavras curtas, como juiz e ator, são as mais difíceis de achar.',
    words: ['Médico', 'Professor', 'Bombeiro', 'Policial', 'Dentista', 'Engenheiro', 'Advogado', 'Pedreiro', 'Padeiro', 'Cozinheiro', 'Motorista', 'Piloto', 'Enfermeiro', 'Carteiro', 'Agricultor', 'Eletricista', 'Veterinário', 'Jornalista', 'Costureira', 'Arquiteto', 'Mecânico', 'Cantor', 'Ator', 'Pintor', 'Juiz', 'Garçom', 'Pescador', 'Cientista'],
  },
  {
    slug: 'paises',
    name: 'Países',
    group: 'geral',
    blurb: 'Uma volta ao mundo em letras.',
    intro: 'Brasil, Portugal, Japão, Angola... Teste seus conhecimentos de geografia com este caça-palavras de países.',
    ideas:
      'Abra um mapa-múndi ao lado da folha e peça para a turma localizar cada país encontrado. Um desafio extra é descobrir a capital ou a bandeira de três países da lista. Para quem fala português, vale destacar Portugal, Angola e Moçambique, que dividem o idioma com o Brasil.',
    vocab:
      'A lista passa por todos os continentes habitados. Na América do Sul estão Brasil, Argentina, Chile, Uruguai, Paraguai, Peru, Bolívia e Colômbia. México, Canadá e Cuba representam o resto da América. Da Europa vêm Portugal, Espanha, França, Itália, Alemanha e outros. Japão, China e Índia ficam na Ásia; Egito, Angola, Moçambique e Marrocos, na África; e a Austrália fecha a lista. A Rússia é o maior país do mundo em área, e o Brasil é o quinto. A China e a Índia são os países com mais habitantes. Nomes curtos, como Peru, Cuba e Chile, se escondem com facilidade e costumam ficar para o fim. Na lista, os acentos de Japão, Índia e Canadá aparecem corretos. Alguns nomes pedem atenção. A Inglaterra faz parte do Reino Unido, mas disputa a Copa do Mundo com seleção própria. Holanda é o nome popular dos Países Baixos. O Egito fica na África, mas a Península do Sinai, parte do seu território, está na Ásia. O Canadá é o segundo maior país do mundo em área, e a Austrália é ao mesmo tempo país e continente. Na grade, Paraguai e Uruguai costumam confundir no começo, porque terminam do mesmo jeito: procure a primeira letra e confira a palavra inteira.',
    words: ['Brasil', 'Portugal', 'Argentina', 'Chile', 'Uruguai', 'Paraguai', 'Peru', 'Bolívia', 'Colômbia', 'México', 'Canadá', 'Espanha', 'França', 'Itália', 'Alemanha', 'Inglaterra', 'Japão', 'China', 'Índia', 'Egito', 'Angola', 'Moçambique', 'Rússia', 'Grécia', 'Holanda', 'Suíça', 'Austrália', 'Marrocos', 'Cuba', 'Irlanda'],
  },
  {
    slug: 'comidas-brasileiras',
    name: 'Comidas Brasileiras',
    group: 'geral',
    blurb: 'Feijoada, coxinha, brigadeiro...',
    intro: 'Dá água na boca! Um caça-palavras com pratos típicos de todas as regiões do Brasil.',
    ideas:
      'Transforme a lista em uma viagem pelo Brasil: para cada prato encontrado, a turma descobre de qual região ele vem, como o acarajé na Bahia e o tacacá no Norte. Em casa, a família pode escolher uma receita simples da lista para preparar junto. Também funciona bem em festas temáticas e em aulas sobre cultura regional.',
    vocab:
      'O cardápio vem de todas as regiões do país. Do Nordeste chegam acarajé, vatapá, tapioca, cuscuz e baião de dois. A moqueca é famosa na Bahia e no Espírito Santo, o tacacá é do Pará e o pão de queijo nasceu em Minas Gerais. Feijoada, coxinha, pastel e brigadeiro estão no país inteiro. Doces como quindim, paçoca, pudim e canjica fecham a lista. Muitas receitas usam a mandioca, raiz que os povos indígenas já cultivavam antes da chegada dos portugueses: dela saem a farinha da farofa, a goma da tapioca e o tucupi do tacacá. Palavras compostas, como pão de queijo e baião de dois, aparecem na grade sem espaços, então é preciso procurar as letras seguidas. Algumas palavras contam a história do Brasil. O acarajé e o vatapá vêm da culinária afro-brasileira, a pamonha e a canjica usam o milho cultivado pelos indígenas, e a esfiha chegou com os imigrantes árabes. O brigadeiro ganhou esse nome na década de 1940. Cada prato mostra um pedaço da mistura de povos que formou o país.',
    words: ['Feijoada', 'Arroz', 'Feijão', 'Farofa', 'Pão de queijo', 'Coxinha', 'Pastel', 'Brigadeiro', 'Tapioca', 'Acarajé', 'Moqueca', 'Pamonha', 'Canjica', 'Quindim', 'Paçoca', 'Vatapá', 'Churrasco', 'Mandioca', 'Cuscuz', 'Bolo', 'Esfiha', 'Empada', 'Baião de dois', 'Escondidinho', 'Bobó', 'Pudim', 'Tacacá'],
  },
  {
    slug: 'esportes',
    name: 'Esportes',
    group: 'geral',
    blurb: 'Futebol, vôlei, natação e mais.',
    intro: 'Do futebol à capoeira: um caça-palavras para quem gosta de esporte.',
    ideas:
      'Use a grade para conversar sobre os esportes que a turma pratica e os que aparecem nas Olimpíadas. Depois, cada aluno escolhe uma modalidade e descobre quantos jogadores tem cada time. Na aula de Educação Física, a lista pode virar um sorteio: a palavra encontrada define a atividade do aquecimento.',
    vocab:
      'A lista reúne esportes coletivos, como futebol, vôlei, basquete e handebol, e individuais, como natação, judô, tênis e ciclismo. Também entram modalidades olímpicas menos conhecidas, como esgrima, remo, hipismo e canoagem. O skate e o surfe estrearam nos Jogos Olímpicos de Tóquio, e o Brasil ganhou medalhas nos dois. O triatlo junta natação, ciclismo e corrida em uma só prova, e a maratona tem pouco mais de 42 quilômetros. A capoeira mistura luta, dança e música e é uma tradição afro-brasileira reconhecida como patrimônio cultural. O xadrez também está na lista: é considerado um esporte da mente, com torneios no mundo todo. Palavras curtas, como boxe, remo e golfe, se escondem bem na grade e pedem atenção. Já atletismo e canoagem aparecem rápido. Muitos nomes vieram de outras línguas e ganharam grafia brasileira. Futebol vem do inglês football, vôlei de volleyball e basquete de basketball. Judô e caratê chegaram do Japão, junto com o costume de cumprimentar o adversário antes da luta. O rúgbi tem o nome de uma escola inglesa, onde o jogo teria surgido. Essas origens rendem uma boa conversa: que outras palavras do português vieram do inglês? Na lista ao lado da grade, os acentos de vôlei, judô e tênis aparecem corretos.',
    words: ['Futebol', 'Vôlei', 'Basquete', 'Natação', 'Tênis', 'Corrida', 'Ciclismo', 'Judô', 'Caratê', 'Boxe', 'Surfe', 'Skate', 'Ginástica', 'Handebol', 'Xadrez', 'Capoeira', 'Atletismo', 'Remo', 'Esgrima', 'Golfe', 'Rúgbi', 'Beisebol', 'Hipismo', 'Triatlo', 'Canoagem', 'Maratona'],
  },
  {
    slug: 'natureza',
    name: 'Natureza',
    group: 'geral',
    blurb: 'Rios, florestas, montanhas e o céu.',
    intro: 'Árvores, cachoeiras, vulcões e estrelas. Um caça-palavras relaxante sobre a natureza.',
    ideas:
      'Leve a folha para uma atividade ao ar livre: no pátio ou no parque, a turma procura na vida real os elementos que achou na grade, como árvore, flor e pedra. Na sala, a lista abre espaço para falar de preservação, rios e florestas brasileiras. Para adultos, é um passatempo calmo para fazer com uma música relaxante.',
    vocab:
      'As palavras mostram paisagens, como floresta, montanha, deserto e pântano, elementos do céu, como sol, lua, estrela e nuvem, e fenômenos do tempo, como chuva, vento, neve e arco-íris. Também aparecem partes das plantas: semente, raiz, folha e flor. Esse último grupo combina com uma experiência simples na sala, como plantar um feijão no algodão e acompanhar a semente virar raiz e folha. O tema é bom para o Dia do Meio Ambiente, em 5 de junho, e para o Dia da Árvore, em 21 de setembro. Algumas palavras rendem perguntas: por que o mar é salgado? Como se forma o arco-íris? Na grade, as longas, como cachoeira e arco-íris, aparecem rápido; as curtas, como mar e sol, pedem mais atenção. Algumas palavras também aparecem em outros temas do site, como estrela e neve. Isso ajuda a mostrar que uma palavra pode ter vários sentidos: estrela é um astro, mas também um formato de desenho, e folha pode ser a da árvore ou a do caderno. A lista tem paisagens comuns no Brasil, como floresta, cachoeira e pântano, e outras raras aqui, como vulcão e deserto. O Brasil não tem vulcões ativos, uma curiosidade que surpreende muitas crianças.',
    words: ['Árvore', 'Flor', 'Folha', 'Rio', 'Mar', 'Montanha', 'Floresta', 'Cachoeira', 'Lago', 'Sol', 'Lua', 'Estrela', 'Nuvem', 'Chuva', 'Vento', 'Terra', 'Pedra', 'Areia', 'Praia', 'Ilha', 'Vulcão', 'Deserto', 'Arco-íris', 'Semente', 'Raiz', 'Grama', 'Neve', 'Oceano', 'Pântano'],
  },
  {
    slug: 'transportes',
    label: 'Caça Palavras de Meios de Transporte',
    name: 'Meios de Transporte',
    group: 'infantil',
    blurb: 'Carro, avião, navio, foguete...',
    intro: 'Por terra, água e ar: encontre os meios de transporte escondidos neste caça-palavras.',
    ideas:
      'Peça para a turma organizar os veículos encontrados em três colunas: terra, água e ar. Depois, cada criança conta como chega à escola e qual meio de transporte gostaria de experimentar. A lista também ajuda a falar de segurança no trânsito, com o uso do cinto de segurança e da faixa de pedestres.',
    vocab:
      'A lista cobre a terra, a água e o ar. Por terra vão carro, ônibus, trem, metrô, caminhão e bicicleta. Pela água, barco, navio, lancha, canoa e submarino. Pelo ar, avião, helicóptero, balão e até foguete. Também aparecem veículos com função especial, como a ambulância, que leva pessoas doentes ou feridas, e o trator, que ajuda no campo. Teleférico e carroça costumam gerar perguntas, porque muitas crianças nunca andaram em nenhum dos dois. Alguns nomes contam a história do transporte: a carroça e a canoa são muito antigas, e o foguete é o mais recente. A bicicleta e o patinete sem motor não poluem o ar. Na grade, palavras curtas, como van, jipe e moto, se escondem com facilidade e ficam para o fim. As palavras também mostram como as cidades brasileiras se movem. O ônibus é o transporte público mais usado no país. O metrô existe em algumas capitais, como São Paulo, Rio de Janeiro e Recife. Na Amazônia, barcos e canoas fazem o papel das estradas, levando pessoas e mercadorias pelos rios. Já o teleférico aparece em pontos turísticos, como o bondinho do Pão de Açúcar, no Rio. Conversar sobre essas diferenças ajuda a turma a conhecer outras regiões.',
    words: ['Carro', 'Ônibus', 'Trem', 'Avião', 'Barco', 'Navio', 'Bicicleta', 'Moto', 'Caminhão', 'Metrô', 'Helicóptero', 'Táxi', 'Balão', 'Foguete', 'Submarino', 'Patinete', 'Carroça', 'Lancha', 'Canoa', 'Trator', 'Ambulância', 'Van', 'Jipe', 'Teleférico'],
  },
  {
    slug: 'biblico',
    label: 'Caça Palavras Bíblico',
    name: 'Bíblico',
    group: 'religioso',
    blurb: 'Personagens e palavras da Bíblia.',
    intro:
      'Caça-palavras bíblico com personagens do Antigo e do Novo Testamento. Ideal para escola dominical, catequese e grupos de jovens.',
    ideas:
      'Na catequese ou na escola dominical, leia uma passagem curta antes do jogo e peça para o grupo encontrar os nomes citados no texto. Depois, cada participante escolhe um personagem da lista e conta o que lembra da história dele. A atividade também funciona em retiros, encontros de família e na preparação para a Páscoa e o Natal.',
    vocab:
      'A lista traz personagens do Antigo e do Novo Testamento. Do Antigo vêm Adão e Eva, Noé e a arca, Abraão, Isaque e Jacó, Moisés, Davi e Golias, Salomão, Daniel e Jonas. Do Novo, Jesus, Maria, José, Pedro, Paulo e João. Também entram lugares, como Belém, onde Jesus nasceu, Jerusalém e o Éden, e palavras da fé, como oração, graça e paz. Algumas mulheres importantes estão na lista: Ester, Rute, Maria e Eva. Os Salmos, outra palavra da lista, são um livro de cânticos e orações atribuído em boa parte ao rei Davi. Nomes curtos, como Noé, Davi e Eva, se escondem com facilidade e costumam ser os últimos a aparecer na grade. Muitos nomes da lista ainda são comuns no Brasil, como Maria, José, João, Pedro, Paulo e Davi. Vale perguntar ao grupo quem tem um desses nomes ou conhece alguém que tenha. Algumas histórias também viraram expressões do dia a dia, como arca de Noé, para um lugar com bichos de todo tipo, e a luta de Davi contra Golias, usada quando alguém pequeno enfrenta um desafio grande.',
    words: ['Jesus', 'Maria', 'José', 'Moisés', 'Abraão', 'Davi', 'Golias', 'Noé', 'Arca', 'Adão', 'Eva', 'Pedro', 'Paulo', 'João', 'Isaque', 'Jacó', 'Salomão', 'Daniel', 'Jonas', 'Ester', 'Rute', 'Sansão', 'Elias', 'Belém', 'Jerusalém', 'Éden', 'Apóstolo', 'Profeta', 'Evangelho', 'Salmos', 'Oração', 'Fé', 'Amor', 'Paz', 'Graça'],
  },
  // ---------- Seasonal (Brazilian calendar) ----------
  {
    slug: 'natal',
    name: 'Natal',
    group: 'sazonal',
    season: 'Dezembro',
    when: 'dezembro, nas semanas antes do Natal',
    blurb: 'Papai Noel, presépio, panetone e ceia.',
    intro:
      'Caça-palavras de Natal para jogar online ou imprimir: ótimo para a festa da escola, a ceia em família ou para distrair as crianças nas férias de dezembro.',
    ideas:
      'Imprima uma folha por convidado e use como passatempo antes da ceia, enquanto a comida fica pronta. Na escola, a lista ajuda a falar das tradições de fim de ano, do presépio à árvore enfeitada. Uma ideia simples é colocar a folha dentro do cartão de Natal das crianças, junto com o gabarito dobrado no verso.',
    vocab:
      'A lista mistura símbolos religiosos, como presépio, Menino Jesus, anjo e estrela, e tradições da festa, como Papai Noel, rena, trenó e pisca-pisca. Também entram comidas da ceia brasileira: peru, panetone, chocotone e rabanada. A neve, o trenó e a rena lembram que muitas dessas tradições vieram do inverno do hemisfério norte, enquanto aqui o Natal acontece no verão. Essa diferença rende uma boa conversa com as crianças. O panetone veio da Itália, e a rabanada é herança portuguesa. Na grade, palavras compostas como Papai Noel e Noite Feliz aparecem sem espaço. A palavra natal vem do latim e quer dizer nascimento. A tradição do presépio é atribuída a São Francisco de Assis, que montou uma cena do nascimento de Jesus na Itália, no século XIII.',
    words: ['Natal', 'Papai Noel', 'Rena', 'Trenó', 'Presente', 'Árvore', 'Estrela', 'Sino', 'Enfeite', 'Presépio', 'Menino Jesus', 'Anjo', 'Vela', 'Guirlanda', 'Panetone', 'Peru', 'Ceia', 'Neve', 'Meia', 'Luzes', 'Festa', 'Família', 'Pisca-pisca', 'Chocotone', 'Rabanada', 'Dezembro', 'Noite Feliz', 'Paz', 'Amor', 'Biscoito'],
  },
  {
    slug: 'copa-do-mundo',
    label: 'Caça Palavras da Copa do Mundo',
    name: 'Copa do Mundo',
    group: 'sazonal',
    season: 'Junho–Julho, em ano de Copa',
    when: 'durante a Copa do Mundo, em junho e julho (a próxima é em 2030)',
    blurb: 'Gol, seleção, torcida e taça.',
    intro:
      'Caça-palavras da Copa do Mundo com o vocabulário do futebol: gol, pênalti, escanteio, prorrogação e muito mais. Ótimo para a turma que vive o futebol e para entrar no clima da Copa de 2030, em Portugal, Espanha e Marrocos.',
    ideas:
      'Organize uma disputa entre torcidas: a turma se divide em seleções e vence quem encontrar todas as palavras primeiro. Depois do jogo, cada grupo pesquisa um país participante e apresenta a bandeira. Em casa, a folha é uma boa distração para o intervalo das partidas e para as crianças que ainda não acompanham o jogo inteiro.',
    vocab:
      'O vocabulário cobre o jogo, como gol, pênalti, escanteio e impedimento, as posições, como goleiro, zagueiro e atacante, e as etapas do torneio, da fase de grupos às oitavas e à final. O Brasil é o maior campeão, com cinco títulos, e a torcida sonha com o hexa, palavra que também está na lista. Impedimento é a regra mais difícil de explicar e sempre rende discussão. A primeira Copa foi disputada em 1930, no Uruguai, e o Brasil é o único país que jogou todas as edições. Na grade, chuteira e escalação aparecem rápido, porque são longas; já gol e falta se escondem com facilidade.',
    words: ['Futebol', 'Copa', 'Gol', 'Bola', 'Taça', 'Seleção', 'Camisa', 'Torcida', 'Estádio', 'Goleiro', 'Atacante', 'Zagueiro', 'Árbitro', 'Pênalti', 'Escanteio', 'Falta', 'Cartão', 'Impedimento', 'Campeão', 'Hexa', 'Craque', 'Chuteira', 'Apito', 'Trave', 'Escalação', 'Prorrogação', 'Final', 'Grupo', 'Oitavas', 'Torcedor', 'Hino'],
  },
  {
    slug: 'pascoa',
    name: 'Páscoa',
    group: 'sazonal',
    season: 'Março–Abril',
    when: 'março ou abril, na semana antes da Páscoa',
    blurb: 'Coelho, ovos de chocolate e colomba.',
    intro: 'Caça-palavras de Páscoa com coelho, ovos, colomba e o significado cristão da data. Para a escola, a catequese ou a família.',
    ideas:
      'Na escola, combine a folha com a caça aos ovos: cada palavra encontrada vale uma pista para o próximo esconderijo. Na catequese, aproveite as palavras ligadas ao significado cristão da data, como Ressurreição e Cruz, para conversar sobre a Semana Santa. Em família, a grade cabe dentro da cesta de Páscoa como uma surpresa a mais.',
    vocab:
      'A lista reúne os símbolos cristãos da data, como cruz, cordeiro e ressurreição, e as tradições da festa, como ovo, coelho, colomba e bombom. Também aparecem comidas do almoço de Páscoa, como o bacalhau, herança portuguesa, e palavras ligadas ao sentido da data, como renovação, esperança e partilha. O ovo e o coelho simbolizam a vida nova. A data muda todo ano, entre março e abril, porque cai no domingo depois da primeira lua cheia do outono no Brasil. Na grade, Semana Santa aparece sem espaço entre as palavras. A colomba pascal é um pão doce italiano em forma de pomba, símbolo da paz. O costume de presentear com ovos de chocolate começou na Europa e se espalhou pelo mundo. No Brasil, as parreiras de ovos tomam conta dos supermercados semanas antes da data. A Semana Santa começa no Domingo de Ramos e termina no domingo de Páscoa.',
    words: ['Páscoa', 'Coelho', 'Ovo', 'Chocolate', 'Cenoura', 'Cesta', 'Ressurreição', 'Jesus', 'Cruz', 'Colomba', 'Amêndoa', 'Bacalhau', 'Domingo', 'Abril', 'Família', 'Renovação', 'Paz', 'Esperança', 'Cordeiro', 'Vida', 'Semana Santa', 'Bombom', 'Fé', 'Partilha'],
  },
  {
    slug: 'dia-das-maes',
    label: 'Caça Palavras do Dia das Mães',
    name: 'Dia das Mães',
    group: 'sazonal',
    season: 'Maio (no Brasil, segundo domingo do mês)',
    when: 'o início de maio, antes do Dia das Mães',
    blurb: 'Amor, carinho, abraço e flores.',
    intro: 'Uma homenagem em forma de caça-palavras. Imprima para a atividade da escola ou jogue junto com a mamãe.',
    ideas:
      'Monte um presente simples: a criança resolve a folha, pinta as palavras encontradas e escreve uma frase carinhosa no espaço de baixo. Na escola, a atividade pode abrir a roda de conversa sobre o que cada um gosta de fazer com a mãe ou com quem cuida dele. Também dá para jogar em dupla com a homenageada.',
    vocab:
      'As palavras falam de carinho e de rotina: abraço, colo, cuidado, café da manhã. Também entram outras pessoas que cuidam, como a avó. No Brasil, a data é comemorada no segundo domingo de maio. Nem toda criança mora com a mãe, então vale abrir espaço para homenagear quem cuida dela. Palavras longas, como homenagem e gratidão, aparecem logo; colo e mãe pedem mais atenção na grade. Muitas palavras da lista expressam sentimentos, como saudade, gratidão e ternura. Elas servem para trabalhar substantivos abstratos, que nomeiam algo que não se pode tocar. Já flor, rosa, cartão e presente são concretos. Separar as palavras nesses dois grupos é uma atividade simples e rende frases bonitas.',
    words: ['Mãe', 'Amor', 'Carinho', 'Abraço', 'Beijo', 'Flor', 'Rosa', 'Presente', 'Cartão', 'Família', 'Maio', 'Domingo', 'Cuidado', 'Colo', 'Proteção', 'Saudade', 'Gratidão', 'Mamãe', 'Filho', 'Filha', 'Avó', 'Coração', 'Alegria', 'Homenagem', 'Sorriso', 'Ternura', 'Café da manhã'],
  },
  {
    slug: 'festa-junina',
    name: 'Festa Junina',
    group: 'sazonal',
    season: 'Junho',
    when: 'junho, na época dos arraiás da escola',
    blurb: 'Fogueira, quadrilha, pamonha e quentão.',
    intro: 'Arraiá bom é com caça-palavras! Fogueira, quadrilha, pé de moleque e correio elegante para animar a festa junina da escola.',
    ideas:
      'Use a folha como atração na barraca de brincadeiras do arraiá: quem terminar primeiro ganha um correio elegante ou uma pipoca. Na sala, a lista ajuda a explicar a origem das festas de São João e as comidas típicas da época. Imprima em papel colorido e pendure as folhas resolvidas no varal de bandeirinhas.',
    vocab:
      'A festa homenageia três santos de junho: Santo Antônio, São João e São Pedro. Por isso as palavras misturam religião, comida e dança. O milho está em muitas receitas da lista, como pamonha, curau, canjica e bolo de fubá, porque junho é época de colheita. Quadrilha, forró e sanfona trazem a dança e a música da festa, e o xadrez das camisas e dos vestidos lembra o jeito de vestir da roça. Na grade, palavras como pé de moleque e correio elegante aparecem sem espaço. A festa chegou ao Brasil com os portugueses e ganhou jeito próprio aqui. No Nordeste, cidades como Campina Grande e Caruaru fazem algumas das maiores festas do país. Já o correio elegante é uma brincadeira de bilhetes trocados entre os convidados, muitas vezes com recados de amor.',
    words: ['Fogueira', 'Quadrilha', 'Bandeirinha', 'Balão', 'Pamonha', 'Canjica', 'Pipoca', 'Quentão', 'Paçoca', 'Pé de moleque', 'Milho', 'Sanfona', 'Forró', 'Caipira', 'Chapéu', 'Xadrez', 'São João', 'Santo Antônio', 'São Pedro', 'Arraiá', 'Correio elegante', 'Pescaria', 'Bolo de fubá', 'Curau', 'Junho', 'Casamento', 'Quermesse'],
  },
  {
    slug: 'folclore',
    label: 'Caça Palavras do Folclore',
    name: 'Folclore',
    group: 'sazonal',
    season: 'Agosto (Dia do Folclore: 22 de agosto)',
    when: 'agosto, perto do Dia do Folclore (22 de agosto)',
    blurb: 'Saci, Curupira, Iara e Boitatá.',
    intro: 'Lendas e tradições do folclore brasileiro em um caça-palavras. Atividade clássica para o mês de agosto nas escolas.',
    ideas:
      'Depois de achar cada personagem, a turma conta a lenda que conhece, como a do Saci ou da Iara, e compara versões de regiões diferentes. Uma boa atividade para agosto é criar um livrinho da turma, com um desenho e uma frase por personagem encontrado. A lista também serve de roteiro para pesquisar parlendas e cantigas.',
    vocab:
      'Os personagens vêm de várias regiões. O Saci e a Cuca ficaram famosos nas histórias de Monteiro Lobato. A Iara e o Boto são lendas dos rios da Amazônia, e o Curupira, de pés virados para trás, protege as matas. A lista também traz formas da cultura popular, como cantiga, parlenda, trava-língua, adivinha e cordel, a poesia popular dos folhetos vendidos nas feiras do Nordeste. O Dia do Folclore é 22 de agosto. Na grade, mula sem cabeça e bumba meu boi aparecem sem espaço. Muitas lendas mudam de uma região para outra. O Curupira e a Caipora, por exemplo, às vezes são confundidos, porque os dois protegem a mata e os animais. O Boitatá aparece como uma cobra de fogo, e a Vitória-régia é a lenda de uma jovem que virou planta aquática. Parlendas e trava-línguas passam de boca em boca, por isso cada família conhece uma versão diferente.',
    words: ['Saci', 'Curupira', 'Iara', 'Boitatá', 'Mula sem cabeça', 'Lobisomem', 'Boto', 'Cuca', 'Caipora', 'Bumba meu boi', 'Lenda', 'Mito', 'Agosto', 'Cantiga', 'Parlenda', 'Trava-língua', 'Adivinha', 'Ciranda', 'Mapinguari', 'Vitória-régia', 'Guaraná', 'Folclore', 'Tradição', 'Cordel'],
  },
  {
    slug: 'carnaval',
    name: 'Carnaval',
    group: 'sazonal',
    season: 'Fevereiro–Março',
    when: 'fevereiro ou março, na semana antes do Carnaval',
    blurb: 'Samba, frevo, confete e serpentina.',
    intro: 'A maior festa do Brasil em um caça-palavras: escolas de samba, blocos de rua, frevo e maracatu.',
    ideas:
      'Antes do feriado, use a grade para mostrar a variedade do Carnaval brasileiro: samba no Rio, frevo e maracatu em Pernambuco, trio elétrico na Bahia. Depois, a turma pode criar máscaras inspiradas em uma palavra encontrada. Em casa, a folha é um passatempo tranquilo para quem prefere curtir a folia longe da multidão.',
    vocab:
      'A lista passa por várias festas do país. Samba, escola de samba, sambódromo, bateria e mestre-sala lembram os desfiles do Rio de Janeiro e de São Paulo. Frevo e maracatu são de Pernambuco, e o trio elétrico e o axé são marcas da folia de Salvador. Marchinhas, confete e serpentina são clássicos dos bailes e dos blocos de rua. Os instrumentos da bateria também estão lá: pandeiro, tamborim e cuíca. A data muda todo ano porque depende da Páscoa. Várias palavras da lista vêm de outras línguas ou de antigas tradições. Confete vem do italiano, e a serpentina ganhou esse nome por lembrar uma serpente quando é jogada. O frevo, reconhecido pela Unesco como patrimônio imaterial da humanidade, tem esse nome por causa do verbo ferver, que o povo pronunciava “frever”. O maracatu tem raízes africanas e nasceu das festas de coroação dos reis do Congo.',
    words: ['Carnaval', 'Samba', 'Frevo', 'Marchinha', 'Fantasia', 'Máscara', 'Confete', 'Serpentina', 'Bloco', 'Escola de samba', 'Desfile', 'Sambódromo', 'Bateria', 'Passista', 'Porta-bandeira', 'Mestre-sala', 'Alegoria', 'Enredo', 'Trio elétrico', 'Axé', 'Maracatu', 'Folia', 'Pandeiro', 'Tamborim', 'Cuíca', 'Abadá', 'Purpurina', 'Fevereiro'],
  },
];

export const themeLabel = (t: Theme) => t.label ?? `Caça Palavras de ${t.name}`;

export const themeBySlug = (slug: string) => THEMES.find((t) => t.slug === slug);

export const GROUP_LABEL: Record<ThemeGroup, string> = {
  geral: 'Temas gerais',
  infantil: 'Temas infantis',
  sazonal: 'Datas comemorativas',
  religioso: 'Temas religiosos',
};

/** Mixed pool for the homepage "Todos os temas" option. */
export const MIXED_POOL = Array.from(
  new Set(THEMES.filter((t) => t.group !== 'sazonal').flatMap((t) => t.words)),
);

export const KIDS_THEMES = THEMES.filter((t) => t.group === 'infantil');
