// Unit 5 course content, from Skillbridge_Unit_5_Illustrated.pdf (77 pages). Production notes are left out. Part A is
// multiple choice: each item gives two options. Answer keys are not here: the backend grades each attempt
// (backend/src/data/unit5Answers.js, same order).

export const UNIT5 = {
  "number": 5,
  "name": {
    "es": "Lugares, transporte e indicaciones",
    "en": "Places in town, transportation and directions"
  },
  "cefr": "A1",
  "introVideoSlot": "U5_INTRO_20S",
  "capstoneVideoSlot": "U5_CAP_VID",
  "lessons": [
    {
      "id": "l01",
      "number": 1,
      "title": "Places in Town & Public Services",
      "goal": {
        "es": "Haz un inventario de servicios del barrio.",
        "en": "Take an inventory of the services in your neighborhood."
      },
      "videoSlot": "U5_L01_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación",
          "text": "Une there y la vocal siguiente. En there's a, deja que la z se una a la a.",
          "practice": [
            {
              "kind": "repeat",
              "show": "there's a clinic / there are two banks",
              "say": [
                "there's a clinic",
                "there are two banks"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "¿Qué hay cerca? ¿Qué servicio falta?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "At the clinic we have a new office. There's a bank nearby. There are two bus stops, but there isn't a pharmacy."
              ],
              "twice": true,
              "answer": "A bank / A pharmacy"
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática en contexto",
          "text": "Hay se traduce según lo que sigue. Usa there is con un lugar y there are con varios. Para negar, usa isn't a o aren't any.",
          "example": "There is a clinic nearby. / There are two bus stops."
        },
        {
          "name": "Prof. David",
          "focus": "Dictado",
          "text": "Escucha dos veces y escribe lo que oyes. Separa las palabras de there are y revisa la s de los plurales.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "There are two clinics on Oak Street."
              ],
              "answer": "There are two clinics on Oak Street."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "There is a clinic nearby.",
          "es": "Hay una clínica cerca."
        },
        {
          "en": "There are two bus stops.",
          "es": "Hay dos paradas de autobús."
        },
        {
          "en": "There is a bank here.",
          "es": "Aquí hay un banco."
        },
        {
          "en": "There is an office upstairs.",
          "es": "Hay una oficina arriba."
        },
        {
          "en": "There are three parks in town.",
          "es": "Hay tres parques en el pueblo."
        },
        {
          "en": "There isn't a pharmacy here.",
          "es": "Aquí no hay farmacia."
        },
        {
          "en": "There aren't any hotels nearby.",
          "es": "No hay hoteles cerca."
        },
        {
          "en": "There's a library on Pine Street.",
          "es": "Hay una biblioteca en la calle Pine."
        },
        {
          "en": "There are four schools downtown.",
          "es": "Hay cuatro escuelas en el centro."
        },
        {
          "en": "There is one station in town.",
          "es": "Hay una estación en el pueblo."
        },
        {
          "en": "There's a post office nearby.",
          "es": "Hay una oficina de correos cerca."
        },
        {
          "en": "There are two clinics on Oak Street.",
          "es": "Hay dos clínicas en la calle Oak."
        }
      ],
      "drills": [
        {
          "text": "There ___ a clinic nearby.",
          "options": [
            "are",
            "is"
          ]
        },
        {
          "text": "There ___ two bus stops.",
          "options": [
            "is",
            "are"
          ]
        },
        {
          "text": "There is ___ bank here.",
          "options": [
            "a",
            "an"
          ]
        },
        {
          "text": "There is ___ office upstairs.",
          "options": [
            "a",
            "an"
          ]
        },
        {
          "text": "There are three ___ in town.",
          "options": [
            "park",
            "parks"
          ]
        },
        {
          "text": "There ___ a pharmacy here.",
          "options": [
            "aren't",
            "isn't"
          ]
        },
        {
          "text": "There aren't ___ hotels nearby.",
          "options": [
            "a",
            "any"
          ]
        },
        {
          "text": "There's a ___ on Pine Street.",
          "options": [
            "libraries",
            "library"
          ]
        },
        {
          "text": "There ___ four schools downtown.",
          "options": [
            "are",
            "is"
          ]
        },
        {
          "text": "There is one ___ in town.",
          "options": [
            "stations",
            "station"
          ]
        },
        {
          "text": "There's a post ___ nearby.",
          "options": [
            "offices",
            "office"
          ]
        },
        {
          "text": "There are two ___ on Oak Street.",
          "options": [
            "clinic",
            "clinics"
          ]
        },
        {
          "text": "There ___ a hospital downtown.",
          "options": [
            "are",
            "is"
          ]
        },
        {
          "text": "There aren't any ___ here.",
          "options": [
            "bank",
            "banks"
          ]
        },
        {
          "text": "There is ___ airport nearby.",
          "options": [
            "a",
            "an"
          ]
        }
      ],
      "items": [
        {
          "kind": "order",
          "text": "There / clinic / a / is / nearby"
        },
        {
          "kind": "order",
          "text": "There / stops / two / bus / are"
        },
        {
          "kind": "order",
          "text": "here / bank / a / is / There"
        },
        {
          "kind": "order",
          "text": "is / office / There / upstairs / an"
        },
        {
          "kind": "order",
          "text": "town / parks / are / in / There / three"
        },
        {
          "kind": "fix",
          "text": "There aren't a pharmacy here."
        },
        {
          "kind": "fix",
          "text": "There aren't a hotels nearby."
        },
        {
          "kind": "fix",
          "text": "There's a libraries on Pine Street."
        },
        {
          "kind": "fix",
          "text": "There is four schools downtown."
        },
        {
          "kind": "fix",
          "text": "There is one stations in town."
        }
      ]
    },
    {
      "id": "l02",
      "number": 2,
      "title": "Asking About Locations",
      "goal": {
        "es": "Pregunta por un servicio en una recepción.",
        "en": "Ask about a service at a reception desk."
      },
      "videoSlot": "U5_L02_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación",
          "text": "Eleva ligeramente el tono al final de una pregunta de sí o no. Resalta el lugar.",
          "practice": [
            {
              "kind": "repeat",
              "show": "Is there a bank? / Are there any stores?",
              "say": [
                "Is there a bank?",
                "Are there any stores?"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "¿Dónde está el baño? ¿Qué busca el visitante en el banco?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Welcome to City Hall. Yes, there's a restroom near the stairs. No, there aren't any ATMs here. Try the bank on Main Street."
              ],
              "twice": true,
              "answer": "Near the stairs / An ATM"
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática en contexto",
          "text": "Para preguntar, coloca is o are antes de there. Usa any con plurales en preguntas neutras. En respuestas breves conserva there y el verbo.",
          "example": "Is there a bank nearby? / Are there any stores here?"
        },
        {
          "name": "Prof. David",
          "focus": "Dictado",
          "text": "Escucha dos veces y escribe lo que oyes. Empieza la pregunta con mayúscula y ciérrala con un solo signo de interrogación.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "Are there any stores here?"
              ],
              "answer": "Are there any stores here?"
            }
          ]
        }
      ],
      "models": [
        {
          "en": "Is there a bank nearby?",
          "es": "¿Hay un banco cerca?"
        },
        {
          "en": "Are there any stores here?",
          "es": "¿Hay tiendas aquí?"
        },
        {
          "en": "Is there a bus stop outside?",
          "es": "¿Hay una parada de autobús afuera?"
        },
        {
          "en": "Are there any cafés downtown?",
          "es": "¿Hay cafeterías en el centro?"
        },
        {
          "en": "Is there an ATM inside?",
          "es": "¿Hay un cajero automático adentro?"
        },
        {
          "en": "Yes, there is a clinic.",
          "es": "Sí, hay una clínica."
        },
        {
          "en": "No, there aren't any taxis.",
          "es": "No, no hay taxis."
        },
        {
          "en": "Is there a park nearby?",
          "es": "¿Hay un parque cerca?"
        },
        {
          "en": "Are there two exits here?",
          "es": "¿Hay dos salidas aquí?"
        },
        {
          "en": "Is there a restroom upstairs?",
          "es": "¿Hay un baño arriba?"
        },
        {
          "en": "Is there a gym?",
          "es": "Yes, there is. ¿Hay gimnasio? Sí."
        },
        {
          "en": "Are there lockers?",
          "es": "Yes, there are. ¿Hay casilleros? Sí."
        }
      ],
      "drills": [
        {
          "text": "___ there a bank nearby?",
          "options": [
            "Is",
            "Are"
          ]
        },
        {
          "text": "___ there any stores here?",
          "options": [
            "Are",
            "Is"
          ]
        },
        {
          "text": "Is ___ a bus stop outside?",
          "options": [
            "there",
            "their"
          ]
        },
        {
          "text": "Are there ___ cafés downtown?",
          "options": [
            "a",
            "any"
          ]
        },
        {
          "text": "Is there ___ ATM inside?",
          "options": [
            "an",
            "a"
          ]
        },
        {
          "text": "Yes, there ___ a clinic.",
          "options": [
            "are",
            "is"
          ]
        },
        {
          "text": "No, there ___ any taxis.",
          "options": [
            "aren't",
            "isn't"
          ]
        },
        {
          "text": "Is there a ___ nearby?",
          "options": [
            "parks",
            "park"
          ]
        },
        {
          "text": "Are there two ___ here?",
          "options": [
            "exits",
            "exit"
          ]
        },
        {
          "text": "Is there ___ restroom upstairs?",
          "options": [
            "a",
            "an"
          ]
        },
        {
          "text": "Is there a gym? Yes, there ___.",
          "options": [
            "are",
            "is"
          ]
        },
        {
          "text": "Are there lockers? Yes, there ___.",
          "options": [
            "is",
            "are"
          ]
        },
        {
          "text": "Is there a pool? No, there ___.",
          "options": [
            "aren't",
            "isn't"
          ]
        },
        {
          "text": "Are there ___ offices here?",
          "options": [
            "an",
            "any"
          ]
        },
        {
          "text": "___ there an elevator?",
          "options": [
            "Is",
            "Are"
          ]
        }
      ],
      "items": [
        {
          "kind": "order",
          "text": "a / bank / nearby / there / Is"
        },
        {
          "kind": "order",
          "text": "Are / there / here / stores / any"
        },
        {
          "kind": "order",
          "text": "bus / outside / Is / stop / a / there"
        },
        {
          "kind": "order",
          "text": "cafés / downtown / any / there / Are"
        },
        {
          "kind": "order",
          "text": "Is / an / inside / ATM / there"
        },
        {
          "kind": "fix",
          "text": "Yes, there are a clinic."
        },
        {
          "kind": "fix",
          "text": "No, there isn't any taxis."
        },
        {
          "kind": "fix",
          "text": "Is there a parks nearby?"
        },
        {
          "kind": "fix",
          "text": "Are there two exit here?"
        },
        {
          "kind": "fix",
          "text": "Is there an restroom upstairs?"
        }
      ]
    },
    {
      "id": "l03",
      "number": 3,
      "title": "Prepositions of Place & Street Layout",
      "goal": {
        "es": "Ubica una oficina con una calle, un número y un punto de referencia.",
        "en": "Locate an office with a street, a number and a landmark."
      },
      "videoSlot": "U5_L03_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación",
          "text": "Pronuncia cada grupo de corrido. Enlaza la consonante final de front con of.",
          "practice": [
            {
              "kind": "repeat",
              "show": "in front of the bank / across from the park",
              "say": [
                "in front of the bank",
                "across from the park"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "¿Cuál es la dirección? ¿Qué hay enfrente?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Our office is at 15 Oak Street. It's between a café and a bank. The park is across from our office. The parking lot is behind us."
              ],
              "twice": true,
              "answer": "15 Oak Street / The park"
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática en contexto",
          "text": "Usa on con el nombre de la calle y at con la dirección exacta. Between enlaza dos referencias con and. Across from indica el lado opuesto.",
          "example": "The bank is on Oak Street. / We're at 15 Oak Street."
        },
        {
          "name": "Prof. David",
          "focus": "Dictado",
          "text": "Escucha dos veces y escribe lo que oyes. Escribe el número antes de la calle. Usa mayúsculas en Oak Street.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "The office is at 15 Oak Street."
              ],
              "answer": "The office is at 15 Oak Street."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "The bank is on Oak Street.",
          "es": "El banco está en la calle Oak."
        },
        {
          "en": "We're at 15 Oak Street.",
          "es": "Estamos en el número 15 de la calle Oak."
        },
        {
          "en": "The café is next to the bank.",
          "es": "La cafetería está al lado del banco."
        },
        {
          "en": "The park is across from the office.",
          "es": "El parque está frente a la oficina."
        },
        {
          "en": "The stop is in front of the store.",
          "es": "La parada está delante de la tienda."
        },
        {
          "en": "The gym is between two shops.",
          "es": "El gimnasio está entre dos tiendas."
        },
        {
          "en": "The hotel is on the corner of Pine and Main.",
          "es": "El hotel está en la esquina de Pine y Main."
        },
        {
          "en": "The lot is behind the office.",
          "es": "El estacionamiento está detrás de la oficina."
        },
        {
          "en": "The store is between the bank and the café.",
          "es": "La tienda está entre el banco y la cafetería."
        },
        {
          "en": "The bus stops at the corner.",
          "es": "El autobús para en la esquina."
        },
        {
          "en": "The library is near the school.",
          "es": "La biblioteca está cerca de la escuela."
        },
        {
          "en": "Our door is on the left.",
          "es": "Nuestra puerta está a la izquierda."
        }
      ],
      "drills": [
        {
          "text": "The bank is ___ Oak Street.",
          "options": [
            "at",
            "on"
          ]
        },
        {
          "text": "We're ___ 15 Oak Street.",
          "options": [
            "at",
            "on"
          ]
        },
        {
          "text": "The café is next ___ the bank.",
          "options": [
            "of",
            "to"
          ]
        },
        {
          "text": "The park is across ___ the office.",
          "options": [
            "to",
            "from"
          ]
        },
        {
          "text": "The stop is in front ___ the store.",
          "options": [
            "at",
            "of"
          ]
        },
        {
          "text": "The gym is ___ two shops.",
          "options": [
            "between",
            "among"
          ]
        },
        {
          "text": "The hotel is on the corner ___ Pine and Main.",
          "options": [
            "of",
            "to"
          ]
        },
        {
          "text": "The lot is ___ the office.",
          "options": [
            "behind",
            "behind of"
          ]
        },
        {
          "text": "The store is between the bank ___ the café.",
          "options": [
            "to",
            "and"
          ]
        },
        {
          "text": "The bus stops ___ the corner.",
          "options": [
            "to",
            "at"
          ]
        },
        {
          "text": "The library is ___ the school.",
          "options": [
            "near",
            "near of"
          ]
        },
        {
          "text": "Our door is ___ the left.",
          "options": [
            "in",
            "on"
          ]
        },
        {
          "text": "The clinic is next ___ the hotel.",
          "options": [
            "to",
            "at"
          ]
        },
        {
          "text": "Meet me ___ 40 Pine Street.",
          "options": [
            "at",
            "on"
          ]
        },
        {
          "text": "The sign is in front ___ the door.",
          "options": [
            "of",
            "from"
          ]
        }
      ],
      "items": [
        {
          "kind": "order",
          "text": "Oak / on / The / Street / is / bank"
        },
        {
          "kind": "order",
          "text": "Street / Oak / We're / at / 15"
        },
        {
          "kind": "order",
          "text": "next / to / is / café / the / bank / The"
        },
        {
          "kind": "order",
          "text": "from / is / park / The / across / the / office"
        },
        {
          "kind": "order",
          "text": "stop / in / of / The / the / is / front / store"
        },
        {
          "kind": "fix",
          "text": "The gym is among two shops."
        },
        {
          "kind": "fix",
          "text": "The hotel is on the corner to Pine and Main."
        },
        {
          "kind": "fix",
          "text": "The lot is behind of the office."
        },
        {
          "kind": "fix",
          "text": "The store is between the bank to the café."
        },
        {
          "kind": "fix",
          "text": "The bus stops to the corner."
        }
      ]
    },
    {
      "id": "l04",
      "number": 4,
      "title": "Giving Street Directions",
      "goal": {
        "es": "Guía a una persona desde la estación hasta su destino.",
        "en": "Guide someone from the station to where they are going."
      },
      "videoSlot": "U5_L04_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación",
          "text": "Marca la dirección con la voz. Haz una pausa entre los pasos y conserva la t de right.",
          "practice": [
            {
              "kind": "repeat",
              "show": "Go straight. / Turn right.",
              "say": [
                "Go straight.",
                "Turn right."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "¿Cuántas cuadras recorres? ¿Dónde giras a la izquierda?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "From the station, walk two blocks. Turn left at the bank. Cross Pine Street. Stop at the blue door."
              ],
              "twice": true,
              "answer": "Two blocks / At the bank"
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática en contexto",
          "text": "Empieza con el verbo en su forma base. En instrucciones sencillas omite el pronombre. Usa at para indicar dónde girar y onto para la calle a la que entras.",
          "example": "Go straight. / Turn left at the bank."
        },
        {
          "name": "Prof. David",
          "focus": "Dictado",
          "text": "Escucha dos veces y escribe lo que oyes. Escribe los cuatro pasos en orden. Pon un punto después de cada instrucción.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "Walk two blocks. Turn left at the bank. Cross Pine Street. Stop at the blue door."
              ],
              "answer": "Walk two blocks. Turn left at the bank. Cross Pine Street. Stop at the blue door."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "Go straight.",
          "es": "Sigue derecho."
        },
        {
          "en": "Turn left at the bank.",
          "es": "Gira a la izquierda en el banco."
        },
        {
          "en": "Walk two blocks.",
          "es": "Camina dos cuadras."
        },
        {
          "en": "Cross the street.",
          "es": "Cruza la calle."
        },
        {
          "en": "Stop at the light.",
          "es": "Detente en el semáforo."
        },
        {
          "en": "Take the first right.",
          "es": "Toma la primera calle a la derecha."
        },
        {
          "en": "Turn right at the corner.",
          "es": "Gira a la derecha en la esquina."
        },
        {
          "en": "Go past the school.",
          "es": "Pasa de largo la escuela."
        },
        {
          "en": "Walk to the park.",
          "es": "Camina hasta el parque."
        },
        {
          "en": "Turn left onto Oak Street.",
          "es": "Gira a la izquierda para entrar en la calle Oak."
        },
        {
          "en": "Don't cross here.",
          "es": "No cruces aquí."
        },
        {
          "en": "Go one block north.",
          "es": "Avanza una cuadra hacia el norte."
        }
      ],
      "drills": [
        {
          "text": "___ straight.",
          "options": [
            "Go",
            "Goes"
          ]
        },
        {
          "text": "___ left at the bank.",
          "options": [
            "Turn",
            "Turns"
          ]
        },
        {
          "text": "Walk two ___.",
          "options": [
            "block",
            "blocks"
          ]
        },
        {
          "text": "___ the street.",
          "options": [
            "Cross",
            "Crosses"
          ]
        },
        {
          "text": "Stop ___ the light.",
          "options": [
            "at",
            "to"
          ]
        },
        {
          "text": "___ the first right.",
          "options": [
            "Takes",
            "Take"
          ]
        },
        {
          "text": "Turn ___ at the corner.",
          "options": [
            "right",
            "rightly"
          ]
        },
        {
          "text": "___ past the school.",
          "options": [
            "Going",
            "Go"
          ]
        },
        {
          "text": "___ to the park.",
          "options": [
            "Walk",
            "Walks"
          ]
        },
        {
          "text": "Turn left ___ Oak Street.",
          "options": [
            "at",
            "onto"
          ]
        },
        {
          "text": "Don't ___ here.",
          "options": [
            "crosses",
            "cross"
          ]
        },
        {
          "text": "Go one ___ north.",
          "options": [
            "block",
            "blocks"
          ]
        },
        {
          "text": "___ the signs.",
          "options": [
            "Follows",
            "Follow"
          ]
        },
        {
          "text": "Turn right ___ the light.",
          "options": [
            "to",
            "at"
          ]
        },
        {
          "text": "___ at the blue door.",
          "options": [
            "Stop",
            "Stops"
          ]
        }
      ],
      "items": [
        {
          "kind": "order",
          "text": "straight / Go"
        },
        {
          "kind": "order",
          "text": "the / left / at / Turn / bank"
        },
        {
          "kind": "order",
          "text": "blocks / Walk / two"
        },
        {
          "kind": "order",
          "text": "street / the / Cross"
        },
        {
          "kind": "order",
          "text": "at / light / Stop / the"
        },
        {
          "kind": "fix",
          "text": "Takes the first right."
        },
        {
          "kind": "fix",
          "text": "Turn rightly at the corner."
        },
        {
          "kind": "fix",
          "text": "Going past the school."
        },
        {
          "kind": "fix",
          "text": "Walks to the park."
        },
        {
          "kind": "fix",
          "text": "Turn left at Oak Street."
        }
      ]
    },
    {
      "id": "l05",
      "number": 5,
      "title": "Transportation & Commuting Verbs",
      "goal": {
        "es": "Explica cómo llegas al trabajo y compara dos trayectos.",
        "en": "Explain how you get to work and compare two trips."
      },
      "videoSlot": "U5_L05_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación",
          "text": "En walk la l es muda. En work se oye la r estadounidense. En bus la vocal es breve y en boss es más abierta.",
          "practice": [
            {
              "kind": "repeat",
              "show": "I walk to work. / My boss takes the bus.",
              "say": [
                "I walk to work.",
                "My boss takes the bus."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "¿Cómo viaja Sara normalmente? ¿Qué hacen los viernes?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "I'm Sara. I take the train to work at seven. My boss drives. On Fridays we both ride our bikes to the office."
              ],
              "twice": true,
              "answer": "By train / They ride their bikes"
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática en contexto",
          "text": "Usa take the bus para nombrar el vehículo y by bus para indicar el medio. Después de by no uses artículo en esta expresión. A pie se dice on foot.",
          "example": "I take the bus to work. / We go by train."
        },
        {
          "name": "Prof. David",
          "focus": "Dictado",
          "text": "Escucha dos veces y escribe lo que oyes. Escribe el día con mayúscula. Distingue at seven de on Fridays.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "On Fridays I leave at seven."
              ],
              "answer": "On Fridays I leave at seven."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "I take the bus to work.",
          "es": "Voy al trabajo en autobús."
        },
        {
          "en": "We go by train.",
          "es": "Vamos en tren."
        },
        {
          "en": "She goes to school on foot.",
          "es": "Ella va a la escuela a pie."
        },
        {
          "en": "They ride their bikes.",
          "es": "Ellos van en bicicleta."
        },
        {
          "en": "He drives to the office.",
          "es": "Él va en carro a la oficina."
        },
        {
          "en": "I walk to work.",
          "es": "Voy caminando al trabajo."
        },
        {
          "en": "Mia takes a taxi home.",
          "es": "Mia vuelve a casa en taxi."
        },
        {
          "en": "We travel by bus.",
          "es": "Viajamos en autobús."
        },
        {
          "en": "They go to work by car.",
          "es": "Van al trabajo en carro."
        },
        {
          "en": "He rides a bike on Fridays.",
          "es": "Él va en bicicleta los viernes."
        },
        {
          "en": "I leave at seven.",
          "es": "Salgo a las siete."
        },
        {
          "en": "We take the train home.",
          "es": "Regresamos a casa en tren."
        }
      ],
      "drills": [
        {
          "text": "I ___ the bus to work.",
          "options": [
            "takes",
            "take"
          ]
        },
        {
          "text": "We go ___ train.",
          "options": [
            "on",
            "by"
          ]
        },
        {
          "text": "She goes to school ___ foot.",
          "options": [
            "by",
            "on"
          ]
        },
        {
          "text": "They ___ their bikes.",
          "options": [
            "ride",
            "rides"
          ]
        },
        {
          "text": "He ___ to the office.",
          "options": [
            "drive",
            "drives"
          ]
        },
        {
          "text": "I ___ to work.",
          "options": [
            "walks",
            "walk"
          ]
        },
        {
          "text": "Mia ___ a taxi home.",
          "options": [
            "take",
            "takes"
          ]
        },
        {
          "text": "We travel by ___.",
          "options": [
            "bus",
            "the bus"
          ]
        },
        {
          "text": "They go ___ work by car.",
          "options": [
            "at",
            "to"
          ]
        },
        {
          "text": "He ___ a bike on Fridays.",
          "options": [
            "rides",
            "ride"
          ]
        },
        {
          "text": "I leave ___ seven.",
          "options": [
            "at",
            "on"
          ]
        },
        {
          "text": "We take ___ train home.",
          "options": [
            "by",
            "the"
          ]
        },
        {
          "text": "She ___ home.",
          "options": [
            "walk",
            "walks"
          ]
        },
        {
          "text": "I travel ___ taxi.",
          "options": [
            "by",
            "at"
          ]
        },
        {
          "text": "They go home on ___.",
          "options": [
            "foot",
            "feet"
          ]
        }
      ],
      "items": [
        {
          "kind": "order",
          "text": "I / take / to / bus / the / work"
        },
        {
          "kind": "order",
          "text": "go / by / train / We"
        },
        {
          "kind": "order",
          "text": "goes / school / on / foot / to / She"
        },
        {
          "kind": "order",
          "text": "bikes / their / They / ride"
        },
        {
          "kind": "order",
          "text": "the / to / office / drives / He"
        },
        {
          "kind": "fix",
          "text": "I walks to work."
        },
        {
          "kind": "fix",
          "text": "Mia take a taxi home."
        },
        {
          "kind": "fix",
          "text": "We travel by the bus."
        },
        {
          "kind": "fix",
          "text": "They go at work by car."
        },
        {
          "kind": "fix",
          "text": "He ride a bike on Fridays."
        }
      ]
    },
    {
      "id": "l06",
      "number": 6,
      "title": "Asking for & Confirming Routes",
      "goal": {
        "es": "Pide una ruta y confirma la distancia y la duración.",
        "en": "Ask for a route and confirm the distance and the time."
      },
      "videoSlot": "U5_L06_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación",
          "text": "Haz una pausa después de Excuse me. Destaca far para distancia y long para duración.",
          "practice": [
            {
              "kind": "repeat",
              "show": "Excuse me, how do I get to the station? / How far is it?",
              "say": [
                "Excuse me, how do I get to the station?",
                "How far is it?"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "¿Qué autobús recomiendan? ¿Cuánto dura el viaje?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Excuse me, how do I get to City Hall? Take bus six. How far is it? Two miles. How long does it take? About ten minutes."
              ],
              "twice": true,
              "answer": "Bus 6 / About ten minutes"
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática en contexto",
          "text": "Usa how far para preguntar por distancia y how long para preguntar por tiempo. Después de does usa take sin s. En la respuesta, it takes lleva s.",
          "example": "How do I get to the station? / How far is it?"
        },
        {
          "name": "Prof. David",
          "focus": "Dictado",
          "text": "Escucha dos veces y escribe lo que oyes. Anota por separado las millas y los minutos. Revisa el número de la ruta antes de enviar el mensaje.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "It's two miles away. It takes ten minutes."
              ],
              "answer": "It's two miles away. It takes ten minutes."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "How do I get to the station?",
          "es": "¿Cómo llego a la estación?"
        },
        {
          "en": "How far is it?",
          "es": "¿A qué distancia está?"
        },
        {
          "en": "How long does it take?",
          "es": "¿Cuánto tiempo se tarda?"
        },
        {
          "en": "It takes ten minutes.",
          "es": "Se tarda diez minutos."
        },
        {
          "en": "Do I get off here?",
          "es": "¿Me bajo aquí?"
        },
        {
          "en": "Is this the right bus?",
          "es": "¿Este es el autobús correcto?"
        },
        {
          "en": "Does this train stop downtown?",
          "es": "¿Este tren para en el centro?"
        },
        {
          "en": "How do we get to City Hall?",
          "es": "¿Cómo llegamos a la alcaldía?"
        },
        {
          "en": "Is it two miles away?",
          "es": "¿Está a dos millas?"
        },
        {
          "en": "Can you repeat that, please?",
          "es": "¿Puede repetirlo, por favor?"
        },
        {
          "en": "Which bus do I take?",
          "es": "¿Qué autobús tomo?"
        },
        {
          "en": "Do I turn at the bank?",
          "es": "¿Giro en el banco?"
        }
      ],
      "drills": [
        {
          "text": "How ___ I get to the station?",
          "options": [
            "do",
            "does"
          ]
        },
        {
          "text": "How ___ is it?",
          "options": [
            "many",
            "far"
          ]
        },
        {
          "text": "How long ___ it take?",
          "options": [
            "do",
            "does"
          ]
        },
        {
          "text": "It ___ ten minutes.",
          "options": [
            "takes",
            "take"
          ]
        },
        {
          "text": "Do I get ___ here?",
          "options": [
            "off",
            "of"
          ]
        },
        {
          "text": "Is ___ the right bus?",
          "options": [
            "these",
            "this"
          ]
        },
        {
          "text": "Does this train ___ downtown?",
          "options": [
            "stops",
            "stop"
          ]
        },
        {
          "text": "How do we get ___ City Hall?",
          "options": [
            "to",
            "at"
          ]
        },
        {
          "text": "Is it two ___ away?",
          "options": [
            "mile",
            "miles"
          ]
        },
        {
          "text": "Can you ___ that, please?",
          "options": [
            "repeat",
            "repeats"
          ]
        },
        {
          "text": "Which bus do I ___?",
          "options": [
            "take",
            "takes"
          ]
        },
        {
          "text": "Do I turn ___ the bank?",
          "options": [
            "to",
            "at"
          ]
        },
        {
          "text": "How long does it ___ by bus?",
          "options": [
            "takes",
            "take"
          ]
        },
        {
          "text": "It's one ___ away.",
          "options": [
            "miles",
            "mile"
          ]
        },
        {
          "text": "___ this bus go to the park?",
          "options": [
            "Does",
            "Do"
          ]
        }
      ],
      "items": [
        {
          "kind": "order",
          "text": "do / How / station / to / the / get / I"
        },
        {
          "kind": "order",
          "text": "is / far / it / How"
        },
        {
          "kind": "order",
          "text": "long / take / it / How / does"
        },
        {
          "kind": "order",
          "text": "It / minutes / ten / takes"
        },
        {
          "kind": "order",
          "text": "get / here / Do / off / I"
        },
        {
          "kind": "fix",
          "text": "Is these the right bus?"
        },
        {
          "kind": "fix",
          "text": "Does this train stops downtown?"
        },
        {
          "kind": "fix",
          "text": "How do we get at City Hall?"
        },
        {
          "kind": "fix",
          "text": "Is it two mile away?"
        },
        {
          "kind": "fix",
          "text": "Can you repeats that, please?"
        }
      ]
    },
    {
      "id": "l07",
      "number": 7,
      "title": "Transit Tickets, Stops & Schedules",
      "goal": {
        "es": "Verifica un boleto, el lugar de salida y la hora de llegada.",
        "en": "Check a ticket, where it leaves from and when it arrives."
      },
      "videoSlot": "U5_L07_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación",
          "text": "En fourteen destaca la última sílaba y conserva la n. En forty destaca la primera sílaba.",
          "practice": [
            {
              "kind": "repeat",
              "show": "Gate fourteen / Gate forty",
              "say": [
                "Gate fourteen",
                "Gate forty"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "¿En qué puerta sale el autobús? ¿Dónde haces el transbordo?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "One round-trip ticket to Salem, please. Your bus leaves from Gate fourteen at eight fifteen. Change buses at North Station. You arrive at nine forty."
              ],
              "twice": true,
              "answer": "Gate 14 / North Station"
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática en contexto",
          "text": "Usa from para el origen y to para el destino. Usa at con una hora o un punto de encuentro. One-way indica solo ida. Round-trip incluye el regreso.",
          "example": "A one-way ticket, please. / I need a round-trip ticket."
        },
        {
          "name": "Prof. David",
          "focus": "Dictado",
          "text": "Escucha dos veces y escribe lo que oyes. Escribe las horas con dos puntos. Verifica la diferencia entre 8:15 y 8:50.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "The bus leaves at 8:15 and arrives at 9:40."
              ],
              "answer": "The bus leaves at 8:15 and arrives at 9:40."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "A one-way ticket, please.",
          "es": "Un boleto de ida, por favor."
        },
        {
          "en": "I need a round-trip ticket.",
          "es": "Necesito un boleto de ida y vuelta."
        },
        {
          "en": "We leave at eight.",
          "es": "Salimos a las ocho."
        },
        {
          "en": "The train goes from Boston to Salem.",
          "es": "El tren va de Boston a Salem."
        },
        {
          "en": "Meet me at Gate 14.",
          "es": "Nos vemos en la puerta 14."
        },
        {
          "en": "The bus leaves at 8:15.",
          "es": "El autobús sale a las 8:15."
        },
        {
          "en": "We arrive at the station at nine.",
          "es": "Llegamos a la estación a las nueve."
        },
        {
          "en": "Change buses at North Station.",
          "es": "Cambia de autobús en la estación Norte."
        },
        {
          "en": "The train leaves from Platform 3.",
          "es": "El tren sale del andén 3."
        },
        {
          "en": "Is this the bus to Salem?",
          "es": "¿Este es el autobús que va a Salem?"
        },
        {
          "en": "Get off at the next stop.",
          "es": "Bájate en la próxima parada."
        },
        {
          "en": "What time does it arrive?",
          "es": "¿A qué hora llega?"
        }
      ],
      "drills": [
        {
          "text": "A ___ ticket, please.",
          "options": [
            "one-way",
            "one-ways"
          ]
        },
        {
          "text": "I need ___ round-trip ticket.",
          "options": [
            "an",
            "a"
          ]
        },
        {
          "text": "We leave ___ eight.",
          "options": [
            "on",
            "at"
          ]
        },
        {
          "text": "The train goes ___ Boston to Salem.",
          "options": [
            "from",
            "at"
          ]
        },
        {
          "text": "Meet me ___ Gate 14.",
          "options": [
            "to",
            "at"
          ]
        },
        {
          "text": "The bus ___ at 8:15.",
          "options": [
            "leave",
            "leaves"
          ]
        },
        {
          "text": "We arrive ___ the station at nine.",
          "options": [
            "to",
            "at"
          ]
        },
        {
          "text": "Change ___ at North Station.",
          "options": [
            "bus",
            "buses"
          ]
        },
        {
          "text": "The train leaves ___ Platform 3.",
          "options": [
            "to",
            "from"
          ]
        },
        {
          "text": "Is this the bus ___ Salem?",
          "options": [
            "at",
            "to"
          ]
        },
        {
          "text": "Get ___ at the next stop.",
          "options": [
            "off",
            "of"
          ]
        },
        {
          "text": "What time ___ it arrive?",
          "options": [
            "does",
            "do"
          ]
        },
        {
          "text": "The next stop ___ Central Park.",
          "options": [
            "is",
            "are"
          ]
        },
        {
          "text": "I need two ___.",
          "options": [
            "ticket",
            "tickets"
          ]
        },
        {
          "text": "The train arrives ___ 9:40.",
          "options": [
            "at",
            "in"
          ]
        }
      ],
      "items": [
        {
          "kind": "order",
          "text": "ticket, / one-way / please / A"
        },
        {
          "kind": "order",
          "text": "ticket / a / need / round-trip / I"
        },
        {
          "kind": "order",
          "text": "We / eight / leave / at"
        },
        {
          "kind": "order",
          "text": "from / Boston / The / to / goes / Salem / train"
        },
        {
          "kind": "order",
          "text": "14 / me / Gate / Meet / at"
        },
        {
          "kind": "fix",
          "text": "The bus leave at 8:15."
        },
        {
          "kind": "fix",
          "text": "We arrive to the station at nine."
        },
        {
          "kind": "fix",
          "text": "Change bus at North Station."
        },
        {
          "kind": "fix",
          "text": "The train leaves to Platform 3."
        },
        {
          "kind": "fix",
          "text": "Is this the bus at Salem?"
        }
      ]
    },
    {
      "id": "l08",
      "number": 8,
      "title": "Describing Your City & Neighborhood",
      "goal": {
        "es": "Describe tu barrio en seis frases para alguien que piensa mudarse.",
        "en": "Describe your neighborhood in six sentences for someone thinking of moving there."
      },
      "videoSlot": "U5_L08_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación",
          "text": "Haz una pausa entre dos ideas opuestas. Destaca busy y quiet y pronuncia las dos sílabas de quiet.",
          "practice": [
            {
              "kind": "repeat",
              "show": "Downtown is busy. / My street is quiet.",
              "say": [
                "Downtown is busy.",
                "My street is quiet."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces",
          "text": "¿Qué ciudad tiene dos estaciones? ¿Cómo se desplaza la hermana?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "I live in Benton. It's busy. There are two modern stations. My sister lives in Lake City. It's quiet. She walks to work."
              ],
              "twice": true,
              "answer": "Benton / On foot"
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Gramática en contexto",
          "text": "Delante del sustantivo, coloca primero el adjetivo. Después de be también puedes describir el lugar. El adjetivo no cambia en plural. Usa but para contrastar.",
          "example": "My neighborhood is quiet. / There are two modern stations."
        },
        {
          "name": "Prof. David",
          "focus": "Dictado",
          "text": "Escucha dos veces y escribe lo que oyes. Dedica una frase a cada punto. Incluye ciudad, ambiente, servicio, otro servicio, contraste y transporte.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "I live in Benton. It's busy. There's a park. There are two stations. My street is quiet, but downtown is busy. I take the bus to work."
              ],
              "answer": "I live in Benton. It's busy. There's a park. There are two stations. My street is quiet, but downtown is busy. I take the bus to work."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "My neighborhood is quiet.",
          "es": "Mi barrio es tranquilo."
        },
        {
          "en": "There are two modern stations.",
          "es": "Hay dos estaciones modernas."
        },
        {
          "en": "I live in Benton.",
          "es": "Vivo en Benton."
        },
        {
          "en": "The streets are busy.",
          "es": "Las calles son muy transitadas."
        },
        {
          "en": "There's a small park nearby.",
          "es": "Hay un parque pequeño cerca."
        },
        {
          "en": "It's a safe neighborhood.",
          "es": "Es un barrio seguro."
        },
        {
          "en": "There are three cafés here.",
          "es": "Aquí hay tres cafeterías."
        },
        {
          "en": "My street is quiet at night.",
          "es": "Mi calle es tranquila de noche."
        },
        {
          "en": "There is a modern library.",
          "es": "Hay una biblioteca moderna."
        },
        {
          "en": "She walks to work.",
          "es": "Ella va caminando al trabajo."
        },
        {
          "en": "The parks are clean.",
          "es": "Los parques están limpios."
        },
        {
          "en": "We go downtown by bus.",
          "es": "Vamos al centro en autobús."
        }
      ],
      "drills": [
        {
          "text": "My neighborhood ___ quiet.",
          "options": [
            "are",
            "is"
          ]
        },
        {
          "text": "There are two ___ stations.",
          "options": [
            "moderns",
            "modern"
          ]
        },
        {
          "text": "I live ___ Benton.",
          "options": [
            "on",
            "in"
          ]
        },
        {
          "text": "The streets ___ busy.",
          "options": [
            "is",
            "are"
          ]
        },
        {
          "text": "There's a ___ park nearby.",
          "options": [
            "smalls",
            "small"
          ]
        },
        {
          "text": "It's ___ safe neighborhood.",
          "options": [
            "an",
            "a"
          ]
        },
        {
          "text": "There ___ three cafés here.",
          "options": [
            "is",
            "are"
          ]
        },
        {
          "text": "My street ___ quiet at night.",
          "options": [
            "is",
            "are"
          ]
        },
        {
          "text": "There is ___ modern library.",
          "options": [
            "an",
            "a"
          ]
        },
        {
          "text": "She ___ to work.",
          "options": [
            "walk",
            "walks"
          ]
        },
        {
          "text": "The parks are ___.",
          "options": [
            "cleans",
            "clean"
          ]
        },
        {
          "text": "We go downtown ___ bus.",
          "options": [
            "on",
            "by"
          ]
        },
        {
          "text": "There ___ a busy market.",
          "options": [
            "is",
            "are"
          ]
        },
        {
          "text": "The buses ___ new.",
          "options": [
            "are",
            "is"
          ]
        },
        {
          "text": "I live near ___ quiet street.",
          "options": [
            "a",
            "an"
          ]
        }
      ],
      "items": [
        {
          "kind": "order",
          "text": "My / quiet / is / neighborhood"
        },
        {
          "kind": "order",
          "text": "modern / There / stations / two / are"
        },
        {
          "kind": "order",
          "text": "I / Benton / live / in"
        },
        {
          "kind": "order",
          "text": "are / streets / busy / The"
        },
        {
          "kind": "order",
          "text": "a / small / park / There's / nearby"
        },
        {
          "kind": "fix",
          "text": "It's an safe neighborhood."
        },
        {
          "kind": "fix",
          "text": "There is three cafés here."
        },
        {
          "kind": "fix",
          "text": "My street are quiet at night."
        },
        {
          "kind": "fix",
          "text": "There is an modern library."
        },
        {
          "kind": "fix",
          "text": "She walk to work."
        }
      ]
    }
  ],
  "capstone": {
    "title": {
      "es": "Simulación final · Navigating to a Job Interview",
      "en": "Final simulation · Navigating to a Job Interview"
    },
    "scene": {
      "es": "Son las 8:10 a. m. y estás en la estación central. Habla en inglés con el agente para llegar a tu entrevista. Anota los datos del viaje y comprueba si llegarás antes de las 8:50.",
      "en": "It is 8:10 a.m. and you are at Central Station. Talk to the agent in English to get to your interview. Note the trip details and check that you will arrive before 8:50."
    },
    "notes": "Invitation · Monday, 9:00 a.m. Please come to River Center, 25 Pine Street. Your interview is in Room 302. Please arrive by 8:50 a.m. and check in at reception.",
    "reviewLessons": [
      2,
      7,
      7,
      7,
      4,
      4,
      7,
      6
    ],
    "turns": [
      {
        "turn": 1,
        "prompt": "Good morning. How can I help you?",
        "hint": {
          "es": "Saluda y pregunta cómo llegar a River Center.",
          "en": "Greet the agent and ask how to get to River Center."
        }
      },
      {
        "turn": 2,
        "prompt": "Take bus 12. What kind of ticket do you need?",
        "hint": {
          "es": "Confirma el autobús y pide un boleto de ida.",
          "en": "Confirm the bus and ask for a one-way ticket."
        }
      },
      {
        "turn": 3,
        "prompt": "Here you go. It leaves from Gate 14 at 8:20.",
        "hint": {
          "es": "Repite la puerta y la hora de salida. Pregunta cuánto dura el viaje.",
          "en": "Repeat the gate and the departure time. Ask how long the trip takes."
        }
      },
      {
        "turn": 4,
        "prompt": "It takes 15 minutes.",
        "hint": {
          "es": "Averigua en qué parada debes bajarte.",
          "en": "Find out which stop to get off at."
        }
      },
      {
        "turn": 5,
        "prompt": "Get off at Pine Square.",
        "hint": {
          "es": "Pregunta cómo caminar desde esa parada hasta el edificio.",
          "en": "Ask how to walk from that stop to the building."
        }
      },
      {
        "turn": 6,
        "prompt": "Walk one block and turn left at the bank.",
        "hint": {
          "es": "Repite los dos pasos y pregunta cuánto dura la caminata.",
          "en": "Repeat the two steps and ask how long the walk is."
        }
      },
      {
        "turn": 7,
        "prompt": "Five minutes. Remember, you leave from Gate 40.",
        "hint": {
          "es": "Corrige el número de puerta que acaba de mencionar el agente.",
          "en": "Correct the gate number the agent just said."
        }
      },
      {
        "turn": 8,
        "prompt": "Yes, Gate 14. You get to Pine Square at 8:35.",
        "hint": {
          "es": "Confirma la hora de llegada al edificio y pregunta en qué piso está la sala 302.",
          "en": "Confirm when you get to the building and ask which floor Room 302 is on."
        }
      }
    ]
  }
};
