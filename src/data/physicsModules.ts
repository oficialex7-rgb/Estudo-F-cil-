import { LearningModule } from '../types';

export const PHYSICS_MODULES: LearningModule[] = [
  {
    id: 'fis-mecanica',
    subject: 'Física',
    title: 'Mecânica',
    description: 'Grandezas físicas, cinemática, leis de Newton, energia, potência, impulso e gravitação.',
    icon: 'Zap',
    accentClass: 'bg-orange-600',
    topics: [
      {
        id: 'fis-grandezas-unidades',
        moduleId: 'fis-mecanica',
        title: 'Grandezas físicas e unidades de medida',
        shortDesc: 'Sistema Internacional (SI), grandezas escalares e vetoriais e conversões.',
        learn: {
          summary: 'Grandezas físicas são propriedades mensuráveis. Podem ser **escalares** (definidas apenas por valor e unidade, como massa e tempo) ou **vetoriais** (exigem módulo, direção e sentido, como força e velocidade).',
          keyPoints: [
            'Unidades base do SI: comprimento (m), massa (kg), tempo (s), corrente elétrica (A), temperatura (K).',
            'Conversão de velocidade: para ir de km/h para m/s, **divida por $3{,}6$**; de m/s para km/h, **multiplique por $3{,}6$**.',
            'Nunca misture unidades diferentes na mesma fórmula (ex.: cm com m).'
          ],
          dailyExamples: [
            'Converter $72\\text{ km/h}$ do velocímetro para $20\\text{ m/s}$ ao calcular frenagem.',
            'Ler potência de aparelhos em watts (W) e tempo em segundos (s) ou horas (h).'
          ]
        },
        formulas: [
          {
            name: 'Conversão de velocidade',
            latex: 'v_{\\text{m/s}} = \\frac{v_{\\text{km/h}}}{3{,}6}',
            description: 'Equivalência exata pois $1\\text{ km} = 1000\\text{ m}$ e $1\\text{ h} = 3600\\text{ s}$.',
            variables: [
              { symbol: 'v', meaning: 'Velocidade', unit: 'm/s ou km/h' }
            ]
          }
        ],
        examples: [
          {
            title: 'Conversão rápida',
            difficulty: 'easy',
            problem: 'Um carro trafega a $108\\text{ km/h}$. Qual sua velocidade em $\\text{m/s}$?',
            steps: [
              { label: 'Dividir por 3,6', math: 'v = \\frac{108}{3{,}6} = 30\\text{ m/s}' }
            ],
            answer: '$30\\text{ m/s}$'
          }
        ]
      },
      {
        id: 'fis-mu',
        moduleId: 'fis-mecanica',
        title: 'Movimento uniforme (MU)',
        shortDesc: 'Velocidade constante, aceleração nula e função horária da posição.',
        learn: {
          summary: 'No Movimento Uniforme (MU), o móvel percorre distâncias iguais em intervalos de tempo iguais, mantendo velocidade constante e aceleração igual a zero.',
          keyPoints: [
            'Movimento progressivo ($v > 0$): posição aumenta com o tempo.',
            'Movimento retrógrado ($v < 0$): posição diminui com o tempo.',
            'No gráfico $S \\times t$, a trajetória é uma reta inclinada; sua inclinação é a própria velocidade.'
          ],
          dailyExamples: [
            'Carro com piloto automático em uma estrada plana e reta.',
            'Escada rolante deslocando pessoas em velocidade constante.'
          ]
        },
        formulas: [
          {
            name: 'Função horária do espaço (MU)',
            latex: 'S = S_0 + v \\cdot t',
            description: 'Determina a posição do móvel em qualquer instante $t$.',
            variables: [
              { symbol: 'S, S_0', meaning: 'Posição final e inicial', unit: 'm' },
              { symbol: 'v', meaning: 'Velocidade constante', unit: 'm/s' },
              { symbol: 't', meaning: 'Tempo', unit: 's' }
            ]
          }
        ],
        examples: [
          {
            title: 'Posição após 10 segundos',
            difficulty: 'easy',
            problem: 'Um ciclista parte de $S_0 = 20\\text{ m}$ com velocidade constante de $8\\text{ m/s}$. Onde estará após $10\\text{ s}$?',
            steps: [
              { label: 'Aplicar função horária', math: 'S = 20 + 8 \\cdot 10 = 100\\text{ m}' }
            ],
            answer: '$100\\text{ m}$'
          }
        ],
        diagramType: 'kinematics-graphs'
      },
      {
        id: 'fis-muv',
        moduleId: 'fis-mecanica',
        title: 'Movimento uniformemente variado (MUV)',
        shortDesc: 'Aceleração constante, funções horárias e equação de Torricelli.',
        learn: {
          summary: 'No MUV, a velocidade varia de maneira uniforme porque a aceleração é constante e diferente de zero. Inclui frenagens, acelerações em retas e queda livre.',
          keyPoints: [
            'Use $v = v_0 + at$ quando o problema não mencionar distância.',
            'Use a equação de **Torricelli** ($v^2 = v_0^2 + 2a\\Delta s$) quando o problema não mencionar tempo!',
            'Na queda livre (sem atrito do ar), $|a| = g \\approx 10\\text{ m/s}^2$.'
          ],
          dailyExamples: [
            'Carro acelerando ao sair do semáforo ou freando diante de uma faixa.',
            'Objeto solto de uma janela em queda livre.'
          ]
        },
        formulas: [
          {
            name: 'Equações do MUV',
            latex: 'v = v_0 + at \\qquad S = S_0 + v_0 t + \\frac{at^2}{2} \\qquad v^2 = v_0^2 + 2a\\Delta s',
            description: 'Trio essencial para resolver qualquer problema de aceleração constante.',
            variables: [
              { symbol: 'v_0, v', meaning: 'Velocidade inicial e final', unit: 'm/s' },
              { symbol: 'a', meaning: 'Aceleração constante', unit: 'm/s²' },
              { symbol: '\\Delta s', meaning: 'Deslocamento', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Distância de frenagem',
            difficulty: 'medium',
            problem: 'Um carro a $20\\text{ m/s}$ freia com desaceleração de $5\\text{ m/s}^2$ até parar. Qual a distância percorrida?',
            steps: [
              { label: 'Usar Torricelli', math: '0^2 = 20^2 + 2(-5)\\Delta s' },
              { label: 'Isolar $\\Delta s$', math: '10\\Delta s = 400 \\Rightarrow \\Delta s = 40\\text{ m}' }
            ],
            answer: '$40\\text{ m}$'
          }
        ],
        diagramType: 'kinematics-graphs'
      },
      {
        id: 'fis-velocidade-media',
        moduleId: 'fis-mecanica',
        title: 'Velocidade média',
        shortDesc: 'Razão entre deslocamento total e intervalo de tempo total.',
        learn: {
          summary: 'A velocidade média indica a rapidez média de um deslocamento inteiro. Atenção: se um trajeto tem duas metades com velocidades diferentes, a velocidade média **não** é a média aritmética simples!',
          keyPoints: [
            'Velocidade escalar média = distância total dividida pelo tempo total (incluindo paradas).',
            'Em distâncias iguais com velocidades $v_1$ e $v_2$, usa-se a média harmônica: $v_m = \\frac{2v_1 v_2}{v_1 + v_2}$.'
          ],
          dailyExamples: [
            'Estimar o horário de chegada em uma viagem considerando paradas no caminho.',
            'Calcular o ritmo médio (pace) de uma corrida.'
          ]
        },
        formulas: [
          {
            name: 'Velocidade média',
            latex: 'v_m = \\frac{\\Delta s}{\\Delta t}',
            description: 'Razão entre variação da posição e tempo decorrido.',
            variables: [
              { symbol: '\\Delta s', meaning: 'Deslocamento total', unit: 'm ou km' },
              { symbol: '\\Delta t', meaning: 'Tempo total', unit: 's ou h' }
            ]
          }
        ],
        examples: [
          {
            title: 'Viagem em duas etapas',
            difficulty: 'easy',
            problem: 'Um motorista percorre $180\\text{ km}$ em $2\\text{ h}$, para por $30\\text{ min}$ e percorre mais $70\\text{ km}$ em $1{,}5\\text{ h}$. Qual a velocidade média?',
            steps: [
              { label: 'Totais', math: '\\Delta s = 180 + 70 = 250\\text{ km} \\qquad \\Delta t = 2 + 0{,}5 + 1{,}5 = 4\\text{ h}' },
              { label: 'Dividir', math: 'v_m = \\frac{250}{4} = 62{,}5\\text{ km/h}' }
            ],
            answer: '$62{,}5\\text{ km/h}$'
          }
        ]
      },
      {
        id: 'fis-aceleracao',
        moduleId: 'fis-mecanica',
        title: 'Aceleração',
        shortDesc: 'Taxa de variação da velocidade no tempo e classificação do movimento.',
        learn: {
          summary: 'A aceleração mede o quão rápido a velocidade muda (em módulo ou direção). Quando velocidade e aceleração têm o mesmo sinal, o movimento é **acelerado**; sinais opostos indicam movimento **retardado** (frenagem).',
          keyPoints: [
            'Unidade no SI: $\\text{m/s}^2$ (metros por segundo ao quadrado).',
            'Mesmo sinal ($v$ e $a$): módulo da velocidade aumenta.',
            'Sinais contrários ($v$ e $a$): módulo da velocidade diminui.'
          ],
          dailyExamples: [
            'Avaliação de carros esportivos: "0 a 100 km/h em 5 segundos".',
            'Aceleração gravitacional da Terra ($g \\approx 9{,}8\\text{ m/s}^2$).'
          ]
        },
        formulas: [
          {
            name: 'Aceleração escalar média',
            latex: 'a_m = \\frac{\\Delta v}{\\Delta t} = \\frac{v_f - v_i}{t_f - t_i}',
            description: 'Variação da velocidade dividida pelo tempo gasto.',
            variables: [
              { symbol: '\\Delta v', meaning: 'Variação de velocidade', unit: 'm/s' },
              { symbol: '\\Delta t', meaning: 'Intervalo de tempo', unit: 's' }
            ]
          }
        ],
        examples: [
          {
            title: 'Partida de um trem',
            difficulty: 'easy',
            problem: 'Um trem parte do repouso e atinge $24\\text{ m/s}$ em $8\\text{ s}$. Qual sua aceleração média?',
            steps: [
              { label: 'Aplicar fórmula', math: 'a_m = \\frac{24 - 0}{8} = 3\\text{ m/s}^2' }
            ],
            answer: '$3\\text{ m/s}^2$'
          }
        ]
      },
      {
        id: 'fis-leis-newton',
        moduleId: 'fis-mecanica',
        title: 'Leis de Newton',
        shortDesc: 'Inércia, princípio fundamental da dinâmica ($F = ma$) e ação e reação.',
        learn: {
          summary: 'As três Leis de Newton explicam a relação entre forças e movimento para objetos macroscópicos do cotidiano.',
          keyPoints: [
            '**1ª Lei (Inércia):** sem força resultante ($\\vec{F}_R = 0$), o corpo mantém repouso ou MRU.',
            '**2ª Lei (Fundamental):** $\\vec{F}_R = m \\cdot \\vec{a}$. A aceleração tem direção e sentido da força resultante.',
            '**3ª Lei (Ação e Reação):** forças ocorrem sempre em pares de mesmo módulo, mesma direção, sentidos opostos e em **corpos diferentes** (por isso nunca se anulam!).'
          ],
          dailyExamples: [
            'Cinto de segurança segurando passageiros pela inércia em freadas bruscas.',
            'Foguetes subindo ao empurrar gases para trás (ação e reação).'
          ]
        },
        formulas: [
          {
            name: 'Segunda Lei de Newton',
            latex: 'F_R = m \\cdot a',
            description: 'Relaciona a força resultante à massa e à aceleração.',
            variables: [
              { symbol: 'F_R', meaning: 'Força resultante', unit: 'N' },
              { symbol: 'm', meaning: 'Massa', unit: 'kg' },
              { symbol: 'a', meaning: 'Aceleração', unit: 'm/s²' }
            ]
          },
          {
            name: 'Força Peso',
            latex: 'P = m \\cdot g',
            description: 'Força gravitacional que atrai um corpo para o centro do planeta.',
            variables: [
              { symbol: 'g', meaning: 'Gravidade local ($\\approx 10\\text{ m/s}^2$)', unit: 'm/s²' }
            ]
          }
        ],
        examples: [
          {
            title: 'Aceleração de um bloco',
            difficulty: 'easy',
            problem: 'Um bloco de $4\\text{ kg}$ recebe força resultante de $20\\text{ N}$. Qual sua aceleração?',
            steps: [
              { label: 'Aplicar 2ª Lei', math: '20 = 4 \\cdot a \\Rightarrow a = 5\\text{ m/s}^2' }
            ],
            answer: '$5\\text{ m/s}^2$'
          }
        ],
        diagramType: 'newton-forces'
      },
      {
        id: 'fis-forca-movimento',
        moduleId: 'fis-mecanica',
        title: 'Força e movimento',
        shortDesc: 'Força normal, tração, atrito estático e cinético e força elástica.',
        learn: {
          summary: 'Resolver problemas de dinâmica exige desenhar o diagrama de corpo livre com todas as forças atuantes: Peso, Normal (perpendicular à superfície), Tração (fios), Atrito (oposto à tendência de deslizamento) e Elástica.',
          keyPoints: [
            'Atrito estático impede o início do movimento; atrito cinético atua durante o deslizamento ($F_{\\text{at}} = \\mu N$).',
            'Em superfície horizontal sem forças verticais extras, $N = P = mg$.',
            'Lei de Hooke (mola ideal): $F_{\\text{el}} = k \\cdot x$.'
          ],
          dailyExamples: [
            'Ranhuras nos pneus aumentam o atrito para evitar derrapagens.',
            'Suspensão de veículos usando molas regidas pela Lei de Hooke.'
          ]
        },
        formulas: [
          {
            name: 'Força de atrito e Lei de Hooke',
            latex: 'F_{\\text{at}} = \\mu \\cdot N \\qquad F_{\\text{el}} = k \\cdot x',
            description: 'Modelos para atrito seco e deformação elástica.',
            variables: [
              { symbol: '\\mu', meaning: 'Coeficiente de atrito (adimensional)' },
              { symbol: 'N', meaning: 'Força normal', unit: 'N' },
              { symbol: 'k', meaning: 'Constante elástica da mola', unit: 'N/m' },
              { symbol: 'x', meaning: 'Deformação da mola', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Bloco com atrito',
            difficulty: 'medium',
            problem: 'Um bloco de $5\\text{ kg}$ é empurrado com força horizontal de $30\\text{ N}$ sobre piso com $\\mu_c = 0{,}2$ ($g = 10\\text{ m/s}^2$). Qual a aceleração?',
            steps: [
              { label: 'Força de atrito', math: 'N = 5 \\cdot 10 = 50\\text{ N} \\Rightarrow F_{\\text{at}} = 0{,}2 \\cdot 50 = 10\\text{ N}' },
              { label: '2ª Lei', math: 'F_R = 30 - 10 = 20\\text{ N} \\Rightarrow a = \\frac{20}{5} = 4\\text{ m/s}^2' }
            ],
            answer: '$4\\text{ m/s}^2$'
          }
        ],
        diagramType: 'newton-forces'
      },
      {
        id: 'fis-trabalho-energia',
        moduleId: 'fis-mecanica',
        title: 'Trabalho e energia',
        shortDesc: 'Trabalho mecânico de uma força, sinal e Teorema da Energia Cinética.',
        learn: {
          summary: 'Em Física, uma força realiza **trabalho** quando transfere energia ao deslocar um corpo na sua direção. Forças perpendiculares ao deslocamento (como a Normal num piso horizontal) realizam trabalho nulo.',
          keyPoints: [
            'Trabalho motor ($W > 0$): força favorece o movimento ($\\theta < 90^\\circ$).',
            'Trabalho resistente ($W < 0$): força se opõe ao movimento (ex.: atrito).',
            'Teorema da Energia Cinética: o trabalho total é igual à variação da energia cinética ($W_R = \\Delta E_c$).'
          ],
          dailyExamples: [
            'Empurrar um carrinho de compras por um corredor.',
            'Os freios de um carro realizam trabalho negativo até parar o veículo.'
          ]
        },
        formulas: [
          {
            name: 'Trabalho de força constante',
            latex: 'W = F \\cdot d \\cdot \\cos\\theta',
            description: 'A unidade no SI é o Joule ($1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$).',
            variables: [
              { symbol: 'F', meaning: 'Força aplicada', unit: 'N' },
              { symbol: 'd', meaning: 'Deslocamento', unit: 'm' },
              { symbol: '\\theta', meaning: 'Ângulo entre $\\vec{F}$ e $\\vec{d}$', unit: '°' }
            ]
          }
        ],
        examples: [
          {
            title: 'Trabalho na horizontal',
            difficulty: 'easy',
            problem: 'Uma caixa é arrastada por $8\\text{ m}$ por uma força horizontal constante de $50\\text{ N}$. Qual o trabalho realizado?',
            steps: [
              { label: 'Aplicar fórmula', math: 'W = 50 \\cdot 8 \\cdot \\cos 0^\\circ = 400\\text{ J}' }
            ],
            answer: '$400\\text{ J}$'
          }
        ]
      },
      {
        id: 'fis-energia-cinetica-potencial',
        moduleId: 'fis-mecanica',
        title: 'Energia cinética e potencial',
        shortDesc: 'Energia de movimento, gravitacional, elástica e conservação da energia mecânica.',
        learn: {
          summary: 'A energia mecânica total é a soma da energia cinética (movimento) com as energias potenciais (armazenadas). Na ausência de forças dissipativas (atrito), a energia mecânica se conserva!',
          keyPoints: [
            'Dobrar a velocidade **quadruplica** a energia cinética ($E_c \\propto v^2$).',
            'Energia potencial gravitacional depende da altura em relação ao nível de referência.',
            'Conservação: $E_{c,i} + E_{p,i} = E_{c,f} + E_{p,f}$.'
          ],
          dailyExamples: [
            'Montanha-russa trocando altura (potencial) por velocidade (cinética).',
            'Usinas hidrelétricas convertendo energia da água em represa em eletricidade.'
          ]
        },
        formulas: [
          {
            name: 'Energias mecânicas',
            latex: 'E_c = \\frac{mv^2}{2} \\qquad E_{pg} = mgh \\qquad E_{pe} = \\frac{kx^2}{2}',
            description: 'Todas medidas em Joules (J) no Sistema Internacional.',
            variables: [
              { symbol: 'm', meaning: 'Massa', unit: 'kg' },
              { symbol: 'v', meaning: 'Velocidade', unit: 'm/s' },
              { symbol: 'h', meaning: 'Altura', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Queda sem atrito',
            difficulty: 'medium',
            problem: 'Uma pedra é abandonada de $20\\text{ m}$ de altura ($g = 10\\text{ m/s}^2$). Com que velocidade atinge o solo?',
            steps: [
              { label: 'Conservação', math: 'mgh = \\frac{mv^2}{2} \\Rightarrow v = \\sqrt{2gh}' },
              { label: 'Substituir', math: 'v = \\sqrt{2 \\cdot 10 \\cdot 20} = \\sqrt{400} = 20\\text{ m/s}' }
            ],
            answer: '$20\\text{ m/s}$'
          }
        ]
      },
      {
        id: 'fis-potencia',
        moduleId: 'fis-mecanica',
        title: 'Potência',
        shortDesc: 'Rapidez com que o trabalho é realizado ou a energia é transferida.',
        learn: {
          summary: 'Potência mede o ritmo de consumo ou produção de energia. Dois motores podem fazer o mesmo trabalho, mas o mais potente faz em menos tempo.',
          keyPoints: [
            'Unidade no SI: Watt ($1\\text{ W} = 1\\text{ J/s}$).',
            'Rendimento: $\\eta = \\frac{P_{\\text{útil}}}{P_{\\text{total}}} \\le 1$.',
            'Para velocidade constante: $P = F \\cdot v$.'
          ],
          dailyExamples: [
            'Comparar motores de carro em cavalos-vapor (cv) ou watts.',
            'Analisar a rapidez com que um chuveiro aquece a água.'
          ]
        },
        formulas: [
          {
            name: 'Potência média e instantânea',
            latex: 'P_m = \\frac{E}{\\Delta t} = \\frac{W}{\\Delta t} \\qquad P = F \\cdot v',
            description: 'Energia ou trabalho por unidade de tempo.',
            variables: [
              { symbol: 'P', meaning: 'Potência', unit: 'W' },
              { symbol: 'E, W', meaning: 'Energia ou trabalho', unit: 'J' },
              { symbol: '\\Delta t', meaning: 'Tempo', unit: 's' }
            ]
          }
        ],
        examples: [
          {
            title: 'Elevador erguendo carga',
            difficulty: 'easy',
            problem: 'Um guindaste ergue $200\\text{ kg}$ a $10\\text{ m}$ de altura em $5\\text{ s}$ ($g = 10\\text{ m/s}^2$). Qual sua potência útil?',
            steps: [
              { label: 'Trabalho', math: 'W = mgh = 200 \\cdot 10 \\cdot 10 = 20\\,000\\text{ J}' },
              { label: 'Potência', math: 'P = \\frac{20\\,000}{5} = 4000\\text{ W} = 4\\text{ kW}' }
            ],
            answer: '$4000\\text{ W}$ ($4\\text{ kW}$)'
          }
        ]
      },
      {
        id: 'fis-impulso-qtd',
        moduleId: 'fis-mecanica',
        title: 'Impulso e quantidade de movimento',
        shortDesc: 'Momento linear, teorema do impulso e colisões conservativas.',
        learn: {
          summary: 'A quantidade de movimento ($Q = mv$) mede a "dificuldade" de parar um corpo em movimento. Em sistemas isolados (sem forças externas resultantes), a quantidade de movimento total antes e depois de uma colisão se conserva.',
          keyPoints: [
            'Teorema do Impulso: $I = \\Delta Q = F_m \\cdot \\Delta t$.',
            'Airbags aumentam o tempo de impacto $\\Delta t$, reduzindo drasticamente a força média $F_m$ sobre o motorista.',
            'Colisão inelástica: os corpos ficam grudados após o choque.'
          ],
          dailyExamples: [
            'Recuo de uma arma ou canhão após o disparo.',
            'Aumentar o tempo de contato ao amortecer uma bola com as mãos.'
          ]
        },
        formulas: [
          {
            name: 'Momento linear e impulso',
            latex: 'Q = m \\cdot v \\qquad I = F_m \\cdot \\Delta t = \\Delta Q',
            description: 'Unidade no SI: $\\text{kg}\\cdot\\text{m/s}$ (ou $\\text{N}\\cdot\\text{s}$).',
            variables: [
              { symbol: 'Q', meaning: 'Quantidade de movimento', unit: 'kg·m/s' },
              { symbol: 'I', meaning: 'Impulso', unit: 'N·s' }
            ]
          }
        ],
        examples: [
          {
            title: 'Chute em uma bola',
            difficulty: 'medium',
            problem: 'Uma bola de $0{,}5\\text{ kg}$ parte do repouso e atinge $20\\text{ m/s}$ após contato de $0{,}05\\text{ s}$ com o pé. Qual a força média aplicada?',
            steps: [
              { label: 'Impulso', math: 'I = \\Delta Q = 0{,}5 \\cdot 20 = 10\\text{ N}\\cdot\\text{s}' },
              { label: 'Força média', math: 'F_m = \\frac{10}{0{,}05} = 200\\text{ N}' }
            ],
            answer: '$200\\text{ N}$'
          }
        ]
      },
      {
        id: 'fis-gravitacao',
        moduleId: 'fis-mecanica',
        title: 'Gravitação universal',
        shortDesc: 'Lei da Gravitação de Newton, órbitas e leis de Kepler.',
        learn: {
          summary: 'Dois corpos quaisquer com massa se atraem mutuamente com uma força proporcional ao produto de suas massas e inversamente proporcional ao quadrado da distância entre seus centros.',
          keyPoints: [
            'Se a distância dobra, a força gravitacional cai para **um quarto** ($1/4$).',
            '1ª Lei de Kepler: órbitas planetárias são elípticas com o Sol em um dos focos.',
            '2ª Lei de Kepler: planetas movem-se mais rápido no periélio (mais perto do Sol).'
          ],
          dailyExamples: [
            'As marés oceânicas causadas pela atração gravitacional da Lua.',
            'Satélites de GPS e telecomunicações orbitando a Terra.'
          ]
        },
        formulas: [
          {
            name: 'Lei da Gravitação Universal',
            latex: 'F = G \\frac{M \\cdot m}{d^2}',
            description: 'Descreve a atração gravitacional em qualquer escala do universo.',
            variables: [
              { symbol: 'G', meaning: 'Constante gravitacional ($6{,}67 \\times 10^{-11}$)', unit: 'N·m²/kg²' },
              { symbol: 'M, m', meaning: 'Massas dos corpos', unit: 'kg' },
              { symbol: 'd', meaning: 'Distância entre centros', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Efeito da distância',
            difficulty: 'easy',
            problem: 'Se a distância entre dois planetas triplicar, a força gravitacional entre eles passa a ser qual fração da força original?',
            steps: [
              { label: 'Lei do inverso do quadrado', math: 'F\' = \\frac{F}{3^2} = \\frac{F}{9}' }
            ],
            answer: '$\\frac{1}{9}$ da força original'
          }
        ]
      }
    ]
  },
  {
    id: 'fis-termologia',
    subject: 'Física',
    title: 'Termologia',
    description: 'Temperatura, calor, escalas, dilatação, calorimetria, mudanças de fase e termodinâmica.',
    icon: 'Sun',
    accentClass: 'bg-amber-600',
    topics: [
      {
        id: 'fis-temperatura-calor',
        moduleId: 'fis-termologia',
        title: 'Temperatura e calor',
        shortDesc: 'Agitação térmica, equilíbrio térmico e processos de propagação de calor.',
        learn: {
          summary: '**Temperatura** mede o grau de agitação média das moléculas. **Calor** é energia térmica em trânsito, que flui espontaneamente do corpo mais quente para o mais frio até atingir o equilíbrio térmico.',
          keyPoints: [
            '**Condução:** ocorre principalmente em sólidos (ex.: colher de metal esquentando na sopa).',
            '**Convecção:** ocorre em fluidos por diferença de densidade (ex.: ar-condicionado no alto).',
            '**Irradiação:** não precisa de meio material (ex.: calor do Sol chegando à Terra).'
          ],
          dailyExamples: [
            'Garrafa térmica combinando vácuo (evita condução/convecção) e espelho (evita irradiação).',
            'Sensação de frio ao tocar metal vs madeira na mesma temperatura.'
          ]
        },
        formulas: [
          {
            name: 'Lei de Fourier (condução)',
            latex: '\\Phi = \\frac{k \\cdot A \\cdot \\Delta T}{L}',
            description: 'Fluxo de calor através de uma parede condutora.',
            variables: [
              { symbol: '\\Phi', meaning: 'Fluxo de calor', unit: 'W' },
              { symbol: 'k', meaning: 'Condutividade térmica', unit: 'W/(m·K)' },
              { symbol: 'A, L', meaning: 'Área e espessura', unit: 'm², m' }
            ]
          }
        ],
        examples: [
          {
            title: 'Posição do ar-condicionado',
            difficulty: 'easy',
            problem: 'Por que o ar-condicionado costuma ser instalado na parte alta da parede?',
            steps: [
              { label: 'Analisar convecção', explanation: 'O ar frio é mais denso e desce; o ar quente é menos denso e sobe, gerando correntes de convecção que resfriam o ambiente por inteiro.' }
            ],
            answer: 'Para favorecer as correntes de convecção.'
          }
        ]
      },
      {
        id: 'fis-escalas',
        moduleId: 'fis-termologia',
        title: 'Escalas termométricas',
        shortDesc: 'Conversões exatas entre Celsius (°C), Fahrenheit (°F) e Kelvin (K).',
        learn: {
          summary: 'As escalas mais cobradas são Celsius (referência de água 0–100 °C), Fahrenheit (32–212 °F) e Kelvin (escala absoluta do SI, sem valores negativos, onde 0 K é o zero absoluto).',
          keyPoints: [
            'Relação para variações: $\\Delta T_C = \\Delta T_K$ e $\\frac{\\Delta T_C}{5} = \\frac{\\Delta T_F}{9}$.',
            'Nunca diga "graus Kelvin": a unidade correta é apenas **kelvin (K)**.'
          ],
          dailyExamples: [
            'Ajustar receitas internacionais com forno em Fahrenheit.',
            'Aplicar leis dos gases ideais sempre em Kelvin.'
          ]
        },
        formulas: [
          {
            name: 'Conversão entre escalas',
            latex: '\\frac{T_C}{5} = \\frac{T_F - 32}{9} = \\frac{T_K - 273}{5}',
            description: 'Permite converter diretamente entre qualquer par de escalas.',
            variables: [
              { symbol: 'T_C', meaning: 'Celsius', unit: '°C' },
              { symbol: 'T_F', meaning: 'Fahrenheit', unit: '°F' },
              { symbol: 'T_K', meaning: 'Kelvin', unit: 'K' }
            ]
          }
        ],
        examples: [
          {
            title: 'De Celsius para Fahrenheit',
            difficulty: 'easy',
            problem: 'Converta $25\\,^{\\circ}\\text{C}$ para a escala Fahrenheit.',
            steps: [
              { label: 'Aplicar relação', math: '\\frac{25}{5} = \\frac{T_F - 32}{9} \\Rightarrow 5 = \\frac{T_F - 32}{9}' },
              { label: 'Isolar $T_F$', math: 'T_F - 32 = 45 \\Rightarrow T_F = 77\\,^{\\circ}\\text{F}' }
            ],
            answer: '$77\\,^{\\circ}\\text{F}$'
          }
        ]
      },
      {
        id: 'fis-dilatacao',
        moduleId: 'fis-termologia',
        title: 'Dilatação térmica',
        shortDesc: 'Dilatação linear, superficial e volumétrica de sólidos e líquidos.',
        learn: {
          summary: 'Ao receber calor, a maioria dos materiais aumenta suas dimensões porque as partículas vibram com maior amplitude. Furos em chapas também **aumentam** quando aquecidos!',
          keyPoints: [
            'Relação dos coeficientes: $\\beta = 2\\alpha$ (superficial) e $\\gamma = 3\\alpha$ (volumétrica).',
            'Água entre $0\\,^{\\circ}\\text{C}$ e $4\\,^{\\circ}\\text{C}$ apresenta comportamento anômalo: ao esfriar, expande.'
          ],
          dailyExamples: [
            'Juntas de dilatação em pontes e vãos nos trilhos de trem.',
            'Abrir tampa metálica rígida de vidro colocando-a sob água quente.'
          ]
        },
        formulas: [
          {
            name: 'Dilatação linear e volumétrica',
            latex: '\\Delta L = L_0 \\cdot \\alpha \\cdot \\Delta T \\qquad \\Delta V = V_0 \\cdot \\gamma \\cdot \\Delta T',
            description: 'Com $\\gamma = 3\\alpha$ para sólidos isotrópicos.',
            variables: [
              { symbol: 'L_0, V_0', meaning: 'Dimensão inicial', unit: 'm ou m³' },
              { symbol: '\\alpha, \\gamma', meaning: 'Coeficientes de dilatação', unit: '°C⁻¹' },
              { symbol: '\\Delta T', meaning: 'Variação de temperatura', unit: '°C' }
            ]
          }
        ],
        examples: [
          {
            title: 'Barra metálica aquecida',
            difficulty: 'medium',
            problem: 'Uma barra de $10\\text{ m}$ ($\\alpha = 2 \\times 10^{-5}\\,^{\\circ}\\text{C}^{-1}$) sofre aumento de $50\\,^{\\circ}\\text{C}$. Quanto ela dilata?',
            steps: [
              { label: 'Aplicar fórmula', math: '\\Delta L = 10 \\cdot (2 \\times 10^{-5}) \\cdot 50 = 0{,}01\\text{ m} = 1\\text{ cm}' }
            ],
            answer: '$1\\text{ cm}$ ($0{,}01\\text{ m}$)'
          }
        ]
      },
      {
        id: 'fis-calorimetria',
        moduleId: 'fis-termologia',
        title: 'Calorimetria',
        shortDesc: 'Calor sensível ($Q = mc\\Delta T$), capacidade térmica e trocas de calor.',
        learn: {
          summary: 'A calorimetria calcula a quantidade de calor necessária para alterar a temperatura de um corpo sem mudar seu estado físico (calor sensível). Em um sistema isolado, a soma de todos os calores trocados é zero ($\\sum Q = 0$).',
          keyPoints: [
            'Água possui calor específico muito alto ($c = 1\\text{ cal/g}\\cdot^{\\circ}\\text{C}$), por isso demora a aquecer e resfriar.',
            '$1\\text{ cal} \\approx 4{,}18\\text{ J}$.',
            'Quem esquenta tem $Q > 0$; quem esfria tem $Q < 0$.'
          ],
          dailyExamples: [
            'Misturar água fria e quente no chuveiro ou em uma banheira.',
            'Efeito moderador dos oceanos no clima de cidades litorâneas.'
          ]
        },
        formulas: [
          {
            name: 'Equação fundamental da calorimetria',
            latex: 'Q = m \\cdot c \\cdot \\Delta T',
            description: 'Calor sensível trocado sem mudança de fase.',
            variables: [
              { symbol: 'Q', meaning: 'Quantidade de calor', unit: 'cal ou J' },
              { symbol: 'm', meaning: 'Massa', unit: 'g ou kg' },
              { symbol: 'c', meaning: 'Calor específico', unit: 'cal/(g·°C)' }
            ]
          }
        ],
        examples: [
          {
            title: 'Aquecendo água',
            difficulty: 'easy',
            problem: 'Quanto calor é necessário para aquecer $200\\text{ g}$ de água ($c = 1\\text{ cal/g}\\cdot^{\\circ}\\text{C}$) de $20\\,^{\\circ}\\text{C}$ para $70\\,^{\\circ}\\text{C}$?',
            steps: [
              { label: 'Aplicar $Q = mc\\Delta T$', math: 'Q = 200 \\cdot 1 \\cdot (70 - 20) = 10\\,000\\text{ cal} = 10\\text{ kcal}' }
            ],
            answer: '$10\\,000\\text{ cal}$ ($10\\text{ kcal}$)'
          }
        ]
      },
      {
        id: 'fis-mudancas-estado',
        moduleId: 'fis-termologia',
        title: 'Mudanças de estado físico',
        shortDesc: 'Calor latente ($Q = mL$) e patamares de fusão e ebulição.',
        learn: {
          summary: 'Durante a mudança de estado de uma substância pura (ex.: gelo derretendo ou água fervendo), toda a energia recebida é usada para quebrar ligações moleculares — por isso a **temperatura permanece constante**.',
          keyPoints: [
            'Água pura (1 atm): fusão a $0\\,^{\\circ}\\text{C}$ ($L_F = 80\\text{ cal/g}$) e ebulição a $100\\,^{\\circ}\\text{C}$ ($L_V = 540\\text{ cal/g}$).',
            'Em gráficos de aquecimento, rampas indicam calor sensível e patamares horizontais indicam mudança de fase.'
          ],
          dailyExamples: [
            'Gelo mantendo a bebida em $0\\,^{\\circ}\\text{C}$ até derreter completamente.',
            'Suor evaporando na pele e retirando calor do corpo.'
          ]
        },
        formulas: [
          {
            name: 'Calor latente',
            latex: 'Q = m \\cdot L',
            description: 'Energia necessária para mudar o estado físico sem variar a temperatura.',
            variables: [
              { symbol: 'L', meaning: 'Calor latente de fusão ou vaporização', unit: 'cal/g ou J/kg' }
            ]
          }
        ],
        examples: [
          {
            title: 'Derretendo gelo',
            difficulty: 'easy',
            problem: 'Quanto calor é necessário para fundir totalmente $50\\text{ g}$ de gelo a $0\\,^{\\circ}\\text{C}$ ($L_F = 80\\text{ cal/g}$)?',
            steps: [
              { label: 'Aplicar calor latente', math: 'Q = 50 \\cdot 80 = 4000\\text{ cal}' }
            ],
            answer: '$4000\\text{ cal}$'
          }
        ]
      },
      {
        id: 'fis-termodinamica',
        moduleId: 'fis-termologia',
        title: 'Termodinâmica',
        shortDesc: 'Primeira e segunda leis, trabalho gasoso e rendimento de máquinas térmicas.',
        learn: {
          summary: 'A Termodinâmica estuda a conversão de calor em trabalho mecânico. A **1ª Lei** é a conservação da energia ($Q = \\Delta U + W$); a **2ª Lei** estabelece que nenhuma máquina térmica tem rendimento de $100\\%$.',
          keyPoints: [
            'Transformação isotérmica: $\\Delta T = 0 \\Rightarrow \\Delta U = 0$ (todo calor vira trabalho).',
            'Transformação isocórica (volume constante): $W = 0$.',
            'Rendimento de Carnot é o limite teórico máximo entre duas temperaturas (em **Kelvin**!).'
          ],
          dailyExamples: [
            'Motores a combustão em automóveis e usinas termelétricas.',
            'Geladeiras retirando calor do interior frio para o ambiente externo quente.'
          ]
        },
        formulas: [
          {
            name: '1ª Lei da Termodinâmica',
            latex: 'Q = \\Delta U + W',
            description: 'Energia recebida como calor se divide entre variação da energia interna e trabalho.',
            variables: [
              { symbol: '\\Delta U', meaning: 'Variação da energia interna', unit: 'J' },
              { symbol: 'W', meaning: 'Trabalho realizado pelo gás', unit: 'J' }
            ]
          },
          {
            name: 'Rendimento de máquina térmica',
            latex: '\\eta = \\frac{W}{Q_q} = 1 - \\frac{Q_f}{Q_q} \\qquad \\eta_{\\text{Carnot}} = 1 - \\frac{T_f}{T_q}',
            description: 'Em Carnot, use obrigatoriamente temperaturas em Kelvin.',
            variables: [
              { symbol: 'T_f, T_q', meaning: 'Fontes fria e quente', unit: 'K' }
            ]
          }
        ],
        examples: [
          {
            title: 'Rendimento de Carnot',
            difficulty: 'medium',
            problem: 'Uma máquina de Carnot opera entre $300\\text{ K}$ e $600\\text{ K}$. Qual seu rendimento máximo?',
            steps: [
              { label: 'Aplicar Carnot', math: '\\eta = 1 - \\frac{300}{600} = 1 - 0{,}5 = 0{,}5 = 50\\%' }
            ],
            answer: '$50\\%$'
          }
        ]
      }
    ]
  },
  {
    id: 'fis-ondulatoria',
    subject: 'Física',
    title: 'Ondulatória',
    description: 'Natureza das ondas, frequência, período, comprimento de onda, som e fenômenos ondulatórios.',
    icon: 'Activity',
    accentClass: 'bg-cyan-600',
    topics: [
      {
        id: 'fis-conceito-ondas',
        moduleId: 'fis-ondulatoria',
        title: 'Conceito de ondas',
        shortDesc: 'Ondas mecânicas e eletromagnéticas, transversais e longitudinais.',
        learn: {
          summary: 'Uma onda é uma perturbação que **transporta energia sem transportar matéria**. Podem ser mecânicas (exigem meio material, como o som) ou eletromagnéticas (propagam-se até no vácuo, como luz e Wi-Fi).',
          keyPoints: [
            '**Transversal:** vibração perpendicular à propagação (luz, onda na corda).',
            '**Longitudinal:** vibração paralela à propagação (som no ar).',
            'O som **não** se propaga no vácuo!'
          ],
          dailyExamples: [
            'Ondas de rádio, 4G/5G e micro-ondas aquecendo alimentos.',
            'Vibração de cordas de violão e ondas sísmicas.'
          ]
        },
        formulas: [
          {
            name: 'Velocidade da luz no vácuo',
            latex: 'c \\approx 3 \\times 10^8\\text{ m/s}',
            description: 'Todas as ondas eletromagnéticas viajam a essa velocidade no vácuo.',
            variables: [
              { symbol: 'c', meaning: 'Velocidade da luz no vácuo', unit: 'm/s' }
            ]
          }
        ],
        examples: [
          {
            title: 'Classificação correta',
            difficulty: 'easy',
            problem: 'Uma onda sonora no ar é classificada como:',
            steps: [
              { label: 'Analisar', explanation: 'Precisa do ar (meio material) $\\rightarrow$ mecânica; vibra na mesma direção em que viaja $\\rightarrow$ longitudinal.' }
            ],
            answer: 'Mecânica e longitudinal.'
          }
        ],
        diagramType: 'wave-properties'
      },
      {
        id: 'fis-freq-periodo',
        moduleId: 'fis-ondulatoria',
        title: 'Frequência e período',
        shortDesc: 'Relação inversa entre oscilações por segundo (Hz) e tempo de um ciclo (s).',
        learn: {
          summary: 'O **período** ($T$) é o tempo para completar uma oscilação inteira. A **frequência** ($f$) é o número de oscilações por segundo. Elas são inversamente proporcionais: $f = 1/T$.',
          keyPoints: [
            'Unidade de frequência no SI: Hertz ($1\\text{ Hz} = 1\\text{ s}^{-1}$).',
            'Quando uma onda muda de meio (ex.: ar para água), sua **frequência não muda**!'
          ],
          dailyExamples: [
            'Frequência da rede elétrica brasileira: $60\\text{ Hz}$.',
            'Nota Lá padrão afinada em $440\\text{ Hz}$.'
          ]
        },
        formulas: [
          {
            name: 'Relação entre frequência e período',
            latex: 'f = \\frac{1}{T} \\qquad T = \\frac{1}{f}',
            description: 'Valores em Hz e segundos.',
            variables: [
              { symbol: 'f', meaning: 'Frequência', unit: 'Hz' },
              { symbol: 'T', meaning: 'Período', unit: 's' }
            ]
          }
        ],
        examples: [
          {
            title: 'Oscilação de um pêndulo',
            difficulty: 'easy',
            problem: 'Um pêndulo realiza $20$ oscilações em $4\\text{ s}$. Qual sua frequência e período?',
            steps: [
              { label: 'Frequência', math: 'f = \\frac{20}{4} = 5\\text{ Hz}' },
              { label: 'Período', math: 'T = \\frac{1}{5} = 0{,}2\\text{ s}' }
            ],
            answer: '$f = 5\\text{ Hz}$ e $T = 0{,}2\\text{ s}$'
          }
        ],
        diagramType: 'wave-properties'
      },
      {
        id: 'fis-comp-onda',
        moduleId: 'fis-ondulatoria',
        title: 'Comprimento de onda',
        shortDesc: 'Distância espacial entre duas cristas ou dois vales consecutivos ($\\lambda$).',
        learn: {
          summary: 'O comprimento de onda ($\\lambda$) é o tamanho espacial de um ciclo completo da onda. Em ondas eletromagnéticas, define o tipo de radiação (rádio, infravermelho, luz visível, raios X).',
          keyPoints: [
            'Entre uma crista e o vale vizinho há apenas **meio comprimento de onda** ($\\lambda / 2$).',
            'Para mesma velocidade, maior frequência significa menor comprimento de onda.'
          ],
          dailyExamples: [
            'Diferença de cor na luz visível: vermelho ($\\approx 700\\text{ nm}$) e violeta ($\\approx 400\\text{ nm}$).',
            'Antenas dimensionadas de acordo com o comprimento de onda recebido.'
          ]
        },
        formulas: [
          {
            name: 'Equação fundamental da ondulatória',
            latex: '\\lambda = \\frac{v}{f}',
            description: 'Forma isolada para calcular o comprimento de onda.',
            variables: [
              { symbol: '\\lambda', meaning: 'Comprimento de onda', unit: 'm' },
              { symbol: 'v', meaning: 'Velocidade de propagação', unit: 'm/s' },
              { symbol: 'f', meaning: 'Frequência', unit: 'Hz' }
            ]
          }
        ],
        examples: [
          {
            title: 'Onda de rádio FM',
            difficulty: 'medium',
            problem: 'Uma rádio FM transmite em $100\\text{ MHz}$ ($10^8\\text{ Hz}$). Com $c = 3 \\times 10^8\\text{ m/s}$, qual o comprimento de onda?',
            steps: [
              { label: 'Aplicar fórmula', math: '\\lambda = \\frac{3 \\times 10^8}{10^8} = 3\\text{ m}' }
            ],
            answer: '$3\\text{ m}$'
          }
        ],
        diagramType: 'wave-properties'
      },
      {
        id: 'fis-vel-prop',
        moduleId: 'fis-ondulatoria',
        title: 'Velocidade de propagação',
        shortDesc: 'Relação $v = \\lambda \\cdot f$ e dependência exclusiva do meio material.',
        learn: {
          summary: 'A velocidade de uma onda depende **apenas das características do meio** em que se propaga (densidade, elasticidade, temperatura). Ao mudar de meio, $v$ e $\\lambda$ mudam proporcionalmente, enquanto $f$ permanece constante.',
          keyPoints: [
            'Equação fundamental: $v = \\lambda \\cdot f$.',
            'O som viaja mais rápido em sólidos do que em líquidos, e mais rápido em líquidos do que em gases.'
          ],
          dailyExamples: [
            'Ouvir o som de um trem chegando encostando o ouvido nos trilhos antes de ouvir pelo ar.',
            'Ver o relâmpago antes de ouvir o trovão (luz é muito mais rápida que o som).'
          ]
        },
        formulas: [
          {
            name: 'Equação fundamental das ondas',
            latex: 'v = \\lambda \\cdot f',
            description: 'Válida para qualquer onda mecânica ou eletromagnética.',
            variables: [
              { symbol: 'v', meaning: 'Velocidade', unit: 'm/s' },
              { symbol: '\\lambda', meaning: 'Comprimento de onda', unit: 'm' },
              { symbol: 'f', meaning: 'Frequência', unit: 'Hz' }
            ]
          }
        ],
        examples: [
          {
            title: 'Velocidade na corda',
            difficulty: 'easy',
            problem: 'Uma onda em uma corda tem frequência de $4\\text{ Hz}$ e comprimento de onda de $1{,}5\\text{ m}$. Qual sua velocidade?',
            steps: [
              { label: 'Multiplicar', math: 'v = 1{,}5 \\cdot 4 = 6\\text{ m/s}' }
            ],
            answer: '$6\\text{ m/s}$'
          }
        ],
        diagramType: 'wave-properties'
      },
      {
        id: 'fis-ondas-sonoras',
        moduleId: 'fis-ondulatoria',
        title: 'Ondas sonoras',
        shortDesc: 'Altura (agudo/grave), intensidade (forte/fraco), timbre, eco e efeito Doppler.',
        learn: {
          summary: 'O ouvido humano percebe sons entre $20\\text{ Hz}$ e $20\\,000\\text{ Hz}$. Três qualidades fisiológicas distinguem um som de outro: **altura**, **intensidade** e **timbre**.',
          keyPoints: [
            '**Altura:** depende da **frequência** (alta = agudo; baixa = grave).',
            '**Intensidade:** depende da **amplitude** (volume forte/fraco, medido em dB).',
            '**Timbre:** depende da forma da onda (diferencia violão de piano tocando a mesma nota).',
            'Para ouvir eco no ar ($340\\text{ m/s}$), o obstáculo deve estar a pelo menos $17\\text{ m}$ ($\\Delta t \\ge 0{,}1\\text{ s}$).'
          ],
          dailyExamples: [
            'Sirene da ambulância ficando mais aguda ao se aproximar (Efeito Doppler).',
            'Ultrassom médico usando ondas acima de $20\\,000\\text{ Hz}$.'
          ]
        },
        formulas: [
          {
            name: 'Distância por eco',
            latex: '2d = v_{\\text{som}} \\cdot \\Delta t',
            description: 'O som vai até o obstáculo e volta (percurso total $2d$).',
            variables: [
              { symbol: 'd', meaning: 'Distância até a superfície refletora', unit: 'm' },
              { symbol: '\\Delta t', meaning: 'Tempo de ida e volta', unit: 's' }
            ]
          }
        ],
        examples: [
          {
            title: 'Sonar de navio',
            difficulty: 'medium',
            problem: 'Um sonar emite som na água ($1500\\text{ m/s}$) e recebe o eco após $0{,}4\\text{ s}$. Qual a profundidade?',
            steps: [
              { label: 'Aplicar eco', math: '2d = 1500 \\cdot 0{,}4 = 600 \\Rightarrow d = 300\\text{ m}' }
            ],
            answer: '$300\\text{ m}$'
          }
        ]
      },
      {
        id: 'fis-fenomenos-ondulatorios',
        moduleId: 'fis-ondulatoria',
        title: 'Fenômenos ondulatórios',
        shortDesc: 'Reflexão, refração, difração, interferência, polarização e ressonância.',
        learn: {
          summary: 'As ondas interagem com obstáculos e entre si seguindo fenômenos clássicos que caem com muita frequência no ENEM.',
          keyPoints: [
            '**Difração:** capacidade de contornar obstáculos ou fendas (por isso ouvimos quem está atrás da parede).',
            '**Interferência:** superposição de ondas (construtiva soma amplitudes; destrutiva cancela).',
            '**Ressonância:** vibração máxima quando a frequência externa iguala a frequência natural do sistema.',
            '**Polarização:** só ocorre em ondas **transversais** (nunca no som!).'
          ],
          dailyExamples: [
            'Fones com cancelamento de ruído usando interferência destrutiva.',
            'Óculos escuros polarizados reduzindo reflexos horizontais.'
          ]
        },
        formulas: [
          {
            name: 'Interferência em mesma fase',
            latex: '\\Delta d = n \\cdot \\lambda \\;\\text{(construtiva)} \\qquad \\Delta d = \\left(n + \\frac{1}{2}\\right)\\lambda \\;\\text{(destrutiva)}',
            description: 'Diferença de caminho determina reforço ou cancelamento.',
            variables: [
              { symbol: '\\Delta d', meaning: 'Diferença entre os caminhos percorridos', unit: 'm' },
              { symbol: 'n', meaning: 'Número inteiro ($0, 1, 2, \\ldots$)' }
            ]
          }
        ],
        examples: [
          {
            title: 'Identificando o fenômeno',
            difficulty: 'easy',
            problem: 'Qual fenômeno permite que você ouça uma pessoa falando em outro cômodo mesmo sem vê-la?',
            steps: [
              { label: 'Analisar', explanation: 'O som tem comprimento de onda comparável ao tamanho da porta, permitindo contorná-la — isso é difração.' }
            ],
            answer: 'Difração sonora.'
          }
        ]
      }
    ]
  },
  {
    id: 'fis-optica',
    subject: 'Física',
    title: 'Óptica',
    description: 'Reflexão, refração (Lei de Snell), espelhos, lentes e formação de imagens.',
    icon: 'Eye',
    accentClass: 'bg-sky-600',
    topics: [
      {
        id: 'fis-reflexao',
        moduleId: 'fis-optica',
        title: 'Reflexão da luz',
        shortDesc: 'Leis da reflexão, reflexão regular vs difusa e ângulos com a normal.',
        learn: {
          summary: 'A reflexão ocorre quando um raio de luz incide sobre uma superfície e retorna ao mesmo meio. O ângulo é sempre medido em relação à reta **normal** (perpendicular à superfície).',
          keyPoints: [
            '2ª Lei da Reflexão: o ângulo de incidência é igual ao ângulo de reflexão ($\\theta_i = \\theta_r$).',
            'Reflexão **regular** (espelhos lisos) forma imagens nítidas; **difusa** (paredes foscas) permite enxergar objetos de vários ângulos.'
          ],
          dailyExamples: [
            'Espelhos retrovisores e periscópios.',
            'Enxergar objetos opacos ao redor graças à reflexão difusa.'
          ]
        },
        formulas: [
          {
            name: 'Lei da reflexão',
            latex: '\\theta_i = \\theta_r',
            description: 'Ângulos medidos em relação à reta normal.',
            variables: [
              { symbol: '\\theta_i', meaning: 'Ângulo de incidência', unit: '°' },
              { symbol: '\\theta_r', meaning: 'Ângulo de reflexão', unit: '°' }
            ]
          }
        ],
        examples: [
          {
            title: 'Ângulo com a superfície',
            difficulty: 'easy',
            problem: 'Um raio incide formando $30^\\circ$ com a superfície de um espelho plano. Qual o ângulo de reflexão?',
            steps: [
              { label: 'Medir em relação à normal', math: '\\theta_i = 90^\\circ - 30^\\circ = 60^\\circ' },
              { label: 'Aplicar lei', math: '\\theta_r = 60^\\circ' }
            ],
            answer: '$60^\\circ$'
          }
        ]
      },
      {
        id: 'fis-refracao',
        moduleId: 'fis-optica',
        title: 'Refração da luz',
        shortDesc: 'Índice de refração, Lei de Snell-Descartes e reflexão interna total.',
        learn: {
          summary: 'Na refração, a luz passa de um meio transparente para outro, mudando sua velocidade e comprimento de onda (a frequência permanece igual!). Quando entra obliquamente, sofre desvio.',
          keyPoints: [
            'Índice de refração absoluto: $n = \\frac{c}{v} \\ge 1$.',
            'Indo do meio menos refringente para o mais refringente, o raio se **aproxima da normal**.',
            'A reflexão interna total só ocorre indo do meio **mais** para o **menos** refringente acima do ângulo limite.'
          ],
          dailyExamples: [
            'Colher dentro de um copo d’água parecendo "quebrada".',
            'Cabos de fibra óptica transmitindo internet por reflexão interna total.'
          ]
        },
        formulas: [
          {
            name: 'Lei de Snell-Descartes',
            latex: 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\qquad n = \\frac{c}{v}',
            description: 'Governa o desvio da luz na interface entre dois meios.',
            variables: [
              { symbol: 'n_1, n_2', meaning: 'Índices de refração dos meios' },
              { symbol: '\\theta_1, \\theta_2', meaning: 'Ângulos com a normal', unit: '°' }
            ]
          }
        ],
        examples: [
          {
            title: 'Velocidade da luz no vidro',
            difficulty: 'easy',
            problem: 'Um vidro tem índice de refração $n = 1{,}5$. Com $c = 3 \\times 10^8\\text{ m/s}$, qual a velocidade da luz nesse vidro?',
            steps: [
              { label: 'Aplicar $n = c/v$', math: 'v = \\frac{3 \\times 10^8}{1{,}5} = 2 \\times 10^8\\text{ m/s}' }
            ],
            answer: '$2 \\times 10^8\\text{ m/s}$'
          }
        ],
        diagramType: 'snell-refraction'
      },
      {
        id: 'fis-espelhos',
        moduleId: 'fis-optica',
        title: 'Espelhos planos e esféricos',
        shortDesc: 'Imagens em espelhos planos, côncavos e convexos e equação de Gauss.',
        learn: {
          summary: 'Espelhos **planos** formam imagens virtuais, direitas, de mesmo tamanho e simétricas (enantiomorfas). Espelhos **convexos** sempre formam imagens virtuais, direitas e menores, ampliando o campo visual. Espelhos **côncavos** podem formar imagens reais ou virtuais dependendo da posição do objeto.',
          keyPoints: [
            'Espelho convexo: usado em retrovisores e esquinas de garagem.',
            'Espelho côncavo com objeto perto (entre $F$ e $V$): imagem ampliada (espelho de maquiagem).',
            'Convenção de sinais de Gauss: foco positivo ($f > 0$) para côncavo; negativo ($f < 0$) para convexo.'
          ],
          dailyExamples: [
            'Retrovisor externo de ônibus e carros (convexo).',
            'Espelho de aumento de dentista ou maquiagem (côncavo).'
          ]
        },
        formulas: [
          {
            name: 'Equação de Gauss e aumento',
            latex: '\\frac{1}{f} = \\frac{1}{p} + \\frac{1}{p\'} \\qquad A = \\frac{i}{o} = -\\frac{p\'}{p}',
            description: 'Relaciona foco, posição do objeto e posição/tamanho da imagem.',
            variables: [
              { symbol: 'f', meaning: 'Distância focal ($f = R/2$)', unit: 'cm ou m' },
              { symbol: 'p, p\'', meaning: 'Distâncias do objeto e da imagem ao vértice', unit: 'cm ou m' }
            ]
          }
        ],
        examples: [
          {
            title: 'Espelho côncavo',
            difficulty: 'medium',
            problem: 'Um objeto está a $30\\text{ cm}$ de um espelho côncavo de foco $10\\text{ cm}$. Onde se forma a imagem?',
            steps: [
              { label: 'Equação de Gauss', math: '\\frac{1}{10} = \\frac{1}{30} + \\frac{1}{p\'} \\Rightarrow \\frac{1}{p\'} = \\frac{3 - 1}{30} = \\frac{2}{30}' },
              { label: 'Inverter', math: 'p\' = 15\\text{ cm} \\text{ (imagem real e invertida)}' }
            ],
            answer: '$15\\text{ cm}$ do espelho (real)'
          }
        ]
      },
      {
        id: 'fis-lentes',
        moduleId: 'fis-optica',
        title: 'Lentes',
        shortDesc: 'Lentes convergentes e divergentes, vergência (grau) e correção da visão.',
        learn: {
          summary: 'Lentes **convergentes** (bordas finas no ar) aproximam raios paralelos e corrigem **hipermetropia**. Lentes **divergentes** (bordas grossas no ar) afastam raios paralelos e corrigem **miopia**.',
          keyPoints: [
            'Vergência (popularmente "grau"): $V = \\frac{1}{f}$, com $f$ obrigatoriamente em **metros**.',
            'Unidade de vergência: dioptria ($1\\text{ di} = 1\\text{ m}^{-1}$).',
            'Miopia: imagem se forma antes da retina (lente divergente, $V < 0$).'
          ],
          dailyExamples: [
            'Lupa de aumento (lente convergente).',
            'Óculos de grau para miopia, hipermetropia e presbiopia.'
          ]
        },
        formulas: [
          {
            name: 'Vergência (grau da lente)',
            latex: 'V = \\frac{1}{f}',
            description: 'Com foco $f$ em metros.',
            variables: [
              { symbol: 'V', meaning: 'Vergência', unit: 'di' },
              { symbol: 'f', meaning: 'Distância focal', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Grau dos óculos',
            difficulty: 'easy',
            problem: 'Uma lente divergente possui distância focal $f = -50\\text{ cm}$. Qual sua vergência?',
            steps: [
              { label: 'Converter para metros', math: 'f = -0{,}5\\text{ m}' },
              { label: 'Calcular vergência', math: 'V = \\frac{1}{-0{,}5} = -2\\text{ di}' }
            ],
            answer: '$-2$ dioptrias ("2 graus de miopia")'
          }
        ]
      },
      {
        id: 'fis-formacao-imagens',
        moduleId: 'fis-optica',
        title: 'Formação de imagens',
        shortDesc: 'Classificação de imagens reais/virtuais, direitas/invertidas e maiores/menores.',
        learn: {
          summary: 'Uma imagem **real** ($p\' > 0$) é formada pelo encontro efetivo dos raios luminosos e pode ser projetada em uma tela (sempre invertida para objeto real). Uma imagem **virtual** ($p\' < 0$) é formada pelo prolongamento dos raios e não pode ser projetada (sempre direita).',
          keyPoints: [
            'Aumento $A < 0$: imagem invertida (real); $A > 0$: imagem direita (virtual).',
            'Se $|A| > 1$, a imagem é ampliada; se $|A| < 1$, é reduzida.',
            'O olho humano e o projetor de cinema formam imagens **reais e invertidas**.'
          ],
          dailyExamples: [
            'Projetor de slides/cinema exibindo imagem real na tela.',
            'Reflexo no espelho do banheiro (imagem virtual).'
          ]
        },
        formulas: [
          {
            name: 'Aumento linear transversal',
            latex: 'A = \\frac{i}{o} = -\\frac{p\'}{p}',
            description: 'Sinal indica orientação; módulo indica escala.',
            variables: [
              { symbol: 'i', meaning: 'Altura da imagem', unit: 'cm' },
              { symbol: 'o', meaning: 'Altura do objeto', unit: 'cm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Interpretando a imagem',
            difficulty: 'easy',
            problem: 'Uma lente forma imagem com $p\' = +60\\text{ cm}$ para um objeto em $p = 30\\text{ cm}$. Qual o aumento e a natureza da imagem?',
            steps: [
              { label: 'Calcular aumento', math: 'A = -\\frac{60}{30} = -2' },
              { label: 'Interpretar', explanation: 'Sinal negativo $\\rightarrow$ real e invertida; módulo $2$ $\\rightarrow$ dobro do tamanho.' }
            ],
            answer: 'Real, invertida e com o dobro do tamanho.'
          }
        ]
      }
    ]
  },
  {
    id: 'fis-eletricidade',
    subject: 'Física',
    title: 'Eletricidade e magnetismo',
    description: 'Cargas, corrente, tensão, resistência, Lei de Ohm, potência, circuitos e eletromagnetismo.',
    icon: 'Cpu',
    accentClass: 'bg-teal-600',
    topics: [
      {
        id: 'fis-cargas-eletricas',
        moduleId: 'fis-eletricidade',
        title: 'Cargas elétricas',
        shortDesc: 'Quantização da carga, eletrização e Lei de Coulomb.',
        learn: {
          summary: 'A carga elétrica é uma propriedade fundamental das partículas. Cargas de mesmo sinal se repelem; de sinais opostos se atraem. Toda carga é múltipla inteira da carga elementar $e = 1{,}6 \\times 10^{-19}\\text{ C}$.',
          keyPoints: [
            'Eletrização por atrito: corpos neutros ficam com cargas opostas.',
            'Corpo eletrizado **negativamente** possui excesso de elétrons; **positivamente**, falta de elétrons.',
            'Lei de Coulomb: a força cai com o quadrado da distância.'
          ],
          dailyExamples: [
            'Pente plástico atraindo pedacinhos de papel após pentear o cabelo.',
            'Descargas elétricas (raios) entre nuvens e o solo.'
          ]
        },
        formulas: [
          {
            name: 'Quantização e Lei de Coulomb',
            latex: 'Q = n \\cdot e \\qquad F = k_0 \\frac{|Q_1 \\cdot Q_2|}{d^2}',
            description: 'Com $e = 1{,}6 \\times 10^{-19}\\text{ C}$ e $k_0 = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$.',
            variables: [
              { symbol: 'n', meaning: 'Número de elétrons em excesso ou falta' },
              { symbol: 'd', meaning: 'Distância entre as cargas', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Força elétrica',
            difficulty: 'medium',
            problem: 'Duas cargas de $2\\,\\mu\\text{C}$ e $3\\,\\mu\\text{C}$ estão separadas por $0{,}3\\text{ m}$ no vácuo ($k_0 = 9 \\times 10^9$). Qual a força entre elas?',
            steps: [
              { label: 'Substituir valores', math: 'F = 9 \\times 10^9 \\cdot \\frac{2 \\times 10^{-6} \\cdot 3 \\times 10^{-6}}{0{,}09}' },
              { label: 'Simplificar', math: 'F = 10^{11} \\cdot 6 \\times 10^{-12} = 0{,}6\\text{ N}' }
            ],
            answer: '$0{,}6\\text{ N}$ (repulsão)'
          }
        ]
      },
      {
        id: 'fis-corrente-eletrica',
        moduleId: 'fis-eletricidade',
        title: 'Corrente elétrica',
        shortDesc: 'Fluxo ordenado de cargas ($i = Q/\\Delta t$) e corrente contínua vs alternada.',
        learn: {
          summary: 'A corrente elétrica é o movimento ordenado de cargas livres em um condutor, medido em Ampères ($1\\text{ A} = 1\\text{ C/s}$). Por convenção, o sentido da corrente vai do polo positivo para o negativo.',
          keyPoints: [
            'Corrente contínua (CC/DC): sentido constante (pilhas, baterias, celular).',
            'Corrente alternada (CA/AC): sentido oscila periodicamente (tomadas residenciais).'
          ],
          dailyExamples: [
            'Carregador de celular convertendo CA da tomada em CC para a bateria.',
            'Especificação de fusíveis e disjuntores em ampères (A).'
          ]
        },
        formulas: [
          {
            name: 'Intensidade de corrente média',
            latex: 'i = \\frac{\\Delta Q}{\\Delta t}',
            description: 'Carga que atravessa a seção transversal do fio por segundo.',
            variables: [
              { symbol: 'i', meaning: 'Corrente elétrica', unit: 'A' },
              { symbol: '\\Delta Q', meaning: 'Carga elétrica', unit: 'C' },
              { symbol: '\\Delta t', meaning: 'Tempo', unit: 's' }
            ]
          }
        ],
        examples: [
          {
            title: 'Carga em um condutor',
            difficulty: 'easy',
            problem: 'Por um fio passa corrente de $2\\text{ A}$ durante $30\\text{ s}$. Que carga atravessou o fio?',
            steps: [
              { label: 'Isolar carga', math: '\\Delta Q = i \\cdot \\Delta t = 2 \\cdot 30 = 60\\text{ C}' }
            ],
            answer: '$60\\text{ C}$'
          }
        ],
        diagramType: 'ohm-circuit'
      },
      {
        id: 'fis-tensao-eletrica',
        moduleId: 'fis-eletricidade',
        title: 'Tensão elétrica',
        shortDesc: 'Diferença de potencial (ddp) como energia fornecida por unidade de carga.',
        learn: {
          summary: 'A tensão elétrica (ddp), medida em Volts (V), é a "pressão" elétrica que impulsiona as cargas através de um circuito. Um volt significa $1\\text{ Joule}$ de energia transferido para cada $1\\text{ Coulomb}$ de carga.',
          keyPoints: [
            'No Brasil, tomadas residenciais comuns são de $127\\text{ V}$ ou $220\\text{ V}$.',
            'Voltímetros são sempre ligados em **paralelo** ao componente medido.'
          ],
          dailyExamples: [
            'Pilha comum AA fornecendo $1{,}5\\text{ V}$ e bateria automotiva fornecendo $12\\text{ V}$.'
          ]
        },
        formulas: [
          {
            name: 'Tensão (ddp)',
            latex: 'U = \\frac{E}{Q}',
            description: 'Energia por unidade de carga elétrica.',
            variables: [
              { symbol: 'U', meaning: 'Tensão elétrica', unit: 'V' },
              { symbol: 'E', meaning: 'Energia transferida', unit: 'J' },
              { symbol: 'Q', meaning: 'Carga', unit: 'C' }
            ]
          }
        ],
        examples: [
          {
            title: 'Energia de uma bateria',
            difficulty: 'easy',
            problem: 'Uma bateria de $12\\text{ V}$ transfere $50\\text{ C}$ de carga a uma lâmpada. Quanta energia foi entregue?',
            steps: [
              { label: 'Multiplicar', math: 'E = U \\cdot Q = 12 \\cdot 50 = 600\\text{ J}' }
            ],
            answer: '$600\\text{ J}$'
          }
        ],
        diagramType: 'ohm-circuit'
      },
      {
        id: 'fis-resistencia',
        moduleId: 'fis-eletricidade',
        title: 'Resistência elétrica',
        shortDesc: 'Dificuldade à passagem da corrente e 2ª Lei de Ohm (resistividade, comprimento e área).',
        learn: {
          summary: 'A resistência elétrica ($\\Omega$) mede a oposição de um material à passagem da corrente elétrica, convertendo energia elétrica em calor (efeito Joule).',
          keyPoints: [
            'Pela 2ª Lei de Ohm: fios mais **longos** têm maior resistência; fios mais **grossos** (maior área) têm menor resistência.',
            'Por isso chuveiros potentes exigem cabos mais grossos.'
          ],
          dailyExamples: [
            'Resistência de chuveiro elétrico e torradeira (efeito Joule).',
            'Uso de cobre nos fios por sua baixa resistividade.'
          ]
        },
        formulas: [
          {
            name: 'Segunda Lei de Ohm',
            latex: 'R = \\rho \\frac{L}{A}',
            description: 'Relaciona resistência à geometria e ao material do condutor.',
            variables: [
              { symbol: '\\rho', meaning: 'Resistividade do material', unit: 'Ω·m' },
              { symbol: 'L', meaning: 'Comprimento', unit: 'm' },
              { symbol: 'A', meaning: 'Área da seção transversal', unit: 'm²' }
            ]
          }
        ],
        examples: [
          {
            title: 'Comparando dois fios',
            difficulty: 'medium',
            problem: 'Um fio tem resistência de $8\\,\\Omega$. Se dobrarmos seu comprimento mantendo o material e a espessura, qual a nova resistência?',
            steps: [
              { label: 'Proporcionalidade', math: 'R\' = \\rho \\frac{2L}{A} = 2R = 16\\,\\Omega' }
            ],
            answer: '$16\\,\\Omega$'
          }
        ],
        diagramType: 'ohm-circuit'
      },
      {
        id: 'fis-lei-ohm',
        moduleId: 'fis-eletricidade',
        title: 'Lei de Ohm',
        shortDesc: 'Relação fundamental $U = R \\cdot i$ para resistores ôhmicos.',
        learn: {
          summary: 'Em um resistor ôhmico (a temperatura constante), a corrente elétrica é diretamente proporcional à tensão aplicada. O gráfico $U \\times i$ é uma reta passando pela origem.',
          keyPoints: [
            'Aumentar a resistência reduz a corrente para a mesma tensão.',
            'Dobrar a tensão dobra a corrente elétrica.'
          ],
          dailyExamples: [
            'Dimensionar resistores para proteger LEDs em placas eletrônicas.',
            'Calcular a corrente que atravessa uma lâmpada residencial.'
          ]
        },
        formulas: [
          {
            name: 'Primeira Lei de Ohm',
            latex: 'U = R \\cdot i',
            description: 'Equação central de análise de circuitos resistivos.',
            variables: [
              { symbol: 'U', meaning: 'Tensão elétrica', unit: 'V' },
              { symbol: 'R', meaning: 'Resistência', unit: 'Ω' },
              { symbol: 'i', meaning: 'Corrente elétrica', unit: 'A' }
            ]
          }
        ],
        examples: [
          {
            title: 'Corrente em um resistor',
            difficulty: 'easy',
            problem: 'Um resistor de $40\\,\\Omega$ é ligado a uma fonte de $120\\text{ V}$. Qual a corrente que o percorre?',
            steps: [
              { label: 'Aplicar Lei de Ohm', math: 'i = \\frac{U}{R} = \\frac{120}{40} = 3\\text{ A}' }
            ],
            answer: '$3\\text{ A}$'
          }
        ],
        diagramType: 'ohm-circuit'
      },
      {
        id: 'fis-potencia-eletrica',
        moduleId: 'fis-eletricidade',
        title: 'Potência elétrica',
        shortDesc: 'As três fórmulas de potência ($P = Ui = Ri^2 = U^2/R$) e efeito Joule.',
        learn: {
          summary: 'A potência elétrica mede a taxa de transformação de energia elétrica em calor, luz ou movimento. Para a mesma tensão ($U$ constante), quanto **menor** a resistência do chuveiro (posição inverno), **maior** a potência!',
          keyPoints: [
            'Use $P = U \\cdot i$ quando conhecer tensão e corrente.',
            'Use $P = U^2 / R$ quando a tensão for fixa (tomada da casa).',
            'Use $P = R \\cdot i^2$ em ligações em série (mesma corrente).'
          ],
          dailyExamples: [
            'Chuveiro elétrico de $5500\\text{ W}$ vs lâmpada LED de $9\\text{ W}$.',
            'Explicar por que um chuveiro ligado em $220\\text{ V}$ dissipa mais calor se a resistência for menor.'
          ]
        },
        formulas: [
          {
            name: 'Potência elétrica',
            latex: 'P = U \\cdot i = R \\cdot i^2 = \\frac{U^2}{R}',
            description: 'Três formas equivalentes combinadas com a Lei de Ohm.',
            variables: [
              { symbol: 'P', meaning: 'Potência', unit: 'W' },
              { symbol: 'U, i, R', meaning: 'Tensão (V), corrente (A), resistência (Ω)' }
            ]
          }
        ],
        examples: [
          {
            title: 'Corrente de um chuveiro',
            difficulty: 'easy',
            problem: 'Um chuveiro de $4400\\text{ W}$ é ligado em $220\\text{ V}$. Qual corrente ele exige?',
            steps: [
              { label: 'Aplicar $P = U \\cdot i$', math: 'i = \\frac{4400}{220} = 20\\text{ A}' }
            ],
            answer: '$20\\text{ A}$'
          }
        ],
        diagramType: 'ohm-circuit'
      },
      {
        id: 'fis-energia-eletrica',
        moduleId: 'fis-eletricidade',
        title: 'Energia elétrica',
        shortDesc: 'Cálculo de consumo em kWh e custo na conta de luz.',
        learn: {
          summary: 'A conta de energia cobra pela **energia consumida** (potência multiplicada pelo tempo de uso), geralmente medida em quilowatt-hora (kWh).',
          keyPoints: [
            'Para obter kWh: converta a potência de W para kW (divida por $1000$) e use o tempo em horas (h).',
            '$1\\text{ kWh} = 3{,}6 \\times 10^6\\text{ J}$.'
          ],
          dailyExamples: [
            'Estimar o custo mensal de deixar um ar-condicionado ou computador ligado.',
            'Ler o selo Procel de eficiência energética dos eletrodomésticos.'
          ]
        },
        formulas: [
          {
            name: 'Consumo de energia elétrica',
            latex: 'E = P \\cdot \\Delta t',
            description: 'Potência em kW e tempo em horas fornecem resultado em kWh.',
            variables: [
              { symbol: 'E', meaning: 'Energia consumida', unit: 'kWh ou J' },
              { symbol: 'P', meaning: 'Potência', unit: 'kW ou W' },
              { symbol: '\\Delta t', meaning: 'Tempo de uso', unit: 'h ou s' }
            ]
          }
        ],
        examples: [
          {
            title: 'Conta de luz do chuveiro',
            difficulty: 'medium',
            problem: 'Um chuveiro de $5000\\text{ W}$ funciona $0{,}5\\text{ h}$ por dia durante $30$ dias. Com tarifa de R$ 0,80/kWh, qual o custo mensal?',
            steps: [
              { label: 'Consumo mensal', math: 'E = 5\\text{ kW} \\cdot 0{,}5\\text{ h} \\cdot 30 = 75\\text{ kWh}' },
              { label: 'Custo', math: '75 \\cdot 0{,}80 = \\text{R\\$ } 60{,}00' }
            ],
            answer: 'R$ 60,00'
          }
        ]
      },
      {
        id: 'fis-associacao-resistores',
        moduleId: 'fis-eletricidade',
        title: 'Associação de resistores',
        shortDesc: 'Associações em série, paralelo e cálculo de resistência equivalente.',
        learn: {
          summary: 'Em **série**, a corrente é a mesma em todos os resistores e a tensão se divide. Em **paralelo**, a tensão é a mesma em todos os ramos e a corrente se divide (padrão das instalações residenciais!).',
          keyPoints: [
            'Série: $R_{\\text{eq}} = R_1 + R_2 + \\cdots$ (aumenta a resistência).',
            'Paralelo (2 resistores): $R_{\\text{eq}} = \\frac{R_1 \\cdot R_2}{R_1 + R_2}$ (sempre **menor** que o menor resistor!).',
            'Paralelo com $n$ resistores iguais: $R_{\\text{eq}} = \\frac{R}{n}$.'
          ],
          dailyExamples: [
            'Tomadas e lâmpadas de casa em paralelo para funcionar de forma independente.',
            'Pisca-pisca antigo em série que apaga todo quando uma lâmpada queima.'
          ]
        },
        formulas: [
          {
            name: 'Série e paralelo',
            latex: 'R_{\\text{série}} = R_1 + R_2 \\qquad \\frac{1}{R_{\\text{par}}} = \\frac{1}{R_1} + \\frac{1}{R_2}',
            description: 'Reduz associações a um único resistor equivalente.',
            variables: [
              { symbol: 'R_1, R_2', meaning: 'Resistências associadas', unit: 'Ω' }
            ]
          }
        ],
        examples: [
          {
            title: 'Dois resistores em paralelo',
            difficulty: 'easy',
            problem: 'Calcule a resistência equivalente de $6\\,\\Omega$ e $3\\,\\Omega$ ligados em paralelo.',
            steps: [
              { label: 'Produto pela soma', math: 'R_{\\text{eq}} = \\frac{6 \\cdot 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega' }
            ],
            answer: '$2\\,\\Omega$'
          }
        ],
        diagramType: 'ohm-circuit'
      },
      {
        id: 'fis-circuitos',
        moduleId: 'fis-eletricidade',
        title: 'Circuitos elétricos',
        shortDesc: 'Análise de circuitos mistos, amperímetro, voltímetro e curto-circuito.',
        learn: {
          summary: 'Resolver um circuito misto consiste em simplificar partes em série e paralelo passo a passo até encontrar $R_{\\text{eq}}$ e a corrente total, e depois retornar distribuindo tensões e correntes.',
          keyPoints: [
            'Amperímetro mede corrente e é ligado em **série** (resistência ideal nula).',
            'Voltímetro mede tensão e é ligado em **paralelo** (resistência ideal infinita).',
            'Curto-circuito oferece caminho de resistência praticamente zero, desviando quase toda a corrente.'
          ],
          dailyExamples: [
            'Disjuntor desarmando automaticamente em sobrecarga ou curto-circuito.',
            'Multímetro usado por técnicos para diagnosticar placas.'
          ]
        },
        formulas: [
          {
            name: 'Leis de Kirchhoff (resumo)',
            latex: '\\sum i_{\\text{entra}} = \\sum i_{\\text{sai}} \\qquad \\sum U_{\\text{malha}} = 0',
            description: 'Conservação da carga nos nós e da energia nas malhas.',
            variables: [
              { symbol: 'i', meaning: 'Correntes no nó', unit: 'A' },
              { symbol: 'U', meaning: 'Diferenças de potencial na malha', unit: 'V' }
            ]
          }
        ],
        examples: [
          {
            title: 'Circuito misto simples',
            difficulty: 'medium',
            problem: 'Dois resistores de $6\\,\\Omega$ em paralelo estão em série com outro de $5\\,\\Omega$. Qual a corrente em $16\\text{ V}$?',
            steps: [
              { label: 'Paralelo', math: 'R_p = \\frac{6}{2} = 3\\,\\Omega' },
              { label: 'Série e Ohm', math: 'R_{\\text{eq}} = 3 + 5 = 8\\,\\Omega \\Rightarrow i = \\frac{16}{8} = 2\\text{ A}' }
            ],
            answer: '$2\\text{ A}$'
          }
        ],
        diagramType: 'ohm-circuit'
      },
      {
        id: 'fis-campo-magnetico',
        moduleId: 'fis-eletricidade',
        title: 'Campo magnético',
        shortDesc: 'Ímãs, inseparabilidade dos polos, linhas de campo e regra da mão direita.',
        learn: {
          summary: 'Todo ímã possui polo Norte e Sul inseparáveis: quebrar um ímã ao meio gera dois novos ímãs completos. As linhas de campo saem do polo Norte e entram no polo Sul (por fora do ímã).',
          keyPoints: [
            'Polos iguais se repelem; polos opostos se atraem.',
            'Uma corrente elétrica em um fio cria um campo magnético circular ao redor dele (Experimento de Oersted).',
            'O polo Norte geográfico da Terra corresponde aproximadamente ao polo Sul magnético.'
          ],
          dailyExamples: [
            'Bússola se orientando pelo campo magnético terrestre.',
            'Fechos magnéticos de portas de geladeira e caixas de som.'
          ]
        },
        formulas: [
          {
            name: 'Campo de um fio retilíneo longo',
            latex: 'B = \\frac{\\mu_0 \\cdot i}{2\\pi d}',
            description: 'Unidade no SI: Tesla (T).',
            variables: [
              { symbol: 'B', meaning: 'Campo magnético', unit: 'T' },
              { symbol: 'i', meaning: 'Corrente elétrica', unit: 'A' },
              { symbol: 'd', meaning: 'Distância perpendicular ao fio', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Quebra de um ímã',
            difficulty: 'easy',
            problem: 'Ao quebrar um ímã em barra ao meio, o que obtemos?',
            steps: [
              { label: 'Princípio da inseparabilidade', explanation: 'Não existem monopolos magnéticos isolados na natureza; cada pedaço forma um novo par Norte-Sul.' }
            ],
            answer: 'Dois novos ímãs, cada um com polo Norte e polo Sul.'
          }
        ]
      },
      {
        id: 'fis-eletromagnetismo',
        moduleId: 'fis-eletricidade',
        title: 'Eletromagnetismo',
        shortDesc: 'Força magnética (Lorentz), indução de Faraday-Lenz e transformadores.',
        learn: {
          summary: 'O eletromagnetismo unifica eletricidade e magnetismo: uma corrente elétrica gera campo magnético e uma **variação** de fluxo magnético gera corrente elétrica (indução eletromagnética — base de usinas e carregadores sem fio!).',
          keyPoints: [
            'Só há corrente induzida quando o fluxo magnético **varia** no tempo (ímã parado dentro da bobina não gera corrente!).',
            'Lei de Lenz: a corrente induzida se opõe à variação que a criou.',
            'Transformadores só funcionam com **corrente alternada (CA)**.'
          ],
          dailyExamples: [
            'Geradores de usinas hidrelétricas e eólicas.',
            'Carregamento sem fio (indução) de smartphones e fogões de indução.'
          ]
        },
        formulas: [
          {
            name: 'Força magnética e transformador',
            latex: 'F = |q| \\cdot v \\cdot B \\cdot \\sin\\theta \\qquad \\frac{U_1}{U_2} = \\frac{N_1}{N_2}',
            description: 'A primeira mede a força sobre carga em movimento; a segunda rege transformadores ideais.',
            variables: [
              { symbol: 'q, v', meaning: 'Carga (C) e velocidade (m/s)' },
              { symbol: 'B', meaning: 'Campo magnético', unit: 'T' },
              { symbol: 'N_1, N_2', meaning: 'Número de espiras no primário e secundário' }
            ]
          }
        ],
        examples: [
          {
            title: 'Transformador de carregador',
            difficulty: 'medium',
            problem: 'Um transformador ideal tem $1000$ espiras no primário ($220\\text{ V}$) e $50$ espiras no secundário. Qual a tensão de saída?',
            steps: [
              { label: 'Aplicar relação', math: '\\frac{220}{U_2} = \\frac{1000}{50} = 20 \\Rightarrow U_2 = \\frac{220}{20} = 11\\text{ V}' }
            ],
            answer: '$11\\text{ V}$'
          }
        ]
      }
    ]
  }
];
