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
      'Encontre cachorro, onça, tucano, baleia e outros bichos. Um dos temas preferidos das crianças e ótimo para trabalhar vocabulário em sala de aula.',
    words: ['Cachorro', 'Gato', 'Cavalo', 'Vaca', 'Porco', 'Galinha', 'Pato', 'Coelho', 'Leão', 'Tigre', 'Elefante', 'Girafa', 'Macaco', 'Zebra', 'Urso', 'Lobo', 'Raposa', 'Coruja', 'Tucano', 'Arara', 'Onça', 'Jacaré', 'Tartaruga', 'Baleia', 'Golfinho', 'Tubarão', 'Camelo', 'Ovelha', 'Cabra', 'Papagaio', 'Sapo', 'Abelha'],
  },
  {
    slug: 'frutas',
    name: 'Frutas',
    group: 'infantil',
    blurb: 'Frutas brasileiras e do mundo todo.',
    intro:
      'De açaí a jabuticaba: um caça-palavras de frutas com sabor de Brasil. Ideal para aulas sobre alimentação saudável.',
    words: ['Banana', 'Maçã', 'Laranja', 'Uva', 'Manga', 'Abacaxi', 'Melancia', 'Mamão', 'Goiaba', 'Caju', 'Acerola', 'Morango', 'Pera', 'Limão', 'Kiwi', 'Cereja', 'Açaí', 'Maracujá', 'Jabuticaba', 'Pitanga', 'Coco', 'Abacate', 'Amora', 'Figo', 'Melão', 'Tangerina', 'Graviola', 'Cupuaçu', 'Pêssego', 'Ameixa'],
  },
  {
    slug: 'cores',
    name: 'Cores',
    group: 'infantil',
    blurb: 'Do vermelho ao turquesa.',
    intro: 'Um caça-palavras colorido para aprender e revisar o nome das cores, das primárias às mais diferentes.',
    words: ['Vermelho', 'Azul', 'Amarelo', 'Verde', 'Roxo', 'Rosa', 'Laranja', 'Preto', 'Branco', 'Cinza', 'Marrom', 'Bege', 'Dourado', 'Prateado', 'Lilás', 'Violeta', 'Turquesa', 'Creme', 'Vinho', 'Salmão', 'Anil', 'Ciano', 'Magenta', 'Caramelo'],
  },
  {
    slug: 'brinquedos',
    label: 'Caça Palavras de Brinquedos e Brincadeiras',
    name: 'Brinquedos e Brincadeiras',
    group: 'infantil',
    blurb: 'Pipa, pião, amarelinha e muito mais.',
    intro: 'Brinquedos e brincadeiras tradicionais brasileiras. Perfeito para conversar com as crianças sobre as brincadeiras de antigamente.',
    words: ['Boneca', 'Bola', 'Pipa', 'Pião', 'Carrinho', 'Ioiô', 'Peteca', 'Ursinho', 'Bambolê', 'Corda', 'Dominó', 'Blocos', 'Patins', 'Amarelinha', 'Esconde-esconde', 'Pega-pega', 'Balanço', 'Escorregador', 'Gangorra', 'Tambor', 'Apito', 'Fantoche', 'Bolinha de gude', 'Quebra-cabeça', 'Massinha', 'Bicicleta'],
  },
  {
    slug: 'material-escolar',
    name: 'Material Escolar',
    group: 'infantil',
    blurb: 'Lápis, caderno, mochila e companhia.',
    intro: 'Tudo o que vai na mochila. Ótimo para a volta às aulas em fevereiro e para a primeira semana de escola.',
    words: ['Lápis', 'Caneta', 'Borracha', 'Caderno', 'Livro', 'Régua', 'Tesoura', 'Cola', 'Mochila', 'Estojo', 'Apontador', 'Quadro', 'Giz', 'Mesa', 'Cadeira', 'Professora', 'Aluno', 'Recreio', 'Lanche', 'Agenda', 'Compasso', 'Mapa', 'Globo', 'Cartolina', 'Pincel', 'Tinta', 'Uniforme'],
  },
  {
    slug: 'corpo-humano',
    label: 'Caça Palavras do Corpo Humano',
    name: 'Corpo Humano',
    group: 'geral',
    blurb: 'Partes do corpo e órgãos.',
    intro: 'Cabeça, joelho, coração e cérebro: um caça-palavras do corpo humano para aulas de ciências ou para se divertir.',
    words: ['Cabeça', 'Olho', 'Nariz', 'Boca', 'Orelha', 'Pescoço', 'Ombro', 'Braço', 'Cotovelo', 'Mão', 'Dedo', 'Unha', 'Peito', 'Barriga', 'Perna', 'Joelho', 'Pé', 'Calcanhar', 'Coração', 'Pulmão', 'Cérebro', 'Estômago', 'Fígado', 'Osso', 'Músculo', 'Pele', 'Cabelo', 'Dente', 'Língua', 'Testa'],
  },
  {
    slug: 'profissoes',
    name: 'Profissões',
    group: 'geral',
    blurb: 'Médico, bombeiro, professor...',
    intro: 'O que você quer ser quando crescer? Encontre profissões do dia a dia neste caça-palavras.',
    words: ['Médico', 'Professor', 'Bombeiro', 'Policial', 'Dentista', 'Engenheiro', 'Advogado', 'Pedreiro', 'Padeiro', 'Cozinheiro', 'Motorista', 'Piloto', 'Enfermeiro', 'Carteiro', 'Agricultor', 'Eletricista', 'Veterinário', 'Jornalista', 'Costureira', 'Arquiteto', 'Mecânico', 'Cantor', 'Ator', 'Pintor', 'Juiz', 'Garçom', 'Pescador', 'Cientista'],
  },
  {
    slug: 'paises',
    name: 'Países',
    group: 'geral',
    blurb: 'Uma volta ao mundo em letras.',
    intro: 'Brasil, Portugal, Japão, Angola... Teste seus conhecimentos de geografia com este caça-palavras de países.',
    words: ['Brasil', 'Portugal', 'Argentina', 'Chile', 'Uruguai', 'Paraguai', 'Peru', 'Bolívia', 'Colômbia', 'México', 'Canadá', 'Espanha', 'França', 'Itália', 'Alemanha', 'Inglaterra', 'Japão', 'China', 'Índia', 'Egito', 'Angola', 'Moçambique', 'Rússia', 'Grécia', 'Holanda', 'Suíça', 'Austrália', 'Marrocos', 'Cuba', 'Irlanda'],
  },
  {
    slug: 'comidas-brasileiras',
    name: 'Comidas Brasileiras',
    group: 'geral',
    blurb: 'Feijoada, coxinha, brigadeiro...',
    intro: 'Dá água na boca! Um caça-palavras com pratos típicos de todas as regiões do Brasil.',
    words: ['Feijoada', 'Arroz', 'Feijão', 'Farofa', 'Pão de queijo', 'Coxinha', 'Pastel', 'Brigadeiro', 'Tapioca', 'Acarajé', 'Moqueca', 'Pamonha', 'Canjica', 'Quindim', 'Paçoca', 'Vatapá', 'Churrasco', 'Mandioca', 'Cuscuz', 'Bolo', 'Esfiha', 'Empada', 'Baião de dois', 'Escondidinho', 'Bobó', 'Pudim', 'Tacacá'],
  },
  {
    slug: 'esportes',
    name: 'Esportes',
    group: 'geral',
    blurb: 'Futebol, vôlei, natação e mais.',
    intro: 'Do futebol à capoeira: um caça-palavras para quem gosta de esporte.',
    words: ['Futebol', 'Vôlei', 'Basquete', 'Natação', 'Tênis', 'Corrida', 'Ciclismo', 'Judô', 'Caratê', 'Boxe', 'Surfe', 'Skate', 'Ginástica', 'Handebol', 'Xadrez', 'Capoeira', 'Atletismo', 'Remo', 'Esgrima', 'Golfe', 'Rúgbi', 'Beisebol', 'Hipismo', 'Triatlo', 'Canoagem', 'Maratona'],
  },
  {
    slug: 'natureza',
    name: 'Natureza',
    group: 'geral',
    blurb: 'Rios, florestas, montanhas e o céu.',
    intro: 'Árvores, cachoeiras, vulcões e estrelas. Um caça-palavras relaxante sobre a natureza.',
    words: ['Árvore', 'Flor', 'Folha', 'Rio', 'Mar', 'Montanha', 'Floresta', 'Cachoeira', 'Lago', 'Sol', 'Lua', 'Estrela', 'Nuvem', 'Chuva', 'Vento', 'Terra', 'Pedra', 'Areia', 'Praia', 'Ilha', 'Vulcão', 'Deserto', 'Arco-íris', 'Semente', 'Raiz', 'Grama', 'Neve', 'Oceano', 'Pântano'],
  },
  {
    slug: 'transportes',
    label: 'Caça Palavras de Meios de Transporte',
    name: 'Meios de Transporte',
    group: 'infantil',
    blurb: 'Carro, avião, navio, foguete...',
    intro: 'Por terra, água e ar: encontre os meios de transporte escondidos na grade.',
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
    intro: 'Lendas e tradições do folclore brasileiro. Atividade clássica para o mês de agosto nas escolas.',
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
