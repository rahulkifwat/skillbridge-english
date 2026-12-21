// Unit 4 course content, from Skillbridge_Unit_4.pdf (51 pages). Production notes are left out. Answer keys are not
// here: the backend grades each attempt (backend/src/data/unit4Answers.js, same order).

export const UNIT4 = {
  "number": 4,
  "name": {
    "es": "Comida, pedidos, cantidades y precios",
    "en": "Food, ordering, quantities and prices"
  },
  "cefr": "A1",
  "introVideoSlot": "U4_INTRO_20S",
  "capstoneVideoSlot": "U4_CAPSTONE_VID",
  "lessons": [
    {
      "id": "l01",
      "number": 1,
      "title": "Common foods, meals & beverages",
      "goal": {
        "es": "Nombra comidas y bebidas y di qué comes en cada comida del día.",
        "en": "Name foods and drinks and say what you eat at each meal."
      },
      "videoSlot": "U4_L01_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen to the sounds. Now say each phrase twice. Marca la primera sílaba. Compara chip y cheap. Une las palabras en “an egg”. Repite con dos golpes de voz. “An EGG and a SANDwich.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "COFfee • SANDwich • CHICKen",
              "say": [
                "coffee",
                "sandwich",
                "chicken"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "What drink does the customer order?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "What would you like for breakfast?",
                "An egg and a roll, please.",
                "Coffee or juice?",
                "Juice, please. I have coffee at work."
              ],
              "twice": true,
              "answer": "Juice. The coffee is for later."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use a before a consonant sound and an before a vowel sound. Use them with one countable item. Say have breakfast for the usual meal.",
          "textEs": "En español puedes decir «desayuno». En inglés, have breakfast expresa esa acción. A y an significan «un» o «una». Elige según el sonido inicial, sin importar el género.",
          "example": "An egg, a sandwich and an orange, please.",
          "words": [
            [
              "meal",
              "comida"
            ],
            [
              "breakfast",
              "desayuno"
            ],
            [
              "lunch",
              "almuerzo"
            ],
            [
              "dinner",
              "cena"
            ],
            [
              "egg",
              "huevo"
            ],
            [
              "bread",
              "pan"
            ],
            [
              "juice",
              "jugo"
            ],
            [
              "coffee",
              "café"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Mia starts work at seven. She has bread and cheese at home. At noon she buys a chicken sandwich."
              ],
              "question": "What does Mia buy for lunch?",
              "answer": "A chicken sandwich."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "we have cheese today",
              "answer": "We have cheese today."
            },
            {
              "kind": "dictation",
              "say": [
                "I drink water with lunch."
              ],
              "answer": "I drink water with lunch."
            },
            {
              "kind": "translate",
              "prompt": "Aquí está tu comida.",
              "answer": "Here is your meal."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "I have breakfast at six.",
          "es": "Desayuno a las seis."
        },
        {
          "en": "We eat lunch at noon.",
          "es": "Almorzamos al mediodía."
        },
        {
          "en": "Dinner is ready.",
          "es": "La cena está lista."
        },
        {
          "en": "I'd like an apple.",
          "es": "Quisiera una manzana."
        },
        {
          "en": "He wants a sandwich.",
          "es": "Él quiere un sándwich."
        },
        {
          "en": "She has an egg.",
          "es": "Ella come un huevo."
        },
        {
          "en": "We drink coffee at work.",
          "es": "Tomamos café en el trabajo."
        },
        {
          "en": "Is this orange juice?",
          "es": "¿Esto es jugo de naranja?"
        },
        {
          "en": "I like chicken.",
          "es": "Me gusta el pollo."
        },
        {
          "en": "This bread is fresh.",
          "es": "Este pan está fresco."
        },
        {
          "en": "Do you want tea?",
          "es": "¿Quieres té?"
        },
        {
          "en": "The soup is hot.",
          "es": "La sopa está caliente."
        }
      ],
      "choices": [
        "a",
        "an",
        "bread",
        "breakfast",
        "cheese",
        "chicken",
        "coffee",
        "Dinner",
        "egg",
        "juice",
        "lunch",
        "meal",
        "soup",
        "tea",
        "water"
      ],
      "drills": [
        "I drink ___ with lunch. (Tomo agua con el almuerzo.)",
        "Do you want ___? (¿Quieres té?)",
        "I have ___ at six. (Desayuno a las seis.)",
        "We have ___ today. (Hoy tenemos queso.)",
        "We drink ___ at work. (Tomamos café en el trabajo.)",
        "She has an ___. (Ella come un huevo.)",
        "I'd like ___ apple. (Quisiera una manzana.)",
        "I like ___. (Me gusta el pollo.)",
        "Is this orange ___? (¿Esto es jugo de naranja?)",
        "The ___ is hot. (La sopa está caliente.)",
        "He wants ___ sandwich. (Él quiere un sándwich.)",
        "We eat ___ at noon. (Almorzamos al mediodía.)",
        "Here is your ___. (Aquí está tu comida.)",
        "This ___ is fresh. (Este pan está fresco.)",
        "___ is ready. (La cena está lista.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "have / breakfast / an / for / orange / I"
        },
        {
          "kind": "order",
          "text": "a / We / need / roll"
        },
        {
          "kind": "order",
          "text": "your / lunch / this / Is"
        },
        {
          "kind": "order",
          "text": "drinks / at / tea / work / She"
        },
        {
          "kind": "order",
          "text": "starts / Dinner / at / seven"
        },
        {
          "kind": "fix",
          "text": "I want a egg."
        },
        {
          "kind": "fix",
          "text": "He has an sandwich."
        },
        {
          "kind": "fix",
          "text": "We eats lunch at noon."
        },
        {
          "kind": "fix",
          "text": "She drink coffee."
        },
        {
          "kind": "fix",
          "text": "The soup are hot."
        }
      ]
    },
    {
      "id": "l02",
      "number": 2,
      "title": "Countable vs. uncountable nouns",
      "goal": {
        "es": "Cuenta alimentos y di cuáles no se cuentan por unidad.",
        "en": "Count foods and say which ones are not counted one by one."
      },
      "videoSlot": "U4_L02_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen to the sounds. Now say each phrase twice. Escucha el final. En cups sale aire y en apples vibra la garganta. En boxes y oranges añade una sílaba. Repite “Two BOXes of APPles.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "cups /s/ • apples /z/ • boxes /ɪz/",
              "say": [
                "cups",
                "apples",
                "boxes"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "What do they need more of?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Do we have enough milk for the staff meeting?",
                "Yes, we have three cartons.",
                "What about cups?",
                "We have only two cups for six people."
              ],
              "twice": true,
              "answer": "Cups. There are only two for six people."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Count individual items with numbers. Use a plural after two or more. For food in bulk, use a singular verb or count the packages.",
          "textEs": "En ambos idiomas se cuentan objetos. Para hablar del arroz como alimento, usa rice con is. Para contar porciones, pon en plural el recipiente. Bread suele ser incontable en inglés.",
          "example": "There is rice. There are two bags of rice.",
          "words": [
            [
              "cup",
              "taza"
            ],
            [
              "apple",
              "manzana"
            ],
            [
              "box",
              "caja"
            ],
            [
              "orange",
              "naranja"
            ],
            [
              "rice",
              "arroz"
            ],
            [
              "milk",
              "leche"
            ],
            [
              "flour",
              "harina"
            ],
            [
              "bean",
              "fríjol"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "The pantry has five apples. There is milk in the fridge. We need two more apples for the team."
              ],
              "question": "How many apples does the team need in all?",
              "answer": "Seven apples."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "this bread is soft",
              "answer": "This bread is soft."
            },
            {
              "kind": "dictation",
              "say": [
                "I see three cartons of milk."
              ],
              "answer": "I see three cartons of milk."
            },
            {
              "kind": "translate",
              "prompt": "Tenemos cinco platos.",
              "answer": "We have five plates."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "We have two apples.",
          "es": "Tenemos dos manzanas."
        },
        {
          "en": "There is milk in the fridge.",
          "es": "Hay leche en la nevera."
        },
        {
          "en": "There are six eggs.",
          "es": "Hay seis huevos."
        },
        {
          "en": "We need three boxes.",
          "es": "Necesitamos tres cajas."
        },
        {
          "en": "This rice is warm.",
          "es": "Este arroz está tibio."
        },
        {
          "en": "I need some flour.",
          "es": "Necesito un poco de harina."
        },
        {
          "en": "The beans are ready.",
          "es": "Los fríjoles están listos."
        },
        {
          "en": "Is there any milk?",
          "es": "¿Hay leche?"
        },
        {
          "en": "She buys four oranges.",
          "es": "Ella compra cuatro naranjas."
        },
        {
          "en": "We have one cup.",
          "es": "Tenemos una taza."
        },
        {
          "en": "The water is cold.",
          "es": "El agua está fría."
        },
        {
          "en": "I need two bags of rice.",
          "es": "Necesito dos bolsas de arroz."
        }
      ],
      "choices": [
        "apples",
        "are",
        "bags",
        "beans",
        "boxes",
        "bread",
        "cartons",
        "cup",
        "flour",
        "is",
        "milk",
        "oranges",
        "plates",
        "rice",
        "water"
      ],
      "drills": [
        "We have one ___. (Tenemos una taza.)",
        "We need three ___. (Necesitamos tres cajas.)",
        "The ___ are ready. (Los fríjoles están listos.)",
        "We have five ___. (Tenemos cinco platos.)",
        "The ___ is cold. (El agua está fría.)",
        "Is there any ___? (¿Hay leche?)",
        "She buys four ___. (Ella compra cuatro naranjas.)",
        "This ___ is warm. (Este arroz está tibio.)",
        "There ___ six eggs. (Hay seis huevos.)",
        "I need some ___. (Necesito un poco de harina.)",
        "I need two ___ of rice. (Necesito dos bolsas de arroz.)",
        "There ___ milk in the fridge. (Hay leche en la nevera.)",
        "We have two ___. (Tenemos dos manzanas.)",
        "I see three ___ of milk. (Veo tres cajas de leche.)",
        "This ___ is soft. (Este pan está suave.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "fresh / are / apples / The"
        },
        {
          "kind": "order",
          "text": "We / need / cups / two"
        },
        {
          "kind": "order",
          "text": "the / cold / Is / milk"
        },
        {
          "kind": "order",
          "text": "There / boxes / are / four"
        },
        {
          "kind": "order",
          "text": "is / The / rice / ready"
        },
        {
          "kind": "fix",
          "text": "These oranges is sweet."
        },
        {
          "kind": "fix",
          "text": "She needs two bag of rice."
        },
        {
          "kind": "fix",
          "text": "Are the water cold?"
        },
        {
          "kind": "fix",
          "text": "I have four plate"
        },
        {
          "kind": "fix",
          "text": "The bread are warm."
        }
      ]
    },
    {
      "id": "l03",
      "number": 3,
      "title": "Quantifiers: some, any, a lot of",
      "goal": {
        "es": "Pregunta qué hay disponible y ofrece algo.",
        "en": "Ask what is available and offer something."
      },
      "videoSlot": "U4_L03_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen to the sounds. Now say each phrase twice. Une la consonante final de some con apples. Desliza una y suave entre any y eggs. Reduce of en “a LOT of RICE”. Repite primero despacio.",
          "practice": [
            {
              "kind": "repeat",
              "show": "some_apples • any_eggs • a LOT of rice",
              "say": [
                "some apples",
                "any eggs",
                "a lot of rice"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "What can the customer get instead of soup?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Do you have any soup left?",
                "No, but we have some salad.",
                "Is there any fruit?",
                "Yes, we have a lot of mangoes."
              ],
              "twice": true,
              "answer": "Salad or mangoes."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use some in positive statements and friendly offers. Use any in neutral questions and negatives. A lot of works with both plural items and uncountable foods.",
          "textEs": "En español puedes preguntar «¿Hay pan?» sin añadir otra palabra. En inglés es habitual incluir any. Para ofrecer algo, usa some. A lot of indica abundancia.",
          "example": "Do you have any tea? Would you like some tea?",
          "words": [
            [
              "some",
              "algo de"
            ],
            [
              "any",
              "algún/a"
            ],
            [
              "menu",
              "menú"
            ],
            [
              "fruit",
              "fruta"
            ],
            [
              "salad",
              "ensalada"
            ],
            [
              "sugar",
              "azúcar"
            ],
            [
              "salt",
              "sal"
            ],
            [
              "ice",
              "hielo"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "The lunch menu has some fish. There aren't any potatoes. The cook has a lot of rice."
              ],
              "question": "What is missing from the menu?",
              "answer": "Potatoes."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "they have a lot of tea",
              "answer": "They have a lot of tea."
            },
            {
              "kind": "dictation",
              "say": [
                "Do we have any juice left?"
              ],
              "answer": "Do we have any juice left?"
            },
            {
              "kind": "translate",
              "prompt": "Hay unos mangos.",
              "answer": "There are some mangoes."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "We have some rice.",
          "es": "Tenemos algo de arroz."
        },
        {
          "en": "Do you have any eggs?",
          "es": "¿Tienen huevos?"
        },
        {
          "en": "There's a lot of fruit.",
          "es": "Hay mucha fruta."
        },
        {
          "en": "We don't have any salt.",
          "es": "No tenemos sal."
        },
        {
          "en": "Would you like some salad?",
          "es": "¿Quieres un poco de ensalada?"
        },
        {
          "en": "There's some ice left.",
          "es": "Queda algo de hielo."
        },
        {
          "en": "There are a lot of apples.",
          "es": "Hay muchas manzanas."
        },
        {
          "en": "Is there any sugar?",
          "es": "¿Hay azúcar?"
        },
        {
          "en": "There aren't any rolls.",
          "es": "No hay panecillos."
        },
        {
          "en": "There isn't any milk.",
          "es": "No hay leche."
        },
        {
          "en": "Can I have some water?",
          "es": "¿Me das un poco de agua?"
        },
        {
          "en": "We need some fruit.",
          "es": "Necesitamos algo de fruta."
        }
      ],
      "choices": [
        "any",
        "aren't",
        "fruit",
        "ice",
        "isn't",
        "juice",
        "lot",
        "mangoes",
        "of",
        "salad",
        "salt",
        "some",
        "sugar",
        "tea",
        "water"
      ],
      "drills": [
        "There are some ___. (Hay unos mangos.)",
        "Can I have some ___? (¿Me das un poco de agua?)",
        "There are a lot ___ apples. (Hay muchas manzanas.)",
        "We need some ___. (Necesitamos algo de fruta.)",
        "Do we have any ___ left? (¿Nos queda jugo?)",
        "We have ___ rice. (Tenemos algo de arroz.)",
        "Would you like some ___? (¿Quieres un poco de ensalada?)",
        "Do you have ___ eggs? (¿Tienen huevos?)",
        "Is there any ___? (¿Hay azúcar?)",
        "They have a lot of ___. (Tienen mucho té.)",
        "There's some ___ left. (Queda algo de hielo.)",
        "There's a ___ of fruit. (Hay mucha fruta.)",
        "There ___ any rolls. (No hay panecillos.)",
        "There ___ any milk. (No hay leche.)",
        "We don't have any ___. (No tenemos sal.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "We / carrots / some / have"
        },
        {
          "kind": "order",
          "text": "any / Is / there / soup"
        },
        {
          "kind": "order",
          "text": "of / They / a / lot / bread / have"
        },
        {
          "kind": "order",
          "text": "any / cheese / have / don't / We"
        },
        {
          "kind": "order",
          "text": "some / coffee / you / Would / like"
        },
        {
          "kind": "fix",
          "text": "We has some tea."
        },
        {
          "kind": "fix",
          "text": "Are there any rice?"
        },
        {
          "kind": "fix",
          "text": "We need a lot flour."
        },
        {
          "kind": "fix",
          "text": "He doesn't likes milk."
        },
        {
          "kind": "fix",
          "text": "Would you likes some ice?"
        }
      ]
    },
    {
      "id": "l04",
      "number": 4,
      "title": "Containers & measurements",
      "goal": {
        "es": "Pide porciones y envases, como una taza o una botella.",
        "en": "Ask for portions and containers, such as a cup or a bottle."
      },
      "videoSlot": "U4_L04_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen to the sounds. Now say each phrase twice. Pronuncia of suavemente, con una vocal breve y una v ligera. Contrasta cup y cap. Di “a cup of tea” y luego “two cups of tea”.",
          "practice": [
            {
              "kind": "repeat",
              "show": "a CUP of COFfee • a BOTtle of WAter",
              "say": [
                "a cup of coffee",
                "a bottle of water"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "How many slices does the customer order?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Can I get two bottles of water?",
                "Sure. Would you like a snack?",
                "Yes, a slice of cake, please.",
                "Here you go. Two bottles and one slice."
              ],
              "twice": true,
              "answer": "One slice of cake."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use a container or a portion followed by of and the food. With a number above one, make the unit plural. Keep the food name unchanged for bulk foods.",
          "textEs": "Como en «dos vasos de agua», la medida lleva el plural. Usa of para unir la medida con el alimento. El plural de glass es glasses.",
          "example": "One slice of bread. Three slices of bread.",
          "words": [
            [
              "cup",
              "taza"
            ],
            [
              "bottle",
              "botella"
            ],
            [
              "glass",
              "vaso"
            ],
            [
              "slice",
              "rebanada"
            ],
            [
              "piece",
              "trozo"
            ],
            [
              "bowl",
              "tazón"
            ],
            [
              "bag",
              "bolsa"
            ],
            [
              "can",
              "lata"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Our team orders three bowls of soup. Each bowl comes with a slice of bread. We share a bottle of water."
              ],
              "question": "How many slices come with the soup?",
              "answer": "Three slices."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "we need six slices of bread",
              "answer": "We need six slices of bread."
            },
            {
              "kind": "dictation",
              "say": [
                "I'd like two pieces of cake."
              ],
              "answer": "I'd like two pieces of cake."
            },
            {
              "kind": "translate",
              "prompt": "Ella compra dos bolsas de harina.",
              "answer": "She buys two bags of flour."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "A cup of tea, please.",
          "es": "Una taza de té, por favor."
        },
        {
          "en": "We need a bottle of water.",
          "es": "Necesitamos una botella de agua."
        },
        {
          "en": "I'd like a glass of juice.",
          "es": "Quisiera un vaso de jugo."
        },
        {
          "en": "She wants a slice of bread.",
          "es": "Ella quiere una rebanada de pan."
        },
        {
          "en": "Have a piece of cheese.",
          "es": "Toma un trozo de queso."
        },
        {
          "en": "This bowl of soup is hot.",
          "es": "Este tazón de sopa está caliente."
        },
        {
          "en": "We buy a bag of rice.",
          "es": "Compramos una bolsa de arroz."
        },
        {
          "en": "He opens a can of soda.",
          "es": "Él abre una lata de gaseosa."
        },
        {
          "en": "Two cups of coffee, please.",
          "es": "Dos tazas de café, por favor."
        },
        {
          "en": "We need two glasses of water.",
          "es": "Necesitamos dos vasos de agua."
        },
        {
          "en": "They order three bowls of soup.",
          "es": "Piden tres tazones de sopa."
        },
        {
          "en": "I have four bottles of milk.",
          "es": "Tengo cuatro botellas de leche."
        }
      ],
      "choices": [
        "bag",
        "bags",
        "bottle",
        "bottles",
        "bowl",
        "bowls",
        "can",
        "cup",
        "glass",
        "glasses",
        "of",
        "piece",
        "pieces",
        "slice",
        "slices"
      ],
      "drills": [
        "We need two ___ of water. (Necesitamos dos vasos de agua.)",
        "We need six ___ of bread. (Necesitamos seis rebanadas de pan.)",
        "This ___ of soup is hot. (Este tazón de sopa está caliente.)",
        "Two cups ___ coffee, please. (Dos tazas de café, por favor.)",
        "I'd like two ___ of cake. (Quisiera dos trozos de torta.)",
        "They order three ___ of soup. (Piden tres tazones de sopa.)",
        "A ___ of tea, please. (Una taza de té, por favor.)",
        "She buys two ___ of flour. (Ella compra dos bolsas de harina.)",
        "I'd like a ___ of juice. (Quisiera un vaso de jugo.)",
        "He opens a ___ of soda. (Él abre una lata de gaseosa.)",
        "We buy a ___ of rice. (Compramos una bolsa de arroz.)",
        "I have four ___ of milk. (Tengo cuatro botellas de leche.)",
        "We need a ___ of water. (Necesitamos una botella de agua.)",
        "Have a ___ of cheese. (Toma un trozo de queso.)",
        "She wants a ___ of bread. (Ella quiere una rebanada de pan.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "bottle / We / need / a / milk / of"
        },
        {
          "kind": "order",
          "text": "of / cups / tea / want / two / I"
        },
        {
          "kind": "order",
          "text": "She / rice / bag / of / has / a"
        },
        {
          "kind": "order",
          "text": "bowls / orders / of / He / three / soup"
        },
        {
          "kind": "order",
          "text": "of / a / They / share / slice / cake"
        },
        {
          "kind": "fix",
          "text": "We need a bottles of juice."
        },
        {
          "kind": "fix",
          "text": "He wants two slice of bread."
        },
        {
          "kind": "fix",
          "text": "I have a bag flour."
        },
        {
          "kind": "fix",
          "text": "We share three bowl of rice."
        },
        {
          "kind": "fix",
          "text": "She need a glass of milk."
        }
      ]
    },
    {
      "id": "l05",
      "number": 5,
      "title": "Polite requests: I'd like / Can I have",
      "goal": {
        "es": "Haz un pedido con cortesía, para comer ahí o para llevar.",
        "en": "Order politely, for here or to go."
      },
      "videoSlot": "U4_L05_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen to the sounds. Now say each phrase twice. Distingue la d de I'd y la l de I'll. Une would y you al escuchar. Sube suavemente el tono al final de “Can I have some tea?”",
          "practice": [
            {
              "kind": "repeat",
              "show": "I'd like • I'll have • Would you like…?",
              "say": [
                "I'd like",
                "I'll have",
                "Would you like?"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "Where will the customer eat?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Hi! What can I get you?",
                "I'd like a turkey sandwich, please.",
                "For here or to go?",
                "To go, please. My break ends soon."
              ],
              "twice": true,
              "answer": "Away from the counter. The order is to go."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "I'd like means I would like. Add a noun or to plus a verb. Use Can I have to ask for an item. I'll have announces your choice.",
          "textEs": "«Quiero» se traduce como I want. Al pedir en un mostrador, I'd like suena más cortés. Can I have equivale a «¿Me da…?» en este contexto.",
          "example": "I'd like to order. Can I have a menu, please?",
          "words": [
            [
              "please",
              "por favor"
            ],
            [
              "order",
              "pedido"
            ],
            [
              "small",
              "pequeño"
            ],
            [
              "large",
              "grande"
            ],
            [
              "help",
              "ayudar"
            ],
            [
              "more",
              "más"
            ],
            [
              "another",
              "otro/a"
            ],
            [
              "menu",
              "menú"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Rosa stops at a café. She asks for a small coffee. She takes it back to the office."
              ],
              "question": "What size does Rosa order?",
              "answer": "Small."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "my order is ready",
              "answer": "My order is ready."
            },
            {
              "kind": "dictation",
              "say": [
                "I'd like a small soup."
              ],
              "answer": "I'd like a small soup."
            },
            {
              "kind": "translate",
              "prompt": "¿Me puede ayudar?",
              "answer": "Can you help me?"
            }
          ]
        }
      ],
      "models": [
        {
          "en": "I'd like a sandwich.",
          "es": "Quisiera un sándwich."
        },
        {
          "en": "Can I have some tea?",
          "es": "¿Me da un poco de té?"
        },
        {
          "en": "I'll have a salad.",
          "es": "Voy a pedir una ensalada."
        },
        {
          "en": "A small coffee, please.",
          "es": "Un café pequeño, por favor."
        },
        {
          "en": "I'd like to order.",
          "es": "Quisiera hacer un pedido."
        },
        {
          "en": "Can I see the menu?",
          "es": "¿Puedo ver el menú?"
        },
        {
          "en": "Is that for here?",
          "es": "¿Es para comer aquí?"
        },
        {
          "en": "To go, please.",
          "es": "Para llevar, por favor."
        },
        {
          "en": "Could I get another cup?",
          "es": "¿Me podría dar otra taza?"
        },
        {
          "en": "Would you like some water?",
          "es": "¿Le gustaría un poco de agua?"
        },
        {
          "en": "Can I get more ice?",
          "es": "¿Me da más hielo?"
        },
        {
          "en": "I'd like a large juice.",
          "es": "Quisiera un jugo grande."
        }
      ],
      "choices": [
        "another",
        "go",
        "have",
        "help",
        "here",
        "I'd",
        "I'll",
        "large",
        "like",
        "menu",
        "more",
        "order",
        "please",
        "small",
        "to"
      ],
      "drills": [
        "___ have a salad. (Voy a pedir una ensalada.)",
        "A small coffee, ___. (Un café pequeño, por favor.)",
        "My ___ is ready. (Mi pedido está listo.)",
        "Can you ___ me? (¿Me puede ayudar?)",
        "I'd like a ___ soup. (Quisiera una sopa pequeña.)",
        "Can I ___ some tea? (¿Me da un poco de té?)",
        "Is that for ___? (¿Es para comer aquí?)",
        "To ___, please. (Para llevar, por favor.)",
        "___ like a sandwich. (Quisiera un sándwich.)",
        "Could I get ___ cup? (¿Me podría dar otra taza?)",
        "Can I get ___ ice? (¿Me da más hielo?)",
        "Can I see the ___? (¿Puedo ver el menú?)",
        "I'd like a ___ juice. (Quisiera un jugo grande.)",
        "I'd like ___ order. (Quisiera hacer un pedido.)",
        "Would you ___ some water? (¿Le gustaría un poco de agua?)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "of / I'd / a / tea / like / cup"
        },
        {
          "kind": "order",
          "text": "a / have / Can / I / roll"
        },
        {
          "kind": "order",
          "text": "the / I'll / have / soup"
        },
        {
          "kind": "order",
          "text": "water / get / Could / I / some"
        },
        {
          "kind": "order",
          "text": "you / like / Would / a / menu"
        },
        {
          "kind": "fix",
          "text": "I'd likes some rice."
        },
        {
          "kind": "fix",
          "text": "Can I has a menu?"
        },
        {
          "kind": "fix",
          "text": "I'll having the chicken."
        },
        {
          "kind": "fix",
          "text": "Could I gets a cup?"
        },
        {
          "kind": "fix",
          "text": "Would you likes some juice?"
        }
      ]
    },
    {
      "id": "l06",
      "number": 6,
      "title": "Prices, money & quantities",
      "goal": {
        "es": "Pregunta precios y cantidades y confirma el total.",
        "en": "Ask about prices and quantities and confirm the total."
      },
      "videoSlot": "U4_L06_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen to the sounds. Now say each phrase twice. Para $4.50, di “four dollars and fifty cents” o “four fifty”. Compara $0.25 y $0.50. Distingue fifTEEN y FIFty por la sílaba fuerte.",
          "practice": [
            {
              "kind": "repeat",
              "show": "four FIFTY • TWENty-five • FIFTY",
              "say": [
                "four fifty",
                "twenty-five",
                "fifty"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "How much change does the customer get?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "How much is the lunch special?",
                "It's four dollars and fifty cents.",
                "Here's a five.",
                "Thanks. Here's fifty cents back."
              ],
              "twice": true,
              "answer": "Fifty cents."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use how much for prices and amounts of uncountable food. Use how many with plural countable nouns. For a price, choose is or are to match the item.",
          "textEs": "«Cuánto» cambia en español. En inglés, pregunta How much por el precio, incluso si compras varias cosas. Para contar unidades, usa How many y un sustantivo plural.",
          "example": "How many rolls do you want? How much are they?",
          "words": [
            [
              "price",
              "precio"
            ],
            [
              "cost",
              "costar"
            ],
            [
              "total",
              "total"
            ],
            [
              "change",
              "cambio"
            ],
            [
              "dollar",
              "dólar"
            ],
            [
              "cent",
              "centavo"
            ],
            [
              "each",
              "cada uno"
            ],
            [
              "half",
              "mitad"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "One roll costs fifty cents. Ana buys two rolls and a juice. The juice costs two dollars."
              ],
              "question": "How much does Ana spend?",
              "answer": "Three dollars."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "she needs three cups",
              "answer": "She needs three cups."
            },
            {
              "kind": "dictation",
              "say": [
                "We pay half the total."
              ],
              "answer": "We pay half the total."
            },
            {
              "kind": "translate",
              "prompt": "Tengo cinco dólares.",
              "answer": "I have five dollars."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "How much is the soup?",
          "es": "¿Cuánto cuesta la sopa?"
        },
        {
          "en": "How many rolls do you need?",
          "es": "¿Cuántos panecillos necesitas?"
        },
        {
          "en": "How much are these apples?",
          "es": "¿Cuánto cuestan estas manzanas?"
        },
        {
          "en": "How much is this tea?",
          "es": "¿Cuánto cuesta este té?"
        },
        {
          "en": "The total is ten dollars.",
          "es": "El total es de diez dólares."
        },
        {
          "en": "Here's your change.",
          "es": "Aquí tiene su cambio."
        },
        {
          "en": "It costs one dollar.",
          "es": "Cuesta un dólar."
        },
        {
          "en": "That's fifty cents.",
          "es": "Son cincuenta centavos."
        },
        {
          "en": "They're two dollars each.",
          "es": "Cuestan dos dólares cada uno."
        },
        {
          "en": "What's the price?",
          "es": "¿Cuál es el precio?"
        },
        {
          "en": "How much milk do we need?",
          "es": "¿Cuánta leche necesitamos?"
        },
        {
          "en": "How much does it cost?",
          "es": "¿Cuánto cuesta?"
        }
      ],
      "choices": [
        "are",
        "cents",
        "change",
        "do",
        "does",
        "dollar",
        "each",
        "five",
        "half",
        "is",
        "many",
        "much",
        "price",
        "three",
        "total"
      ],
      "drills": [
        "It costs one ___. (Cuesta un dólar.)",
        "They're two dollars ___. (Cuestan dos dólares cada uno.)",
        "We pay ___ the total. (Pagamos la mitad del total.)",
        "How much ___ it cost? (¿Cuánto cuesta?)",
        "How much ___ this tea? (¿Cuánto cuesta este té?)",
        "How much milk ___ we need? (¿Cuánta leche necesitamos?)",
        "Here's your ___. (Aquí tiene su cambio.)",
        "How much ___ these apples? (¿Cuánto cuestan estas manzanas?)",
        "She needs ___ cups. (Ella necesita tres tazas.)",
        "How ___ is the soup? (¿Cuánto cuesta la sopa?)",
        "The ___ is ten dollars. (El total es de diez dólares.)",
        "That's fifty ___. (Son cincuenta centavos.)",
        "How ___ rolls do you need? (¿Cuántos panecillos necesitas?)",
        "What's the ___? (¿Cuál es el precio?)",
        "I have ___ dollars. (Tengo cinco dólares.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "coffee / much / How / the / is"
        },
        {
          "kind": "order",
          "text": "eggs / many / are / How / there"
        },
        {
          "kind": "order",
          "text": "six / is / total / The / dollars"
        },
        {
          "kind": "order",
          "text": "need / we / much / do / water / How"
        },
        {
          "kind": "order",
          "text": "cents / fifty / costs / roll / Each"
        },
        {
          "kind": "fix",
          "text": "How many is the salad?"
        },
        {
          "kind": "fix",
          "text": "How much cups are there?"
        },
        {
          "kind": "fix",
          "text": "The juice costs two dollar"
        },
        {
          "kind": "fix",
          "text": "How many rice do you want?"
        },
        {
          "kind": "fix",
          "text": "Each egg cost fifty cents."
        }
      ]
    },
    {
      "id": "l07",
      "number": 7,
      "title": "Preferences & dietary needs",
      "goal": {
        "es": "Di qué te gusta y explica una necesidad alimentaria.",
        "en": "Say what you like and explain a dietary need."
      },
      "videoSlot": "U4_L07_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen to the sounds. Now say each phrase twice. Resalta las dos bebidas que contrastan. Compara meat y mitt. Une like y apples en “I like apples”. Cambia una bebida y repite la frase.",
          "practice": [
            {
              "kind": "repeat",
              "show": "I like TEA, but I don't like COFfee.",
              "say": [
                "I like tea, but I don't like coffee."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "What does the speaker ask to leave out?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "What should we get for the team lunch?",
                "I'd love a rice bowl without cheese.",
                "Do you eat chicken?",
                "Yes, but I don't eat dairy."
              ],
              "twice": true,
              "answer": "Cheese."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use like, love or hate with a noun or a verb ending in -ing. Say allergic to for an allergy. Use without to request a change.",
          "textEs": "Con «me gusta», en inglés la persona es el sujeto. Di I like y, con ella, she likes. Expresa una alergia de forma explícita con I'm allergic to.",
          "example": "I like cooking. She likes tea. I'm allergic to peanuts.",
          "words": [
            [
              "like",
              "gustar"
            ],
            [
              "love",
              "encantar"
            ],
            [
              "hate",
              "detestar"
            ],
            [
              "prefer",
              "preferir"
            ],
            [
              "avoid",
              "evitar"
            ],
            [
              "without",
              "sin"
            ],
            [
              "peanuts",
              "maní"
            ],
            [
              "dairy",
              "lácteos"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Sam likes eating out with his team. He is allergic to peanuts. He asks the server about the sauce."
              ],
              "question": "Why does Sam ask about the sauce?",
              "answer": "He is allergic to peanuts."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "i'm a vegetarian",
              "answer": "I'm a vegetarian."
            },
            {
              "kind": "dictation",
              "say": [
                "I love sharing lunch."
              ],
              "answer": "I love sharing lunch."
            },
            {
              "kind": "translate",
              "prompt": "¿Esto contiene huevo?",
              "answer": "Does this contain eggs?"
            }
          ]
        }
      ],
      "models": [
        {
          "en": "I like tea.",
          "es": "Me gusta el té."
        },
        {
          "en": "She loves fruit.",
          "es": "A ella le encanta la fruta."
        },
        {
          "en": "We hate wasting food.",
          "es": "Detestamos desperdiciar comida."
        },
        {
          "en": "He prefers rice.",
          "es": "Él prefiere el arroz."
        },
        {
          "en": "I don't eat meat.",
          "es": "No como carne."
        },
        {
          "en": "She doesn't drink milk.",
          "es": "Ella no toma leche."
        },
        {
          "en": "I'm allergic to peanuts.",
          "es": "Soy alérgico al maní."
        },
        {
          "en": "No cheese, please.",
          "es": "Sin queso, por favor."
        },
        {
          "en": "I like cooking.",
          "es": "Me gusta cocinar."
        },
        {
          "en": "We avoid dairy.",
          "es": "Evitamos los lácteos."
        },
        {
          "en": "Is there milk in this soup?",
          "es": "¿Esta sopa lleva leche?"
        },
        {
          "en": "Can I get it without onions?",
          "es": "¿Me lo puede dar sin cebolla?"
        }
      ],
      "choices": [
        "avoid",
        "contain",
        "cooking",
        "doesn't",
        "don't",
        "hate",
        "like",
        "loves",
        "milk",
        "please",
        "prefers",
        "sharing",
        "to",
        "vegetarian",
        "without"
      ],
      "drills": [
        "He ___ rice. (Él prefiere el arroz.)",
        "Does this ___ eggs? (¿Esto contiene huevo?)",
        "I love ___ lunch. (Me encanta compartir el almuerzo.)",
        "No cheese, ___. (Sin queso, por favor.)",
        "Can I get it ___ onions? (¿Me lo puede dar sin cebolla?)",
        "I ___ eat meat. (No como carne.)",
        "I'm a ___. (Soy vegetariana.)",
        "We ___ dairy. (Evitamos los lácteos.)",
        "I like ___. (Me gusta cocinar.)",
        "She ___ fruit. (A ella le encanta la fruta.)",
        "I ___ tea. (Me gusta el té.)",
        "Is there ___ in this soup? (¿Esta sopa lleva leche?)",
        "I'm allergic ___ peanuts. (Soy alérgico al maní.)",
        "We ___ wasting food. (Detestamos desperdiciar comida.)",
        "She ___ drink milk. (Ella no toma leche.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "eating / She / likes / fruit"
        },
        {
          "kind": "order",
          "text": "prefer / tea / I"
        },
        {
          "kind": "order",
          "text": "cooking / loves / He"
        },
        {
          "kind": "order",
          "text": "are / allergic / to / peanuts / We"
        },
        {
          "kind": "order",
          "text": "don't / eat / They / fish"
        },
        {
          "kind": "fix",
          "text": "She like drinking tea."
        },
        {
          "kind": "fix",
          "text": "I prefers fish."
        },
        {
          "kind": "fix",
          "text": "He loves swim"
        },
        {
          "kind": "fix",
          "text": "I'm allergic at eggs."
        },
        {
          "kind": "fix",
          "text": "They doesn't eat meat."
        }
      ]
    },
    {
      "id": "l08",
      "number": 8,
      "title": "Payment methods, receipts & issues",
      "goal": {
        "es": "Paga, pide el recibo y corrige un error en la cuenta.",
        "en": "Pay, ask for the receipt and correct a mistake on the bill."
      },
      "videoSlot": "U4_L08_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen to the sounds. Now say each phrase twice. En receipt, la p es muda. Acentúa la segunda sílaba. Enlaza “check_it” en “Could you check it?” y repite “I paid by card.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "pay by CARD • KEEP the receipt",
              "say": [
                "pay by card",
                "keep the receipt"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "What was wrong with the bill?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Excuse me. My bill shows two juices.",
                "How many did you order?",
                "Just one.",
                "Sorry about that. Here's the corrected bill."
              ],
              "twice": true,
              "answer": "It listed two juices instead of one."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Say pay in cash, by card or by bank transfer. Use Could you plus the base verb to ask for help. Name the problem clearly.",
          "textEs": "En español se dice «con tarjeta» y en inglés by card. Para pedir una revisión con cortesía, usa Could you y el verbo sin to. La cuenta se pide antes de pagar y el recibo después.",
          "example": "Excuse me. The bill is wrong. Could you check it?",
          "words": [
            [
              "cash",
              "efectivo"
            ],
            [
              "card",
              "tarjeta"
            ],
            [
              "transfer",
              "transferencia"
            ],
            [
              "receipt",
              "recibo"
            ],
            [
              "bill",
              "cuenta"
            ],
            [
              "wrong",
              "incorrecto"
            ],
            [
              "check",
              "revisar"
            ],
            [
              "refund",
              "reembolso"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Lina pays for lunch by card. She checks her receipt. It shows a soup she didn't order."
              ],
              "question": "Which item is wrong?",
              "answer": "The soup."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "the change is correct",
              "answer": "The change is correct."
            },
            {
              "kind": "dictation",
              "say": [
                "Thank you for your help."
              ],
              "answer": "Thank you for your help."
            },
            {
              "kind": "translate",
              "prompt": "Necesito algo de efectivo.",
              "answer": "I need some cash."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "Can I pay by card?",
          "es": "¿Puedo pagar con tarjeta?"
        },
        {
          "en": "I'll pay in cash.",
          "es": "Voy a pagar en efectivo."
        },
        {
          "en": "Do you accept a bank transfer?",
          "es": "¿Aceptan una transferencia bancaria?"
        },
        {
          "en": "Can I get a receipt?",
          "es": "¿Me da un recibo?"
        },
        {
          "en": "Could I have the bill?",
          "es": "¿Me trae la cuenta?"
        },
        {
          "en": "This total is wrong.",
          "es": "Este total está mal."
        },
        {
          "en": "Could you check it?",
          "es": "¿Podría revisarlo?"
        },
        {
          "en": "I ordered one juice.",
          "es": "Pedí un solo jugo."
        },
        {
          "en": "The bill shows two.",
          "es": "La cuenta indica dos."
        },
        {
          "en": "Can I get a refund?",
          "es": "¿Me pueden hacer un reembolso?"
        },
        {
          "en": "Please keep the receipt.",
          "es": "Por favor, guarde el recibo."
        },
        {
          "en": "Here's my card.",
          "es": "Aquí está mi tarjeta."
        }
      ],
      "choices": [
        "bill",
        "by",
        "card",
        "cash",
        "change",
        "check",
        "help",
        "in",
        "keep",
        "one",
        "receipt",
        "refund",
        "transfer",
        "two",
        "wrong"
      ],
      "drills": [
        "The ___ is correct. (El cambio está bien.)",
        "Can I get a ___? (¿Me pueden hacer un reembolso?)",
        "I ordered ___ juice. (Pedí un solo jugo.)",
        "Please ___ the receipt. (Por favor, guarde el recibo.)",
        "I need some ___. (Necesito algo de efectivo.)",
        "Could I have the ___? (¿Me trae la cuenta?)",
        "The bill shows ___. (La cuenta indica dos.)",
        "Here's my ___. (Aquí está mi tarjeta.)",
        "I'll pay ___ cash. (Voy a pagar en efectivo.)",
        "Can I pay ___ card? (¿Puedo pagar con tarjeta?)",
        "Thank you for your ___. (Gracias por su ayuda.)",
        "Do you accept a bank ___? (¿Aceptan una transferencia bancaria?)",
        "Could you ___ it? (¿Podría revisarlo?)",
        "This total is ___. (Este total está mal.)",
        "Can I get a ___? (¿Me da un recibo?)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "Can / pay / I / card / by"
        },
        {
          "kind": "order",
          "text": "pays / She / in / cash"
        },
        {
          "kind": "order",
          "text": "check / bill / you / Could / the"
        },
        {
          "kind": "order",
          "text": "receipt / need / a / I"
        },
        {
          "kind": "order",
          "text": "The / is / total / correct"
        },
        {
          "kind": "fix",
          "text": "Can we pays by card?"
        },
        {
          "kind": "fix",
          "text": "He pay in cash."
        },
        {
          "kind": "fix",
          "text": "Could you checks my receipt?"
        },
        {
          "kind": "fix",
          "text": "I need an refund."
        },
        {
          "kind": "fix",
          "text": "These prices is correct."
        }
      ]
    }
  ],
  "capstone": {
    "title": {
      "es": "Simulación final · Café & lunch order",
      "en": "Final simulation · Café & lunch order"
    },
    "scene": {
      "es": "Tienes diez minutos antes del siguiente turno. Pide para llevar un sándwich de pollo sin queso y una botella de agua. Evitas los lácteos. Pregunta por el pan antes de pedir. Tienes un billete de diez dólares.",
      "en": "You have ten minutes before your next shift. Order one chicken sandwich without cheese and one bottle of water to go. You avoid dairy. Ask about the bread before you order. You have a $10 bill."
    },
    "table": {
      "columns": [
        "Workplace café",
        "Price (USD)"
      ],
      "rows": [
        [
          "Chicken sandwich (chicken, bread, cheese)",
          "$4.50"
        ],
        [
          "Bowl of rice and beans",
          "$3.00"
        ],
        [
          "Bottle of water",
          "$1.50"
        ],
        [
          "Glass of orange juice",
          "$2.00"
        ]
      ]
    },
    "reviewLessons": [
      5,
      7,
      5,
      8,
      8
    ],
    "turns": [
      {
        "turn": 1,
        "prompt": "Hi! For here or to go?",
        "hint": {
          "es": "Saluda y di que es para llevar.",
          "en": "Greet the cashier and say it is to go."
        }
      },
      {
        "turn": 2,
        "prompt": "What can I get you?",
        "hint": {
          "es": "Antes de pedir, explica que no comes lácteos y pregunta si el pan lleva leche.",
          "en": "Before you order, explain that you do not eat dairy and ask if the bread contains milk."
        }
      },
      {
        "turn": 3,
        "prompt": "No, it doesn't. What would you like to order?",
        "hint": {
          "es": "Pide con cortesía la comida y la bebida de tu ficha.",
          "en": "Politely order the food and drink on your card."
        }
      },
      {
        "turn": 4,
        "prompt": "One sandwich and two waters. That's seven dollars and fifty cents.",
        "hint": {
          "es": "Hay un error. Corrige la cantidad y confirma el total correcto.",
          "en": "There is a mistake. Correct the quantity and confirm the right total."
        }
      },
      {
        "turn": 5,
        "prompt": "Yes, six dollars. Cash is fine.",
        "hint": {
          "es": "Paga con tu billete de diez, di cuánto cambio recibes y pide el recibo.",
          "en": "Pay with your ten-dollar bill, say how much change you get and ask for the receipt."
        }
      }
    ]
  }
};
