import { LearningModule } from '../types';

export const MATH_MODULES: LearningModule[] = [
  {
    id: 'mat-basica',
    subject: 'Matemática',
    title: 'Matemática básica',
    description: 'Fundamentos numéricos essenciais para resolver qualquer problema do dia a dia e de provas.',
    icon: 'Calculator',
    accentClass: 'bg-blue-600',
    topics: [
      {
        id: 'mat-operacoes-fundamentais',
        moduleId: 'mat-basica',
        title: 'Operações fundamentais',
        shortDesc: 'Propriedades, elementos neutros e relações inversas entre as quatro operações.',
        learn: {
          summary: 'As quatro operações fundamentais (adição, subtração, multiplicação e divisão) formam a base de toda a aritmética. Dominar suas propriedades permite calcular com agilidade e conferir resultados mentalmente.',
          keyPoints: [
            'Adição e multiplicação são comutativas: $a + b = b + a$ e $a \\cdot b = b \\cdot a$.',
            'Ambas são associativas: $(a + b) + c = a + (b + c)$ e $(a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)$.',
            'Propriedade distributiva: $a \\cdot (b + c) = a \\cdot b + a \\cdot c$, muito útil no cálculo mental.',
            'Nunca se divide por zero: a expressão $\\frac{a}{0}$ não é definida nos números reais.'
          ],
          dailyExamples: [
            'Conferir o troco de uma compra somando e subtraindo valores.',
            'Calcular o total de uma parcela multiplicando o valor mensal pelo número de meses.'
          ],
          tip: 'Para multiplicar mentalmente por 9, multiplique por 10 e subtraia o próprio número.'
        },
        formulas: [
          {
            name: 'Propriedade distributiva',
            latex: 'a \\cdot (b + c) = a \\cdot b + a \\cdot c',
            description: 'Distribui a multiplicação sobre uma soma ou subtração.',
            variables: [
              { symbol: 'a', meaning: 'Fator multiplicativo externo' },
              { symbol: 'b, c', meaning: 'Parcelas internas' }
            ]
          },
          {
            name: 'Relação fundamental da divisão',
            latex: 'D = d \\cdot q + r \\quad (0 \\le r < d)',
            description: 'Permite verificar qualquer divisão inteira com resto.',
            variables: [
              { symbol: 'D', meaning: 'Dividendo' },
              { symbol: 'd', meaning: 'Divisor ($d \\ne 0$)' },
              { symbol: 'q', meaning: 'Quociente' },
              { symbol: 'r', meaning: 'Resto' }
            ]
          }
        ],
        examples: [
          {
            title: 'Cálculo mental com distributiva',
            difficulty: 'easy',
            problem: 'Calcule $7 \\cdot 104$ usando a propriedade distributiva.',
            steps: [
              { label: 'Decompor', explanation: 'Escreva $104$ como $100 + 4$.', math: '7 \\cdot (100 + 4)' },
              { label: 'Distribuir', explanation: 'Multiplique $7$ por cada parcela.', math: '7 \\cdot 100 + 7 \\cdot 4 = 700 + 28' },
              { label: 'Somar', explanation: 'Una os dois resultados.', math: '728' }
            ],
            answer: '$728$'
          }
        ]
      },
      {
        id: 'mat-quatro-operacoes',
        moduleId: 'mat-basica',
        title: 'Adição, subtração, multiplicação e divisão',
        shortDesc: 'Algoritmos, regra de sinais para inteiros e leitura correta de enunciados.',
        learn: {
          summary: 'Além de saber efetuar as contas, em provas como ENEM e concursos o mais importante é traduzir palavras em operações: juntar (adição), diferença ou quanto falta (subtração), repetição (multiplicação) e repartição igualitária (divisão).',
          keyPoints: [
            'Sinais iguais na soma: soma-se os módulos e conserva-se o sinal.',
            'Sinais diferentes na soma: subtrai-se os módulos e conserva-se o sinal do maior valor absoluto.',
            'Multiplicação e divisão: sinais iguais resultam em positivo ($+$); sinais diferentes resultam em negativo ($-$).',
            'Em divisões com resto, arredondar para cima ou para baixo depende do contexto (ex.: número de ônibus necessários).'
          ],
          dailyExamples: [
            'Dividir a conta de um jantar igualmente entre amigos.',
            'Calcular variação de temperatura entre madrugada ($-3\\,^{\\circ}\\text{C}$) e tarde ($14\\,^{\\circ}\\text{C}$).'
          ]
        },
        formulas: [
          {
            name: 'Variação entre dois valores',
            latex: '\\Delta = V_{\\text{final}} - V_{\\text{inicial}}',
            description: 'Mede o quanto uma grandeza aumentou ou diminuiu.',
            variables: [
              { symbol: 'V_{\\text{final}}', meaning: 'Valor final observado' },
              { symbol: 'V_{\\text{inicial}}', meaning: 'Valor inicial de referência' }
            ]
          }
        ],
        examples: [
          {
            title: 'Transporte em ônibus',
            difficulty: 'easy',
            problem: 'Uma escola levará $138$ alunos em ônibus com capacidade para $40$ pessoas cada. Quantos ônibus são necessários no mínimo?',
            steps: [
              { label: 'Dividir', explanation: 'Dividimos o total de alunos pela capacidade de cada ônibus.', math: '138 = 40 \\cdot 3 + 18' },
              { label: 'Interpretar o resto', explanation: 'Três ônibus levam $120$ alunos e ainda restam $18$, que precisam de mais $1$ ônibus.' }
            ],
            answer: '$4$ ônibus'
          }
        ]
      },
      {
        id: 'mat-fracoes',
        moduleId: 'mat-basica',
        title: 'Frações',
        shortDesc: 'Equivalência, simplificação, MMC e operações completas com frações.',
        learn: {
          summary: 'Uma fração $\\frac{a}{b}$ representa a divisão de um todo em $b$ partes iguais, das quais tomamos $a$ partes. Para somar ou subtrair frações de denominadores diferentes, é indispensável reduzi-las ao mesmo denominador usando o MMC.',
          keyPoints: [
            'Frações equivalentes têm o mesmo valor: multiplicar ou dividir numerador e denominador pelo mesmo número não nulo.',
            'Soma/subtração com denominadores iguais: mantém o denominador e opera os numeradores.',
            'Multiplicação: numerador vezes numerador, denominador vezes denominador.',
            'Divisão: mantém a primeira fração e multiplica pelo inverso da segunda.'
          ],
          dailyExamples: [
            'Ajustar receitas culinárias usando $\\frac{1}{2}$ ou $\\frac{3}{4}$ de xícara.',
            'Interpretar indicadores de preenchimento como $\\frac{3}{5}$ do tanque de combustível.'
          ]
        },
        formulas: [
          {
            name: 'Soma e subtração geral',
            latex: '\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}',
            description: 'Forma direta para operar frações com denominadores distintos.',
            variables: [
              { symbol: 'a, c', meaning: 'Numeradores' },
              { symbol: 'b, d', meaning: 'Denominadores não nulos' }
            ]
          },
          {
            name: 'Multiplicação e divisão',
            latex: '\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd} \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}',
            description: 'Regras práticas para produto e quociente de frações.',
            variables: [
              { symbol: 'b, c, d', meaning: 'Termos não nulos na divisão' }
            ]
          }
        ],
        examples: [
          {
            title: 'Soma com MMC',
            difficulty: 'easy',
            problem: 'Calcule $\\frac{2}{3} + \\frac{1}{4}$.',
            steps: [
              { label: 'Encontrar o MMC', explanation: 'O menor múltiplo comum entre $3$ e $4$ é $12$.', math: '\\text{MMC}(3, 4) = 12' },
              { label: 'Converter e somar', explanation: 'Converta ambas as frações para denominador $12$.', math: '\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}' }
            ],
            answer: '$\\frac{11}{12}$'
          }
        ]
      },
      {
        id: 'mat-decimais',
        moduleId: 'mat-basica',
        title: 'Números decimais',
        shortDesc: 'Valor posicional, operações com vírgula e conversão entre decimal e fração.',
        learn: {
          summary: 'Os números decimais ampliam o sistema decimal para valores menores que a unidade: décimos, centésimos e milésimos. Eles são a linguagem padrão de medidas, moedas e calculadoras.',
          keyPoints: [
            'Na adição e subtração, alinhe sempre vírgula embaixo de vírgula.',
            'Na multiplicação, multiplique como inteiros e some a quantidade de casas decimais dos fatores.',
            'Na divisão, iguale as casas decimais e elimine as vírgulas antes de dividir.',
            'Dízimas periódicas simples como $0{,}333\\ldots$ equivalem à fração $\\frac{3}{9} = \\frac{1}{3}$.'
          ],
          dailyExamples: [
            'Comparar preços no supermercado por quilograma ou litro.',
            'Ler notas escolares e medições de altura em metros.'
          ]
        },
        formulas: [
          {
            name: 'Conversão decimal exato em fração',
            latex: '0{,}ab = \\frac{ab}{100}',
            description: 'Divide-se o número sem vírgula por uma potência de 10 com tantos zeros quanto as casas decimais.',
            variables: [
              { symbol: 'ab', meaning: 'Algarismos após a vírgula' }
            ]
          }
        ],
        examples: [
          {
            title: 'Produto de decimais',
            difficulty: 'easy',
            problem: 'Calcule $1{,}2 \\cdot 0{,}35$.',
            steps: [
              { label: 'Multiplicar como inteiros', explanation: 'Ignore as vírgulas temporariamente.', math: '12 \\cdot 35 = 420' },
              { label: 'Posicionar a vírgula', explanation: 'São $1 + 2 = 3$ casas decimais no total.', math: '0{,}420 = 0{,}42' }
            ],
            answer: '$0{,}42$'
          }
        ]
      },
      {
        id: 'mat-porcentagem',
        moduleId: 'mat-basica',
        title: 'Porcentagem',
        shortDesc: 'Taxas percentuais, aumentos, descontos e variações sucessivas.',
        learn: {
          summary: 'Porcentagem significa "por cento", isto é, uma fração de denominador $100$. Em provas, usar fatores multiplicativos agiliza enormemente o cálculo de descontos e aumentos sucessivos.',
          keyPoints: [
            '$p\\% = \\frac{p}{100}$: por exemplo, $15\\% = 0{,}15$.',
            'Aumentar $p\\%$ equivale a multiplicar por $(1 + i)$, onde $i = \\frac{p}{100}$.',
            'Descontar $p\\%$ equivale a multiplicar por $(1 - i)$.',
            'Aumentos ou descontos sucessivos nunca se somam diretamente: multiplicam-se os fatores!'
          ],
          dailyExamples: [
            'Descontos de liquidação em lojas e pagamentos à vista.',
            'Reajustes de aluguel, salário e inflação acumulada.'
          ],
          tip: 'Aumentar $20\\%$ e depois descontar $20\\%$ resulta em $1{,}2 \\cdot 0{,}8 = 0{,}96$, isto é, queda líquida de $4\\%$.'
        },
        formulas: [
          {
            name: 'Fator de aumento e desconto',
            latex: 'V_f = V_i \\cdot (1 + i) \\qquad V_f = V_i \\cdot (1 - i)',
            description: 'Calcula o valor final diretamente a partir da taxa decimal $i = \\frac{p}{100}$.',
            variables: [
              { symbol: 'V_i', meaning: 'Valor inicial' },
              { symbol: 'V_f', meaning: 'Valor final' },
              { symbol: 'i', meaning: 'Taxa em forma decimal' }
            ]
          }
        ],
        examples: [
          {
            title: 'Descontos sucessivos',
            difficulty: 'medium',
            problem: 'Um produto de R$ 200,00 recebe desconto de $10\\%$ e, sobre o novo preço, mais $20\\%$. Qual o preço final?',
            steps: [
              { label: 'Aplicar fatores', explanation: 'Multiplicamos o valor inicial pelos fatores de redução.', math: '200 \\cdot 0{,}90 \\cdot 0{,}80 = 200 \\cdot 0{,}72 = 144' },
              { label: 'Interpretar', explanation: 'O desconto total efetivo foi de $28\\%$, não $30\\%$.' }
            ],
            answer: 'R$ 144,00'
          }
        ]
      },
      {
        id: 'mat-regra-de-tres',
        moduleId: 'mat-basica',
        title: 'Regra de três simples e composta',
        shortDesc: 'Grandezas diretamente e inversamente proporcionais aplicadas a problemas reais.',
        learn: {
          summary: 'A regra de três resolve problemas envolvendo grandezas proporcionais. Antes de multiplicar cruzado, sempre analise se as grandezas são diretamente proporcionais (crescem juntas) ou inversamente proporcionais (uma cresce enquanto a outra diminui).',
          keyPoints: [
            'Diretamente proporcionais: multiplica-se cruzado (ex.: quantidade de tijolos e área construída).',
            'Inversamente proporcionais: inverte-se uma das razões antes de resolver (ex.: velocidade e tempo de viagem).',
            'Na regra de três composta, compare cada grandeza com a coluna que contém a incógnita $x$.'
          ],
          dailyExamples: [
            'Estimar tempo de viagem variando a velocidade média.',
            'Calcular consumo de tinta proporcional à área de parede.'
          ]
        },
        formulas: [
          {
            name: 'Proporção direta',
            latex: '\\frac{a}{b} = \\frac{c}{x} \\Rightarrow x = \\frac{b \\cdot c}{a}',
            description: 'Válida quando dobrar uma grandeza também dobra a outra.',
            variables: [
              { symbol: 'a, b', meaning: 'Valores conhecidos da primeira grandeza' },
              { symbol: 'c, x', meaning: 'Valores correspondentes da segunda grandeza' }
            ]
          },
          {
            name: 'Proporção inversa',
            latex: 'a \\cdot c = b \\cdot x \\Rightarrow x = \\frac{a \\cdot c}{b}',
            description: 'O produto entre as duas grandezas permanece constante.',
            variables: [
              { symbol: 'a, b', meaning: 'Primeira grandeza' },
              { symbol: 'c, x', meaning: 'Segunda grandeza' }
            ]
          }
        ],
        examples: [
          {
            title: 'Regra de três composta',
            difficulty: 'medium',
            problem: '4 máquinas produzem 200 peças em 5 horas. Quantas peças 6 máquinas produzem em 4 horas?',
            steps: [
              { label: 'Analisar proporcionalidade', explanation: 'Mais máquinas $\\rightarrow$ mais peças (direta). Mais horas $\\rightarrow$ mais peças (direta).' },
              { label: 'Montar a proporção', math: '\\frac{200}{x} = \\frac{4}{6} \\cdot \\frac{5}{4} = \\frac{5}{6}' },
              { label: 'Resolver', math: '5x = 1200 \\Rightarrow x = 240' }
            ],
            answer: '$240$ peças'
          }
        ]
      },
      {
        id: 'mat-potenciacao-radiciacao',
        moduleId: 'mat-basica',
        title: 'Potenciação e radiciação',
        shortDesc: 'Propriedades das potências, notação científica e simplificação de raízes.',
        learn: {
          summary: 'A potenciação resume multiplicações de fatores iguais ($a^n$) e a radiciação é sua operação inversa. Juntas, permitem trabalhar com números astronômicos ou microscópicos usando notação científica.',
          keyPoints: [
            'Produto de mesma base: conserva a base e soma os expoentes ($a^m \\cdot a^n = a^{m+n}$).',
            'Quociente de mesma base: conserva a base e subtrai os expoentes ($a^m / a^n = a^{m-n}$).',
            'Expoente negativo inverte a base: $a^{-n} = \\frac{1}{a^n}$ ($a \\ne 0$).',
            'Expoente fracionário equivale a raiz: $a^{m/n} = \\sqrt[n]{a^m}$.'
          ],
          dailyExamples: [
            'Medir capacidade de armazenamento digital em potências de $2$ (KB, MB, GB).',
            'Expressar distâncias espaciais ou tamanho de células em notação científica.'
          ]
        },
        formulas: [
          {
            name: 'Propriedades fundamentais',
            latex: 'a^m \\cdot a^n = a^{m+n} \\qquad (a^m)^n = a^{m\\cdot n} \\qquad a^{m/n} = \\sqrt[n]{a^m}',
            description: 'Simplificam expressões algébricas e numéricas rapidamente.',
            variables: [
              { symbol: 'a', meaning: 'Base' },
              { symbol: 'm, n', meaning: 'Expoentes' }
            ]
          },
          {
            name: 'Notação científica',
            latex: 'N = m \\cdot 10^k \\quad (1 \\le |m| < 10,\\; k \\in \\mathbb{Z})',
            description: 'Escreve números muito grandes ou pequenos de forma padronizada.',
            variables: [
              { symbol: 'm', meaning: 'Mantissa entre $1$ e $10$' },
              { symbol: 'k', meaning: 'Ordem de grandeza inteira' }
            ]
          }
        ],
        examples: [
          {
            title: 'Simplificação com potências de 2',
            difficulty: 'medium',
            problem: 'Calcule $\\frac{2^8 \\cdot 4^2}{8^3}$.',
            steps: [
              { label: 'Converter à mesma base', explanation: '$4 = 2^2$ e $8 = 2^3$.', math: '\\frac{2^8 \\cdot (2^2)^2}{(2^3)^3} = \\frac{2^8 \\cdot 2^4}{2^9}' },
              { label: 'Aplicar propriedades', math: '\\frac{2^{12}}{2^9} = 2^3 = 8' }
            ],
            answer: '$8$'
          }
        ]
      },
      {
        id: 'mat-expressoes-numericas',
        moduleId: 'mat-basica',
        title: 'Expressões numéricas',
        shortDesc: 'Ordem correta de precedência dos sinais e operações (PEMDAS).',
        learn: {
          summary: 'Resolver uma expressão numérica sem ambiguidades exige respeitar rigorosamente a hierarquia tanto dos símbolos de associação quanto das operações matemáticas.',
          keyPoints: [
            'Ordem de símbolos: 1º parênteses `( )`, 2º colchetes `[ ]`, 3º chaves `{ }`.',
            'Ordem de operações: 1º potências e raízes, 2º multiplicação e divisão (esquerda para direita), 3º adição e subtração.',
            'Atenção à diferença entre $-3^2 = -9$ e $(-3)^2 = 9$.'
          ],
          dailyExamples: [
            'Digitar fórmulas corretamente em planilhas como Excel ou calculadoras científicas.',
            'Calcular pontuações compostas em editais e vestibulares.'
          ]
        },
        formulas: [
          {
            name: 'Diferença de sinal na potência',
            latex: '-a^2 = -(a^2) \\ne (-a)^2 = a^2',
            description: 'Sem parênteses, a potência atua somente sobre a base $a$.',
            variables: [
              { symbol: 'a', meaning: 'Número real diferente de zero' }
            ]
          }
        ],
        examples: [
          {
            title: 'Ordem de precedência',
            difficulty: 'easy',
            problem: 'Calcule $3 + 4 \\cdot (2^3 - 5) \\div 2$.',
            steps: [
              { label: 'Parênteses e potência', math: '2^3 - 5 = 8 - 5 = 3' },
              { label: 'Multiplicação e divisão', explanation: 'Da esquerda para a direita.', math: '4 \\cdot 3 \\div 2 = 12 \\div 2 = 6' },
              { label: 'Adição', math: '3 + 6 = 9' }
            ],
            answer: '$9$'
          }
        ]
      }
    ]
  },
  {
    id: 'mat-algebra',
    subject: 'Matemática',
    title: 'Álgebra',
    description: 'Linguagem das variáveis, equações, sistemas, produtos notáveis e funções.',
    icon: 'BrainCircuit',
    accentClass: 'bg-indigo-600',
    topics: [
      {
        id: 'mat-expressoes-algebricas',
        moduleId: 'mat-algebra',
        title: 'Expressões algébricas',
        shortDesc: 'Monômios, polinômios, termos semelhantes e valor numérico.',
        learn: {
          summary: 'Expressões algébricas combinam números e letras (variáveis) para representar relações gerais. Só podemos somar ou subtrair termos semelhantes, ou seja, que possuem exatamente a mesma parte literal.',
          keyPoints: [
            'Termos semelhantes: $3x^2y$ e $-5x^2y$ podem ser somados ($-2x^2y$).',
            'O grau de um polinômio é o maior expoente da variável (em uma variável).',
            'Valor numérico é obtido substituindo as variáveis por números dados.'
          ],
          dailyExamples: [
            'Representar o custo de um frete como taxa fixa mais valor por km: $C(d) = 15 + 2{,}5d$.',
            'Escrever fórmulas gerais de área e perímetro.'
          ]
        },
        formulas: [
          {
            name: 'Redução de termos semelhantes',
            latex: 'ax^n + bx^n = (a + b)x^n',
            description: 'Agrupa coeficientes de mesma parte literal.',
            variables: [
              { symbol: 'a, b', meaning: 'Coeficientes numéricos' },
              { symbol: 'x^n', meaning: 'Parte literal comum' }
            ]
          }
        ],
        examples: [
          {
            title: 'Valor numérico',
            difficulty: 'easy',
            problem: 'Calcule o valor de $2x^2 - 3x + 5$ para $x = -2$.',
            steps: [
              { label: 'Substituir', math: '2(-2)^2 - 3(-2) + 5' },
              { label: 'Operar', math: '2(4) + 6 + 5 = 8 + 11 = 19' }
            ],
            answer: '$19$'
          }
        ]
      },
      {
        id: 'mat-equacao-1-grau',
        moduleId: 'mat-algebra',
        title: 'Equações do primeiro grau',
        shortDesc: 'Isolamento da incógnita e modelagem de problemas lineares.',
        learn: {
          summary: 'Uma equação do 1º grau tem a forma $ax + b = 0$ ($a \\ne 0$). Resolver significa encontrar o valor de $x$ que torna a igualdade verdadeira, aplicando sempre a mesma operação aos dois lados da balança.',
          keyPoints: [
            'Somar/subtrair o mesmo termo em ambos os lados mantém a igualdade.',
            'Ao multiplicar toda a equação por $-1$, trocam-se todos os sinais.',
            'Em equações com frações, tire o MMC dos denominadores para simplificar.'
          ],
          dailyExamples: [
            'Descobrir quantas horas extras foram feitas a partir do salário recebido.',
            'Determinar o ponto de equilíbrio entre custo e receita de um negócio.'
          ]
        },
        formulas: [
          {
            name: 'Forma geral e raiz',
            latex: 'ax + b = 0 \\Rightarrow x = -\\frac{b}{a}',
            description: 'Solução única para todo $a \\ne 0$.',
            variables: [
              { symbol: 'a', meaning: 'Coeficiente de $x$ ($a \\ne 0$)' },
              { symbol: 'b', meaning: 'Termo independente' }
            ]
          }
        ],
        examples: [
          {
            title: 'Resolvendo equação linear',
            difficulty: 'easy',
            problem: 'Resolva $3(x - 2) = x + 10$.',
            steps: [
              { label: 'Distribuir', math: '3x - 6 = x + 10' },
              { label: 'Isolar $x$', math: '3x - x = 10 + 6 \\Rightarrow 2x = 16 \\Rightarrow x = 8' }
            ],
            answer: '$x = 8$'
          }
        ]
      },
      {
        id: 'mat-equacao-2-grau',
        moduleId: 'mat-algebra',
        title: 'Equações do segundo grau',
        shortDesc: 'Discriminante, fórmula de Bhaskara e relações de soma e produto.',
        learn: {
          summary: 'Equações do 2º grau têm a forma $ax^2 + bx + c = 0$ ($a \\ne 0$) e podem ter até duas raízes reais. O sinal do discriminante $\\Delta$ indica imediatamente quantas raízes reais existem.',
          keyPoints: [
            'Se $\\Delta > 0$: duas raízes reais e distintas.',
            'Se $\\Delta = 0$: uma raiz real dupla ($x_1 = x_2$).',
            'Se $\\Delta < 0$: nenhuma raiz real.',
            'Soma e Produto permitem resolver mentalmente quando as raízes são inteiras.'
          ],
          dailyExamples: [
            'Calcular o alcance de um lançamento oblíquo ou altura máxima de uma bola.',
            'Encontrar dimensões de terrenos retangulares com área fixa.'
          ]
        },
        formulas: [
          {
            name: 'Fórmula de Bhaskara',
            latex: '\\Delta = b^2 - 4ac \\qquad x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
            description: 'Encontra as raízes de qualquer equação quadrática.',
            variables: [
              { symbol: 'a, b, c', meaning: 'Coeficientes da equação ($a \\ne 0$)' },
              { symbol: '\\Delta', meaning: 'Discriminante' }
            ]
          },
          {
            name: 'Soma e Produto (Girard)',
            latex: 'x_1 + x_2 = -\\frac{b}{a} \\qquad x_1 \\cdot x_2 = \\frac{c}{a}',
            description: 'Atalho poderoso para encontrar ou conferir raízes.',
            variables: [
              { symbol: 'x_1, x_2', meaning: 'Raízes da equação' }
            ]
          }
        ],
        examples: [
          {
            title: 'Aplicando Bhaskara',
            difficulty: 'medium',
            problem: 'Encontre as raízes de $x^2 - 5x + 6 = 0$.',
            steps: [
              { label: 'Calcular $\\Delta$', math: '\\Delta = (-5)^2 - 4(1)(6) = 25 - 24 = 1' },
              { label: 'Aplicar Bhaskara', math: 'x = \\frac{5 \\pm \\sqrt{1}}{2} \\Rightarrow x_1 = 3,\\; x_2 = 2' }
            ],
            answer: '$S = \\{2, 3\\}$'
          }
        ],
        diagramType: 'quadratic-function'
      },
      {
        id: 'mat-sistemas',
        moduleId: 'mat-algebra',
        title: 'Sistemas de equações',
        shortDesc: 'Métodos da substituição e da adição para resolver sistemas $2 \\times 2$.',
        learn: {
          summary: 'Um sistema de equações busca valores simultâneos para duas ou mais incógnitas. Geometricamente, a solução de um sistema linear $2 \\times 2$ corresponde ao ponto de cruzamento entre duas retas no plano cartesiano.',
          keyPoints: [
            'Método da substituição: isole uma incógnita em uma equação e substitua na outra.',
            'Método da adição: ajuste coeficientes para somar as equações e eliminar uma incógnita.',
            'Classificação: SPD (solução única), SPI (infinitas soluções) ou SI (nenhuma solução).'
          ],
          dailyExamples: [
            'Descobrir o preço de dois produtos a partir de dois cupons fiscais diferentes.',
            'Calcular quantidade de ingressos inteiros e meias-entradas vendidos em um evento.'
          ]
        },
        formulas: [
          {
            name: 'Sistema linear 2×2',
            latex: '\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}',
            description: 'Possui solução única quando $\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}$.',
            variables: [
              { symbol: 'x, y', meaning: 'Incógnitas' },
              { symbol: 'a, b, c', meaning: 'Coeficientes e termos independentes' }
            ]
          }
        ],
        examples: [
          {
            title: 'Método da adição',
            difficulty: 'easy',
            problem: 'Resolva o sistema $x + y = 10$ e $x - y = 4$.',
            steps: [
              { label: 'Somar equações', explanation: '$y$ e $-y$ se cancelam.', math: '2x = 14 \\Rightarrow x = 7' },
              { label: 'Encontrar $y$', math: '7 + y = 10 \\Rightarrow y = 3' }
            ],
            answer: '$(7, 3)$'
          }
        ]
      },
      {
        id: 'mat-produtos-notaveis',
        moduleId: 'mat-algebra',
        title: 'Produtos notáveis',
        shortDesc: 'Quadrado da soma, da diferença e produto da soma pela diferença.',
        learn: {
          summary: 'Produtos notáveis são multiplicações algébricas que aparecem com tanta frequência que vale memorizar o padrão para expandir ou simplificar expressões sem precisar fazer a distributiva completa toda vez.',
          keyPoints: [
            '$(a + b)^2 = a^2 + 2ab + b^2$ (atenção: nunca esqueça o termo central $2ab$!).',
            '$(a - b)^2 = a^2 - 2ab + b^2$.',
            '$(a + b)(a - b) = a^2 - b^2$.',
            'Esses padrões também ajudam no cálculo mental de quadrados de números grandes.'
          ],
          dailyExamples: [
            'Calcular $99^2 = (100 - 1)^2 = 10000 - 200 + 1 = 9801$ rapidamente.',
            'Determinar áreas de ampliações quadradas.'
          ]
        },
        formulas: [
          {
            name: 'Principais produtos notáveis',
            latex: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2 \\qquad (a + b)(a - b) = a^2 - b^2',
            description: 'Identidades algébricas fundamentais.',
            variables: [
              { symbol: 'a, b', meaning: 'Termos algébricos ou numéricos' }
            ]
          }
        ],
        examples: [
          {
            title: 'Cálculo rápido com diferença de quadrados',
            difficulty: 'easy',
            problem: 'Calcule $52 \\cdot 48$.',
            steps: [
              { label: 'Reescrever', math: '(50 + 2)(50 - 2)' },
              { label: 'Aplicar identidade', math: '50^2 - 2^2 = 2500 - 4 = 2496' }
            ],
            answer: '$2496$'
          }
        ]
      },
      {
        id: 'mat-fatoracao',
        moduleId: 'mat-algebra',
        title: 'Fatoração',
        shortDesc: 'Fator comum, agrupamento, diferença de quadrados e trinômio quadrado perfeito.',
        learn: {
          summary: 'Fatorar é transformar uma soma ou subtração em um produto equivalente. É a ferramenta principal para simplificar frações algébricas e resolver equações sem depender apenas de fórmulas.',
          keyPoints: [
            'Fator comum em evidência: $ab + ac = a(b + c)$.',
            'Agrupamento: junte termos em pares com fatores em comum.',
            'Diferença de quadrados: $a^2 - b^2 = (a + b)(a - b)$.',
            'Trinômio quadrado perfeito: $a^2 \\pm 2ab + b^2 = (a \\pm b)^2$.'
          ],
          dailyExamples: [
            'Simplificar expressões de taxas ou volumes na engenharia.',
            'Encontrar raízes rápidas de equações polinomiais.'
          ]
        },
        formulas: [
          {
            name: 'Fator comum e diferença de quadrados',
            latex: 'ax + ay = a(x + y) \\qquad x^2 - y^2 = (x + y)(x - y)',
            description: 'Técnicas mais cobradas para simplificação algébrica.',
            variables: [
              { symbol: 'a, x, y', meaning: 'Expressões numéricas ou algébricas' }
            ]
          }
        ],
        examples: [
          {
            title: 'Simplificação de fração algébrica',
            difficulty: 'medium',
            problem: 'Simplifique $\\frac{x^2 - 9}{x - 3}$ para $x \\ne 3$.',
            steps: [
              { label: 'Fatorar numerador', math: 'x^2 - 9 = (x + 3)(x - 3)' },
              { label: 'Cancelar fator comum', math: '\\frac{(x + 3)(x - 3)}{x - 3} = x + 3' }
            ],
            answer: '$x + 3$'
          }
        ]
      },
      {
        id: 'mat-inequacoes',
        moduleId: 'mat-algebra',
        title: 'Inequações',
        shortDesc: 'Desigualdades do 1º e 2º graus, inversão de sinal e conjuntos-solução.',
        learn: {
          summary: 'Inequações expressam intervalos de valores usando $<, >, \\le, \\ge$. A regra de ouro é: ao multiplicar ou dividir ambos os lados por um número negativo, o sentido da desigualdade deve ser invertido.',
          keyPoints: [
            'Multiplicar ou dividir por negativo inverte o sinal ($<$ vira $>$).',
            'Represente o resultado em intervalo: bola aberta para $<, >$ e fechada para $\\le, \\ge$.',
            'Na inequação do 2º grau, estude o sinal da parábola com base nas raízes e em $a$.'
          ],
          dailyExamples: [
            'Verificar a partir de quantas vendas um plano comercial se torna mais vantajoso.',
            'Respeitar limites de peso máximo permitido em elevadores.'
          ]
        },
        formulas: [
          {
            name: 'Regra da multiplicação por negativo',
            latex: '-a x > b \\Rightarrow x < -\\frac{b}{a} \\quad (a > 0)',
            description: 'Ao dividir por número negativo, inverte-se a desigualdade.',
            variables: [
              { symbol: 'x', meaning: 'Variável real' },
              { symbol: 'a, b', meaning: 'Constantes reais' }
            ]
          }
        ],
        examples: [
          {
            title: 'Inversão de sinal',
            difficulty: 'easy',
            problem: 'Resolva $-2x + 6 \\ge 0$.',
            steps: [
              { label: 'Isolar termo com $x$', math: '-2x \\ge -6' },
              { label: 'Dividir por $-2$', explanation: 'Como $-2 < 0$, invertemos $\\ge$ para $\\le$.', math: 'x \\le 3' }
            ],
            answer: '$x \\le 3$'
          }
        ]
      },
      {
        id: 'mat-funcoes',
        moduleId: 'mat-algebra',
        title: 'Funções matemáticas',
        shortDesc: 'Domínio, imagem, função afim, quadrática, vértice e interpretação gráfica.',
        learn: {
          summary: 'Uma função $f: A \\to B$ associa cada elemento do domínio $A$ a um único elemento do contradomínio $B$. As funções afim ($y = ax + b$) e quadrática ($y = ax^2 + bx + c$) modelam a maioria dos fenômenos do Ensino Médio.',
          keyPoints: [
            'Função afim: $a$ é a taxa de variação (inclinação) e $b$ é o valor onde a reta corta o eixo $y$.',
            'Função quadrática: $a > 0$ gera concavidade para cima (ponto mínimo); $a < 0$, para baixo (ponto máximo).',
            'O vértice da parábola dá o máximo ou mínimo da função em problemas de otimização.'
          ],
          dailyExamples: [
            'Maximizar o lucro de uma fábrica ajustando o preço de venda.',
            'Modelar planos de assinatura com mensalidade fixa mais consumo.'
          ]
        },
        formulas: [
          {
            name: 'Vértice da função quadrática',
            latex: 'x_v = -\\frac{b}{2a} \\qquad y_v = -\\frac{\\Delta}{4a}',
            description: 'Coordenadas do ponto máximo ou mínimo da parábola.',
            variables: [
              { symbol: 'x_v', meaning: 'Abscissa do vértice' },
              { symbol: 'y_v', meaning: 'Valor máximo ou mínimo' }
            ]
          },
          {
            name: 'Coeficiente angular (função afim)',
            latex: 'a = \\frac{y_2 - y_1}{x_2 - x_1}',
            description: 'Mede a inclinação da reta entre dois pontos.',
            variables: [
              { symbol: '(x_1, y_1), (x_2, y_2)', meaning: 'Dois pontos distintos da reta' }
            ]
          }
        ],
        examples: [
          {
            title: 'Altura máxima de uma bola',
            difficulty: 'medium',
            problem: 'A altura de uma bola é dada por $h(t) = -5t^2 + 20t$. Qual a altura máxima atingida?',
            steps: [
              { label: 'Tempo do vértice', math: 't_v = -\\frac{20}{2(-5)} = 2\\text{ s}' },
              { label: 'Altura máxima', math: 'h(2) = -5(4) + 20(2) = -20 + 40 = 20\\text{ m}' }
            ],
            answer: '$20\\text{ m}$'
          }
        ],
        diagramType: 'quadratic-function'
      }
    ]
  },
  {
    id: 'mat-geometria',
    subject: 'Matemática',
    title: 'Geometria',
    description: 'Formas planas e espaciais, áreas, volumes, Pitágoras e trigonometria no triângulo.',
    icon: 'Target',
    accentClass: 'bg-emerald-600',
    topics: [
      {
        id: 'mat-geo-plana',
        moduleId: 'mat-geometria',
        title: 'Geometria plana',
        shortDesc: 'Ângulos, retas paralelas cortadas por transversal e soma dos ângulos de polígonos.',
        learn: {
          summary: 'A geometria plana estuda figuras bidimensionais no plano. Conhecer relações entre ângulos (complementares, suplementares, opostos pelo vértice e alternos internos) destrava grande parte das questões.',
          keyPoints: [
            'Ângulos complementares somam $90^\\circ$; suplementares somam $180^\\circ$.',
            'A soma dos ângulos internos de um polígono de $n$ lados é $S_i = (n - 2) \\cdot 180^\\circ$.',
            'A soma dos ângulos externos de qualquer polígono convexo é sempre $360^\\circ$.'
          ],
          dailyExamples: [
            'Conferir esquadros e inclinações em projetos de carpintaria e telhados.',
            'Analisar trajetórias de reflexão em mesas de bilhar.'
          ]
        },
        formulas: [
          {
            name: 'Soma dos ângulos internos',
            latex: 'S_i = (n - 2) \\cdot 180^\\circ',
            description: 'Para polígonos convexos de $n$ lados.',
            variables: [
              { symbol: 'n', meaning: 'Número de lados do polígono' }
            ]
          },
          {
            name: 'Número de diagonais',
            latex: 'd = \\frac{n(n - 3)}{2}',
            description: 'Quantidade total de diagonais de um polígono convexo.',
            variables: [
              { symbol: 'n', meaning: 'Número de lados' }
            ]
          }
        ],
        examples: [
          {
            title: 'Ângulo interno do hexágono regular',
            difficulty: 'easy',
            problem: 'Quanto mede cada ângulo interno de um hexágono regular ($n = 6$)?',
            steps: [
              { label: 'Soma total', math: 'S_i = (6 - 2) \\cdot 180^\\circ = 720^\\circ' },
              { label: 'Dividir por 6', math: 'a_i = \\frac{720^\\circ}{6} = 120^\\circ' }
            ],
            answer: '$120^\\circ$'
          }
        ]
      },
      {
        id: 'mat-geo-espacial',
        moduleId: 'mat-geometria',
        title: 'Geometria espacial',
        shortDesc: 'Poliedros, relação de Euler, prismas, pirâmides e corpos redondos.',
        learn: {
          summary: 'A geometria espacial estuda sólidos em três dimensões: poliedros (faces planas, como cubos e pirâmides) e corpos redondos (cilindro, cone e esfera).',
          keyPoints: [
            'Relação de Euler para poliedros convexos: $V - A + F = 2$.',
            'Prismas têm duas bases paralelas e congruentes; pirâmides têm uma base e um vértice superior.',
            'Área total é sempre a soma das áreas de todas as faces/superfícies do sólido planificado.'
          ],
          dailyExamples: [
            'Projetar embalagens para gastar menos papelão com o mesmo volume.',
            'Identificar a capacidade de caixas d’água e reservatórios.'
          ]
        },
        formulas: [
          {
            name: 'Relação de Euler',
            latex: 'V - A + F = 2',
            description: 'Conecta vértices, arestas e faces em poliedros convexos.',
            variables: [
              { symbol: 'V', meaning: 'Número de vértices' },
              { symbol: 'A', meaning: 'Número de arestas' },
              { symbol: 'F', meaning: 'Número de faces' }
            ]
          }
        ],
        examples: [
          {
            title: 'Encontrando vértices',
            difficulty: 'easy',
            problem: 'Um poliedro convexo possui $6$ faces e $12$ arestas. Quantos vértices ele tem?',
            steps: [
              { label: 'Aplicar Euler', math: 'V - 12 + 6 = 2 \\Rightarrow V - 6 = 2 \\Rightarrow V = 8' }
            ],
            answer: '$8$ vértices (como um cubo ou paralelepípedo)'
          }
        ],
        diagramType: 'spatial-volumes'
      },
      {
        id: 'mat-area-perimetro',
        moduleId: 'mat-geometria',
        title: 'Área e perímetro',
        shortDesc: 'Diferença entre contorno e superfície nas principais figuras planas.',
        learn: {
          summary: 'Perímetro é a soma das medidas do contorno de uma figura (em m, cm). Área é a medida da superfície interna (em $\\text{m}^2$, $\\text{cm}^2$). Lembre-se de sempre padronizar as unidades antes de calcular!',
          keyPoints: [
            'Retângulo: $A = b \\cdot h$ e $P = 2(b + h)$.',
            'Quadrado: $A = L^2$ e $P = 4L$.',
            'Trapézio: $A = \\frac{(B + b) \\cdot h}{2}$.',
            'Na conversão de áreas: $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$ (o fator também fica ao quadrado).'
          ],
          dailyExamples: [
            'Comprar rodapé ou cerca usando perímetro.',
            'Calcular quantidade de piso cerâmico ou tinta usando área.'
          ]
        },
        formulas: [
          {
            name: 'Retângulo e trapézio',
            latex: 'A_{\\text{ret}} = b \\cdot h \\qquad A_{\\text{trap}} = \\frac{(B + b) \\cdot h}{2}',
            description: 'Áreas das figuras retangulares e trapezoidais.',
            variables: [
              { symbol: 'b, B', meaning: 'Base menor e base maior', unit: 'm' },
              { symbol: 'h', meaning: 'Altura perpendicular', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Área de um trapézio',
            difficulty: 'easy',
            problem: 'Um terreno em formato de trapézio tem bases de $12\\text{ m}$ e $8\\text{ m}$, e altura de $5\\text{ m}$. Qual sua área?',
            steps: [
              { label: 'Aplicar a fórmula', math: 'A = \\frac{(12 + 8) \\cdot 5}{2} = \\frac{20 \\cdot 5}{2} = 50\\text{ m}^2' }
            ],
            answer: '$50\\text{ m}^2$'
          }
        ]
      },
      {
        id: 'mat-triangulos',
        moduleId: 'mat-geometria',
        title: 'Triângulos',
        shortDesc: 'Classificação, condição de existência, semelhança e áreas de triângulos.',
        learn: {
          summary: 'O triângulo é o polígono rígido fundamental da geometria: qualquer polígono pode ser dividido em triângulos. A soma de seus ângulos internos é sempre $180^\\circ$.',
          keyPoints: [
            'Condição de existência: cada lado deve ser menor que a soma dos outros dois.',
            'Classificação por lados: equilátero (3 iguais), isósceles (2 iguais), escaleno (3 distintos).',
            'Semelhança: ângulos iguais implicam lados correspondentes proporcionais.'
          ],
          dailyExamples: [
            'Treliças metálicas em pontes e telhados usam triângulos pela rigidez estrutural.',
            'Medir a altura de prédios pela proporção de sombras.'
          ]
        },
        formulas: [
          {
            name: 'Área geral e triângulo equilátero',
            latex: 'A = \\frac{b \\cdot h}{2} \\qquad A_{\\text{eq}} = \\frac{L^2\\sqrt{3}}{4}',
            description: 'Use a segunda fórmula quando os três lados forem iguais a $L$.',
            variables: [
              { symbol: 'b, h', meaning: 'Base e altura', unit: 'm' },
              { symbol: 'L', meaning: 'Lado do triângulo equilátero', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Altura de um prédio pela sombra',
            difficulty: 'medium',
            problem: 'Uma vara vertical de $2\\text{ m}$ projeta sombra de $1\\text{ m}$. No mesmo instante, um prédio projeta sombra de $15\\text{ m}$. Qual a altura do prédio?',
            steps: [
              { label: 'Semelhança de triângulos', math: '\\frac{H}{15} = \\frac{2}{1} \\Rightarrow H = 30\\text{ m}' }
            ],
            answer: '$30\\text{ m}$'
          }
        ]
      },
      {
        id: 'mat-quadrilateros',
        moduleId: 'mat-geometria',
        title: 'Quadriláteros',
        shortDesc: 'Propriedades e áreas de quadrados, retângulos, losangos, paralelogramos e trapézios.',
        learn: {
          summary: 'Quadriláteros têm quatro lados e soma dos ângulos internos igual a $360^\\circ$. Os paralelogramos têm lados opostos paralelos e congruentes.',
          keyPoints: [
            'Todo quadrado é simultaneamente retângulo e losango.',
            'No losango, as diagonais são perpendiculares e se cruzam no ponto médio.',
            'No retângulo, as diagonais têm o mesmo comprimento ($d = \\sqrt{b^2 + h^2}$).'
          ],
          dailyExamples: [
            'Cálculo da diagonal de telas de TV e monitores (medidas em polegadas).',
            'Recorte de lajotas e placas decorativas em losango.'
          ]
        },
        formulas: [
          {
            name: 'Área do losango e paralelogramo',
            latex: 'A_{\\text{los}} = \\frac{D \\cdot d}{2} \\qquad A_{\\text{par}} = b \\cdot h',
            description: 'No losango, usa-se o semiproduto das diagonais.',
            variables: [
              { symbol: 'D, d', meaning: 'Diagonal maior e menor', unit: 'm' },
              { symbol: 'b, h', meaning: 'Base e altura', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Área de um losango',
            difficulty: 'easy',
            problem: 'Um losango tem diagonais medindo $10\\text{ cm}$ e $6\\text{ cm}$. Qual sua área?',
            steps: [
              { label: 'Aplicar fórmula', math: 'A = \\frac{10 \\cdot 6}{2} = 30\\text{ cm}^2' }
            ],
            answer: '$30\\text{ cm}^2$'
          }
        ]
      },
      {
        id: 'mat-circunferencia-circulo',
        moduleId: 'mat-geometria',
        title: 'Circunferência e círculo',
        shortDesc: 'Comprimento, área do círculo, setores circulares e coroa circular.',
        learn: {
          summary: 'A circunferência é apenas a linha do contorno, enquanto o círculo inclui toda a região interna. Ambos são governados pela constante irracional $\\pi \\approx 3{,}14$.',
          keyPoints: [
            'Diâmetro $d = 2r$ (o dobro do raio).',
            'Em uma volta completa, uma roda percorre distância igual ao comprimento $C = 2\\pi r$.',
            'Área do setor circular: fração proporcional ao ângulo central $\\theta$ (em graus).'
          ],
          dailyExamples: [
            'Comparar custo-benefício entre uma pizza de $30\\text{ cm}$ e duas de $20\\text{ cm}$.',
            'Estimar quantas voltas um pneu dá em $1\\text{ km}$.'
          ]
        },
        formulas: [
          {
            name: 'Comprimento e área',
            latex: 'C = 2\\pi r \\qquad A = \\pi r^2 \\qquad A_{\\text{setor}} = \\frac{\\theta}{360^\\circ}\\pi r^2',
            description: 'Medidas fundamentais de circunferência, círculo e setores.',
            variables: [
              { symbol: 'r', meaning: 'Raio', unit: 'm' },
              { symbol: '\\theta', meaning: 'Ângulo central', unit: '°' }
            ]
          }
        ],
        examples: [
          {
            title: 'Área de uma pizza',
            difficulty: 'easy',
            problem: 'Usando $\\pi \\approx 3{,}14$, qual a área de uma pizza circular de diâmetro $40\\text{ cm}$?',
            steps: [
              { label: 'Encontrar o raio', math: 'r = \\frac{40}{2} = 20\\text{ cm}' },
              { label: 'Calcular área', math: 'A = 3{,}14 \\cdot 20^2 = 3{,}14 \\cdot 400 = 1256\\text{ cm}^2' }
            ],
            answer: '$1256\\text{ cm}^2$'
          }
        ],
        diagramType: 'circle-geometry'
      },
      {
        id: 'mat-volume-solidos',
        moduleId: 'mat-geometria',
        title: 'Volume de sólidos geométricos',
        shortDesc: 'Cálculo de capacidade em cubos, prismas, cilindros, cones, pirâmides e esferas.',
        learn: {
          summary: 'Volume é a medida do espaço ocupado por um sólido. Lembre-se da conversão mais cobrada no ENEM: $1\\text{ m}^3 = 1000\\text{ L}$ e $1\\text{ dm}^3 = 1\\text{ L}$.',
          keyPoints: [
            'Sólidos com base constante (prisma e cilindro): $V = A_b \\cdot h$.',
            'Sólidos com ponta (pirâmide e cone): $V = \\frac{1}{3} A_b \\cdot h$.',
            'Esfera: $V = \\frac{4}{3} \\pi r^3$.'
          ],
          dailyExamples: [
            'Calcular quantos litros cabem em uma piscina ou reservatório cilíndrico.',
            'Determinar o volume de uma bola de futebol ou caixa d’água.'
          ]
        },
        formulas: [
          {
            name: 'Volumes principais',
            latex: 'V_{\\text{cil}} = \\pi r^2 h \\qquad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h \\qquad V_{\\text{esf}} = \\frac{4}{3}\\pi r^3',
            description: 'Cubo: $V = a^3$; Paralelepípedo: $V = a\\cdot b\\cdot c$.',
            variables: [
              { symbol: 'r', meaning: 'Raio da base ou esfera', unit: 'm' },
              { symbol: 'h', meaning: 'Altura do sólido', unit: 'm' }
            ]
          }
        ],
        examples: [
          {
            title: 'Reservatório cilíndrico',
            difficulty: 'medium',
            problem: 'Um reservatório cilíndrico tem raio $2\\text{ m}$ e altura $3\\text{ m}$. Usando $\\pi = 3$, quantos litros cabem nele?',
            steps: [
              { label: 'Volume em m³', math: 'V = 3 \\cdot 2^2 \\cdot 3 = 36\\text{ m}^3' },
              { label: 'Converter para litros', math: '36 \\cdot 1000 = 36\\,000\\text{ L}' }
            ],
            answer: '$36\\,000$ litros'
          }
        ],
        diagramType: 'spatial-volumes'
      },
      {
        id: 'mat-pitagoras',
        moduleId: 'mat-geometria',
        title: 'Teorema de Pitágoras',
        shortDesc: 'Relação entre hipotenusa e catetos em qualquer triângulo retângulo.',
        learn: {
          summary: 'Em todo triângulo retângulo (ângulo de $90^\\circ$), o quadrado da hipotenusa (lado oposto ao ângulo reto) é igual à soma dos quadrados dos catetos.',
          keyPoints: [
            'Ternos pitagóricos famosos: $(3, 4, 5)$, $(5, 12, 13)$ e seus múltiplos como $(6, 8, 10)$.',
            'Diagonal do quadrado de lado $L$: $d = L\\sqrt{2}$.',
            'Altura do triângulo equilátero de lado $L$: $h = \\frac{L\\sqrt{3}}{2}$.'
          ],
          dailyExamples: [
            'Calcular o comprimento de uma escada encostada em um muro.',
            'Determinar a distância em linha reta entre duas esquinas.'
          ]
        },
        formulas: [
          {
            name: 'Teorema de Pitágoras',
            latex: 'a^2 = b^2 + c^2',
            description: 'Válido exclusivamente para triângulos retângulos.',
            variables: [
              { symbol: 'a', meaning: 'Hipotenusa (maior lado)' },
              { symbol: 'b, c', meaning: 'Catetos' }
            ]
          }
        ],
        examples: [
          {
            title: 'Escada apoiada na parede',
            difficulty: 'easy',
            problem: 'Uma escada de $5\\text{ m}$ está com a base a $3\\text{ m}$ da parede. Qual altura ela atinge?',
            steps: [
              { label: 'Aplicar Pitágoras', math: '5^2 = 3^2 + h^2 \\Rightarrow 25 = 9 + h^2 \\Rightarrow h^2 = 16 \\Rightarrow h = 4\\text{ m}' }
            ],
            answer: '$4\\text{ m}$'
          }
        ],
        diagramType: 'pythagoras-trig'
      },
      {
        id: 'mat-trigonometria',
        moduleId: 'mat-geometria',
        title: 'Trigonometria',
        shortDesc: 'Razões seno, cosseno e tangente, ângulos notáveis e identidade fundamental.',
        learn: {
          summary: 'A trigonometria conecta ângulos a razões entre lados no triângulo retângulo. Memorizar a tabela dos ângulos notáveis ($30^\\circ$, $45^\\circ$, $60^\\circ$) é indispensável para Matemática e Física.',
          keyPoints: [
            'SOH-CAH-TOA: $\\sin = \\text{CO}/H$, $\\cos = \\text{CA}/H$, $\\tan = \\text{CO}/\\text{CA}$.',
            'Relação fundamental: $\\sin^2\\theta + \\cos^2\\theta = 1$.',
            'Ângulos notáveis: $\\sin 30^\\circ = \\frac{1}{2}$, $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.'
          ],
          dailyExamples: [
            'Decompor forças em planos inclinados na Física.',
            'Calcular a altura de uma torre observando seu topo sob um ângulo de elevação.'
          ]
        },
        formulas: [
          {
            name: 'Razões trigonométricas',
            latex: '\\sin\\theta = \\frac{\\text{CO}}{H} \\qquad \\cos\\theta = \\frac{\\text{CA}}{H} \\qquad \\tan\\theta = \\frac{\\text{CO}}{\\text{CA}}',
            description: 'CO = cateto oposto, CA = cateto adjacente, H = hipotenusa.',
            variables: [
              { symbol: '\\theta', meaning: 'Ângulo agudo de referência', unit: '° ou rad' }
            ]
          },
          {
            name: 'Identidade fundamental',
            latex: '\\sin^2\\theta + \\cos^2\\theta = 1',
            description: 'Válida para todo ângulo real $\\theta$.',
            variables: [
              { symbol: '\\theta', meaning: 'Ângulo real' }
            ]
          }
        ],
        examples: [
          {
            title: 'Rampa de acessibilidade',
            difficulty: 'medium',
            problem: 'Uma rampa de $6\\text{ m}$ de comprimento forma ângulo de $30^\\circ$ com o solo. Qual a altura vencida?',
            steps: [
              { label: 'Usar o seno', math: '\\sin 30^\\circ = \\frac{h}{6} \\Rightarrow \\frac{1}{2} = \\frac{h}{6} \\Rightarrow h = 3\\text{ m}' }
            ],
            answer: '$3\\text{ m}$'
          }
        ],
        diagramType: 'pythagoras-trig'
      }
    ]
  },
  {
    id: 'mat-avancada',
    subject: 'Matemática',
    title: 'Matemática avançada',
    description: 'Logaritmos, progressões, combinatória, probabilidade, estatística, matrizes, financeira e cálculo.',
    icon: 'Sparkles',
    accentClass: 'bg-purple-600',
    topics: [
      {
        id: 'mat-logaritmos',
        moduleId: 'mat-avancada',
        title: 'Logaritmos',
        shortDesc: 'Definição, condições de existência e propriedades operatórias.',
        learn: {
          summary: 'O logaritmo responde à pergunta: "a qual expoente devo elevar a base $a$ para obter $b$?". Assim, $\\log_a b = x \\iff a^x = b$. É essencial em escalas como pH, decibéis e Richter.',
          keyPoints: [
            'Condições de existência: $b > 0$, $a > 0$ e $a \\ne 1$.',
            'Logaritmo do produto vira soma: $\\log_a(x\\cdot y) = \\log_a x + \\log_a y$.',
            'Logaritmo da potência: $\\log_a(x^k) = k\\cdot \\log_a x$ (regra do tombo).',
            'Quando a base é omitida, subentende-se base $10$.'
          ],
          dailyExamples: [
            'Escala Richter para intensidade de terremotos.',
            'Escala de pH em Química e decibéis (dB) na acústica.'
          ]
        },
        formulas: [
          {
            name: 'Definição e mudança de base',
            latex: '\\log_a b = x \\iff a^x = b \\qquad \\log_a b = \\frac{\\log_c b}{\\log_c a}',
            description: 'Conecta logaritmo e exponencial.',
            variables: [
              { symbol: 'a', meaning: 'Base ($a > 0, a \\ne 1$)' },
              { symbol: 'b', meaning: 'Logaritmando ($b > 0$)' }
            ]
          }
        ],
        examples: [
          {
            title: 'Calculando um logaritmo',
            difficulty: 'easy',
            problem: 'Calcule $\\log_2 32 + \\log_3 9$.',
            steps: [
              { label: 'Resolver cada termo', math: '2^x = 32 \\Rightarrow x = 5 \\qquad 3^y = 9 \\Rightarrow y = 2' },
              { label: 'Somar', math: '5 + 2 = 7' }
            ],
            answer: '$7$'
          }
        ]
      },
      {
        id: 'mat-pa',
        moduleId: 'mat-avancada',
        title: 'Progressão aritmética (PA)',
        shortDesc: 'Razão constante aditiva, termo geral e soma dos $n$ primeiros termos.',
        learn: {
          summary: 'Na progressão aritmética (PA), cada termo a partir do segundo é obtido somando uma constante chamada razão $r$ ao termo anterior. O crescimento é linear.',
          keyPoints: [
            '$r > 0$: PA crescente; $r < 0$: decrescente; $r = 0$: constante.',
            'O termo central de três termos consecutivos é a média aritmética dos vizinhos.',
            'A soma de Gauss junta o primeiro e o último termo em pares de igual valor.'
          ],
          dailyExamples: [
            'Guardar R$ 50,00 a mais todo mês em uma reserva financeira.',
            'Fileiras de assentos em anfiteatros que crescem de 2 em 2 lugares.'
          ]
        },
        formulas: [
          {
            name: 'Termo geral e soma da PA',
            latex: 'a_n = a_1 + (n - 1)r \\qquad S_n = \\frac{(a_1 + a_n)n}{2}',
            description: 'Determina qualquer termo e o acumulado dos $n$ primeiros termos.',
            variables: [
              { symbol: 'a_1', meaning: 'Primeiro termo' },
              { symbol: 'r', meaning: 'Razão aditiva' },
              { symbol: 'n', meaning: 'Posição / número de termos' }
            ]
          }
        ],
        examples: [
          {
            title: 'Soma dos 100 primeiros inteiros positivos',
            difficulty: 'easy',
            problem: 'Calcule $1 + 2 + 3 + \\cdots + 100$.',
            steps: [
              { label: 'Aplicar soma da PA', math: 'S_{100} = \\frac{(1 + 100) \\cdot 100}{2} = 101 \\cdot 50 = 5050' }
            ],
            answer: '$5050$'
          }
        ]
      },
      {
        id: 'mat-pg',
        moduleId: 'mat-avancada',
        title: 'Progressão geométrica (PG)',
        shortDesc: 'Razão multiplicativa, termo geral, soma finita e soma infinita.',
        learn: {
          summary: 'Na progressão geométrica (PG), cada termo é obtido multiplicando o anterior por uma razão constante $q$. É o modelo de crescimentos exponenciais e juros compostos.',
          keyPoints: [
            'Para $a_1 > 0$: se $q > 1$ cresce; se $0 < q < 1$ decresce.',
            'Quando $|q| < 1$, a soma de infinitos termos converge para $\\frac{a_1}{1 - q}$.',
            'Juros compostos geram uma PG de razão $q = 1 + i$.'
          ],
          dailyExamples: [
            'Reprodução de bactérias que dobram de população a cada hora.',
            'Decaimento radioativo que cai pela metade a cada meia-vida.'
          ]
        },
        formulas: [
          {
            name: 'Termo geral e somas da PG',
            latex: 'a_n = a_1 \\cdot q^{n-1} \\qquad S_n = \\frac{a_1(q^n - 1)}{q - 1} \\qquad S_{\\infty} = \\frac{a_1}{1 - q}',
            description: 'A soma infinita exige $|q| < 1$.',
            variables: [
              { symbol: 'a_1', meaning: 'Primeiro termo' },
              { symbol: 'q', meaning: 'Razão multiplicativa' },
              { symbol: 'n', meaning: 'Número de termos' }
            ]
          }
        ],
        examples: [
          {
            title: 'Soma infinita convergente',
            difficulty: 'medium',
            problem: 'Calcule $1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots$.',
            steps: [
              { label: 'Identificar parâmetros', math: 'a_1 = 1,\\quad q = \\frac{1}{2}' },
              { label: 'Aplicar soma infinita', math: 'S_\\infty = \\frac{1}{1 - 1/2} = \\frac{1}{1/2} = 2' }
            ],
            answer: '$2$'
          }
        ]
      },
      {
        id: 'mat-combinatoria',
        moduleId: 'mat-avancada',
        title: 'Análise combinatória',
        shortDesc: 'Princípio multiplicativo, fatorial, permutação, arranjo e combinação.',
        learn: {
          summary: 'A análise combinatória conta possibilidades sem precisar listar uma por uma. A pergunta decisiva é sempre: "a ordem dos elementos escolhidos importa?"',
          keyPoints: [
            'Ordem importa e usam-se todos os elementos: **Permutação** ($P_n = n!$).',
            'Ordem importa e escolhe-se parte: **Arranjo** ($A_{n,p}$).',
            'Ordem NÃO importa: **Combinação** ($C_{n,p}$).'
          ],
          dailyExamples: [
            'Calcular o número de senhas possíveis de 4 dígitos.',
            'Formar comissões de alunos ou jogos da loteria.'
          ]
        },
        formulas: [
          {
            name: 'Arranjo e combinação',
            latex: 'A_{n,p} = \\frac{n!}{(n - p)!} \\qquad C_{n,p} = \\frac{n!}{p!(n - p)!}',
            description: 'Diferenciados apenas pela relevância da ordem.',
            variables: [
              { symbol: 'n', meaning: 'Total de elementos disponíveis' },
              { symbol: 'p', meaning: 'Elementos escolhidos' }
            ]
          }
        ],
        examples: [
          {
            title: 'Comissão de 3 alunos',
            difficulty: 'medium',
            problem: 'De um grupo de $6$ alunos, de quantas maneiras podemos formar uma comissão de $3$ pessoas?',
            steps: [
              { label: 'Identificar', explanation: 'Na comissão a ordem não importa: usamos combinação.', math: 'C_{6,3} = \\frac{6!}{3!\\cdot 3!} = \\frac{6 \\cdot 5 \\cdot 4}{3 \\cdot 2 \\cdot 1} = 20' }
            ],
            answer: '$20$ comissões'
          }
        ]
      },
      {
        id: 'mat-probabilidade',
        moduleId: 'mat-avancada',
        title: 'Probabilidade',
        shortDesc: 'Espaço amostral, eventos complementares, união e eventos independentes.',
        learn: {
          summary: 'A probabilidade mede a chance de um evento ocorrer em um experimento aleatório, variando sempre de $0$ ($0\\%$, impossível) a $1$ ($100\\%$, certo).',
          keyPoints: [
            'Fórmula clássica (casos equiprováveis): $P(A) = \\frac{\\text{favoráveis}}{\\text{possíveis}}$.',
            'Evento complementar: $P(\\overline{A}) = 1 - P(A)$ — ótimo para "pelo menos um".',
            'Eventos independentes ocorrendo juntos ("E"): multiplique as probabilidades.'
          ],
          dailyExamples: [
            'Previsão do tempo indicando $30\\%$ de chance de chuva.',
            'Análise de risco em seguros e sorteios.'
          ]
        },
        formulas: [
          {
            name: 'Probabilidade clássica e união',
            latex: 'P(A) = \\frac{n(A)}{n(\\Omega)} \\qquad P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
            description: 'Não se esqueça de subtrair a interseção para não contar em dobro.',
            variables: [
              { symbol: 'n(A)', meaning: 'Número de casos favoráveis' },
              { symbol: 'n(\\Omega)', meaning: 'Total de casos possíveis' }
            ]
          }
        ],
        examples: [
          {
            title: 'Lançamento de um dado',
            difficulty: 'easy',
            problem: 'Ao lançar um dado honesto de 6 faces, qual a probabilidade de sair número primo?',
            steps: [
              { label: 'Listar casos', explanation: 'Primos em $\\{1,2,3,4,5,6\\}$ são $\\{2, 3, 5\\}$ (3 casos).' },
              { label: 'Calcular', math: 'P = \\frac{3}{6} = \\frac{1}{2} = 50\\%' }
            ],
            answer: '$50\\%$'
          }
        ]
      },
      {
        id: 'mat-estatistica',
        moduleId: 'mat-avancada',
        title: 'Estatística',
        shortDesc: 'Média, mediana, moda, variância e desvio padrão para análise de dados.',
        learn: {
          summary: 'A estatística descritiva resume grandes conjuntos de dados em medidas de tendência central (média, mediana, moda) e de dispersão (amplitude, variância, desvio padrão).',
          keyPoints: [
            'Média aritmética: soma de todos os dados dividida pela quantidade (sensível a valores extremos).',
            'Mediana: valor central com o rol **ordenado** (se par, média dos dois centrais).',
            'Moda: valor que mais se repete.',
            'Menor desvio padrão indica maior regularidade/homogeneidade.'
          ],
          dailyExamples: [
            'Avaliar regularidade de jogadores em um campeonato.',
            'Analisar faixas salariais usando mediana em vez da média.'
          ]
        },
        formulas: [
          {
            name: 'Média aritmética e desvio padrão',
            latex: '\\bar{x} = \\frac{\\sum_{i=1}^n x_i}{n} \\qquad \\sigma = \\sqrt{\\frac{\\sum_{i=1}^n (x_i - \\bar{x})^2}{n}}',
            description: 'Desvio padrão mede o quão espalhados estão os dados em torno da média.',
            variables: [
              { symbol: 'x_i', meaning: 'Cada valor observado' },
              { symbol: '\\bar{x}', meaning: 'Média aritmética' },
              { symbol: '\\sigma', meaning: 'Desvio padrão' }
            ]
          }
        ],
        examples: [
          {
            title: 'Mediana com quantidade par',
            difficulty: 'easy',
            problem: 'Encontre a mediana dos dados: $12, 5, 9, 18, 7, 15$.',
            steps: [
              { label: 'Ordenar (rol)', math: '5, 7, 9, 12, 15, 18' },
              { label: 'Média dos centrais', math: 'Me = \\frac{9 + 12}{2} = 10{,}5' }
            ],
            answer: '$10{,}5$'
          }
        ]
      },
      {
        id: 'mat-matrizes',
        moduleId: 'mat-avancada',
        title: 'Matrizes e determinantes',
        shortDesc: 'Operações com matrizes, produto e cálculo de determinantes $2 \\times 2$ e $3 \\times 3$.',
        learn: {
          summary: 'Matrizes organizam dados em linhas e colunas ($m \\times n$). O determinante é um número associado apenas a matrizes quadradas, usado para verificar se a matriz é inversível ($\\det \\ne 0$).',
          keyPoints: [
            'Soma/subtração: apenas entre matrizes de mesma ordem, elemento a elemento.',
            'Produto $A_{m\\times p} \\cdot B_{p\\times n}$ só existe se o nº de colunas de $A$ igualar o nº de linhas de $B$.',
            'Em geral, o produto matricial **não** é comutativo ($AB \\ne BA$).'
          ],
          dailyExamples: [
            'Armazenar pixels de imagens digitais em matrizes RGB.',
            'Resolver redes de equações na engenharia e computação gráfica.'
          ]
        },
        formulas: [
          {
            name: 'Determinante 2×2',
            latex: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
            description: 'Produto da diagonal principal menos o da diagonal secundária.',
            variables: [
              { symbol: 'a, d', meaning: 'Diagonal principal' },
              { symbol: 'b, c', meaning: 'Diagonal secundária' }
            ]
          }
        ],
        examples: [
          {
            title: 'Cálculo de determinante',
            difficulty: 'easy',
            problem: 'Calcule $\\det \\begin{pmatrix} 4 & 2 \\\\ 3 & 5 \\end{pmatrix}$.',
            steps: [
              { label: 'Aplicar regra', math: '4 \\cdot 5 - 2 \\cdot 3 = 20 - 6 = 14' }
            ],
            answer: '$14$'
          }
        ]
      },
      {
        id: 'mat-financeira',
        moduleId: 'mat-avancada',
        title: 'Matemática financeira',
        shortDesc: 'Juros simples, juros compostos, montante e comparação de taxas.',
        learn: {
          summary: 'Nos juros simples, a taxa incide sempre sobre o capital inicial (crescimento linear). Nos juros compostos ("juros sobre juros"), incide sobre o montante acumulado (crescimento exponencial).',
          keyPoints: [
            'Mantenha sempre taxa $i$ e tempo $t$ na mesma unidade (ex.: ambos em meses).',
            'Montante é sempre $M = C + J$.',
            'No longo prazo, juros compostos superam amplamente os juros simples.'
          ],
          dailyExamples: [
            'Comparar rendimento de investimentos e CDBs.',
            'Entender o impacto de atrasar a fatura do cartão de crédito.'
          ]
        },
        formulas: [
          {
            name: 'Juros simples',
            latex: 'J = C \\cdot i \\cdot t \\qquad M = C(1 + it)',
            description: 'Taxa aplicada apenas ao capital inicial.',
            variables: [
              { symbol: 'C', meaning: 'Capital inicial', unit: 'R$' },
              { symbol: 'i', meaning: 'Taxa unitária (ex.: $5\\% = 0{,}05$)' },
              { symbol: 't', meaning: 'Tempo', unit: 'períodos' }
            ]
          },
          {
            name: 'Juros compostos',
            latex: 'M = C(1 + i)^t',
            description: 'Padrão utilizado no sistema bancário e em investimentos.',
            variables: [
              { symbol: 'M', meaning: 'Montante final', unit: 'R$' },
              { symbol: 'C', meaning: 'Capital inicial', unit: 'R$' },
              { symbol: 'i, t', meaning: 'Taxa decimal e número de períodos' }
            ]
          }
        ],
        examples: [
          {
            title: 'Juros compostos em 2 meses',
            difficulty: 'medium',
            problem: 'R$ 1.000,00 aplicados a $10\\%$ ao mês em juros compostos rendem quanto após $2$ meses?',
            steps: [
              { label: 'Calcular montante', math: 'M = 1000 \\cdot (1{,}1)^2 = 1000 \\cdot 1{,}21 = 1210' },
              { label: 'Extrair juros', math: 'J = 1210 - 1000 = 210' }
            ],
            answer: 'Montante de R$ 1.210,00 (juros de R$ 210,00)'
          }
        ]
      },
      {
        id: 'mat-intro-calculo',
        moduleId: 'mat-avancada',
        title: 'Introdução ao cálculo',
        shortDesc: 'Noção intuitiva de limite, derivada (taxa instantânea) e integral (área sob a curva).',
        learn: {
          summary: 'O cálculo estuda a mudança contínua. A **derivada** mede a taxa instantânea de variação (como a velocidade a partir da posição), enquanto a **integral** acumula pequenas partes (como a área sob um gráfico).',
          keyPoints: [
            'Regra da potência para derivada: se $f(x) = x^n$, então $f\'(x) = n x^{n-1}$.',
            'A derivada de uma constante é zero.',
            'No ponto de máximo ou mínimo suave de uma função, a derivada vale $f\'(x) = 0$.',
            'A integral definida $\\int_a^b f(x)\\,dx$ representa a área líquida sob a curva.'
          ],
          dailyExamples: [
            'O velocímetro de um carro mostra a derivada da posição no tempo.',
            'A área sob o gráfico velocidade × tempo dá a distância percorrida.'
          ]
        },
        formulas: [
          {
            name: 'Regra da potência (derivada)',
            latex: '\\frac{d}{dx}(x^n) = n x^{n-1}',
            description: 'Encontra a derivada de termos polinomiais.',
            variables: [
              { symbol: 'n', meaning: 'Expoente real' }
            ]
          },
          {
            name: 'Regra da potência (integral)',
            latex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n + 1} + C \\quad (n \\ne -1)',
            description: 'Operação inversa da derivação.',
            variables: [
              { symbol: 'C', meaning: 'Constante de integração' }
            ]
          }
        ],
        examples: [
          {
            title: 'Velocidade instantânea',
            difficulty: 'medium',
            problem: 'A posição de um móvel é $s(t) = 3t^2 + 4t$ (SI). Qual sua velocidade em $t = 2\\text{ s}$?',
            steps: [
              { label: 'Derivar $s(t)$', math: 'v(t) = s\'(t) = 6t + 4' },
              { label: 'Avaliar em $t = 2$', math: 'v(2) = 6(2) + 4 = 16\\text{ m/s}' }
            ],
            answer: '$16\\text{ m/s}$'
          }
        ]
      }
    ]
  }
];
