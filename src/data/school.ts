import type { DirOptions } from '../lib/puzzle';

export interface WordSet {
  slug: string;
  name: string;
  words: string[];
  /** Optional per-word hint (e.g. translation), keyed by display word. */
  hints?: Record<string, string>;
}

export interface Grade {
  slug: string; // URL: /1-ano
  name: string; // "1º ano"
  size: number;
  count: number;
  dirs: DirOptions;
  title: string;
  description: string;
  intro: string;
  skills: string[];
  /** How to run the activity with this grade (unique per page). */
  classroom: string;
  sets: WordSet[];
}

const HV: DirOptions = { horizontal: true, vertical: true, diagonal: false, reverse: false };
const HVD: DirOptions = { horizontal: true, vertical: true, diagonal: true, reverse: false };
const ALL: DirOptions = { horizontal: true, vertical: true, diagonal: true, reverse: true };

export const GRADES: Grade[] = [
  {
    slug: '1-ano',
    name: '1º ano',
    size: 8,
    count: 6,
    dirs: HV,
    title: 'Caça Palavras 1º Ano para Imprimir em Letra Bastão',
    description:
      'Caça palavras 1º ano para alfabetização: palavras curtas, letras grandes e gabarito. Imprima as folhas grátis em A4 ou jogue online com a turma.',
    intro:
      'Atividades de caça-palavras pensadas para a alfabetização: grade 8×8, palavras só na horizontal e na vertical, letras maiúsculas grandes (a letra bastão) e palavras curtas, quase todas de uma a três sílabas. Cada folha vem com gabarito.',
    skills: ['Reconhecimento das letras do alfabeto', 'Leitura de palavras simples e curtas', 'Atenção e coordenação visual'],
    classroom:
      'No 1º ano, a grade funciona melhor como atividade curta, de 10 a 15 minutos, logo depois de uma leitura em voz alta. Comece lendo a lista com a turma e batendo palmas para separar as sílabas: GA-TO, PA-TO, SA-PO. Depois, mostre como achar a primeira letra na grade e seguir para a direita ou para baixo. Quem ainda não lê pode procurar pela forma das letras, comparando com a lista. Os temas Família e Coisas da casa ligam o jogo ao dia a dia: a criança encontra MÃE e CAMA e depois fala sobre a própria casa. Ao terminar, peça que cada aluno copie no caderno duas palavras encontradas e faça um desenho delas. Na correção, projete o gabarito na lousa e deixe cada criança conferir a própria folha. Se a turma for grande, organize duplas: um aluno lê a palavra e o outro procura.',
    sets: [
      { slug: 'animais', name: 'Animais', words: ['Gato', 'Pato', 'Sapo', 'Rato', 'Vaca', 'Boi', 'Urso', 'Leão', 'Peixe', 'Galo', 'Bode', 'Foca', 'Lobo', 'Mico'] },
      { slug: 'familia', name: 'Família', words: ['Pai', 'Mãe', 'Avó', 'Avô', 'Tia', 'Tio', 'Irmão', 'Bebê', 'Primo', 'Prima', 'Filho', 'Filha'] },
      { slug: 'frutas', name: 'Frutas', words: ['Uva', 'Caju', 'Coco', 'Pera', 'Kiwi', 'Figo', 'Lima', 'Manga', 'Amora', 'Banana', 'Limão', 'Melão'] },
      { slug: 'cores', name: 'Cores', words: ['Azul', 'Rosa', 'Roxo', 'Verde', 'Preto', 'Cinza', 'Bege', 'Branco', 'Anil', 'Vinho'] },
      { slug: 'casa', name: 'Coisas da casa', words: ['Casa', 'Mesa', 'Cama', 'Sofá', 'Porta', 'Copo', 'Prato', 'Pia', 'Vaso', 'Tapete', 'Panela', 'Janela'] },
      { slug: 'brinquedos', name: 'Brinquedos', words: ['Bola', 'Pipa', 'Pião', 'Ioiô', 'Boneca', 'Dado', 'Corda', 'Peteca', 'Apito', 'Patins'] },
    ],
  },
  {
    slug: '2-ano',
    name: '2º ano',
    size: 10,
    count: 8,
    dirs: HV,
    title: 'Caça Palavras 2º Ano para Imprimir com Gabarito Grátis',
    description:
      'Caça palavras 2º ano: dígrafos NH, LH e CH, escola, corpo humano e alimentos. Imprima grátis as folhas A4 com gabarito ou jogue online com a turma.',
    intro:
      'Para o 2º ano, o caça-palavras ganha palavras um pouco mais longas e os dígrafos NH, LH e CH. A grade é 10×10, ainda só na horizontal e na vertical.',
    skills: ['Leitura de palavras com dígrafos (NH, LH, CH)', 'Ampliação de vocabulário', 'Escrita ortográfica'],
    classroom:
      'No 2º ano, a turma já lê palavras inteiras, então dá para focar na escrita. A folha de NH, LH e CH é a mais usada: antes de jogar, leia em voz alta pares como sono e sonho, ou bico e bicho, e mostre como uma letra muda o som e o sentido. Depois do jogo, os alunos podem separar as palavras encontradas em três colunas, uma para cada dígrafo. Com os temas Escola e Alimentos, peça uma frase curta com duas palavras da lista, como “O lanche tem pão e suco”. A grade 10×10 cabe em meia aula. Em turmas com níveis diferentes, imprima a mesma folha para todos e ofereça o gabarito como apoio para quem precisar. Quem terminar antes pode montar uma grade nova no gerador com palavras do livro de leitura. Uma semana depois, repita a mesma folha e veja se a turma termina mais rápido.',
    sets: [
      { slug: 'nh-lh-ch', name: 'Palavras com NH, LH e CH', words: ['Ninho', 'Galinha', 'Minhoca', 'Banho', 'Sonho', 'Unha', 'Olho', 'Folha', 'Abelha', 'Coelho', 'Milho', 'Chuva', 'Chave', 'Bicho', 'Chinelo', 'Mochila'] },
      { slug: 'escola', name: 'Escola', words: ['Lápis', 'Caderno', 'Borracha', 'Régua', 'Livro', 'Mochila', 'Estojo', 'Tesoura', 'Recreio', 'Lanche', 'Aluno', 'Quadro'] },
      { slug: 'corpo', name: 'Corpo humano', words: ['Cabeça', 'Braço', 'Perna', 'Joelho', 'Ombro', 'Barriga', 'Nariz', 'Orelha', 'Dente', 'Cabelo', 'Pescoço', 'Dedo'] },
      { slug: 'transportes', name: 'Meios de transporte', words: ['Carro', 'Ônibus', 'Trem', 'Avião', 'Barco', 'Navio', 'Moto', 'Metrô', 'Táxi', 'Balão', 'Canoa', 'Trator'] },
      { slug: 'fazenda', name: 'Animais da fazenda', words: ['Cavalo', 'Galinha', 'Porco', 'Ovelha', 'Cabra', 'Vaca', 'Pato', 'Peru', 'Burro', 'Coelho', 'Ganso', 'Bezerro'] },
      { slug: 'alimentos', name: 'Alimentos', words: ['Arroz', 'Feijão', 'Leite', 'Queijo', 'Ovo', 'Carne', 'Salada', 'Batata', 'Cenoura', 'Tomate', 'Pão', 'Suco'] },
    ],
  },
  {
    slug: '3-ano',
    name: '3º ano',
    size: 12,
    count: 10,
    dirs: HVD,
    title: 'Caça Palavras 3º Ano: Ciências, Geografia e Português',
    description:
      'Caça palavras 3º ano com temas de ciências, geografia e português. Grade 12×12 com diagonais e gabarito. Imprima grátis ou jogue online com a turma.',
    intro:
      'No 3º ano, o caça-palavras vira ferramenta para revisar conteúdo: planetas, partes da planta, estados do Brasil e classes de palavras. Grade 12×12, agora também na diagonal.',
    skills: ['Vocabulário de ciências e geografia', 'Classes de palavras (verbos e adjetivos)', 'Busca visual em várias direções'],
    classroom:
      'No 3º ano, as folhas entram nas aulas de ciências, geografia e português. A grade 12×12 tem diagonais, então vale mostrar no quadro, antes de começar, como uma palavra pode descer na diagonal. No tema Sistema solar, a turma pode colocar os planetas encontrados em ordem de distância do Sol, de Mercúrio a Netuno. Em Partes da planta, cada palavra vira uma etiqueta num desenho grande feito pela turma. As folhas de Verbos e Adjetivos ajudam a revisar classes de palavras: depois do jogo, os alunos escrevem uma frase com um verbo e um adjetivo da grade. Os Estados do Brasil combinam com um mapa pintado por região. Para manter o ritmo, combine um tempo, como 15 minutos, e deixe o gabarito para a correção coletiva.',
    sets: [
      { slug: 'sistema-solar', name: 'Sistema solar', words: ['Mercúrio', 'Vênus', 'Terra', 'Marte', 'Júpiter', 'Saturno', 'Urano', 'Netuno', 'Sol', 'Lua', 'Estrela', 'Cometa', 'Órbita', 'Galáxia', 'Planeta'] },
      { slug: 'plantas', name: 'Partes da planta', words: ['Raiz', 'Caule', 'Folha', 'Flor', 'Fruto', 'Semente', 'Pólen', 'Seiva', 'Broto', 'Tronco', 'Galho', 'Pétala'] },
      { slug: 'estados', name: 'Estados do Brasil', words: ['Acre', 'Amapá', 'Bahia', 'Ceará', 'Goiás', 'Pará', 'Piauí', 'Paraná', 'Sergipe', 'Alagoas', 'Paraíba', 'Roraima', 'Maranhão', 'Tocantins', 'Rondônia'] },
      { slug: 'verbos', name: 'Verbos', words: ['Correr', 'Pular', 'Cantar', 'Estudar', 'Escrever', 'Brincar', 'Comer', 'Dormir', 'Falar', 'Ouvir', 'Nadar', 'Dançar', 'Desenhar', 'Sorrir'] },
      { slug: 'adjetivos', name: 'Adjetivos', words: ['Bonito', 'Feliz', 'Grande', 'Pequeno', 'Rápido', 'Lento', 'Forte', 'Alegre', 'Triste', 'Calmo', 'Gentil', 'Esperto', 'Corajoso', 'Macio'] },
      { slug: 'animais-habitat', name: 'Animais e habitats', words: ['Floresta', 'Oceano', 'Deserto', 'Savana', 'Toca', 'Ninho', 'Colmeia', 'Formiga', 'Baleia', 'Camelo', 'Arara', 'Tamanduá'] },
    ],
  },
  {
    slug: '4-ano',
    name: '4º ano',
    size: 14,
    count: 12,
    dirs: ALL,
    title: 'Caça Palavras 4º Ano para Imprimir (Nível Desafio)',
    description:
      'Caça palavras 4º ano: capitais, ciclo da água, matemática e história do Brasil. Grade 14×14 em 8 direções e gabarito. Imprima grátis ou jogue online.',
    intro:
      'Folhas de caça-palavras mais desafiadoras para o 4º ano: grade 14×14, palavras em todas as direções (inclusive de trás para frente) e vocabulário das disciplinas. Funciona bem como tarefa de casa ou atividade de revisão.',
    skills: ['Vocabulário específico das disciplinas', 'Ortografia de palavras longas', 'Concentração e estratégia de busca'],
    classroom:
      'No 4º ano, as grades de 14×14 em oito direções pedem estratégia. Antes de começar, lembre a turma de procurar primeiro as letras menos comuns, como X, Z e Q, e de conferir também as palavras de trás para frente. As listas trazem termos que aparecem nas provas, como evaporação, condensação, numerador e independência. Uma boa sequência é jogar primeiro e depois pedir que cada aluno explique, do seu jeito, o significado de três termos encontrados. No tema Capitais do Brasil, a turma pode ligar cada capital ao seu estado. Em História do Brasil, as palavras viram uma linha do tempo, de Cabral à República. Como as palavras são longas, a ortografia também ganha atenção: peça que copiem no caderno as cinco mais difíceis, com os acentos corretos.',
    sets: [
      { slug: 'capitais', name: 'Capitais do Brasil', words: ['Brasília', 'Salvador', 'Recife', 'Fortaleza', 'Manaus', 'Belém', 'Curitiba', 'Goiânia', 'Natal', 'Maceió', 'Aracaju', 'Teresina', 'Palmas', 'Macapá', 'Cuiabá', 'Vitória'] },
      { slug: 'ciclo-da-agua', name: 'Ciclo da água', words: ['Evaporação', 'Condensação', 'Precipitação', 'Nuvem', 'Chuva', 'Vapor', 'Oceano', 'Rio', 'Geleira', 'Orvalho', 'Granizo', 'Aquífero', 'Infiltração', 'Neblina'] },
      { slug: 'matematica', name: 'Matemática', words: ['Adição', 'Subtração', 'Divisão', 'Fração', 'Numerador', 'Denominador', 'Dezena', 'Centena', 'Milhar', 'Resto', 'Produto', 'Dobro', 'Metade', 'Triângulo', 'Quadrado'] },
      { slug: 'historia', name: 'História do Brasil', words: ['Cabral', 'Indígenas', 'Caravela', 'Colônia', 'Império', 'República', 'Independência', 'Quilombo', 'Bandeirantes', 'Engenho', 'Ouro', 'Tiradentes', 'Abolição', 'Capitania'] },
      { slug: 'corpo-orgaos', name: 'Órgãos do corpo', words: ['Coração', 'Pulmão', 'Cérebro', 'Estômago', 'Fígado', 'Rim', 'Intestino', 'Esqueleto', 'Músculo', 'Sangue', 'Veia', 'Artéria', 'Esôfago', 'Pâncreas'] },
      { slug: 'regioes', name: 'Regiões e relevo', words: ['Norte', 'Nordeste', 'Sudeste', 'Sul', 'Planalto', 'Planície', 'Serra', 'Montanha', 'Litoral', 'Cerrado', 'Caatinga', 'Pampa', 'Pantanal', 'Amazônia'] },
    ],
  },
];

export const gradeBySlug = (slug: string) => GRADES.find((g) => g.slug === slug);

// ---------- /portugues ----------
export const PORTUGUES_SETS: WordSet[] = [
  { slug: 'substantivos', name: 'Substantivos', words: ['Casa', 'Escola', 'Cidade', 'Janela', 'Caminho', 'Árvore', 'Cachorro', 'Livro', 'Amigo', 'Brasil', 'Rio', 'Montanha', 'Família', 'Felicidade', 'Coragem'] },
  { slug: 'verbos', name: 'Verbos', words: ['Correr', 'Pular', 'Cantar', 'Estudar', 'Ler', 'Escrever', 'Brincar', 'Comer', 'Beber', 'Dormir', 'Falar', 'Ouvir', 'Andar', 'Viajar', 'Ajudar', 'Partir'] },
  { slug: 'adjetivos', name: 'Adjetivos', words: ['Bonito', 'Feliz', 'Grande', 'Pequeno', 'Alto', 'Baixo', 'Rápido', 'Lento', 'Forte', 'Fraco', 'Alegre', 'Triste', 'Novo', 'Velho', 'Quente', 'Frio'] },
  { slug: 'cedilha', name: 'Palavras com Ç', words: ['Cabeça', 'Laço', 'Maçã', 'Palhaço', 'Coração', 'Pescoço', 'Açúcar', 'Almoço', 'Calça', 'Poço', 'Pedaço', 'Braço', 'Onça', 'Balanço', 'Praça', 'Lenço'] },
  { slug: 'nh-lh-ch', name: 'Dígrafos NH, LH e CH', words: ['Ninho', 'Galinha', 'Vizinho', 'Montanha', 'Sonho', 'Folha', 'Abelha', 'Orelha', 'Telhado', 'Milho', 'Chuva', 'Chave', 'Cachorro', 'Chocolate', 'Mochila', 'Bicho'] },
  { slug: 'acentos', name: 'Palavras acentuadas', words: ['Café', 'Sofá', 'Avô', 'Avó', 'Lâmpada', 'Árvore', 'Pássaro', 'Música', 'Médico', 'Ônibus', 'Pêssego', 'Fácil', 'Útil', 'Bebê', 'Jacaré', 'Vovô'] },
];

// ---------- /ingles ----------
const en = (pairs: Array<[string, string]>, slug: string, name: string): WordSet => ({
  slug,
  name,
  words: pairs.map(([w]) => w),
  hints: Object.fromEntries(pairs),
});

export const INGLES_SETS: WordSet[] = [
  en([['Red', 'vermelho'], ['Blue', 'azul'], ['Green', 'verde'], ['Yellow', 'amarelo'], ['Black', 'preto'], ['White', 'branco'], ['Pink', 'rosa'], ['Purple', 'roxo'], ['Orange', 'laranja'], ['Brown', 'marrom'], ['Gray', 'cinza'], ['Gold', 'dourado'], ['Silver', 'prateado']], 'colors', 'Cores (colors)'),
  en([['One', 'um'], ['Two', 'dois'], ['Three', 'três'], ['Four', 'quatro'], ['Five', 'cinco'], ['Six', 'seis'], ['Seven', 'sete'], ['Eight', 'oito'], ['Nine', 'nove'], ['Ten', 'dez'], ['Eleven', 'onze'], ['Twelve', 'doze'], ['Twenty', 'vinte']], 'numbers', 'Números (numbers)'),
  en([['Dog', 'cachorro'], ['Cat', 'gato'], ['Horse', 'cavalo'], ['Cow', 'vaca'], ['Pig', 'porco'], ['Bird', 'pássaro'], ['Fish', 'peixe'], ['Lion', 'leão'], ['Tiger', 'tigre'], ['Monkey', 'macaco'], ['Rabbit', 'coelho'], ['Duck', 'pato'], ['Bear', 'urso'], ['Snake', 'cobra']], 'animals', 'Animais (animals)'),
  en([['Mother', 'mãe'], ['Father', 'pai'], ['Sister', 'irmã'], ['Brother', 'irmão'], ['Grandma', 'avó'], ['Grandpa', 'avô'], ['Aunt', 'tia'], ['Uncle', 'tio'], ['Cousin', 'primo/prima'], ['Baby', 'bebê'], ['Son', 'filho'], ['Daughter', 'filha']], 'family', 'Família (family)'),
  en([['Apple', 'maçã'], ['Banana', 'banana'], ['Grape', 'uva'], ['Orange', 'laranja'], ['Lemon', 'limão'], ['Mango', 'manga'], ['Peach', 'pêssego'], ['Pear', 'pera'], ['Cherry', 'cereja'], ['Coconut', 'coco'], ['Pineapple', 'abacaxi'], ['Strawberry', 'morango'], ['Watermelon', 'melancia']], 'fruits', 'Frutas (fruits)'),
  en([['Pencil', 'lápis'], ['Pen', 'caneta'], ['Book', 'livro'], ['Eraser', 'borracha'], ['Ruler', 'régua'], ['Notebook', 'caderno'], ['Desk', 'carteira'], ['Chair', 'cadeira'], ['Teacher', 'professor/professora'], ['Student', 'aluno/aluna'], ['Scissors', 'tesoura'], ['Glue', 'cola'], ['Backpack', 'mochila']], 'school', 'Escola (school)'),
  en([['Monday', 'segunda-feira'], ['Tuesday', 'terça-feira'], ['Wednesday', 'quarta-feira'], ['Thursday', 'quinta-feira'], ['Friday', 'sexta-feira'], ['Saturday', 'sábado'], ['Sunday', 'domingo'], ['Week', 'semana'], ['Today', 'hoje'], ['Tomorrow', 'amanhã']], 'days', 'Dias da semana (days of the week)'),
];
