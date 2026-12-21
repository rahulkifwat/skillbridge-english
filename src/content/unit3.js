// Unit 3 course content, from Skillbridge_Unit_3.pdf (51 pages). Production notes are left out. Answer keys are not
// here: the backend grades each attempt (backend/src/data/unit3Answers.js, same order).

export const UNIT3 = {
  "number": 3,
  "name": {
    "es": "Familia, pertenencias y compras",
    "en": "Family, belongings and shopping"
  },
  "cefr": "A1",
  "introVideoSlot": "U3_INTRO_20S",
  "capstoneVideoSlot": "U3_CAPSTONE_VID",
  "lessons": [
    {
      "id": "l01",
      "number": 1,
      "title": "Family members & relationships",
      "goal": {
        "es": "Habla de tu familia y di quién tiene hermanos, hermanas o hijos.",
        "en": "Talk about your family and say who has brothers, sisters or children."
      },
      "videoSlot": "U3_L01_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen first. Then say each pair twice. Can you hear the difference? Touch your teeth lightly with your tongue for /ð/. Keep your voice on. Link “father_and” and tap the beats in “My MOTHER and BROTHER.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "then / den • they / day",
              "say": [
                "then, den. they, day."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "Who is the emergency contact?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Who is your emergency contact?",
                "My brother, Luis.",
                "Does he have a phone?",
                "Yes. His number is on the form."
              ],
              "twice": true,
              "answer": "Luis, the speaker's brother."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use have with I, you, we and they. Use has with he, she or one name. After don't or doesn't, use have.",
          "textEs": "Usa have con I, you, we y they. Con he, she o un nombre usa has. Después de doesn't vuelve a have. Para preguntar, usa Do o Does antes del sujeto.",
          "example": "Does Eva have a sister? Yes, she does.",
          "words": [
            [
              "mother",
              "madre"
            ],
            [
              "father",
              "padre"
            ],
            [
              "brother",
              "hermano"
            ],
            [
              "sister",
              "hermana"
            ],
            [
              "son",
              "hijo"
            ],
            [
              "daughter",
              "hija"
            ],
            [
              "cousin",
              "primo/a"
            ],
            [
              "family",
              "familia"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "I live in Apartadó. My sister has a son. His name is Joel."
              ],
              "question": "Who is Joel's mother?",
              "answer": "The narrator's sister."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "my brother has a job",
              "answer": "My brother has a job."
            },
            {
              "kind": "dictation",
              "say": [
                "Sara has three cousins."
              ],
              "answer": "Sara has three cousins."
            },
            {
              "kind": "translate",
              "prompt": "Nuestra hermana está en el colegio.",
              "answer": "Our sister is at school."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "I have two sisters.",
          "es": "Tengo dos hermanas."
        },
        {
          "en": "Eva has a brother.",
          "es": "Eva tiene un hermano."
        },
        {
          "en": "My mother works in Cali.",
          "es": "Mi madre trabaja en Cali."
        },
        {
          "en": "My father studies English.",
          "es": "Mi padre estudia inglés."
        },
        {
          "en": "They have a daughter.",
          "es": "Tienen una hija."
        },
        {
          "en": "We have one son.",
          "es": "Tenemos un hijo."
        },
        {
          "en": "My cousin lives in Urabá.",
          "es": "Mi prima vive en Urabá."
        },
        {
          "en": "I don't have children.",
          "es": "No tengo hijos."
        },
        {
          "en": "Leo doesn't have a sister.",
          "es": "Leo no tiene hermana."
        },
        {
          "en": "Do you have a brother?",
          "es": "¿Tienes un hermano?"
        },
        {
          "en": "Does Ana have children?",
          "es": "¿Ana tiene hijos?"
        },
        {
          "en": "My family lives here.",
          "es": "Mi familia vive aquí."
        }
      ],
      "choices": [
        "brother",
        "cousin",
        "daughter",
        "Do",
        "Does",
        "doesn't",
        "don't",
        "family",
        "father",
        "has",
        "have",
        "mother",
        "sister",
        "son",
        "three"
      ],
      "drills": [
        "Sara has ___ cousins. (Sara tiene tres primos.)",
        "___ Ana have children? (¿Ana tiene hijos?)",
        "I ___ two sisters. (Tengo dos hermanas.)",
        "Her ___ is sixteen. (Su hermano tiene dieciséis años.)",
        "My ___ lives in Urabá. (Mi prima vive en Urabá.)",
        "We have one ___. (Tenemos un hijo.)",
        "My ___ studies English. (Mi padre estudia inglés.)",
        "Leo ___ have a sister. (Leo no tiene hermana.)",
        "I ___ have children. (No tengo hijos.)",
        "My ___ lives here. (Mi familia vive aquí.)",
        "They have a ___. (Tienen una hija.)",
        "Eva ___ a brother. (Eva tiene un hermano.)",
        "Our ___ is at school. (Nuestra hermana está en el colegio.)",
        "___ you have a brother? (¿Tienes un hermano?)",
        "My ___ works in Cali. (Mi madre trabaja en Cali.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "has / job / brother / a / My"
        },
        {
          "kind": "order",
          "text": "two / We / have / children"
        },
        {
          "kind": "order",
          "text": "have / a / Luis / Does / son"
        },
        {
          "kind": "order",
          "text": "don't / a / have / car / They"
        },
        {
          "kind": "order",
          "text": "studies / My / Cali / cousin / in"
        },
        {
          "kind": "fix",
          "text": "Eva have a brother."
        },
        {
          "kind": "fix",
          "text": "I has two sisters."
        },
        {
          "kind": "fix",
          "text": "They has a daughter."
        },
        {
          "kind": "fix",
          "text": "Do Ana have children?"
        },
        {
          "kind": "fix",
          "text": "Does you have a brother?"
        }
      ]
    },
    {
      "id": "l02",
      "number": 2,
      "title": "Possessive adjectives & possessive 's",
      "goal": {
        "es": "Di de quién es cada cosa y pregunta por objetos perdidos.",
        "en": "Say who owns each thing and ask about lost items."
      },
      "videoSlot": "U3_L02_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen first. Then say each pair twice. Can you hear the difference? Let the last sound vibrate in Leo's and Maya's. Link “Leo's_ID” and stress “That's MAYA'S BAG.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "Sue / zoo • bus / buzz",
              "say": [
                "Sue, zoo. bus, buzz."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "Whose bag is it?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Is this your bag?",
                "No, it's my sister's bag.",
                "What's her name?",
                "Rosa. Her ID is inside."
              ],
              "twice": true,
              "answer": "It's Rosa's bag."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Put a possessive before a noun. Add 's to a single owner's name. Before a description, 's can mean is.",
          "textEs": "El posesivo concuerda con el dueño. Usa his para él y her para ella. En Leo's bag, 's indica posesión. En Leo's here, significa is.",
          "example": "Maya's here. Maya's notebook is blue.",
          "words": [
            [
              "my",
              "mi"
            ],
            [
              "your",
              "tu"
            ],
            [
              "his",
              "su (de él)"
            ],
            [
              "her",
              "su (de ella)"
            ],
            [
              "our",
              "nuestro/a"
            ],
            [
              "their",
              "su (de ellos)"
            ],
            [
              "notebook",
              "cuaderno"
            ],
            [
              "keys",
              "llaves"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Two students visit the lost and found in Medellín. Their keys are here. Tom's wallet is still missing."
              ],
              "question": "What is still missing?",
              "answer": "Tom's wallet."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "is this your notebook",
              "answer": "Is this your notebook?"
            },
            {
              "kind": "dictation",
              "say": [
                "My phone is missing."
              ],
              "answer": "My phone is missing."
            },
            {
              "kind": "translate",
              "prompt": "Esa es la carpeta de Ana.",
              "answer": "That is Ana's folder."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "This is my notebook.",
          "es": "Este es mi cuaderno."
        },
        {
          "en": "Is that your bag?",
          "es": "¿Ese es tu bolso?"
        },
        {
          "en": "Luis has his keys.",
          "es": "Luis tiene sus llaves."
        },
        {
          "en": "Eva has her card.",
          "es": "Eva tiene su tarjeta."
        },
        {
          "en": "We need our books.",
          "es": "Necesitamos nuestros libros."
        },
        {
          "en": "They want their phones.",
          "es": "Quieren sus teléfonos."
        },
        {
          "en": "This is Leo's pen.",
          "es": "Este es el bolígrafo de Leo."
        },
        {
          "en": "Maya's here.",
          "es": "Maya está aquí."
        },
        {
          "en": "Where is my wallet?",
          "es": "¿Dónde está mi billetera?"
        },
        {
          "en": "Our teacher is ready.",
          "es": "Nuestra profesora está lista."
        },
        {
          "en": "Her ID is inside.",
          "es": "Su identificación está adentro."
        },
        {
          "en": "His bag is blue.",
          "es": "Su bolso es azul."
        }
      ],
      "choices": [
        "Ana's",
        "blue",
        "her",
        "his",
        "ID",
        "keys",
        "Leo's",
        "Maya's",
        "my",
        "our",
        "phone",
        "teacher",
        "their",
        "wallet",
        "your"
      ],
      "drills": [
        "Our ___ is ready. (Nuestra profesora está lista.)",
        "Eva has ___ card. (Eva tiene su tarjeta.)",
        "This is ___ pen. (Este es el bolígrafo de Leo.)",
        "That is ___ folder. (Esa es la carpeta de Ana.)",
        "Her ___ is inside. (Su identificación está adentro.)",
        "___ here. (Maya está aquí.)",
        "Where is my ___? (¿Dónde está mi billetera?)",
        "We need ___ books. (Necesitamos nuestros libros.)",
        "Luis has ___ keys. (Luis tiene sus llaves.)",
        "They want ___ phones. (Quieren sus teléfonos.)",
        "His bag is ___. (Su bolso es azul.)",
        "Is that ___ bag? (¿Ese es tu bolso?)",
        "This is ___ notebook. (Este es mi cuaderno.)",
        "My ___ is missing. (No encuentro mi teléfono.)",
        "Their ___ are here. (Sus llaves están aquí.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "notebook / your / this / Is"
        },
        {
          "kind": "order",
          "text": "Rosa's / bag / green / is"
        },
        {
          "kind": "order",
          "text": "class / at / Our / starts / eight"
        },
        {
          "kind": "order",
          "text": "Their / keys / teacher / the / has"
        },
        {
          "kind": "order",
          "text": "desk / His / is / phone / the / on"
        },
        {
          "kind": "fix",
          "text": "Luis has he keys."
        },
        {
          "kind": "fix",
          "text": "Eva has she card."
        },
        {
          "kind": "fix",
          "text": "We need we books."
        },
        {
          "kind": "fix",
          "text": "They want they phones."
        },
        {
          "kind": "fix",
          "text": "This is Leo pen."
        }
      ]
    },
    {
      "id": "l03",
      "number": 3,
      "title": "Everyday objects & demonstratives",
      "goal": {
        "es": "Señala objetos cercanos y lejanos en el salón o la oficina.",
        "en": "Point out things near and far in the classroom or office."
      },
      "videoSlot": "U3_L03_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen first. Then say each pair twice. Can you hear the difference? Keep /ɪ/ short in this. Hold /iː/ in these. Link “this_is” and tap “THESE are my KEYS.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "ship / sheep • sit / seat",
              "say": [
                "ship, sheep. sit, seat."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "Where is the charger?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Is this laptop free?",
                "Yes, but the charger is over there.",
                "Is it that black one?",
                "Yes, next to those boxes."
              ],
              "twice": true,
              "answer": "Next to the boxes."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use this and these for things near you. Use that and those for things farther away. Pair this or that with is and these or those with are.",
          "textEs": "Cerca de ti usa this para uno y these para varios. A distancia usa that y those. Glasses lleva verbo plural cuando significa gafas.",
          "example": "This is a mouse. Those are screens.",
          "words": [
            [
              "laptop",
              "portátil"
            ],
            [
              "charger",
              "cargador"
            ],
            [
              "glasses",
              "gafas"
            ],
            [
              "desk",
              "escritorio"
            ],
            [
              "card",
              "tarjeta"
            ],
            [
              "mouse",
              "ratón"
            ],
            [
              "screen",
              "pantalla"
            ],
            [
              "box",
              "caja"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Our lab in Cali has two desks. These glasses are on my desk. That laptop is on Sara's desk."
              ],
              "question": "What is on Sara's desk?",
              "answer": "A laptop."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "these are new laptops",
              "answer": "These are new laptops."
            },
            {
              "kind": "dictation",
              "say": [
                "Is that my bag?"
              ],
              "answer": "Is that my bag?"
            },
            {
              "kind": "translate",
              "prompt": "Esto es un teléfono.",
              "answer": "This is a phone."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "This is my laptop.",
          "es": "Este es mi portátil."
        },
        {
          "en": "That is your desk.",
          "es": "Ese es tu escritorio."
        },
        {
          "en": "These are my keys.",
          "es": "Estas son mis llaves."
        },
        {
          "en": "Those are our books.",
          "es": "Aquellos son nuestros libros."
        },
        {
          "en": "This is a charger.",
          "es": "Esto es un cargador."
        },
        {
          "en": "Those are glasses.",
          "es": "Esas son gafas."
        },
        {
          "en": "Is this your card?",
          "es": "¿Esta es tu tarjeta?"
        },
        {
          "en": "Are those your boxes?",
          "es": "¿Esas son tus cajas?"
        },
        {
          "en": "That screen is new.",
          "es": "Esa pantalla es nueva."
        },
        {
          "en": "This mouse works.",
          "es": "Este ratón funciona."
        },
        {
          "en": "These pens are blue.",
          "es": "Estos bolígrafos son azules."
        },
        {
          "en": "Those chairs are free.",
          "es": "Aquellas sillas están libres."
        }
      ],
      "choices": [
        "a",
        "are",
        "bag",
        "boxes",
        "card",
        "chairs",
        "desks",
        "is",
        "mouse",
        "pens",
        "screen",
        "That",
        "These",
        "This",
        "Those"
      ],
      "drills": [
        "This is ___ phone. (Esto es un teléfono.)",
        "These ___ are blue. (Estos bolígrafos son azules.)",
        "Is this your ___? (¿Esta es tu tarjeta?)",
        "Those ___ are free. (Aquellas sillas están libres.)",
        "Is that my ___? (¿Ese es mi bolso?)",
        "___ is my laptop. (Este es mi portátil.)",
        "This ___ a charger. (Esto es un cargador.)",
        "___ is your desk. (Ese es tu escritorio.)",
        "Are those your ___? (¿Esas son tus cajas?)",
        "These are two ___. (Estos son dos escritorios.)",
        "Those ___ glasses. (Esas son gafas.)",
        "___ are my keys. (Estas son mis llaves.)",
        "That ___ is new. (Esa pantalla es nueva.)",
        "This ___ works. (Este ratón funciona.)",
        "___ are our books. (Aquellos son nuestros libros.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "These / laptops / new / are"
        },
        {
          "kind": "order",
          "text": "your / Is / that / charger"
        },
        {
          "kind": "order",
          "text": "heavy / Those / are / boxes"
        },
        {
          "kind": "order",
          "text": "card / This / is / valid"
        },
        {
          "kind": "order",
          "text": "these / your / glasses / Are"
        },
        {
          "kind": "fix",
          "text": "This are a charger."
        },
        {
          "kind": "fix",
          "text": "Those is glasses."
        },
        {
          "kind": "fix",
          "text": "This are my laptop."
        },
        {
          "kind": "fix",
          "text": "These is my keys."
        },
        {
          "kind": "fix",
          "text": "Those is our books."
        }
      ]
    },
    {
      "id": "l04",
      "number": 4,
      "title": "Appearance & age",
      "goal": {
        "es": "Describe la apariencia y la edad de una persona.",
        "en": "Describe a person's appearance and age."
      },
      "videoSlot": "U3_L04_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen first. Then say each pair twice. Can you hear the difference? Breathe out gently for /h/. Link “she_is” and stress both details in “DARK HAIR, BLUE EYES.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "hair / air • hat / at",
              "say": [
                "hair, air. hat, at."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "Where is the cousin?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "I'm here to meet my cousin.",
                "What does he look like?",
                "He's tall and has glasses.",
                "There he is, by the door."
              ],
              "twice": true,
              "answer": "By the door."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use be for height and age. Use have or has for features. Put an adjective before the noun it describes.",
          "textEs": "Para la edad usa be y el número. Para rasgos usa have o has con un sustantivo. Short describe la estatura en She is short y la longitud en short hair.",
          "example": "She is tall. She has short hair.",
          "words": [
            [
              "tall",
              "alto/a"
            ],
            [
              "short",
              "bajo/a • corto/a"
            ],
            [
              "young",
              "joven"
            ],
            [
              "hair",
              "cabello"
            ],
            [
              "eyes",
              "ojos"
            ],
            [
              "glasses",
              "gafas"
            ],
            [
              "visitor",
              "visitante"
            ],
            [
              "years old",
              "años de edad"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Nora is a visitor in Apartadó. She is nineteen. She has dark hair and green glasses."
              ],
              "question": "How old is Nora?",
              "answer": "She is nineteen."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "my father has gray hair",
              "answer": "My father has gray hair."
            },
            {
              "kind": "dictation",
              "say": [
                "Is your sister tall?"
              ],
              "answer": "Is your sister tall?"
            },
            {
              "kind": "translate",
              "prompt": "Mi hijo tiene diez años.",
              "answer": "My son is ten."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "I am eighteen.",
          "es": "Tengo dieciocho años."
        },
        {
          "en": "She is tall.",
          "es": "Ella es alta."
        },
        {
          "en": "They are young.",
          "es": "Son jóvenes."
        },
        {
          "en": "He has dark hair.",
          "es": "Él tiene el cabello oscuro."
        },
        {
          "en": "We have brown eyes.",
          "es": "Tenemos los ojos cafés."
        },
        {
          "en": "My brother is short.",
          "es": "Mi hermano es bajo."
        },
        {
          "en": "Ana has blue eyes.",
          "es": "Ana tiene los ojos azules."
        },
        {
          "en": "My aunt wears glasses.",
          "es": "Mi tía usa gafas."
        },
        {
          "en": "How old is he?",
          "es": "¿Cuántos años tiene él?"
        },
        {
          "en": "She is twenty years old.",
          "es": "Ella tiene veinte años."
        },
        {
          "en": "The visitor is here.",
          "es": "El visitante está aquí."
        },
        {
          "en": "Leo has curly hair.",
          "es": "Leo tiene el cabello rizado."
        }
      ],
      "choices": [
        "am",
        "are",
        "blue",
        "glasses",
        "green",
        "hair",
        "has",
        "have",
        "is",
        "old",
        "short",
        "tall",
        "ten",
        "visitor",
        "years"
      ],
      "drills": [
        "She is twenty ___ old. (Ella tiene veinte años.)",
        "Her eyes are ___. (Sus ojos son verdes.)",
        "My brother is ___. (Mi hermano es bajo.)",
        "How ___ is he? (¿Cuántos años tiene él?)",
        "Is your sister ___? (¿Tu hermana es alta?)",
        "The ___ is here. (El visitante está aquí.)",
        "I ___ eighteen. (Tengo dieciocho años.)",
        "My son is ___. (Mi hijo tiene diez años.)",
        "They ___ young. (Son jóvenes.)",
        "My aunt wears ___. (Mi tía usa gafas.)",
        "Ana has ___ eyes. (Ana tiene los ojos azules.)",
        "Leo has curly ___. (Leo tiene el cabello rizado.)",
        "She ___ tall. (Ella es alta.)",
        "We ___ brown eyes. (Tenemos los ojos cafés.)",
        "He ___ dark hair. (Él tiene el cabello oscuro.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "gray / My / father / has / hair"
        },
        {
          "kind": "order",
          "text": "cousin / sixteen / your / Is"
        },
        {
          "kind": "order",
          "text": "glasses / wears / black / He"
        },
        {
          "kind": "order",
          "text": "have / eyes / They / dark"
        },
        {
          "kind": "order",
          "text": "How / Sara / old / is"
        },
        {
          "kind": "fix",
          "text": "I is eighteen."
        },
        {
          "kind": "fix",
          "text": "She are tall."
        },
        {
          "kind": "fix",
          "text": "They is young."
        },
        {
          "kind": "fix",
          "text": "He have dark hair."
        },
        {
          "kind": "fix",
          "text": "We has brown eyes."
        }
      ]
    },
    {
      "id": "l05",
      "number": 5,
      "title": "Personality traits & moods",
      "goal": {
        "es": "Describe cómo es una persona y cómo se siente hoy.",
        "en": "Describe what a person is like and how they feel today."
      },
      "videoSlot": "U3_L05_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen first. Then say each pair twice. Can you hear the difference? Hold the vowel in feel. Tap the strong syllables in “FRIENDly, reSPONsible, PUNCtual.” Link “ready_at” in “READY at NINE.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "feel / fill • leave / live",
              "say": [
                "feel, fill. leave, live."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "How does the team feel?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "How is the team today?",
                "We're a little tired.",
                "Is Lina ready for the shift?",
                "Yes, she's ready and very calm."
              ],
              "twice": true,
              "answer": "A little tired."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Put an adjective after be or before a noun. Use very or really for emphasis and a little for a small degree.",
          "textEs": "El adjetivo va después de be o antes del sustantivo. No cambia en plural. Usa very o really para intensificar y a little para suavizar.",
          "example": "He is calm. They are calm students.",
          "words": [
            [
              "friendly",
              "amable"
            ],
            [
              "punctual",
              "puntual"
            ],
            [
              "responsible",
              "responsable"
            ],
            [
              "calm",
              "tranquilo/a"
            ],
            [
              "tired",
              "cansado/a"
            ],
            [
              "busy",
              "ocupado/a"
            ],
            [
              "ready",
              "listo/a"
            ],
            [
              "patient",
              "paciente"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Juan works at a café in Medellín. He is usually cheerful. Today he is nervous about his first English class."
              ],
              "question": "Why is Juan nervous?",
              "answer": "It's his first English class."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "the new assistant is friendly",
              "answer": "The new assistant is friendly."
            },
            {
              "kind": "dictation",
              "say": [
                "Is your friend happy?"
              ],
              "answer": "Is your friend happy?"
            },
            {
              "kind": "translate",
              "prompt": "Hoy llegamos temprano.",
              "answer": "We are early today."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "Our teacher is friendly.",
          "es": "Nuestra profesora es amable."
        },
        {
          "en": "Leo is always punctual.",
          "es": "Leo siempre es puntual."
        },
        {
          "en": "She is a responsible student.",
          "es": "Es una estudiante responsable."
        },
        {
          "en": "My team is calm.",
          "es": "Mi equipo está tranquilo."
        },
        {
          "en": "I am tired today.",
          "es": "Hoy estoy cansado."
        },
        {
          "en": "We are busy now.",
          "es": "Estamos ocupados ahora."
        },
        {
          "en": "Are you ready?",
          "es": "¿Estás listo?"
        },
        {
          "en": "He is very patient.",
          "es": "Él es muy paciente."
        },
        {
          "en": "I am a little nervous.",
          "es": "Estoy un poco nerviosa."
        },
        {
          "en": "They are really happy.",
          "es": "Están muy contentos."
        },
        {
          "en": "She is a kind person.",
          "es": "Es una persona bondadosa."
        },
        {
          "en": "Our new tutor is patient.",
          "es": "Nuestro nuevo tutor es paciente."
        }
      ],
      "choices": [
        "busy",
        "calm",
        "early",
        "friendly",
        "happy",
        "kind",
        "little",
        "patient",
        "punctual",
        "quiet",
        "ready",
        "really",
        "responsible",
        "tired",
        "very"
      ],
      "drills": [
        "She is a ___ student. (Es una estudiante responsable.)",
        "My team is ___. (Mi equipo está tranquilo.)",
        "My boss is ___. (Mi jefe es callado.)",
        "We are ___ today. (Hoy llegamos temprano.)",
        "Is your friend ___? (¿Tu amiga está contenta?)",
        "Leo is always ___. (Leo siempre es puntual.)",
        "Are you ___? (¿Estás listo?)",
        "He is ___ patient. (Él es muy paciente.)",
        "Our teacher is ___. (Nuestra profesora es amable.)",
        "I am a ___ nervous. (Estoy un poco nerviosa.)",
        "She is a ___ person. (Es una persona bondadosa.)",
        "We are ___ now. (Estamos ocupados ahora.)",
        "Our new tutor is ___. (Nuestro nuevo tutor es paciente.)",
        "I am ___ today. (Hoy estoy cansado.)",
        "They are ___ happy. (Están muy contentos.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "assistant / The / friendly / new / is"
        },
        {
          "kind": "order",
          "text": "today / busy / Are / they"
        },
        {
          "kind": "order",
          "text": "tired / am / I / a / little"
        },
        {
          "kind": "order",
          "text": "punctual / are / Our / students"
        },
        {
          "kind": "order",
          "text": "is / a / He / calm / person"
        },
        {
          "kind": "fix",
          "text": "Our teacher are friendly."
        },
        {
          "kind": "fix",
          "text": "Leo am always punctual."
        },
        {
          "kind": "fix",
          "text": "She are a responsible student."
        },
        {
          "kind": "fix",
          "text": "My team am calm."
        },
        {
          "kind": "fix",
          "text": "I is tired today."
        }
      ]
    },
    {
      "id": "l06",
      "number": 6,
      "title": "Expressing needs & wants",
      "goal": {
        "es": "Pide lo que necesitas y di lo que quieres hacer.",
        "en": "Ask for what you need and say what you want to do."
      },
      "videoSlot": "U3_L06_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen first. Then say each pair twice. Can you hear the difference? Keep the final /d/ in need. Link “need_a.” Listen for a softer “to” in “I WANT to GO.” Write want to in full.",
          "practice": [
            {
              "kind": "repeat",
              "show": "need / neat • seed / seat",
              "say": [
                "need, neat. seed, seat."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "Why does the student need a cable?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "What do you need for the lab?",
                "I need a cable.",
                "Do you want to borrow one?",
                "Yes, please. I need to test this screen."
              ],
              "twice": true,
              "answer": "To test a screen."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use need or want before a noun. Add to before an action. With he, she or a single name, add s to need or want in positive statements.",
          "textEs": "Usa need para una necesidad y want para un deseo. Antes de un verbo agrega to. Después de does usa la forma sin s.",
          "example": "He needs a pen. He wants to write.",
          "words": [
            [
              "need",
              "necesitar"
            ],
            [
              "want",
              "querer"
            ],
            [
              "pen",
              "bolígrafo"
            ],
            [
              "practice",
              "practicar"
            ],
            [
              "print",
              "imprimir"
            ],
            [
              "use",
              "usar"
            ],
            [
              "borrow",
              "pedir prestado/a"
            ],
            [
              "tool",
              "herramienta"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "Sara studies in Urabá. She needs a computer for class. She wants to practice at home tonight."
              ],
              "question": "Where does Sara want to practice?",
              "answer": "At home."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "she needs to study",
              "answer": "She needs to study."
            },
            {
              "kind": "dictation",
              "say": [
                "They need to work today."
              ],
              "answer": "They need to work today."
            },
            {
              "kind": "translate",
              "prompt": "Necesitamos un cable.",
              "answer": "We need a cable."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "I need a pen.",
          "es": "Necesito un bolígrafo."
        },
        {
          "en": "We want new books.",
          "es": "Queremos libros nuevos."
        },
        {
          "en": "He needs a tool.",
          "es": "Él necesita una herramienta."
        },
        {
          "en": "She wants a phone.",
          "es": "Ella quiere un teléfono."
        },
        {
          "en": "I need to print this.",
          "es": "Necesito imprimir esto."
        },
        {
          "en": "They want to practice.",
          "es": "Quieren practicar."
        },
        {
          "en": "Can I borrow a pencil?",
          "es": "¿Me prestas un lápiz?"
        },
        {
          "en": "We need to use the lab.",
          "es": "Necesitamos usar el laboratorio."
        },
        {
          "en": "Do you need help?",
          "es": "¿Necesitas ayuda?"
        },
        {
          "en": "Does Leo want tea?",
          "es": "¿Leo quiere té?"
        },
        {
          "en": "I don't want coffee.",
          "es": "No quiero café."
        },
        {
          "en": "Maya doesn't need a bag.",
          "es": "Maya no necesita un bolso."
        }
      ],
      "choices": [
        "borrow",
        "cable",
        "Do",
        "Does",
        "doesn't",
        "don't",
        "learn",
        "need",
        "needs",
        "practice",
        "to",
        "use",
        "want",
        "wants",
        "work"
      ],
      "drills": [
        "Can I ___ a pencil? (¿Me prestas un lápiz?)",
        "___ you need help? (¿Necesitas ayuda?)",
        "They need to ___ today. (Necesitan trabajar hoy.)",
        "Maya ___ need a bag. (Maya no necesita un bolso.)",
        "She ___ a phone. (Ella quiere un teléfono.)",
        "I ___ want coffee. (No quiero café.)",
        "They want to ___. (Quieren practicar.)",
        "He ___ a tool. (Él necesita una herramienta.)",
        "I want to ___ English. (Quiero aprender inglés.)",
        "I ___ a pen. (Necesito un bolígrafo.)",
        "I need ___ print this. (Necesito imprimir esto.)",
        "We need to ___ the lab. (Necesitamos usar el laboratorio.)",
        "We ___ new books. (Queremos libros nuevos.)",
        "___ Leo want tea? (¿Leo quiere té?)",
        "We need a ___. (Necesitamos un cable.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "study / She / needs / to"
        },
        {
          "kind": "order",
          "text": "want / he / notebook / Does / a"
        },
        {
          "kind": "order",
          "text": "print / to / want / We / a / map"
        },
        {
          "kind": "order",
          "text": "help / your / need / I"
        },
        {
          "kind": "order",
          "text": "tools / They / need / two"
        },
        {
          "kind": "fix",
          "text": "I needs a pen."
        },
        {
          "kind": "fix",
          "text": "We wants new books."
        },
        {
          "kind": "fix",
          "text": "He need a tool."
        },
        {
          "kind": "fix",
          "text": "She want a phone."
        },
        {
          "kind": "fix",
          "text": "I need for print this."
        }
      ]
    },
    {
      "id": "l07",
      "number": 7,
      "title": "There is, there are & quantities",
      "goal": {
        "es": "Pregunta qué hay disponible y en qué cantidad.",
        "en": "Ask what is available and how many there are."
      },
      "videoSlot": "U3_L07_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen first. Then say each pair twice. Can you hear the difference? Start chair with a short stop before the air flows. Link “there_is” and “there_are.” Tap “TWO CHAIRS” in “There are TWO CHAIRS.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "chair / share • chip / ship",
              "say": [
                "chair, share. chip, ship."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "How many chairs are there?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Is there a bed in the clinic?",
                "Yes, there is.",
                "How many chairs are there?",
                "There are four chairs and one table."
              ],
              "twice": true,
              "answer": "Four."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Use there is for one and there are for more than one. Put is or are first in questions. Use some in positive statements and any in most questions and negatives.",
          "textEs": "Hay se expresa con there is o there are según la cantidad. Para contar usa How many con el sustantivo en plural. A lot of indica una cantidad grande.",
          "example": "Are there any masks? There aren't any masks.",
          "words": [
            [
              "chair",
              "silla"
            ],
            [
              "table",
              "mesa"
            ],
            [
              "bed",
              "cama"
            ],
            [
              "glove",
              "guante"
            ],
            [
              "mask",
              "tapabocas"
            ],
            [
              "room",
              "sala"
            ],
            [
              "some",
              "algunos/as"
            ],
            [
              "any",
              "algún/ningún"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "There is a clinic on campus in Cali. There are some gloves in the box. There aren't any masks."
              ],
              "question": "What is missing from the clinic?",
              "answer": "Masks."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "there are nine chairs",
              "answer": "There are nine chairs."
            },
            {
              "kind": "dictation",
              "say": [
                "Are there two doors?"
              ],
              "answer": "Are there two doors?"
            },
            {
              "kind": "translate",
              "prompt": "Aquí hay una cama.",
              "answer": "There is a bed here."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "There is a desk.",
          "es": "Hay un escritorio."
        },
        {
          "en": "There are two beds.",
          "es": "Hay dos camas."
        },
        {
          "en": "There are some gloves.",
          "es": "Hay unos guantes."
        },
        {
          "en": "Are there any masks?",
          "es": "¿Hay tapabocas?"
        },
        {
          "en": "There isn't a table.",
          "es": "No hay ninguna mesa."
        },
        {
          "en": "There aren't any chairs.",
          "es": "No hay sillas."
        },
        {
          "en": "How many rooms are there?",
          "es": "¿Cuántas salas hay?"
        },
        {
          "en": "There are a lot of books.",
          "es": "Hay muchos libros."
        },
        {
          "en": "Is there a clinic?",
          "es": "¿Hay una enfermería?"
        },
        {
          "en": "There is one box.",
          "es": "Hay una caja."
        },
        {
          "en": "There are three tables.",
          "es": "Hay tres mesas."
        },
        {
          "en": "There are six students.",
          "es": "Hay seis estudiantes."
        }
      ],
      "choices": [
        "any",
        "are",
        "aren't",
        "bed",
        "clinic",
        "doors",
        "five",
        "is",
        "isn't",
        "lot",
        "many",
        "one",
        "some",
        "students",
        "tables"
      ],
      "drills": [
        "Are there ___ masks? (¿Hay tapabocas?)",
        "There is a ___ here. (Aquí hay una cama.)",
        "Are there two ___? (¿Hay dos puertas?)",
        "There are a ___ of books. (Hay muchos libros.)",
        "There are six ___. (Hay seis estudiantes.)",
        "There ___ a table. (No hay ninguna mesa.)",
        "There are ___ pens. (Hay cinco bolígrafos.)",
        "There is ___ box. (Hay una caja.)",
        "Is there a ___? (¿Hay una enfermería?)",
        "There ___ two beds. (Hay dos camas.)",
        "There ___ a desk. (Hay un escritorio.)",
        "There are three ___. (Hay tres mesas.)",
        "How ___ rooms are there? (¿Cuántas salas hay?)",
        "There are ___ gloves. (Hay unos guantes.)",
        "There ___ any chairs. (No hay sillas.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "nine / There / are / chairs"
        },
        {
          "kind": "order",
          "text": "a / computer / Is / there"
        },
        {
          "kind": "order",
          "text": "are / masks / some / There"
        },
        {
          "kind": "order",
          "text": "phone / There / a / isn't"
        },
        {
          "kind": "order",
          "text": "many / desks / How / are / there"
        },
        {
          "kind": "fix",
          "text": "There are a desk."
        },
        {
          "kind": "fix",
          "text": "There is two beds."
        },
        {
          "kind": "fix",
          "text": "There are a gloves."
        },
        {
          "kind": "fix",
          "text": "Are there a masks?"
        },
        {
          "kind": "fix",
          "text": "There aren't a table."
        }
      ]
    },
    {
      "id": "l08",
      "number": 8,
      "title": "Prices, shopping & payment",
      "goal": {
        "es": "Pregunta precios, paga y revisa tu cambio.",
        "en": "Ask about prices, pay and check your change."
      },
      "videoSlot": "U3_L08_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y contraste de sonidos",
          "text": "Listen first. Then say each pair twice. Can you hear the difference? Stress the end of thirTEEN and the start of THIRty. Link “how_much_is_it” and tap “FIVE THOUSAND PESOS.”",
          "practice": [
            {
              "kind": "repeat",
              "show": "thirteen / thirty • fourteen / forty",
              "say": [
                "thirteen, thirty. fourteen, forty."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "How much is the folder?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "How much is this folder?",
                "It's 4,000 pesos.",
                "Can I pay by card?",
                "Yes. Here's your receipt."
              ],
              "twice": true,
              "answer": "4,000 pesos."
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática, vocabulario y lectura",
          "text": "Ask How much is for one item and How much are for several. Answer with It's or They're. Say in cash or by card.",
          "textEs": "Pregunta por el precio con How much. Usa is para un artículo y are para varios. En inglés, la coma separa los millares en estos precios en pesos colombianos.",
          "example": "How much are these pens? They're 3,000 pesos in total.",
          "words": [
            [
              "price",
              "precio"
            ],
            [
              "cash",
              "efectivo"
            ],
            [
              "card",
              "tarjeta"
            ],
            [
              "change",
              "cambio"
            ],
            [
              "receipt",
              "recibo"
            ],
            [
              "discount",
              "descuento"
            ],
            [
              "total",
              "total"
            ],
            [
              "pay",
              "pagar"
            ]
          ],
          "practice": [
            {
              "kind": "reading",
              "say": [
                "At the campus store in Apartadó, a notebook costs 5,000 pesos. Luis pays 10,000 pesos in cash. He gets a receipt."
              ],
              "question": "How much change does Luis get?",
              "answer": "5,000 pesos."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura, dictado y corrección",
          "practice": [
            {
              "kind": "edit",
              "prompt": "how much is this notebook",
              "answer": "How much is this notebook?"
            },
            {
              "kind": "dictation",
              "say": [
                "These are thirty pesos each."
              ],
              "answer": "These are thirty pesos each."
            },
            {
              "kind": "translate",
              "prompt": "¿Puedo pagar aquí?",
              "answer": "Can I pay here?"
            }
          ]
        }
      ],
      "models": [
        {
          "en": "How much is this?",
          "es": "¿Cuánto cuesta esto?"
        },
        {
          "en": "How much are those pens?",
          "es": "¿Cuánto cuestan esos bolígrafos?"
        },
        {
          "en": "How much is that bag?",
          "es": "¿Cuánto cuesta ese bolso?"
        },
        {
          "en": "It's 2,000 pesos.",
          "es": "Cuesta 2.000 pesos."
        },
        {
          "en": "They're 6,000 pesos.",
          "es": "Cuestan 6.000 pesos."
        },
        {
          "en": "Can I pay by card?",
          "es": "¿Puedo pagar con tarjeta?"
        },
        {
          "en": "I pay in cash.",
          "es": "Pago en efectivo."
        },
        {
          "en": "Here is your change.",
          "es": "Aquí tiene su cambio."
        },
        {
          "en": "I need a receipt.",
          "es": "Necesito un recibo."
        },
        {
          "en": "Is there a discount?",
          "es": "¿Hay descuento?"
        },
        {
          "en": "What's the total?",
          "es": "¿Cuál es el total?"
        },
        {
          "en": "The price is low.",
          "es": "El precio es bajo."
        }
      ],
      "choices": [
        "are",
        "card",
        "cash",
        "change",
        "discount",
        "five",
        "is",
        "It's",
        "much",
        "pay",
        "price",
        "receipt",
        "They're",
        "thirty",
        "total"
      ],
      "drills": [
        "That costs ___ thousand pesos. (Eso cuesta cinco mil pesos.)",
        "Is there a ___? (¿Hay descuento?)",
        "Here is your ___. (Aquí tiene su cambio.)",
        "What's the ___? (¿Cuál es el total?)",
        "Can I ___ here? (¿Puedo pagar aquí?)",
        "___ 6,000 pesos. (Cuestan 6.000 pesos.)",
        "I need a ___. (Necesito un recibo.)",
        "The ___ is low. (El precio es bajo.)",
        "How much ___ those pens? (¿Cuánto cuestan esos bolígrafos?)",
        "How ___ is this? (¿Cuánto cuesta esto?)",
        "These are ___ pesos each. (Estos cuestan treinta pesos cada uno.)",
        "How much ___ that bag? (¿Cuánto cuesta ese bolso?)",
        "I pay in ___. (Pago en efectivo.)",
        "Can I pay by ___? (¿Puedo pagar con tarjeta?)",
        "___ 2,000 pesos. (Cuesta 2.000 pesos.)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "How / is / much / notebook / this"
        },
        {
          "kind": "order",
          "text": "pay / Can / card / we / by"
        },
        {
          "kind": "order",
          "text": "books / are / Those / expensive"
        },
        {
          "kind": "order",
          "text": "I / want / receipt / a"
        },
        {
          "kind": "order",
          "text": "thousand / total / is / The / pesos / ten"
        },
        {
          "kind": "fix",
          "text": "How many is this?"
        },
        {
          "kind": "fix",
          "text": "How much is those pens?"
        },
        {
          "kind": "fix",
          "text": "How much are that bag?"
        },
        {
          "kind": "fix",
          "text": "Can I pays by card?"
        },
        {
          "kind": "fix",
          "text": "I pays in cash."
        }
      ]
    }
  ],
  "capstone": {
    "title": {
      "es": "Simulación final · Campus supply & visitor desk",
      "en": "Final simulation · Campus supply & visitor desk"
    },
    "scene": {
      "es": "Estás en un instituto técnico de Apartadó. Busca a tu hermana Ana y compra materiales para su clase. Responde a la persona que atiende con los datos de tu ficha.",
      "en": "You are at a technical institute in Apartadó. Meet your sister Ana and buy supplies for her class. Answer the clerk with the information on your card."
    },
    "notes": "Ana is 18. She has short dark hair and green glasses. She is usually calm, but today she is nervous. The blue bag beside you is hers. You need two notebooks and one pen. You want a red pen, but a blue one is fine. You have 20,000 Colombian pesos in cash.",
    "reviewLessons": [
      1,
      4,
      2,
      2,
      7,
      6,
      6,
      8,
      8,
      8
    ],
    "turns": [
      {
        "turn": 1,
        "prompt": "Hello! Who are you here to meet? How old is she?"
      },
      {
        "turn": 2,
        "prompt": "What does she look like? How does she feel today?",
        "hint": {
          "es": "Describe su cabello, sus gafas y su estado de ánimo.",
          "en": "Describe her hair, her glasses and her mood."
        }
      },
      {
        "turn": 3,
        "prompt": "Is that black bag hers?"
      },
      {
        "turn": 4,
        "prompt": "Which bag is hers?"
      },
      {
        "turn": 5,
        "prompt": "What do you need for class?",
        "hint": {
          "es": "Pregunta primero si hay cuadernos.",
          "en": "First, ask if there are any notebooks."
        }
      },
      {
        "turn": 6,
        "prompt": "Yes, there are four. What would you like?",
        "hint": {
          "es": "Pide las cantidades de tu ficha.",
          "en": "Ask for the quantities on your card."
        }
      },
      {
        "turn": 7,
        "prompt": "We only have blue pens. Is blue OK?"
      },
      {
        "turn": 8,
        "prompt": "What would you like to know about the prices?",
        "hint": {
          "es": "Pregunta el precio.",
          "en": "Ask for the price."
        }
      },
      {
        "turn": 9,
        "prompt": "The notebooks are 6,000 pesos each. The blue pen is 2,000 pesos. How much is that altogether? How would you like to pay?"
      },
      {
        "turn": 10,
        "prompt": "How much change do you get?",
        "hint": {
          "es": "Pagas con 20.000 pesos.",
          "en": "You pay with 20,000 pesos."
        }
      }
    ]
  }
};
