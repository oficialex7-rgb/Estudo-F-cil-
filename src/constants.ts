import { SubjectData } from './types';

export const STUDY_TIPS = [
  "A técnica Pomodoro (25 min de estudo, 5 min de pausa) ajuda a manter o foco.",
  "Explique o que você aprendeu para alguém. Ensinar é a melhor forma de aprender!",
  "Mantenha seu local de estudo organizado para evitar distrações.",
  "Durma bem! O sono é essencial para consolidar a memória do que foi estudado.",
  "Faça revisões periódicas. Não deixe para estudar tudo na véspera da prova.",
  "Beba água e alimente-se bem durante as sessões de estudo.",
  "Desligue as notificações do celular enquanto estiver focado nos livros.",
  "Mapas mentais são ótimos para visualizar conexões entre diferentes temas.",
  "Pratique com exercícios! A teoria sem prática é esquecida rapidamente.",
  "Defina metas pequenas e realistas para cada dia de estudo."
];

export const SUBJECTS_DATA: SubjectData[] = [
  {
    id: 'Matemática',
    icon: 'Calculator',
    color: 'bg-blue-500',
    summaries: [
      {
        title: 'Funções de 1º Grau',
        content: 'Uma função do primeiro grau é uma função f(x) = ax + b, onde a e b são números reais e a ≠ 0. O gráfico é uma reta.'
      },
      {
        title: 'Geometria Plana',
        content: 'Estuda as figuras no plano, como triângulos, quadrados e círculos. Áreas e perímetros são conceitos fundamentais.'
      }
    ],
    questions: [
      {
        id: 'm1',
        text: 'Qual o valor de x na equação 2x + 4 = 10?',
        options: ['2', '3', '4', '5'],
        correctAnswer: 1,
        explanation: '2x = 10 - 4 => 2x = 6 => x = 3.'
      },
      {
        id: 'm2',
        text: 'Qual a área de um triângulo com base 10cm e altura 5cm?',
        options: ['25cm²', '50cm²', '15cm²', '30cm²'],
        correctAnswer: 0,
        explanation: 'Área = (base * altura) / 2 = (10 * 5) / 2 = 25.'
      },
      {
        id: 'm3',
        text: 'O que define uma função quadrática?',
        options: ['Grau 1', 'Grau 2', 'Grau 3', 'Grau 0'],
        correctAnswer: 1,
        explanation: 'Uma função quadrática tem o maior expoente da variável x igual a 2 (ax² + bx + c).'
      },
      {
        id: 'm4',
        text: 'Qual o valor de log10(100)?',
        options: ['1', '2', '10', '100'],
        correctAnswer: 1,
        explanation: 'Logaritmo de 100 na base 10 é 2, pois 10² = 100.'
      },
      {
        id: 'm5',
        text: 'Em um triângulo retângulo, o que diz o Teorema de Pitágoras?',
        options: ['a + b = c', 'a² + b² = c²', 'a * b = c', 'a² - b² = c²'],
        correctAnswer: 1,
        explanation: 'O quadrado da hipotenusa é igual à soma dos quadrados dos catetos.'
      },
      {
        id: 'm6',
        text: 'Qual o valor de sen(90°)?',
        options: ['0', '1', '0.5', '-1'],
        correctAnswer: 1,
        explanation: 'No círculo trigonométrico, o seno de 90 graus é a altura máxima, que é 1.'
      },
      {
        id: 'm7',
        text: 'O que é uma progressão aritmética (PA)?',
        options: ['Sequência com razão multiplicativa', 'Sequência com razão aditiva', 'Sequência aleatória', 'Sequência de números primos'],
        correctAnswer: 1,
        explanation: 'Em uma PA, cada termo é o anterior somado a uma constante chamada razão.'
      },
      {
        id: 'm8',
        text: 'Qual a fórmula da área de um círculo?',
        options: ['2πr', 'πr²', 'πd', 'bh/2'],
        correctAnswer: 1,
        explanation: 'A área do círculo é o produto de pi pelo quadrado do raio.'
      },
      {
        id: 'm9',
        text: 'O que é um número irracional?',
        options: ['Número que pode ser fração', 'Número com dízima periódica', 'Número com dízima não periódica e infinita', 'Número inteiro'],
        correctAnswer: 2,
        explanation: 'Números irracionais não podem ser expressos como frações de inteiros (ex: pi, raiz de 2).'
      },
      {
        id: 'm10',
        text: 'Qual o resultado de 5! (fatorial de 5)?',
        options: ['25', '60', '120', '100'],
        correctAnswer: 2,
        explanation: '5! = 5 * 4 * 3 * 2 * 1 = 120.'
      }
    ]
  },
  {
    id: 'Português',
    icon: 'BookOpen',
    color: 'bg-red-500',
    summaries: [
      {
        title: 'Figuras de Linguagem',
        content: 'Metáfora, metonímia, antítese e paradoxo são recursos usados para dar mais expressividade ao texto.'
      },
      {
        title: 'Concordância Verbal',
        content: 'O verbo deve concordar em número e pessoa com o sujeito da oração.'
      }
    ],
    questions: [
      {
        id: 'p1',
        text: 'Qual figura de linguagem consiste na substituição de um termo por outro com o qual mantém relação de proximidade?',
        options: ['Metáfora', 'Metonímia', 'Hipérbole', 'Eufemismo'],
        correctAnswer: 1,
        explanation: 'Metonímia é a substituição baseada em uma relação lógica (ex: ler Machado de Assis em vez de ler a obra de Machado).'
      },
      {
        id: 'p2',
        text: 'Identifique a alternativa com erro de concordância:',
        options: ['Fomos nós que fizemos.', 'Faz dois anos que não o vejo.', 'Houveram muitos problemas.', 'Aluga-se casas.'],
        correctAnswer: 2,
        explanation: 'O verbo "haver" no sentido de existir é impessoal e fica no singular: "Houve muitos problemas".'
      },
      {
        id: 'p3',
        text: 'Qual autor escreveu "Dom Casmurro"?',
        options: ['Machado de Assis', 'José de Alencar', 'Clarice Lispector', 'Jorge Amado'],
        correctAnswer: 0,
        explanation: 'Machado de Assis é o autor desta obra-prima do Realismo brasileiro.'
      },
      {
        id: 'p4',
        text: 'O que é um hiato?',
        options: ['Encontro de duas vogais em sílabas diferentes', 'Encontro de duas vogais na mesma sílaba', 'Encontro de três vogais', 'Encontro de consoantes'],
        correctAnswer: 0,
        explanation: 'Hiato ocorre quando duas vogais estão juntas na palavra, mas se separam na divisão silábica (ex: sa-ú-de).'
      },
      {
        id: 'p5',
        text: 'Qual a função da vírgula no vocativo?',
        options: ['Separar o sujeito', 'Isolar o chamamento', 'Indicar pausa longa', 'Finalizar a frase'],
        correctAnswer: 1,
        explanation: 'O vocativo deve ser sempre isolado por vírgula(s) por ser um termo independente.'
      },
      {
        id: 'p6',
        text: 'O que é uma oração coordenada adversativa?',
        options: ['Indica conclusão', 'Indica oposição ou contraste', 'Indica adição', 'Indica alternância'],
        correctAnswer: 1,
        explanation: 'Conjunções como "mas", "porém", "todavia" ligam orações com ideias opostas.'
      },
      {
        id: 'p7',
        text: 'Qual o plural de "Cidadão"?',
        options: ['Cidadões', 'Cidadãos', 'Cidadães', 'Cidadãoes'],
        correctAnswer: 1,
        explanation: 'O plural correto de cidadão é cidadãos.'
      },
      {
        id: 'p8',
        text: 'O que caracteriza o Romantismo?',
        options: ['Foco na razão', 'Subjetivismo e sentimentalismo', 'Objetividade extrema', 'Cientificismo'],
        correctAnswer: 1,
        explanation: 'O Romantismo valoriza a emoção, o "eu" e a liberdade de criação.'
      },
      {
        id: 'p9',
        text: 'Qual a classe gramatical da palavra "rápido" em "Ele corre rápido"?',
        options: ['Adjetivo', 'Advérbio', 'Substantivo', 'Verbo'],
        correctAnswer: 1,
        explanation: 'Neste contexto, "rápido" modifica o verbo correr, funcionando como advérbio de modo.'
      }
    ]
  },
  {
    id: 'Ciências',
    icon: 'Microscope',
    color: 'bg-emerald-500',
    summaries: [
      {
        title: 'Sistema Solar',
        content: 'O Sistema Solar é composto pelo Sol, oito planetas principais, satélites, asteroides e cometas.'
      },
      {
        title: 'Meio Ambiente',
        content: 'Estuda a preservação dos recursos naturais e o impacto da atividade humana na biodiversidade.'
      }
    ],
    questions: [
      {
        id: 'c1',
        text: 'Qual o maior planeta do Sistema Solar?',
        options: ['Terra', 'Júpiter', 'Saturno', 'Marte'],
        correctAnswer: 1,
        explanation: 'Júpiter é o maior planeta do nosso sistema solar.'
      },
      {
        id: 'c2',
        text: 'O que é a fotossíntese?',
        options: ['Respiração das plantas', 'Processo de produção de energia solar', 'Processo pelo qual as plantas transformam luz em energia química', 'Absorção de água'],
        correctAnswer: 2,
        explanation: 'A fotossíntese é o processo onde plantas usam luz, água e CO2 para criar nutrientes.'
      },
      {
        id: 'c3',
        text: 'Qual o nome do satélite natural da Terra?',
        options: ['Marte', 'Sol', 'Lua', 'Vênus'],
        correctAnswer: 2,
        explanation: 'A Lua é o único satélite natural do planeta Terra.'
      },
      {
        id: 'c4',
        text: 'Qual gás é essencial para a respiração humana?',
        options: ['Nitrogênio', 'Gás Carbônico', 'Oxigênio', 'Hidrogênio'],
        correctAnswer: 2,
        explanation: 'O oxigênio é o gás vital para a respiração celular de seres humanos e muitos outros organismos.'
      },
      {
        id: 'c5',
        text: 'Qual órgão é responsável por bombear o sangue no corpo humano?',
        options: ['Pulmão', 'Cérebro', 'Coração', 'Fígado'],
        correctAnswer: 2,
        explanation: 'O coração é o músculo que funciona como uma bomba, distribuindo o sangue por todo o corpo.'
      },
      {
        id: 'c6',
        text: 'Qual é o estado físico da água a 0°C (ao nível do mar)?',
        options: ['Líquido', 'Sólido', 'Gasoso', 'Plasma'],
        correctAnswer: 1,
        explanation: 'A 0°C a água atinge seu ponto de fusão/solidificação, tornando-se gelo (estado sólido).'
      }
    ]
  },
  {
    id: 'História',
    icon: 'History',
    color: 'bg-amber-600',
    summaries: [
      {
        title: 'Revolução Francesa',
        content: 'Movimento social e político que ocorreu na França entre 1789 e 1799, marcando o fim do absolutismo.'
      },
      {
        title: 'Brasil Colônia',
        content: 'Período entre 1500 e 1822, marcado pela exploração de pau-brasil, ciclo do açúcar e do ouro.'
      }
    ],
    questions: [
      {
        id: 'h1',
        text: 'Em que ano começou a Revolução Francesa?',
        options: ['1789', '1800', '1750', '1822'],
        correctAnswer: 0,
        explanation: 'A Revolução Francesa começou em 1789 com a queda da Bastilha.'
      },
      {
        id: 'h2',
        text: 'Quem proclamou a independência do Brasil?',
        options: ['Pedro I', 'Pedro II', 'Deodoro da Fonseca', 'Tiradentes'],
        correctAnswer: 0,
        explanation: 'D. Pedro I proclamou a independência em 7 de setembro de 1822.'
      },
      {
        id: 'h3',
        text: 'Qual evento marcou o início da Idade Moderna?',
        options: ['Queda de Constantinopla', 'Revolução Francesa', 'Descobrimento do Brasil', 'Fim da 2ª Guerra'],
        correctAnswer: 0,
        explanation: 'A tomada de Constantinopla pelos turcos em 1453 é o marco tradicional.'
      },
      {
        id: 'h4',
        text: 'O que foi a Guerra Fria?',
        options: ['Conflito armado direto', 'Disputa ideológica entre EUA e URSS', 'Guerra no Ártico', 'Revolução Industrial'],
        correctAnswer: 1,
        explanation: 'Foi um período de tensões geopolíticas entre o bloco capitalista e o socialista após a 2ª Guerra.'
      },
      {
        id: 'h5',
        text: 'Qual foi o principal objetivo das Cruzadas?',
        options: ['Descobrir novas terras', 'Retomar a Terra Santa', 'Expandir o comércio', 'Derrubar o Papa'],
        correctAnswer: 1,
        explanation: 'As Cruzadas foram expedições militares cristãs para libertar Jerusalém do domínio muçulmano.'
      },
      {
        id: 'h6',
        text: 'O que foi o Iluminismo?',
        options: ['Movimento religioso', 'Movimento intelectual focado na razão', 'Revolução camponesa', 'Estilo artístico'],
        correctAnswer: 1,
        explanation: 'O Iluminismo defendia o uso da razão e da ciência contra o absolutismo e o misticismo.'
      },
      {
        id: 'h7',
        text: 'Quem foi o líder da Revolução Russa de 1917?',
        options: ['Stalin', 'Lenin', 'Trotsky', 'Nicolau II'],
        correctAnswer: 1,
        explanation: 'Vladimir Lenin foi o principal líder bolchevique que tomou o poder na Rússia.'
      },
      {
        id: 'h8',
        text: 'O que marcou o fim da Idade Média?',
        options: ['Queda de Roma', 'Queda de Constantinopla', 'Descobrimento da América', 'Revolução Francesa'],
        correctAnswer: 1,
        explanation: 'A queda de Constantinopla em 1453 é o marco tradicional do fim da Idade Média.'
      },
      {
        id: 'h9',
        text: 'Qual civilização construiu as Pirâmides de Gizé?',
        options: ['Gregos', 'Romanos', 'Egípcios', 'Maias'],
        correctAnswer: 2,
        explanation: 'Os antigos egípcios construíram as pirâmides como túmulos para seus faraós.'
      }
    ]
  },
  {
    id: 'Geografia',
    icon: 'Globe',
    color: 'bg-cyan-600',
    summaries: [
      {
        title: 'Globalização',
        content: 'Processo de integração econômica, social, cultural e política entre os países do mundo.'
      },
      {
        title: 'Climas do Brasil',
        content: 'O Brasil possui climas como Equatorial, Tropical, Semiárido e Subtropical.'
      }
    ],
    questions: [
      {
        id: 'g1',
        text: 'Qual o maior bioma brasileiro?',
        options: ['Cerrado', 'Pantanal', 'Amazônia', 'Caatinga'],
        correctAnswer: 2,
        explanation: 'A Amazônia é o maior bioma do Brasil e abriga a maior biodiversidade do mundo.'
      },
      {
        id: 'g2',
        text: 'O que é o efeito estufa?',
        options: ['Resfriamento global', 'Aquecimento natural da Terra', 'Poluição sonora', 'Chuva ácida'],
        correctAnswer: 1,
        explanation: 'O efeito estufa é um processo natural que mantém a Terra aquecida, mas intensificado pela ação humana.'
      },
      {
        id: 'g3',
        text: 'Qual país tem a maior população do mundo atualmente?',
        options: ['China', 'Índia', 'EUA', 'Brasil'],
        correctAnswer: 1,
        explanation: 'Recentemente, a Índia ultrapassou a China como o país mais populoso.'
      },
      {
        id: 'g4',
        text: 'O que caracteriza o clima Equatorial?',
        options: ['Frio e seco', 'Quente e úmido o ano todo', 'Estações bem definidas', 'Desértico'],
        correctAnswer: 1,
        explanation: 'O clima equatorial é marcado por altas temperaturas e chuvas abundantes durante todo o ano.'
      },
      {
        id: 'g5',
        text: 'Qual a principal fonte de energia da 1ª Revolução Industrial?',
        options: ['Petróleo', 'Eletricidade', 'Carvão Mineral', 'Energia Solar'],
        correctAnswer: 2,
        explanation: 'O carvão mineral alimentava as máquinas a vapor da primeira fase industrial.'
      },
      {
        id: 'g6',
        text: 'O que é o processo de Urbanização?',
        options: ['Aumento da população rural', 'Crescimento das cidades superior ao campo', 'Plantio de árvores', 'Construção de estradas'],
        correctAnswer: 1,
        explanation: 'Urbanização é o crescimento da população urbana em ritmo mais acelerado que a rural.'
      },
      {
        id: 'g7',
        text: 'Qual o maior oceano do planeta?',
        options: ['Atlântico', 'Índico', 'Glacial Ártico', 'Pacífico'],
        correctAnswer: 3,
        explanation: 'O Oceano Pacífico é o maior e mais profundo corpo de água da Terra.'
      },
      {
        id: 'g8',
        text: 'O que são curvas de nível?',
        options: ['Linhas que ligam pontos de mesma altitude', 'Linhas de fronteira', 'Caminhos de rios', 'Tipos de nuvens'],
        correctAnswer: 0,
        explanation: 'Curvas de nível representam o relevo em mapas, unindo pontos com a mesma cota altimétrica.'
      },
      {
        id: 'g9',
        text: 'Qual país possui a maior extensão territorial do mundo?',
        options: ['Canadá', 'China', 'EUA', 'Rússia'],
        correctAnswer: 3,
        explanation: 'A Rússia é o maior país do mundo em área territorial.'
      }
    ]
  },
  {
    id: 'Biologia',
    icon: 'Dna',
    color: 'bg-green-500',
    summaries: [
      {
        title: 'Genética Mendeliana',
        content: 'Gregor Mendel é o pai da genética. Ele descobriu as leis da hereditariedade através do estudo de ervilhas.'
      },
      {
        title: 'Ecologia',
        content: 'Estudo das relações dos seres vivos entre si e com o meio ambiente.'
      }
    ],
    questions: [
      {
        id: 'b1',
        text: 'Qual é a unidade básica da vida?',
        options: ['Átomo', 'Molécula', 'Célula', 'Tecido'],
        correctAnswer: 2,
        explanation: 'A célula é a menor unidade estrutural e funcional dos seres vivos.'
      },
      {
        id: 'b2',
        text: 'Qual organela é responsável pela respiração celular?',
        options: ['Ribossomo', 'Mitocôndria', 'Lisossomo', 'Cloroplasto'],
        correctAnswer: 1,
        explanation: 'A mitocôndria é a "usina de energia" da célula, onde ocorre a respiração.'
      },
      {
        id: 'b3',
        text: 'Quem propôs a Teoria da Evolução por Seleção Natural?',
        options: ['Lamarck', 'Darwin', 'Mendel', 'Pasteur'],
        correctAnswer: 1,
        explanation: 'Charles Darwin publicou "A Origem das Espécies" em 1859.'
      },
      {
        id: 'b4',
        text: 'Qual o principal componente do sangue responsável pelo transporte de oxigênio?',
        options: ['Plaquetas', 'Leucócitos', 'Hemácias', 'Plasma'],
        correctAnswer: 2,
        explanation: 'As hemácias (glóbulos vermelhos) contêm hemoglobina, que se liga ao oxigênio.'
      },
      {
        id: 'b5',
        text: 'O que é a fotossíntese?',
        options: ['Respiração das plantas', 'Produção de alimento usando luz', 'Decomposição de matéria', 'Digestão celular'],
        correctAnswer: 1,
        explanation: 'Plantas usam luz solar, CO2 e água para produzir glicose e oxigênio.'
      },
      {
        id: 'b6',
        text: 'Qual o nome do açúcar encontrado no DNA?',
        options: ['Ribose', 'Glicose', 'Desoxirribose', 'Frutose'],
        correctAnswer: 2,
        explanation: 'O DNA (Ácido Desoxirribonucleico) contém a desoxirribose.'
      },
      {
        id: 'b7',
        text: 'O que são seres procariontes?',
        options: ['Células com núcleo definido', 'Células sem núcleo definido', 'Seres pluricelulares', 'Vírus'],
        correctAnswer: 1,
        explanation: 'Procariontes (como bactérias) não possuem membrana nuclear envolvendo o material genético.'
      },
      {
        id: 'b8',
        text: 'Qual a função dos Ribossomos?',
        options: ['Produção de energia', 'Síntese de proteínas', 'Digestão', 'Armazenamento'],
        correctAnswer: 1,
        explanation: 'Os ribossomos são responsáveis por ler o RNA e montar as cadeias de proteínas.'
      },
      {
        id: 'b9',
        text: 'O que é Biogênese?',
        options: ['Vida surge de matéria bruta', 'Vida surge de outra vida pré-existente', 'Evolução das espécies', 'Extinção em massa'],
        correctAnswer: 1,
        explanation: 'A biogênese afirma que seres vivos só podem ser gerados por outros seres vivos.'
      }
    ]
  },
  {
    id: 'Física',
    icon: 'Zap',
    color: 'bg-purple-500',
    summaries: [
      {
        title: 'Leis de Newton',
        content: '1ª Lei (Inércia), 2ª Lei (F=ma) e 3ª Lei (Ação e Reação) fundamentam a mecânica clássica.'
      },
      {
        title: 'Termodinâmica',
        content: 'Estuda as relações entre calor, trabalho e energia.'
      },
      {
        title: 'Introdução à Física Quântica',
        content: 'Explora fenômenos em escalas atômicas. Os pilares incluem a quantização da energia (pacotes discretos chamados quanta), o Princípio da Incerteza de Heisenberg (limite de precisão entre posição e momento) e a dualidade onda-partícula (partículas comportando-se como ondas e vice-versa).'
      }
    ],
    questions: [
      {
        id: 'f1',
        text: 'Qual a unidade de força no Sistema Internacional?',
        options: ['Joule', 'Watt', 'Newton', 'Pascal'],
        correctAnswer: 2,
        explanation: 'A força é medida em Newtons (N) em homenagem a Isaac Newton.'
      },
      {
        id: 'f2',
        text: 'O que diz a 1ª Lei de Newton?',
        options: ['F = m.a', 'Ação e Reação', 'Inércia', 'Gravitação'],
        correctAnswer: 2,
        explanation: 'A Lei da Inércia diz que um corpo tende a manter seu estado de repouso ou movimento uniforme.'
      },
      {
        id: 'f3',
        text: 'Qual a velocidade da luz no vácuo (aproximadamente)?',
        options: ['300.000 km/s', '1.000 km/h', '340 m/s', '150.000 km/s'],
        correctAnswer: 0,
        explanation: 'A luz viaja a cerca de 300 mil quilômetros por segundo no vácuo.'
      },
      {
        id: 'f4',
        text: 'O que estuda a Óptica?',
        options: ['Sons', 'Movimento', 'Luz', 'Calor'],
        correctAnswer: 2,
        explanation: 'A óptica é o ramo da física que estuda os fenômenos relacionados à luz.'
      },
      {
        id: 'f5',
        text: 'Qual a unidade de resistência elétrica?',
        options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
        correctAnswer: 2,
        explanation: 'A resistência elétrica é medida em Ohms (Ω).'
      },
      {
        id: 'f6',
        text: 'O que é aceleração?',
        options: ['Mudança de posição', 'Mudança de velocidade no tempo', 'Força aplicada', 'Energia acumulada'],
        correctAnswer: 1,
        explanation: 'Aceleração é a taxa de variação da velocidade em relação ao tempo.'
      },
      {
        id: 'f7',
        text: 'Qual a 3ª Lei de Newton?',
        options: ['Inércia', 'F=ma', 'Ação e Reação', 'Gravitação'],
        correctAnswer: 2,
        explanation: 'Diz que para toda força de ação existe uma reação de mesma intensidade e direção, mas sentido oposto.'
      },
      {
        id: 'f8',
        text: 'O que é energia cinética?',
        options: ['Energia do movimento', 'Energia da posição', 'Energia do calor', 'Energia química'],
        correctAnswer: 0,
        explanation: 'Energia cinética é a energia que um corpo possui devido ao seu movimento.'
      },
      {
        id: 'f9',
        text: 'Qual o valor da aceleração da gravidade na Terra (aprox.)?',
        options: ['5 m/s²', '9.8 m/s²', '15 m/s²', '1 m/s²'],
        correctAnswer: 1,
        explanation: 'A gravidade padrão na superfície da Terra é de aproximadamente 9,8 m/s².'
      }
    ]
  },
  {
    id: 'Química',
    icon: 'Beaker',
    color: 'bg-pink-500',
    summaries: [
      {
        title: 'Tabela Periódica',
        content: 'Organiza os elementos químicos por número atômico, configurando grupos e períodos com propriedades similares.'
      },
      {
        title: 'Ligações Químicas',
        content: 'Iônica (transferência de elétrons), Covalente (compartilhamento) e Metálica.'
      }
    ],
    questions: [
      {
        id: 'q1',
        text: 'Qual o símbolo químico do Ouro?',
        options: ['Ag', 'Fe', 'Au', 'Cu'],
        correctAnswer: 2,
        explanation: 'Au vem do latim "Aurum".'
      },
      {
        id: 'q2',
        text: 'Qual o pH de uma solução neutra?',
        options: ['0', '7', '14', '5'],
        correctAnswer: 1,
        explanation: 'O pH 7 é considerado neutro (como a água pura).'
      },
      {
        id: 'q3',
        text: 'Qual o principal elemento da Química Orgânica?',
        options: ['Oxigênio', 'Nitrogênio', 'Carbono', 'Hidrogênio'],
        correctAnswer: 2,
        explanation: 'A química orgânica é o estudo dos compostos de carbono.'
      },
      {
        id: 'q4',
        text: 'O que é uma reação exotérmica?',
        options: ['Absorve calor', 'Libera calor', 'Não altera temperatura', 'Ocorre no vácuo'],
        correctAnswer: 1,
        explanation: 'Reações exotérmicas são aquelas que liberam energia na forma de calor.'
      },
      {
        id: 'q5',
        text: 'Qual o nome da mudança do estado sólido para o gasoso?',
        options: ['Fusão', 'Sublimação', 'Evaporação', 'Solidificação'],
        correctAnswer: 1,
        explanation: 'Sublimação é a passagem direta do sólido para o gasoso (ex: gelo seco).'
      },
      {
        id: 'q6',
        text: 'O que é uma mistura homogênea?',
        options: ['Possui duas fases', 'Possui apenas uma fase', 'Não se mistura', 'Sempre tem água'],
        correctAnswer: 1,
        explanation: 'Misturas homogêneas (soluções) apresentam aspecto uniforme em toda a sua extensão.'
      },
      {
        id: 'q7',
        text: 'Qual a carga elétrica do próton?',
        options: ['Negativa', 'Neutra', 'Positiva', 'Variável'],
        correctAnswer: 2,
        explanation: 'Prótons têm carga positiva, elétrons negativa e nêutrons são neutros.'
      },
      {
        id: 'q8',
        text: 'O que é o número atômico (Z)?',
        options: ['Soma de prótons e nêutrons', 'Quantidade de prótons', 'Quantidade de elétrons', 'Massa do átomo'],
        correctAnswer: 1,
        explanation: 'O número atômico define o elemento e representa a quantidade de prótons no núcleo.'
      },
      {
        id: 'q9',
        text: 'Qual a fórmula da água oxigenada?',
        options: ['H2O', 'H2O2', 'HO2', 'H3O'],
        correctAnswer: 1,
        explanation: 'O peróxido de hidrogênio tem a fórmula H2O2.'
      }
    ]
  },
  {
    id: 'Filosofia',
    icon: 'Lightbulb',
    color: 'bg-indigo-500',
    summaries: [
      {
        title: 'Filosofia Antiga',
        content: 'Sócrates, Platão e Aristóteles lançaram as bases do pensamento ocidental.'
      },
      {
        title: 'Ética e Moral',
        content: 'Estudo dos valores e princípios que guiam a conduta humana em sociedade.'
      }
    ],
    questions: [
      {
        id: 'phi1',
        text: 'Quem disse "Só sei que nada sei"?',
        options: ['Platão', 'Aristóteles', 'Sócrates', 'Descartes'],
        correctAnswer: 2,
        explanation: 'Sócrates usava essa frase para demonstrar a importância de reconhecer a própria ignorância.'
      },
      {
        id: 'phi2',
        text: 'O que é o Mito da Caverna?',
        options: ['História de terror', 'Alegoria sobre o conhecimento', 'Lenda grega', 'Teoria política'],
        correctAnswer: 1,
        explanation: 'Platão usa a caverna para explicar a transição do mundo das sombras para o mundo das ideias.'
      },
      {
        id: 'phi3',
        text: 'Qual filósofo escreveu "Assim Falou Zaratustra"?',
        options: ['Kant', 'Nietzsche', 'Hegel', 'Sartre'],
        correctAnswer: 1,
        explanation: 'Friedrich Nietzsche é o autor desta obra famosa sobre o super-homem.'
      },
      {
        id: 'phi4',
        text: 'O que defende o Existencialismo?',
        options: ['Destino traçado', 'Liberdade e responsabilidade individual', 'Foco na natureza', 'Religiosidade extrema'],
        correctAnswer: 1,
        explanation: 'O existencialismo foca na existência individual, liberdade e na escolha.'
      },
      {
        id: 'phi5',
        text: 'Quem é considerado o pai da Filosofia Moderna?',
        options: ['Kant', 'Descartes', 'Spinoza', 'Locke'],
        correctAnswer: 1,
        explanation: 'René Descartes, com seu método da dúvida e o "Cogito", iniciou a modernidade filosófica.'
      },
      {
        id: 'phi6',
        text: 'O que é a Maiêutica socrática?',
        options: ['Arte de lutar', 'Arte de dar à luz ideias', 'Arte de escrever', 'Arte de governar'],
        correctAnswer: 1,
        explanation: 'Sócrates chamava seu método de diálogo de maiêutica, ajudando os outros a "parirem" seus próprios conhecimentos.'
      },
      {
        id: 'phi7',
        text: 'Qual a principal obra de Nicolau Maquiavel?',
        options: ['A República', 'O Príncipe', 'Leviatã', 'O Contrato Social'],
        correctAnswer: 1,
        explanation: '"O Príncipe" é um tratado político clássico sobre como o governante deve agir.'
      },
      {
        id: 'phi8',
        text: 'O que é o Empirismo?',
        options: ['Conhecimento vem da razão', 'Conhecimento vem da experiência sensível', 'Conhecimento é inato', 'Conhecimento é impossível'],
        correctAnswer: 1,
        explanation: 'Empiristas defendem que a mente é uma "tábula rasa" preenchida pela experiência.'
      },
      {
        id: 'phi9',
        text: 'Quem escreveu "A República"?',
        options: ['Aristóteles', 'Platão', 'Sócrates', 'Cícero'],
        correctAnswer: 1,
        explanation: 'Platão descreve sua visão de uma sociedade ideal nesta obra fundamental.'
      }
    ]
  },
  {
    id: 'Sociologia',
    icon: 'Users',
    color: 'bg-orange-500',
    summaries: [
      {
        title: 'Clássicos da Sociologia',
        content: 'Marx, Durkheim e Weber são os pilares para entender a sociedade moderna.'
      },
      {
        title: 'Cultura e Identidade',
        content: 'Processos de socialização e construção de identidades dentro de grupos sociais.'
      }
    ],
    questions: [
      {
        id: 's1',
        text: 'Quem criou o conceito de "Fato Social"?',
        options: ['Karl Marx', 'Émile Durkheim', 'Max Weber', 'Auguste Comte'],
        correctAnswer: 1,
        explanation: 'Durkheim definiu fatos sociais como formas de agir, pensar e sentir exteriores ao indivíduo.'
      },
      {
        id: 's2',
        text: 'O que é Estratificação Social?',
        options: ['Divisão da sociedade em camadas', 'Igualdade plena', 'Extinção de classes', 'Movimento migratório'],
        correctAnswer: 0,
        explanation: 'É a forma como a sociedade se organiza em diferentes níveis socioeconômicos.'
      },
      {
        id: 's3',
        text: 'Qual o foco da teoria de Karl Marx?',
        options: ['Religião', 'Luta de classes', 'Burocracia', 'Suicídio'],
        correctAnswer: 1,
        explanation: 'Marx focou na análise do capitalismo e no conflito entre burguesia e proletariado.'
      },
      {
        id: 's4',
        text: 'O que é Anomia Social para Durkheim?',
        options: ['Estado de harmonia', 'Ausência de normas ou desregramento', 'Excesso de leis', 'Igualdade social'],
        correctAnswer: 1,
        explanation: 'Anomia ocorre quando as normas sociais perdem sua força, gerando desorientação.'
      },
      {
        id: 's5',
        text: 'Qual o conceito central de Max Weber?',
        options: ['Fato Social', 'Ação Social', 'Mais-valia', 'Solidariedade Orgânica'],
        correctAnswer: 1,
        explanation: 'Weber focou na ação social, entendida como conduta humana com sentido subjetivo.'
      },
      {
        id: 's6',
        text: 'O que é Etnocentrismo?',
        options: ['Respeito a todas as culturas', 'Ver o mundo a partir da própria cultura', 'Mistura de raças', 'Estudo das etnias'],
        correctAnswer: 1,
        explanation: 'É a tendência de julgar outras culturas usando os padrões da sua própria como referência.'
      },
      {
        id: 's7',
        text: 'O que é Movimento Social?',
        options: ['Ação coletiva para mudança ou conservação social', 'Desfile de moda', 'Trânsito intenso', 'Migração campo-cidade'],
        correctAnswer: 0,
        explanation: 'Movimentos sociais são formas de organização coletiva que buscam transformar ou manter aspectos da sociedade.'
      },
      {
        id: 's8',
        text: 'O que define o conceito de "Status Social"?',
        options: ['Riqueza apenas', 'Posição ocupada pelo indivíduo na estrutura social', 'Beleza física', 'Nível de escolaridade'],
        correctAnswer: 1,
        explanation: 'Status é o lugar ou prestígio que alguém possui dentro de um grupo ou sociedade.'
      }
    ]
  },
  {
    id: 'Inglês',
    icon: 'Languages',
    color: 'bg-violet-600',
    summaries: [
      {
        title: 'Verb to Be',
        content: 'O verbo mais fundamental do inglês, significando "ser" ou "estar".'
      },
      {
        title: 'False Cognates',
        content: 'Palavras que parecem português mas têm significados diferentes (ex: "Push" não é "Puxe").'
      }
    ],
    questions: [
      {
        id: 'i1',
        text: 'O que significa a palavra "Actually"?',
        options: ['Atualmente', 'Na verdade', 'Eventualmente', 'Rapidamente'],
        correctAnswer: 1,
        explanation: '"Actually" é um falso cognato que significa "na verdade". "Atualmente" é "Nowadays".'
      },
      {
        id: 'i2',
        text: 'Qual o passado do verbo "Go"?',
        options: ['Goed', 'Gone', 'Went', 'Going'],
        correctAnswer: 2,
        explanation: '"Go" é um verbo irregular, seu passado simples é "Went".'
      },
      {
        id: 'i3',
        text: 'O que significa "Library"?',
        options: ['Livraria', 'Biblioteca', 'Liberdade', 'Livre'],
        correctAnswer: 1,
        explanation: '"Library" significa biblioteca. Livraria em inglês é "Bookstore".'
      },
      {
        id: 'i4',
        text: 'Qual o plural de "Child"?',
        options: ['Childs', 'Children', 'Childrens', 'Childes'],
        correctAnswer: 1,
        explanation: '"Child" é um substantivo irregular, seu plural é "Children".'
      },
      {
        id: 'i5',
        text: 'O que significa "Parents"?',
        options: ['Parentes', 'Pais', 'Parceiros', 'Padrinhos'],
        correctAnswer: 1,
        explanation: '"Parents" significa pais. Parentes em inglês é "Relatives".'
      },
      {
        id: 'i6',
        text: 'Como se diz "Café da manhã" em inglês?',
        options: ['Lunch', 'Dinner', 'Breakfast', 'Snack'],
        correctAnswer: 2,
        explanation: '"Breakfast" é a primeira refeição do dia.'
      },
      {
        id: 'i7',
        text: 'Qual o antônimo de "Large"?',
        options: ['Big', 'Huge', 'Small', 'Wide'],
        correctAnswer: 2,
        explanation: '"Small" (pequeno) é o oposto de "Large" (grande).'
      },
      {
        id: 'i8',
        text: 'O que significa "To push"?',
        options: ['Puxar', 'Empurrar', 'Pular', 'Parar'],
        correctAnswer: 1,
        explanation: '"Push" significa empurrar. Puxar é "Pull".'
      }
    ]
  },
  {
    id: 'Espanhol',
    icon: 'Languages',
    color: 'bg-red-600',
    summaries: [
      {
        title: 'Artículos y Pronombres',
        content: 'Uso de los artículos definidos (el, la, los, las) and pronombres personales en español.'
      },
      {
        title: 'Falsos Amigos',
        content: 'Palabras que se parecen al português mas têm significados distintos (ej: "vaso" es copo, "apellido" es sobrenome).'
      }
    ],
    questions: [
      {
        id: 'e1',
        text: '¿Cómo se dice "Copo" en español?',
        options: ['Copo', 'Vaso', 'Taza', 'Copa'],
        correctAnswer: 1,
        explanation: '"Vaso" es el recipiente para beber agua. "Copo" en português es "Vaso" en español.'
      },
      {
        id: 'e2',
        text: '¿Cuál es el plural de "el lápiz"?',
        options: ['los lápiz', 'los lápices', 'el lápices', 'los lapizes'],
        correctAnswer: 1,
        explanation: 'Palabras terminadas en "z" cambian por "ces" en el plural.'
      }
    ]
  },
  {
    id: 'Artes',
    icon: 'Palette',
    color: 'bg-rose-500',
    summaries: [
      {
        title: 'Renascimento',
        content: 'Período artístico marcado pela redescoberta da cultura clássica e o uso da perspectiva.'
      },
      {
        title: 'Arte Moderna',
        content: 'Movimentos como Cubismo, Surrealismo e Impressionismo que romperam com as tradições acadêmicas.'
      }
    ],
    questions: [
      {
        id: 'a1',
        text: 'Quem pintou a "Mona Lisa"?',
        options: ['Michelangelo', 'Leonardo da Vinci', 'Rafael', 'Donatello'],
        correctAnswer: 1,
        explanation: 'Leonardo da Vinci é o autor desta que é possivelmente a pintura mais famosa do mundo.'
      },
      {
        id: 'a2',
        text: 'O Cubismo foi liderado por qual artista?',
        options: ['Claude Monet', 'Salvador Dalí', 'Pablo Picasso', 'Vincent van Gogh'],
        correctAnswer: 2,
        explanation: 'Picasso foi o principal expoente do Cubismo, que fragmenta a realidade em formas geométricas.'
      }
    ]
  },
  {
    id: 'Orientação de TCC',
    icon: 'BookOpen',
    color: 'bg-blue-600',
    summaries: [
      {
        title: 'Estrutura de um TCC',
        content: 'Um TCC divide-se em elementos pré-textuais (capa, resumo, sumário), textuais (introdução, desenvolvimento, conclusão) e pós-textuais (referências, anexos).'
      },
      {
        title: 'Pesquisa Bibliográfica para TCC',
        content: 'Consiste na busca por livros, artigos científicos e teses em bases confiáveis (Google Acadêmico, Scielo) para fundamentar teoricamente o trabalho.'
      },
      {
        title: 'Formatação ABNT para TCC',
        content: 'Regras da Associação Brasileira de Normas Técnicas que definem margens (3cm superior/esquerda, 2cm inferior/direita), fontes (Arial/Times 12) e citações.'
      }
    ],
    questions: [
      {
        id: 'tcc1',
        text: 'Qual a ordem correta dos elementos textuais de um TCC?',
        options: ['Sumário, Introdução, Conclusão', 'Introdução, Desenvolvimento, Conclusão', 'Capa, Introdução, Referências', 'Metodologia, Resultados, Capa'],
        correctAnswer: 1,
        explanation: 'Os elementos textuais são o corpo do trabalho: Introdução, Desenvolvimento e Conclusão.'
      },
      {
        id: 'tcc2',
        text: 'O que faz parte dos elementos pré-textuais?',
        options: ['Capa, Resumo e Sumário', 'Introdução e Referências', 'Anexos e Apêndices', 'Discussão dos resultados'],
        correctAnswer: 0,
        explanation: 'Elementos pré-textuais antecedem o texto principal e ajudam na identificação e organização.'
      },
      {
        id: 'tcc3',
        text: 'Qual norma é comumente utilizada no Brasil para formatação acadêmica?',
        options: ['APA', 'Vancouver', 'ABNT', 'MLA'],
        correctAnswer: 2,
        explanation: 'A ABNT (Associação Brasileira de Normas Técnicas) é a principal referência para trabalhos acadêmicos no Brasil.'
      },
      {
        id: 'tcc4',
        text: 'Onde devem constar detalhadamente todas as obras citadas no TCC?',
        options: ['No Sumário', 'No Glossário', 'Nas Referências Bibliográficas', 'Na Introdução'],
        correctAnswer: 2,
        explanation: 'As Referências Bibliográficas listam todas as fontes consultadas e citadas para garantir crédito aos autores.'
      },
      {
        id: 'tcc5',
        text: 'Qual a finalidade da Introdução em um TCC?',
        options: ['Apresentar os resultados finais', 'Listar os livros consultados', 'Apresentar o tema, o problema e os objetivos', 'Agradecer aos professores'],
        correctAnswer: 2,
        explanation: 'A introdução contextualiza o leitor, apresentando o que será pesquisado e por quê.'
      }
    ]
  }
];
