// Unit 2 course content, from Skillbridge_Unit_2.pdf (51 pages) and SkillBridge_Unit_2_Developer_Specs.pdf.
// Production notes are left out. Answer keys are not here: the backend grades each attempt
// (backend/src/data/unit2Answers.js, same order).

export const UNIT2 = {
  "number": 2,
  "name": {
    "es": "Acciones diarias, horarios y rutinas de trabajo",
    "en": "Everyday actions, schedules and workplace routines"
  },
  "cefr": "A1",
  "introVideoSlot": "U2_INTRO_20S",
  "capstoneVideoSlot": "U2_CAPSTONE_VID",
  "lessons": [
    {
      "id": "l01",
      "number": 1,
      "title": "On duty",
      "goal": {
        "es": "Confirma quién está de turno y dónde está cada persona.",
        "en": "Confirm who is on duty and where each person is."
      },
      "videoSlot": "U2_L01_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y acento",
          "text": "Say desk. Keep the final k. Now stress the place in “I'm at the DESK.”",
          "practice": [
            {
              "kind": "repeat",
              "say": [
                "Ana is at the front desk."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces sin leer",
          "text": "Where is Ana?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Ana is at the front desk."
              ],
              "answer": "At the front desk.",
              "twice": true
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Reglas y lectura",
          "text": "Use am with I, is with one name, he, she or it, and are with you, we or they. En inglés incluye el sujeto aunque en español puedas omitirlo. Para preguntar, coloca el verbo antes del sujeto. Para negar, añade not después del verbo.",
          "practice": [
            {
              "kind": "read",
              "say": [
                "We are in room six."
              ],
              "answer": "Estamos en el salón seis."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura y dictado",
          "text": "Write I as a capital letter, even in the middle of a sentence.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "I am ready."
              ],
              "answer": "I am ready."
            },
            {
              "kind": "translate",
              "prompt": "Ella es mi profesora.",
              "answer": "She is my teacher."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "Ana is at the front desk.",
          "es": "Ana está en recepción."
        },
        {
          "en": "I am on duty.",
          "es": "Estoy de turno."
        },
        {
          "en": "We are in room six.",
          "es": "Estamos en el salón seis."
        },
        {
          "en": "The office is open.",
          "es": "La oficina está abierta."
        },
        {
          "en": "You are early.",
          "es": "Llegaste temprano."
        },
        {
          "en": "They are at lunch.",
          "es": "Están almorzando."
        },
        {
          "en": "My badge is blue.",
          "es": "Mi credencial es azul."
        },
        {
          "en": "I am a student.",
          "es": "Soy estudiante."
        },
        {
          "en": "Luis and I are partners.",
          "es": "Luis y yo somos compañeros."
        },
        {
          "en": "The keys are here.",
          "es": "Las llaves están aquí."
        },
        {
          "en": "She is my teacher.",
          "es": "Ella es mi profesora."
        },
        {
          "en": "He is at work.",
          "es": "Él está en el trabajo."
        }
      ],
      "drills": [
        "She ___ my teacher. (am, is, are)",
        "They ___ at lunch. (am, is, are)",
        "Ana ___ at the front desk. (am, is, are)",
        "I ___ on duty. (am, is, are)",
        "The keys ___ here. (am, is, are)",
        "You ___ early. (am, is, are)",
        "My badge ___ blue. (am, is, are)",
        "We ___ in room six. (am, is, are)",
        "The office ___ open. (am, is, are)",
        "The lab ___ closed. (am, is, are)",
        "He ___ at work. (am, is, are)",
        "Both doors ___ open. (am, is, are)",
        "Luis and I ___ partners. (am, is, are)",
        "I ___ in the hall. (am, is, are)",
        "I ___ a student. (am, is, are)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "front / the / desk / Ana / is / at"
        },
        {
          "kind": "order",
          "text": "on / I / am / duty"
        },
        {
          "kind": "order",
          "text": "are / room / in / we / six"
        },
        {
          "kind": "order",
          "text": "office / is / open / the"
        },
        {
          "kind": "order",
          "text": "are / early / you"
        },
        {
          "kind": "fix",
          "text": "They is at lunch."
        },
        {
          "kind": "fix",
          "text": "My badge are blue."
        },
        {
          "kind": "fix",
          "text": "Am a student."
        },
        {
          "kind": "fix",
          "text": "Luis and I am partners."
        },
        {
          "kind": "fix",
          "text": "The keys is here."
        }
      ]
    },
    {
      "id": "l02",
      "number": 2,
      "title": "Daily tasks",
      "goal": {
        "es": "Describe tres acciones habituales en el trabajo.",
        "en": "Describe three everyday actions at work."
      },
      "videoSlot": "U2_L02_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y acento",
          "text": "Say check, then desk. Hear the same vowel? Say “CHECK the list.” Finish list with a light t.",
          "practice": [
            {
              "kind": "repeat",
              "say": [
                "We check the list first."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces sin leer",
          "text": "What do we check first?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "We check the list first."
              ],
              "answer": "The list.",
              "twice": true
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Reglas y lectura",
          "text": "Use the base verb with I, you, we and they for routines. Di primero quién realiza la acción, luego el verbo y después el objeto. En inglés, I work ya expresa trabajo. No añadas am antes de work.",
          "practice": [
            {
              "kind": "read",
              "say": [
                "They clean the tables."
              ],
              "answer": "Limpian las mesas."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura y dictado",
          "text": "Leave a space between each word. End a statement with a period.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "We check the list."
              ],
              "answer": "We check the list."
            },
            {
              "kind": "translate",
              "prompt": "Usan la impresora.",
              "answer": "They use the printer."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "We check the list first.",
          "es": "Primero revisamos la lista."
        },
        {
          "en": "I open the office.",
          "es": "Abro la oficina."
        },
        {
          "en": "They clean the tables.",
          "es": "Limpian las mesas."
        },
        {
          "en": "You print the labels.",
          "es": "Imprimes las etiquetas."
        },
        {
          "en": "We pack the boxes.",
          "es": "Empacamos las cajas."
        },
        {
          "en": "I read my email.",
          "es": "Leo mi correo."
        },
        {
          "en": "They close the store.",
          "es": "Cierran la tienda."
        },
        {
          "en": "We take a break.",
          "es": "Tomamos un descanso."
        },
        {
          "en": "You write reports.",
          "es": "Escribes informes."
        },
        {
          "en": "I wash the cups.",
          "es": "Lavo las tazas."
        },
        {
          "en": "They use the printer.",
          "es": "Usan la impresora."
        },
        {
          "en": "We start work early.",
          "es": "Empezamos a trabajar temprano."
        }
      ],
      "drills": [
        "I ___ the office. (abrir)",
        "We ___ the boxes. (empacar)",
        "They ___ the store. (cerrar)",
        "We ___ the list first. (revisar)",
        "We ___ work early. (empezar)",
        "They ___ the tables. (limpiar)",
        "They ___ lunch. (traer)",
        "They ___ the printer. (usar)",
        "You ___ reports. (escribir)",
        "You ___ the labels. (imprimir)",
        "I ___ the cups. (lavar)",
        "We ___ the chairs. (contar)",
        "I ___ my email. (leer)",
        "We ___ a break. (tomar)",
        "I ___ the form. (firmar)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "first / we / check / the / list"
        },
        {
          "kind": "order",
          "text": "office / I / open / the"
        },
        {
          "kind": "order",
          "text": "clean / tables / they / the"
        },
        {
          "kind": "order",
          "text": "the / labels / print / you"
        },
        {
          "kind": "order",
          "text": "boxes / we / pack / the"
        },
        {
          "kind": "fix",
          "text": "I am read my email."
        },
        {
          "kind": "fix",
          "text": "They closes the store."
        },
        {
          "kind": "fix",
          "text": "We takes a break."
        },
        {
          "kind": "fix",
          "text": "You reports write."
        },
        {
          "kind": "fix",
          "text": "i wash the cups"
        }
      ]
    },
    {
      "id": "l03",
      "number": 3,
      "title": "A coworker's day",
      "goal": {
        "es": "Explica las tareas de otra persona en presente.",
        "en": "Explain another person's tasks in the present."
      },
      "videoSlot": "U2_L03_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y acento",
          "text": "Listen to works, reads, washes. Hear the hiss in works, the buzz in reads and the extra syllable in washes. Say all three.",
          "practice": [
            {
              "kind": "repeat",
              "say": [
                "Rosa washes the cups after lunch."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces sin leer",
          "text": "What does Rosa do after lunch?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Rosa washes the cups after lunch."
              ],
              "answer": "She washes the cups.",
              "twice": true
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Reglas y lectura",
          "text": "For he, she or one name, add s to most verbs. Después de sh, ch, ss o x, agrega es. Cambia consonante más y por ies, como en studies. Después de vocal conserva la y, como en pays. Have cambia a has y go cambia a goes.",
          "practice": [
            {
              "kind": "read",
              "say": [
                "She studies English."
              ],
              "answer": "Ella estudia inglés."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura y dictado",
          "text": "Start names with a capital. Check the last letters of the verb before the period.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "Rosa works here."
              ],
              "answer": "Rosa works here."
            },
            {
              "kind": "translate",
              "prompt": "Maya lee las notas.",
              "answer": "Maya reads the notes."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "Rosa washes the cups after lunch.",
          "es": "Rosa lava las tazas después del almuerzo."
        },
        {
          "en": "He checks the orders.",
          "es": "Él revisa los pedidos."
        },
        {
          "en": "She studies English.",
          "es": "Ella estudia inglés."
        },
        {
          "en": "Tom opens the gate.",
          "es": "Tom abre el portón."
        },
        {
          "en": "Ana has a key.",
          "es": "Ana tiene una llave."
        },
        {
          "en": "Luis goes to class.",
          "es": "Luis va a clase."
        },
        {
          "en": "She teaches math.",
          "es": "Ella enseña matemáticas."
        },
        {
          "en": "He fixes phones.",
          "es": "Él repara teléfonos."
        },
        {
          "en": "Eva pays the bills.",
          "es": "Eva paga las cuentas."
        },
        {
          "en": "Leo carries the bags.",
          "es": "Leo lleva las bolsas."
        },
        {
          "en": "Maya reads the notes.",
          "es": "Maya lee las notas."
        },
        {
          "en": "The bus stops here.",
          "es": "El bus para aquí."
        }
      ],
      "drills": [
        "He ___ the orders. (check)",
        "She ___ English. (study)",
        "Eva ___ the bills. (pay)",
        "Ana ___ a key. (have)",
        "She ___ math. (teach)",
        "Luis ___ to class. (go)",
        "Leo ___ the bags. (carry)",
        "He ___ phones. (fix)",
        "The bus ___ here. (stop)",
        "He ___ the paperwork. (do)",
        "Tom ___ the gate. (open)",
        "The store ___ late. (close)",
        "Maya ___ the notes. (read)",
        "Sara ___ early. (finish)",
        "Rosa ___ the cups after lunch. (wash)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "cups / washes / Rosa / after / the / lunch"
        },
        {
          "kind": "order",
          "text": "orders / checks / he / the"
        },
        {
          "kind": "order",
          "text": "studies / English / she"
        },
        {
          "kind": "order",
          "text": "gate / Tom / the / opens"
        },
        {
          "kind": "order",
          "text": "a / has / key / Ana"
        },
        {
          "kind": "fix",
          "text": "Luis go to class."
        },
        {
          "kind": "fix",
          "text": "She teach math."
        },
        {
          "kind": "fix",
          "text": "He fix phones."
        },
        {
          "kind": "fix",
          "text": "Eva paies the bills."
        },
        {
          "kind": "fix",
          "text": "Leo carrys the bags."
        }
      ]
    },
    {
      "id": "l04",
      "number": 4,
      "title": "Days and times",
      "goal": {
        "es": "Indica a qué hora y qué día empieza un turno.",
        "en": "Say what time and on what day a shift starts."
      },
      "videoSlot": "U2_L04_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y acento",
          "text": "Say THIRty, then thirTEEN. Stress the first part in thirty. Now say “eight THIRty.”",
          "practice": [
            {
              "kind": "repeat",
              "say": [
                "My shift starts at eight thirty."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces sin leer",
          "text": "What time does the shift start?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "My shift starts at eight thirty."
              ],
              "answer": "At eight thirty.",
              "twice": true
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Reglas y lectura",
          "text": "Use at for clock times, on for days and in for parts of the day. Di at noon y at night. Si nombras el día y la parte del día juntos, usa on, como en on Friday morning. Con every Monday se omite la preposición.",
          "practice": [
            {
              "kind": "read",
              "say": [
                "I study in the morning."
              ],
              "answer": "Estudio por la mañana."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura y dictado",
          "text": "Capitalize weekdays. In numbers, separate hours and minutes with a colon.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "Class starts at nine."
              ],
              "answer": "Class starts at nine."
            },
            {
              "kind": "translate",
              "prompt": "El curso comienza el miércoles.",
              "answer": "The course begins on Wednesday."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "My shift starts at eight thirty.",
          "es": "Mi turno empieza a las ocho y media."
        },
        {
          "en": "We meet on Monday.",
          "es": "Nos reunimos el lunes."
        },
        {
          "en": "I study in the morning.",
          "es": "Estudio por la mañana."
        },
        {
          "en": "The store closes at noon.",
          "es": "La tienda cierra al mediodía."
        },
        {
          "en": "We work on Friday night.",
          "es": "Trabajamos el viernes por la noche."
        },
        {
          "en": "I read in the evening.",
          "es": "Leo al anochecer."
        },
        {
          "en": "The bus leaves at six.",
          "es": "El bus sale a las seis."
        },
        {
          "en": "They train on Tuesdays.",
          "es": "Se capacitan los martes."
        },
        {
          "en": "I work at night.",
          "es": "Trabajo de noche."
        },
        {
          "en": "We rest in the afternoon.",
          "es": "Descansamos por la tarde."
        },
        {
          "en": "The course begins on Wednesday.",
          "es": "El curso comienza el miércoles."
        },
        {
          "en": "Lunch ends at one.",
          "es": "El almuerzo termina a la una."
        }
      ],
      "drills": [
        "We practice ___ the evening. (at, on, in)",
        "The bus leaves ___ six. (at, on, in)",
        "My shift starts ___ eight thirty. (at, on, in)",
        "We work ___ Friday night. (at, on, in)",
        "Lunch ends ___ one. (at, on, in)",
        "We meet ___ Monday. (at, on, in)",
        "I read ___ the evening. (at, on, in)",
        "We rest ___ the afternoon. (at, on, in)",
        "The team meets ___ Sunday morning. (at, on, in)",
        "The store closes ___ noon. (at, on, in)",
        "I work ___ night. (at, on, in)",
        "The course begins ___ Wednesday. (at, on, in)",
        "I study ___ the morning. (at, on, in)",
        "They train ___ Tuesdays. (at, on, in)",
        "I arrive ___ midnight. (at, on, in)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "thirty / starts / eight / my / shift / at"
        },
        {
          "kind": "order",
          "text": "meet / on / Monday / we"
        },
        {
          "kind": "order",
          "text": "study / in / morning / I / the"
        },
        {
          "kind": "order",
          "text": "closes / the / noon / at / store"
        },
        {
          "kind": "order",
          "text": "we / Friday / work / on / night"
        },
        {
          "kind": "fix",
          "text": "I read on the evening."
        },
        {
          "kind": "fix",
          "text": "The bus leaves in six."
        },
        {
          "kind": "fix",
          "text": "They train in tuesdays."
        },
        {
          "kind": "fix",
          "text": "I work in the night."
        },
        {
          "kind": "fix",
          "text": "We rest at the afternoon."
        }
      ]
    },
    {
      "id": "l05",
      "number": 5,
      "title": "How often?",
      "goal": {
        "es": "Compara dos rutinas usando palabras de frecuencia.",
        "en": "Compare two routines using frequency words."
      },
      "videoSlot": "U2_L05_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y acento",
          "text": "Say ALways and NEVer. Stress the first syllable. Now contrast “I ALWAYS walk” with “I NEVER walk.”",
          "practice": [
            {
              "kind": "repeat",
              "say": [
                "I always walk to work."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces sin leer",
          "text": "How often do I walk to work?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "I always walk to work."
              ],
              "answer": "Always.",
              "twice": true
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Reglas y lectura",
          "text": "Put always, usually and never before an action verb but after am, is or are. Con acciones, di I usually walk. Con be, di I am usually early. Never significa nunca y ya expresa negación. Sometimes también puede ir al principio.",
          "practice": [
            {
              "kind": "read",
              "say": [
                "He is never late."
              ],
              "answer": "Él nunca llega tarde."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura y dictado",
          "text": "Write sometimes as one word. Check where you put it in the sentence.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "I usually walk."
              ],
              "answer": "I usually walk."
            },
            {
              "kind": "translate",
              "prompt": "Normalmente llegan temprano.",
              "answer": "They usually arrive early."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "I always walk to work.",
          "es": "Siempre voy a pie al trabajo."
        },
        {
          "en": "We usually eat here.",
          "es": "Normalmente comemos aquí."
        },
        {
          "en": "He is never late.",
          "es": "Él nunca llega tarde."
        },
        {
          "en": "They sometimes take the bus.",
          "es": "A veces toman el bus."
        },
        {
          "en": "She often works alone.",
          "es": "Ella trabaja sola con frecuencia."
        },
        {
          "en": "The lab is usually quiet.",
          "es": "El laboratorio suele estar en silencio."
        },
        {
          "en": "I never skip lunch.",
          "es": "Nunca me salto el almuerzo."
        },
        {
          "en": "We are always ready.",
          "es": "Siempre estamos listos."
        },
        {
          "en": "Luis often calls me.",
          "es": "Luis me llama con frecuencia."
        },
        {
          "en": "I am sometimes busy.",
          "es": "A veces estoy ocupado."
        },
        {
          "en": "They usually arrive early.",
          "es": "Normalmente llegan temprano."
        },
        {
          "en": "We always wear badges.",
          "es": "Siempre llevamos credenciales."
        }
      ],
      "drills": [
        "Luis ___ calls me. (con frecuencia)",
        "We are ___ ready. (siempre)",
        "I ___ skip lunch. (nunca)",
        "Ana is ___ here. (con frecuencia)",
        "They ___ arrive early. (normalmente)",
        "She ___ works alone. (con frecuencia)",
        "He is ___ late. (nunca)",
        "The lab is ___ quiet. (normalmente)",
        "I ___ walk to work. (siempre)",
        "We ___ wear badges. (siempre)",
        "I am ___ busy. (a veces)",
        "They ___ take the bus. (a veces)",
        "I ___ work late. (a veces)",
        "He ___ drives. (nunca)",
        "We ___ eat here. (normalmente)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "walk / I / to / always / work"
        },
        {
          "kind": "order",
          "text": "eat / we / here / usually"
        },
        {
          "kind": "order",
          "text": "late / he / never / is"
        },
        {
          "kind": "order",
          "text": "they / the / take / bus / sometimes"
        },
        {
          "kind": "order",
          "text": "often / she / works / alone"
        },
        {
          "kind": "fix",
          "text": "The lab usually is quiet."
        },
        {
          "kind": "fix",
          "text": "I don't never skip lunch."
        },
        {
          "kind": "fix",
          "text": "We always are ready."
        },
        {
          "kind": "fix",
          "text": "Luis calls often me."
        },
        {
          "kind": "fix",
          "text": "I sometimes am busy."
        }
      ]
    },
    {
      "id": "l06",
      "number": 6,
      "title": "Changes to the schedule",
      "goal": {
        "es": "Aclara qué tareas no haces y cuándo no estás disponible.",
        "en": "Make clear which tasks you do not do and when you are not available."
      },
      "videoSlot": "U2_L06_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y acento",
          "text": "Say don't in one beat and DOESn't in two. Keep the final t in “I don't drive.”",
          "practice": [
            {
              "kind": "repeat",
              "say": [
                "Ana doesn't work on Sunday."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces sin leer",
          "text": "Which day is free for Ana?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Ana doesn't work on Sunday."
              ],
              "answer": "Sunday.",
              "twice": true
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Reglas y lectura",
          "text": "Use don't with I, you, we and they. Use doesn't with he, she, it or one name. Después de doesn't vuelve al verbo base. Para negar con be, añade not sin usar do. Is not se contrae a isn't y are not a aren't.",
          "practice": [
            {
              "kind": "read",
              "say": [
                "The room isn't available."
              ],
              "answer": "El salón no está disponible."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura y dictado",
          "text": "Use an apostrophe in don't and doesn't. It marks the missing o in not.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "I don't drive."
              ],
              "answer": "I don't drive."
            },
            {
              "kind": "translate",
              "prompt": "No aceptan tarjetas.",
              "answer": "They don't take cards."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "Ana doesn't work on Sunday.",
          "es": "Ana no trabaja el domingo."
        },
        {
          "en": "We don't open early.",
          "es": "No abrimos temprano."
        },
        {
          "en": "The room isn't available.",
          "es": "El salón no está disponible."
        },
        {
          "en": "They aren't at work.",
          "es": "No están en el trabajo."
        },
        {
          "en": "I don't work at night.",
          "es": "No trabajo de noche."
        },
        {
          "en": "He doesn't teach here.",
          "es": "Él no enseña aquí."
        },
        {
          "en": "You don't need a key.",
          "es": "No necesitas una llave."
        },
        {
          "en": "We aren't late.",
          "es": "No llegamos tarde."
        },
        {
          "en": "The printer doesn't work.",
          "es": "La impresora no funciona."
        },
        {
          "en": "She isn't on duty.",
          "es": "Ella no está de turno."
        },
        {
          "en": "They don't take cards.",
          "es": "No aceptan tarjetas."
        },
        {
          "en": "The doors aren't open.",
          "es": "Las puertas no están abiertas."
        }
      ],
      "drills": [
        "They ___ take cards. (don't, doesn't, isn't, aren't)",
        "She ___ on duty. (don't, doesn't, isn't, aren't)",
        "The doors ___ open. (don't, doesn't, isn't, aren't)",
        "The room ___ available. (don't, doesn't, isn't, aren't)",
        "We ___ late. (don't, doesn't, isn't, aren't)",
        "I ___ have class. (don't, doesn't, isn't, aren't)",
        "He ___ teach here. (don't, doesn't, isn't, aren't)",
        "They ___ at work. (don't, doesn't, isn't, aren't)",
        "I ___ work at night. (don't, doesn't, isn't, aren't)",
        "The printer ___ work. (don't, doesn't, isn't, aren't)",
        "The office ___ closed. (don't, doesn't, isn't, aren't)",
        "My class ___ start today. (don't, doesn't, isn't, aren't)",
        "We ___ open early. (don't, doesn't, isn't, aren't)",
        "Ana ___ work on Sunday. (don't, doesn't, isn't, aren't)",
        "You ___ need a key. (don't, doesn't, isn't, aren't)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "on / Ana / Sunday / doesn't / work"
        },
        {
          "kind": "order",
          "text": "open / early / we / don't"
        },
        {
          "kind": "order",
          "text": "isn't / available / room / the"
        },
        {
          "kind": "order",
          "text": "work / they / at / aren't"
        },
        {
          "kind": "order",
          "text": "night / at / don't / work / I"
        },
        {
          "kind": "fix",
          "text": "He doesn't teaches here."
        },
        {
          "kind": "fix",
          "text": "You doesn't need a key."
        },
        {
          "kind": "fix",
          "text": "We don't late."
        },
        {
          "kind": "fix",
          "text": "The printer don't work."
        },
        {
          "kind": "fix",
          "text": "She not is on duty."
        }
      ]
    },
    {
      "id": "l07",
      "number": 7,
      "title": "Checking a schedule",
      "goal": {
        "es": "Pregunta por un horario y confirma los datos.",
        "en": "Ask about a schedule and confirm the details."
      },
      "videoSlot": "U2_L07_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y acento",
          "text": "Say “Do you work HERE?” Let your voice rise. Now ask “What TIME do you start?” Let your voice fall at the end.",
          "practice": [
            {
              "kind": "repeat",
              "say": [
                "Does the bus stop here?"
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces sin leer",
          "text": "What does the speaker want to know about the bus?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "Does the bus stop here?"
              ],
              "answer": "Whether it stops here.",
              "twice": true
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Reglas y lectura",
          "text": "Ask Do or Does plus subject plus base verb. Usa does con he, she, it o un nombre singular. Para pedir una hora, empieza con What time. Responde Do you work here? con Yes, I do o No, I don't. Con be, pregunta directamente Are you ready?",
          "practice": [
            {
              "kind": "read",
              "say": [
                "Does Eva teach here?"
              ],
              "answer": "¿Eva enseña aquí?"
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura y dictado",
          "text": "Use one question mark at the end. Start the first word with a capital.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "Do you work here?"
              ],
              "answer": "Do you work here?"
            },
            {
              "kind": "translate",
              "prompt": "¿A qué hora empieza la clase?",
              "answer": "What time does class start?"
            }
          ]
        }
      ],
      "models": [
        {
          "en": "Does the bus stop here?",
          "es": "¿El bus para aquí?"
        },
        {
          "en": "Do you work today?",
          "es": "¿Trabajas hoy?"
        },
        {
          "en": "Does Eva teach here?",
          "es": "¿Eva enseña aquí?"
        },
        {
          "en": "Do we need a pass?",
          "es": "¿Necesitamos un pase?"
        },
        {
          "en": "Does he drive to work?",
          "es": "¿Él va al trabajo en carro?"
        },
        {
          "en": "Do they open early?",
          "es": "¿Abren temprano?"
        },
        {
          "en": "Does the lab close at six?",
          "es": "¿El laboratorio cierra a las seis?"
        },
        {
          "en": "Do you have a key?",
          "es": "¿Tienes una llave?"
        },
        {
          "en": "Does she study at night?",
          "es": "¿Ella estudia de noche?"
        },
        {
          "en": "Do the buses run today?",
          "es": "¿Circulan los buses hoy?"
        },
        {
          "en": "What time does class start?",
          "es": "¿A qué hora empieza la clase?"
        },
        {
          "en": "When do we meet?",
          "es": "¿Cuándo nos reunimos?"
        }
      ],
      "drills": [
        "___ the buses run today? (do, does)",
        "___ the lab close at six? (do, does)",
        "What time ___ class start? (do, does)",
        "What time ___ the store open? (do, does)",
        "___ you work today? (do, does)",
        "___ you have a key? (do, does)",
        "___ Rosa work here? (do, does)",
        "When ___ we meet? (do, does)",
        "___ she study at night? (do, does)",
        "___ they open early? (do, does)",
        "___ he drive to work? (do, does)",
        "___ Eva teach here? (do, does)",
        "Where ___ they eat? (do, does)",
        "___ the bus stop here? (do, does)",
        "___ we need a pass? (do, does)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "bus / the / stop / does / here"
        },
        {
          "kind": "order",
          "text": "do / you / today / work"
        },
        {
          "kind": "order",
          "text": "Eva / teach / here / does"
        },
        {
          "kind": "order",
          "text": "pass / we / need / do / a"
        },
        {
          "kind": "order",
          "text": "to / work / does / he / drive"
        },
        {
          "kind": "fix",
          "text": "Does they open early?"
        },
        {
          "kind": "fix",
          "text": "Does the lab closes at six?"
        },
        {
          "kind": "fix",
          "text": "Do have a key?"
        },
        {
          "kind": "fix",
          "text": "Do she study at night?"
        },
        {
          "kind": "fix",
          "text": "¿Do the buses run today?"
        }
      ]
    },
    {
      "id": "l08",
      "number": 8,
      "title": "First day instructions",
      "goal": {
        "es": "Da instrucciones breves y ordena dos pasos.",
        "en": "Give short instructions and put two steps in order."
      },
      "videoSlot": "U2_L08_VID",
      "teachers": [
        {
          "name": "Maya",
          "focus": "Pronunciación y acento",
          "text": "Say FIRST, then THEN. Place your tongue lightly between your teeth for the first sound of then. Feel your voice vibrate.",
          "practice": [
            {
              "kind": "repeat",
              "say": [
                "First, sign in."
              ]
            }
          ]
        },
        {
          "name": "Leo",
          "focus": "Escucha dos veces sin leer",
          "text": "What should you do first?",
          "practice": [
            {
              "kind": "listen",
              "say": [
                "First, sign in."
              ],
              "answer": "Sign in.",
              "twice": true
            }
          ]
        },
        {
          "name": "Dr. Elena",
          "focus": "Reglas y lectura",
          "text": "Start an instruction with a base verb. En una instrucción directa se suele omitir you. Para pedir algo con cortesía, añade please. Para indicar que alguien no haga algo, usa don't y el verbo base. First y then indican el orden.",
          "practice": [
            {
              "kind": "read",
              "say": [
                "Please show your badge."
              ],
              "answer": "Por favor, muestra tu credencial."
            }
          ]
        },
        {
          "name": "Prof. David",
          "focus": "Escritura y dictado",
          "text": "After First at the start of these instructions, write a comma. End each step with a period.",
          "practice": [
            {
              "kind": "dictation",
              "say": [
                "Please wait here."
              ],
              "answer": "Please wait here."
            },
            {
              "kind": "translate",
              "prompt": "No muevas las sillas.",
              "answer": "Don't move the chairs."
            }
          ]
        }
      ],
      "models": [
        {
          "en": "First, sign in.",
          "es": "Primero, regístrate."
        },
        {
          "en": "Then take a seat.",
          "es": "Luego, toma asiento."
        },
        {
          "en": "Please show your badge.",
          "es": "Por favor, muestra tu credencial."
        },
        {
          "en": "Write your name here.",
          "es": "Escribe tu nombre aquí."
        },
        {
          "en": "Open your book.",
          "es": "Abre tu libro."
        },
        {
          "en": "Read the first line.",
          "es": "Lee la primera línea."
        },
        {
          "en": "Check your schedule.",
          "es": "Revisa tu horario."
        },
        {
          "en": "Close the door.",
          "es": "Cierra la puerta."
        },
        {
          "en": "Bring your notebook.",
          "es": "Trae tu cuaderno."
        },
        {
          "en": "Call the office.",
          "es": "Llama a la oficina."
        },
        {
          "en": "Don't move the chairs.",
          "es": "No muevas las sillas."
        },
        {
          "en": "Please wait outside.",
          "es": "Por favor, espera afuera."
        }
      ],
      "drills": [
        "___ the office. (llamar)",
        "___ your book. (abrir)",
        "Then ___ a seat. (tomar)",
        "___ your schedule. (revisar)",
        "___ your name here. (escribir)",
        "Please ___ off the light. (apagar, con off)",
        "Don't ___ the chairs. (mover)",
        "___ the form. (imprimir)",
        "Don't ___ the screen. (tocar)",
        "Please ___ your badge. (mostrar)",
        "First, ___ in. (firmar, seguido de in)",
        "Please ___ outside. (esperar)",
        "___ the first line. (leer)",
        "___ your notebook. (traer)",
        "___ the door. (cerrar)"
      ],
      "items": [
        {
          "kind": "order",
          "text": "in / first, / sign"
        },
        {
          "kind": "order",
          "text": "a / then / take / seat"
        },
        {
          "kind": "order",
          "text": "show / your / badge / please"
        },
        {
          "kind": "order",
          "text": "here / name / your / write"
        },
        {
          "kind": "order",
          "text": "open / book / your"
        },
        {
          "kind": "fix",
          "text": "To read the first line."
        },
        {
          "kind": "fix",
          "text": "Checks your schedule."
        },
        {
          "kind": "fix",
          "text": "Closing the door."
        },
        {
          "kind": "fix",
          "text": "Bring you notebook."
        },
        {
          "kind": "fix",
          "text": "Call to the office."
        }
      ]
    }
  ],
  "capstone": {
    "title": {
      "es": "Simulación final · A new student arrives",
      "en": "Final simulation · A new student arrives"
    },
    "scene": {
      "es": "Es lunes. Eres Alex y trabajas en la recepción de un centro de formación. Usa el horario para orientar a una estudiante nueva. En el turno 7, haz tú la pregunta. En el turno 8, da dos instrucciones.",
      "en": "It is Monday. You are Alex and you work at the front desk of a training center. Use the schedule to help a new student. In turn 7, you ask the question. In turn 8, give two instructions."
    },
    "table": {
      "columns": [
        "Day",
        "Hours",
        "First task"
      ],
      "rows": [
        [
          "Monday",
          "8:30 a.m. – 4:00 p.m.",
          "Check the list"
        ],
        [
          "Tuesday",
          "9:00 a.m. – 5:00 p.m.",
          "Print badges"
        ],
        [
          "Wednesday",
          "8:30 a.m. – noon",
          "Open the lab"
        ],
        [
          "Thursday",
          "9:00 a.m. – 5:00 p.m.",
          "Check email"
        ],
        [
          "Friday",
          "8:00 a.m. – 2:00 p.m.",
          "Call the office"
        ],
        [
          "Saturday + Sunday",
          "Off",
          "No shift"
        ]
      ]
    },
    "notes": "Rosa teaches English on Monday at ten. She is in room six. You always wear a badge. New students sign in first. Then they take a seat.",
    "turns": [
      {
        "turn": 1,
        "prompt": "Good morning. Where is Rosa?"
      },
      {
        "turn": 2,
        "prompt": "What do you do first on Mondays?"
      },
      {
        "turn": 3,
        "prompt": "What does Rosa teach?"
      },
      {
        "turn": 4,
        "prompt": "What time do you start work on Monday?"
      },
      {
        "turn": 5,
        "prompt": "How often do you wear a badge?"
      },
      {
        "turn": 6,
        "prompt": "Do you work on Saturday?"
      },
      {
        "turn": 7,
        "prompt": "Ask me what time my class starts."
      },
      {
        "turn": 8,
        "prompt": "I am a new student. What do I do first? And then?"
      }
    ],
    "reviewLessons": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8
    ]
  }
};
