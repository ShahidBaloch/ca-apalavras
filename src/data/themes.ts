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
    words: ['Boneca', 'Bola', 'Pipa', 'Pião', 'Carrinho', 'Ioiô', 'Peteca', 'Ursinho', 'Bambolê', 'Corda', 'Dominó', 'Blocos', 'Patins', 'Amarelinha', 'Esconde-esconde', 'Pega-pega', 'Balanço', 'Escorregador', 'Gangorra', 'Tambor', 'Apito', 'Fantoche', 'Bolinha de gude', 'Quebra-cabeça', 'Massinha', 'Bicicleta'],
  },
  {
    slug: 'material-escolar',
    name: 'Material Escolar',
    group: 'infantil',
    blurb: 'Lápis, caderno, mochila e companhia.',
    intro: 'Tudo o que vai na mochila, em um caça-palavras. Ótimo para a volta às aulas em fevereiro e para a primeira semana de escola.',
    ideas:
      'Na primeira semana de aula, a lista funciona como quebra-gelo: cada aluno marca na folha os itens que trouxe na mochila. Depois, a turma pode montar juntos um cartaz com o material de uso coletivo. Para os alunos em alfabetização, leia cada palavra em voz alta e mostre o objeto antes de procurar na grade.',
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
    words: ['Cabeça', 'Olho', 'Nariz', 'Boca', 'Orelha', 'Pescoço', 'Ombro', 'Braço', 'Cotovelo', 'Mão', 'Dedo', 'Unha', 'Peito', 'Barriga', 'Perna', 'Joelho', 'Pé', 'Calcanhar', 'Coração', 'Pulmão', 'Cérebro', 'Estômago', 'Fígado', 'Osso', 'Músculo', 'Pele', 'Cabelo', 'Dente', 'Língua', 'Testa'],
  },
  {
    slug: 'profissoes',
    name: 'Profissões',
    group: 'geral',
    blurb: 'Médico, bombeiro, professor...',
    intro: 'O que você quer ser quando crescer? Encontre profissões do dia a dia neste caça-palavras.',
    ideas:
      'Depois do jogo, cada criança escolhe uma profissão da lista e conta o que essa pessoa faz no dia a dia. Dá para propor um mural “O que eu quero ser” com desenhos e uma frase. Também vale convidar uma família para falar sobre o próprio trabalho na escola e perguntar quais profissões da grade a turma já conhecia.',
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
      'Imprima uma folha por convidado e use como passatempo na ceia, enquanto a comida fica pronta. Na escola, a lista ajuda a falar das tradições de fim de ano, do presépio à árvore enfeitada. Uma ideia simples é colocar a folha dentro do cartão de Natal das crianças, junto com o gabarito dobrado no verso.',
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
      'Antes do feriado, use a grade para mostrar a variedade do Carnaval brasileiro: samba no Rio, frevo em Recife, maracatu e trio elétrico na Bahia. Depois, a turma pode criar máscaras com o nome de uma palavra encontrada. Em casa, a folha é um passatempo tranquilo para quem prefere curtir a folia longe da multidão.',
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
