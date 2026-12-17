// Site copy for the English Academy. Source: "Skillbridge English Academy · Contenido web bilingüe"
// (Sitio web completo / Complete website copy, 16 pages) and the same copy as pages 1–17 of
// "Skillbridge English Academy · Sitio web y Unidad 1". Text is taken from the PDF, not rewritten.
// Developer notes ("Para el desarrollador" / "Developer notes") are NOT copied: they are build
// instructions, not learner-facing text.

export const LOCALES = ["es", "en"];
export const DEFAULT_LOCALE = "es";

export const COPY = {
  es: {
    brand: "SkillBridge English Academy",
    skip: "Ir al contenido",
    language: { label: "Idioma", es: "Español", en: "English" },
    nav: [
      { label: "Inicio", href: "/" },
      { label: "Quiénes somos", href: "/quienes-somos" },
      { label: "Programa", href: "/programa" },
      { label: "Evaluación de ingreso", href: "/evaluacion-de-ingreso" },
      { label: "Mensualidad", href: "/mensualidad" },
      { label: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
      { label: "Contáctanos", href: "/contacto" },
      { label: "Mi espacio", href: "/mi-espacio" },
      { label: "Convenios institucionales", href: "/convenios" },
    ],
    footer: {
      line: "Skillbridge English Academy",
      links: [
        { label: "Contáctanos", href: "/contacto" },
        { label: "Aviso de privacidad", href: "/privacidad" },
        { label: "Términos de uso", href: "/terminos" },
      ],
    },
    pending: "Pendiente",
    pendingVideo: "Video pendiente de publicación",
    pendingAsset: "El archivo aún no está disponible. El texto de la presentación aparece abajo.",
    pendingImage: { label: "Imagen pendiente", text: "La fotografía o ilustración aún no está disponible." },
    pendingPhoto: { label: "Foto pendiente", text: "La fotografía aún no está disponible." },
    watchVideo: "Ver video",
    sampleButton: "Clase de muestra gratuita (2 min)",
  },

  en: {
    brand: "SkillBridge English Academy",
    skip: "Skip to content",
    language: { label: "Language", es: "Español", en: "English" },
    nav: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/quienes-somos" },
      { label: "Program", href: "/programa" },
      { label: "Placement Assessment", href: "/evaluacion-de-ingreso" },
      { label: "Pricing", href: "/mensualidad" },
      { label: "FAQ", href: "/preguntas-frecuentes" },
      { label: "Contact Us", href: "/contacto" },
      { label: "My Space", href: "/mi-espacio" },
      { label: "Institutional Partnerships", href: "/convenios" },
    ],
    footer: {
      line: "Skillbridge English Academy",
      links: [
        { label: "Contact Us", href: "/contacto" },
        { label: "Privacy Notice", href: "/privacidad" },
        { label: "Terms of Use", href: "/terminos" },
      ],
    },
    pending: "Pending",
    pendingVideo: "Video not yet published",
    pendingAsset: "The file is not available yet. The presentation text is shown below.",
    pendingImage: { label: "Image pending", text: "The photo or illustration is not available yet." },
    pendingPhoto: { label: "Photo pending", text: "The photo is not available yet." },
    watchVideo: "Watch video",
    sampleButton: "Free sample lesson (2 min)",
  },
};

// Page copy. Each key holds the Spanish and English text exactly as in the PDF.
export const PAGES = {
  home: {
    es: {
      headline: "Aprende inglés desde tu nivel",
      intro:
        "Empieza desde el alfabeto o continúa desde el nivel que ya tienes. Estudia en línea con clases grabadas, juegos, ejercicios interactivos y evaluaciones orales.",
      welcomeTitle: "Bienvenida del director",
      welcomeText: "Conoce a Gerardo Mosquera y descubre cómo dar el primer paso.",
      welcomeDuration: "3 min",
      programTitle: "Datos del programa",
      programFacts: ["24 unidades", "24 meses para la ruta completa", "COP 50.000 al mes"],
      howTitle: "Cómo empezar",
      howText:
        "Haz la evaluación de ingreso. Te recomendaremos un punto de partida según lo que comprendes y cómo te comunicas en inglés.",
      primaryCta: "Comenzar evaluación de ingreso",
      secondaryCta: "Explorar el programa",
      sampleCta: "Clase de muestra gratuita (2 min)",
      scriptTitle: "Guion de la bienvenida del director (texto)",
      carouselLabel: "Presentación destacada",
      carouselPrevious: "Diapositiva anterior",
      carouselNext: "Diapositiva siguiente",
      carouselPause: "Pausar",
      carouselPlay: "Reanudar",
      carouselGoTo: "Ir a la diapositiva",
      carouselOf: "de",
      slides: [
        {
          title: "Aprende inglés práctico desde cero hasta C1, a tu propio ritmo",
          text: "24 unidades mensuales estructuradas y evaluaciones orales en vivo con IA por COP 50.000 al mes.",
          visual: "Estudiante practicando inglés con audífonos en un portátil o celular",
          image: "/media/Student_practicing_English_with_headphones.png",
          ctas: [
            { label: "Evaluación de ingreso", href: "/evaluacion-de-ingreso" },
            { label: "Clase de muestra gratuita (2 min)", href: "/clase-de-muestra" },
          ],
        },
        {
          title: "Practica la conversación 1 a 1 con un avatar docente interactivo",
          text: "Preguntas de seguimiento en tiempo real y rúbricas orales personalizadas, sin tutorías privadas costosas.",
          visual: "Vista previa de una conversación interactiva con el avatar docente",
          image: "/media/Interactive_avatar_conversation_preview.png",
          ctas: [{ label: "Ver clase de muestra de 2 minutos", href: "/clase-de-muestra" }],
        },
        {
          title: "Lleva un inglés estructurado y alineado con C1 a tu colegio o instituto",
          text: "Currículo completo de 24 unidades y seguimiento por cohorte para colegios e institutos técnicos.",
          visual: "Estudiantes de colegio o instituto técnico en un laboratorio de computadoras",
          image: "/media/High_school_or_technical_institute_students_in_a_computer_lab.png",
          ctas: [{ label: "Alianzas institucionales", href: "/convenios" }],
        },
      ],
    },
    en: {
      headline: "Learn English at the right level for you",
      intro:
        "Start with the alphabet or build on the English you already know. Study online with recorded lessons, games, interactive exercises, and speaking assessments.",
      welcomeTitle: "Welcome from the Director",
      welcomeText: "Meet Gerardo Mosquera and learn how to get started.",
      welcomeDuration: "2 min",
      programTitle: "Program at a glance",
      programFacts: ["24 units", "24 months for the full program", "COP 50,000 per month"],
      howTitle: "How to get started",
      howText:
        "Take the placement assessment. We’ll recommend a starting point based on what you understand and how you communicate in English.",
      primaryCta: "Start my placement assessment",
      secondaryCta: "Explore the program",
      sampleCta: "Free sample lesson (2 min)",
      scriptTitle: "Director’s welcome script (text)",
      carouselLabel: "Featured slides",
      carouselPrevious: "Previous slide",
      carouselNext: "Next slide",
      carouselPause: "Pause",
      carouselPlay: "Play",
      carouselGoTo: "Go to slide",
      carouselOf: "of",
      slides: [
        {
          title: "Learn Practical English From Zero to C1 — At Your Own Pace",
          text: "24 structured monthly units and live AI speaking evaluations for COP 50,000 per month.",
          visual: "Student practicing English with headphones on a laptop or mobile phone",
          image: "/media/Student_practicing_English_with_headphones.png",
          ctas: [
            { label: "Placement Assessment", href: "/evaluacion-de-ingreso" },
            { label: "Free Sample Lesson (2 min)", href: "/clase-de-muestra" },
          ],
        },
        {
          title: "Practice Speaking 1-on-1 With an Interactive Teaching Avatar",
          text: "Real-time follow-up questions and personalized oral rubrics without expensive private tutors.",
          visual: "Interactive avatar conversation preview",
          image: "/media/Interactive_avatar_conversation_preview.png",
          ctas: [{ label: "Watch 2-Minute Sample Lesson", href: "/clase-de-muestra" }],
        },
        {
          title: "Bring Structured C1-Aligned English to Your School or Institute",
          text: "Turnkey 24-unit curriculum and cohort tracking for high schools and technical institutes.",
          visual: "High school or technical institute students in a computer lab",
          image: "/media/High_school_or_technical_institute_students_in_a_computer_lab.png",
          ctas: [{ label: "Institutional Partnerships", href: "/convenios" }],
        },
      ],
    },
  },

  about: {
    es: {
      title: "Quiénes somos",
      missionTitle: "Nuestra misión",
      mission:
        "Hacer que aprender inglés sea más accesible. Skillbridge English Academy ofrece formación en línea para personas que quieren usar el inglés al estudiar, trabajar o desenvolverse en situaciones cotidianas.",
      approachTitle: "Nuestro enfoque",
      approach:
        "Cada unidad te propone una tarea concreta, desde deletrear tu nombre hasta presentar y defender una recomendación. Practicas con ejemplos, recibes retroalimentación y demuestras lo aprendido al final de la unidad.",
      directorTitle: "Conoce al director",
      directorName: "Gerardo Mosquera, M.Ed. — Fundador y Director Académico",
      director:
        "Gerardo Mosquera, M.Ed. es educador, investigador y directivo académico con doble licenciatura en Psicología y Enseñanza del Español como Segunda Lengua, y una Maestría en Políticas Educativas, Fundamentos y Administración de Portland State University (Estados Unidos). A lo largo de su trayectoria como docente, rector de colegio y presidente universitario en contextos internacionales y en Colombia, se ha especializado en el diseño de rutas de aprendizaje estructuradas y sistemas de evaluación institucional. Fundó SkillBridge English Academy para unir el rigor pedagógico explícito con tutores interactivos de inteligencia artificial, ofreciendo a estudiantes e instituciones una ruta accesible y medible desde nivel inicial (A0) hasta dominio avanzado (C1).",
      cta: "Conocer el programa",
      valueCards: ["24 unidades mensuales (A0 a C1)", "Práctica oral con IA en tiempo real", "Mensualidad accesible (COP 50.000/mes)"],
      ctaPlacement: "Haz la evaluación de ingreso",
    },
    en: {
      title: "About Us",
      missionTitle: "Our mission",
      mission:
        "Make English learning more accessible. Skillbridge English Academy offers online instruction for people who want to use English at school, at work, or in everyday life.",
      approachTitle: "Our approach",
      approach:
        "Each unit gives you a practical task, from spelling your name to presenting and defending a recommendation. You practice with examples, receive feedback, and show what you’ve learned at the end of the unit.",
      directorTitle: "Meet the director",
      directorName: "Gerardo Mosquera, M.Ed. — Founder & Academic Director",
      director:
        "Gerardo Mosquera, M.Ed. is an educator, researcher, and academic leader with dual bachelor’s degrees in Psychology and Teaching Spanish as a Second Language and a Master’s degree in Educational Policy, Foundations, and Administration from Portland State University (United States). Over a career spanning classroom instruction, school principalship, and college presidency across international and Colombian educational settings, he has focused on designing structured, measurable learning pathways and institutional evaluation systems. He founded SkillBridge English Academy to unite explicit pedagogical rigor with interactive AI speaking technology—giving learners and educational institutions an accessible, high-accountability pathway from beginner (A0) to advanced fluency (C1).",
      cta: "Learn about the program",
      valueCards: ["24 Monthly Units (A0 to C1)", "Real-Time AI Speaking Practice", "Accessible Tuition (COP 50,000/month)"],
      ctaPlacement: "Take Placement Assessment",
    },
  },

  program: {
    es: {
      title: "Programa de inglés",
      pathwayTitle: "Ruta de aprendizaje",
      pathway:
        "El programa completo tiene 24 unidades, una por mes. Cada unidad contiene ocho lecciones y cada lección, tres clases. La ruta completa incluye 192 lecciones y 576 clases en línea.",
      levelTitle: "Desde lo básico hasta el inglés avanzado",
      level:
        "Comienza con el alfabeto, la pronunciación y cómo deletrear nombres. Luego practica conversaciones cotidianas, entrevistas, presentaciones y lectura de textos complejos. La ruta está diseñada con el nivel C1 como meta.",
      doTitle: "Qué harás en cada clase",
      do:
        "Practicarás lectura, escritura, conversación, comprensión auditiva y gramática con videos breves que puedes pausar y repetir, ejercicios y juegos.",
      assessTitle: "Cómo se evalúa tu progreso",
      assess:
        "Cada unidad termina con una evaluación. El programa culmina con una prueba escrita en línea y una conversación simulada en tiempo real con un avatar docente.",
      cta: "Conocer mi nivel",
      roadmapTitle: "Ruta de 24 unidades",
      roadmap: [
        { range: "Unidades 1–6", level: "A0–A1", name: "Fundamentos" },
        { range: "Unidades 7–12", level: "A2", name: "Comunicación práctica" },
        { range: "Unidades 13–18", level: "B1–B2", name: "Hablante independiente" },
        { range: "Unidades 19–24", level: "B2+–C1", name: "Avanzado y académico" },
      ],
      openUnit1: "Abrir la unidad 1",
      liveNote:
        "Las evaluaciones orales en vivo con avatar de IA se realizan en los hitos de cada unidad, además de la evaluación final.",
      barTitle: "¿Listo para empezar?",
      barText: "Haz la evaluación de ingreso para conocer tu punto de partida, o inscríbete en la Unidad 1.",
      barPlacement: "Comenzar evaluación",
      barEnroll: "Inscribirme (COP 50.000/mes)",
    },
    en: {
      title: "English Program",
      pathwayTitle: "Learning pathway",
      pathway:
        "The full program has 24 units, one per month. Each unit has eight lessons, and each lesson has three classes. The full pathway includes 192 lessons and 576 online classes.",
      levelTitle: "From foundations to advanced English",
      level:
        "Begin with the alphabet, pronunciation, and spelling names. Progress to everyday conversations, interviews, presentations, and reading complex texts. The pathway is designed with C1 as its learning target.",
      doTitle: "What you’ll do in each class",
      do:
        "Practice reading, writing, speaking, listening and grammar with short videos you can pause and replay, exercises, and games.",
      assessTitle: "How your progress is assessed",
      assess:
        "Each unit ends with an assessment. The program concludes with an online written test and a live simulated conversation with a teaching avatar.",
      cta: "Find my level",
      roadmapTitle: "The 24-unit roadmap",
      roadmap: [
        { range: "Units 1–6", level: "A0–A1", name: "Foundations" },
        { range: "Units 7–12", level: "A2", name: "Practical Communication" },
        { range: "Units 13–18", level: "B1–B2", name: "Independent Speaker" },
        { range: "Units 19–24", level: "B2+–C1", name: "Advanced & Academic" },
      ],
      openUnit1: "Open Unit 1",
      liveNote:
        "Live AI avatar speaking evaluations take place at unit milestones as well as in the final assessments.",
      barTitle: "Ready to start?",
      barText: "Take the placement assessment to find your starting point, or enroll in Unit 1.",
      barPlacement: "Start assessment",
      barEnroll: "Enroll Now (COP 50,000/mo)",
    },
  },

  placement: {
    es: {
      title: "Evaluación de ingreso",
      headline: "Empieza en el nivel adecuado",
      intro:
        "Si nunca has estudiado inglés, puedes comenzar con el alfabeto. Si ya sabes algo de inglés, la evaluación nos ayuda a recomendarte desde dónde empezar.",
      step1Title: "Paso 1. Prueba en línea",
      step1:
        "Lee un texto corto y responde preguntas de comprensión. La prueba también recoge muestras de tu escritura, comprensión auditiva y uso de la gramática.",
      step2Title: "Paso 2. Conversación de ocho minutos",
      step2:
        "Conversa en tiempo real con un avatar docente sobre el mismo texto que leíste. El avatar hará preguntas de seguimiento según tus respuestas y podrá repetir una pregunta si se lo pides.",
      resultTitle: "Tu recomendación",
      result:
        "Los resultados de ambas partes sirven para recomendar tu punto de partida y señalar las habilidades que puedes reforzar.",
      cta: "Comenzar evaluación",
      screensLink: "Ver las pantallas de la evaluación",
      feeTitle: "Costo y crédito de la evaluación",
      feeText:
        "La evaluación de ubicación tiene un costo de COP 50.000. Si quedas ubicado en la Unidad 1 (nivel inicial), el 100 % se abona a tu primer mes de estudio. Si quedas ubicado en la Unidad 8 o superior, el valor cubre tu evaluación oral con avatar de IA y revisión académica, y tu mensualidad inicia al matricularte en tu unidad asignada.",
      directBeginner:
        "Quienes no tienen conocimientos previos de inglés pueden omitir la prueba de ubicación e inscribirse directamente en la Unidad 1 por COP 50.000 al mes.",
      readiness: "Antes de empezar, usa un lugar tranquilo y comprueba que tu micrófono funcione.",
      heroImage: "Estudiante con audífonos hablando en un portátil o celular",
      resultCta: "Comenzar evaluación de ingreso",
    },
    en: {
      title: "Placement Assessment",
      headline: "Start at the right level",
      intro:
        "If you’ve never studied English, you can begin with the alphabet. If you already know some English, the assessment helps us recommend where to start.",
      step1Title: "Step 1. Online test",
      step1:
        "Read a short text and answer comprehension questions. The test also samples your writing, listening comprehension, and grammar.",
      step2Title: "Step 2. Eight-minute conversation",
      step2:
        "Have a live conversation with a teaching avatar about the same text you read. The avatar asks follow-up questions based on your answers and can repeat a question if you ask.",
      resultTitle: "Your recommendation",
      result:
        "Results from both parts inform your recommended starting point and show which skills you can strengthen.",
      cta: "Start assessment",
      screensLink: "See the assessment screens",
      feeTitle: "Assessment fee and credit",
      feeText:
        "The placement assessment costs COP 50,000. If you place into Unit 1 (Beginner / Alphabet level), your COP 50,000 assessment fee is credited 100% toward your first month of study. If you place into Unit 8 or higher, the fee covers your live AI avatar evaluation and academic review, and regular monthly tuition begins when you enroll in your assigned unit.",
      directBeginner:
        "Students with no prior English may skip the placement test and enroll directly in Unit 1 for COP 50,000 per month.",
      readiness: "Before you start, use a quiet space and check that your microphone works.",
      heroImage: "Student with headphones speaking into a laptop or phone",
      resultCta: "Start placement assessment",
    },
  },

  screens: {
    es: {
      title: "Pantallas de la evaluación",
      sections: [
        {
          title: "Antes de comenzar",
          text:
            "Ingresa a Mi espacio. Ten listos un micrófono y audífonos o altavoces para la conversación. Cuando estés listo, selecciona Comenzar evaluación.",
        },
        {
          title: "1. Prueba en línea",
          text:
            "Lee el texto en inglés. Sigue las instrucciones de cada ejercicio de lectura, escritura, comprensión auditiva y gramática. Al terminar, selecciona Enviar respuestas.",
        },
        {
          title: "2. Conversación de ocho minutos",
          text:
            "Permite el acceso al micrófono y comprueba el audio. Conversa en inglés con el avatar docente sobre el texto que leíste. Si lo necesitas, pídele que repita la pregunta.",
        },
        {
          title: "Tu resultado en Mi espacio",
          text:
            "Si tu resultado está pendiente, verás el estado en Mi espacio. Cuando esté disponible, consulta la unidad recomendada y las habilidades que puedes reforzar. Selecciona Ir a mi unidad.",
        },
      ],
    },
    en: {
      title: "Placement assessment screens",
      sections: [
        {
          title: "Before you start",
          text:
            "Sign in to My Space. Have a microphone and headphones or speakers ready for the conversation. When you’re ready, select Start assessment.",
        },
        {
          title: "1. Online test",
          text:
            "Read the English passage. Follow the instructions for each reading, writing, listening and grammar task. When you finish, select Submit answers.",
        },
        {
          title: "2. Eight-minute conversation",
          text:
            "Allow microphone access and check your audio. Speak in English with the teaching avatar about the passage you read. Ask the avatar to repeat a question if needed.",
        },
        {
          title: "Your result in My Space",
          text:
            "If your result is pending, you’ll see its status in My Space. When it’s ready, review your recommended unit and the skills you can strengthen. Select Go to my unit.",
        },
      ],
    },
  },

  pricing: {
    es: {
      title: "Mensualidad y medios de pago",
      price: "COP 50.000 al mes",
      priceNote: "Renueva mes a mes, sin cláusula de permanencia.",
      includedTitle: "Qué incluye",
      included:
        "Acceso a las clases grabadas de tu ruta, ejercicios interactivos, juegos de aprendizaje y evaluaciones del programa.",
      methodsTitle: "Medios de pago en Colombia",
      methods: ["PSE", "Nequi", "DaviPlata", "Transferencia Bancolombia", "Tarjetas débito y crédito"],
      activationTitle: "Activación del acceso",
      activation:
        "Cuando se confirme el pago, podrás presentar la evaluación de ingreso en Mi espacio. Allí aparecerá la unidad asignada según tu resultado.",
      avatarsTitle: "Por qué usamos avatares docentes",
      avatars:
        "Los avatares presentan las lecciones grabadas. En las evaluaciones orales designadas, conversan contigo en tiempo real y adaptan sus preguntas a tus respuestas. Este modelo nos ayuda a mantener la mensualidad asequible.",
      noEnrollmentFee: "Sin cuota de inscripción.",
      ruleTitle: "Evaluación de ingreso y crédito del primer mes",
      rule: "La evaluación de ubicación tiene un costo de COP 50.000. Si quedas ubicado en la Unidad 1 (nivel inicial), el 100 % se abona a tu primer mes de estudio. Si quedas ubicado en la Unidad 8 o superior, el valor cubre tu evaluación oral con avatar de IA y revisión académica, y tu mensualidad inicia al matricularte en tu unidad asignada.",
      enrollCta: "Inscribirme (COP 50.000/mes)",
      assessCta: "Comenzar evaluación de ingreso",
      photo: "Estudiante estudiando desde un celular o portátil",
      cta: "Consultar cómo inscribirme",
    },
    en: {
      title: "Pricing and payment methods",
      price: "COP 50,000 per month",
      priceNote: "Renew month to month with no long-term commitment.",
      includedTitle: "What’s included",
      included:
        "Access to your learning pathway’s recorded classes, interactive exercises, learning games, and program assessments.",
      methodsTitle: "Payment methods in Colombia",
      methods: ["PSE", "Nequi", "DaviPlata", "Bancolombia bank transfer", "Debit and credit cards"],
      activationTitle: "Access activation",
      activation:
        "Once your payment is confirmed, take your placement assessment in My Space. Your assigned unit will appear there based on your results.",
      avatarsTitle: "Why we use teaching avatars",
      avatars:
        "Teaching avatars present the recorded lessons. In designated speaking assessments, they converse with you in real time and adapt their questions to your answers. This model helps us keep tuition affordable.",
      noEnrollmentFee: "No enrollment fee.",
      ruleTitle: "Placement assessment and first-month credit",
      rule: "The placement assessment costs COP 50,000. If you place into Unit 1 (Beginner / Alphabet level), your COP 50,000 assessment fee is credited 100% toward your first month of study. If you place into Unit 8 or higher, the fee covers your live AI avatar evaluation and academic review, and regular monthly tuition begins when you enroll in your assigned unit.",
      enrollCta: "Enroll Now (COP 50,000/mo)",
      assessCta: "Start Placement Assessment",
      photo: "Student studying on a mobile device or laptop",
      cta: "Ask about enrollment",
    },
  },

  faq: {
    es: {
      title: "Preguntas frecuentes",
      advisorImage: "Asesor de apoyo al estudiante",
      answerPending: "Respuesta pendiente de aprobación por la academia.",
      items: [
        {
          q: "¿Puedo empezar sin saber inglés?",
          a: "Sí. La primera unidad comienza con el alfabeto y te enseña a reconocer letras, escuchar diferencias entre sonidos y deletrear tu nombre.",
        },
        {
          q: "¿Tengo que empezar en la primera unidad?",
          a: "La evaluación de ingreso guía tu punto de partida. Si ya tienes conocimientos de inglés, puedes comenzar más adelante en la ruta.",
        },
        {
          q: "¿Las clases son en vivo?",
          a: "Las clases son grabadas y puedes repetirlas. La interacción en tiempo real con el avatar se usa en las evaluaciones orales designadas.",
        },
        {
          q: "¿Cuánto dura el programa?",
          a: "La ruta completa dura 24 meses. Si empiezas en una unidad posterior, tu recorrido dependerá de tu punto de ingreso y tu avance.",
        },
        {
          q: "¿Recibo un certificado al terminar?",
          a: null,
        },
        {
          q: "¿Puedo estudiar desde el celular y desde la computadora?",
          a: null,
        },
        {
          q: "¿Hay contrato? ¿Puedo dejar el programa cuando quiera?",
          a: "No hay contratos. La mensualidad es mes a mes y no hay cuota de inscripción.",
        },
        {
          q: "¿Cómo se aplica la evaluación de ingreso a mi primer mes?",
          a: "La evaluación de ubicación tiene un costo de COP 50.000. Si quedas ubicado en la Unidad 1 (nivel inicial), el 100 % se abona a tu primer mes de estudio. Si quedas ubicado en la Unidad 8 o superior, el valor cubre tu evaluación oral con avatar de IA y revisión académica, y tu mensualidad inicia al matricularte en tu unidad asignada.",
        },
        {
          q: "¿Qué significa que C1 sea la meta?",
          a: "El programa está diseñado para desarrollar habilidades avanzadas. Las evaluaciones muestran qué puedes hacer en inglés y qué debes seguir practicando.",
        },
      ],
    },
    en: {
      title: "Frequently Asked Questions",
      advisorImage: "Student-advisor support",
      answerPending: "Answer pending approval from the academy.",
      items: [
        {
          q: "Can I start with no English?",
          a: "Yes. The first unit starts with the alphabet and teaches you to recognize letters, hear differences between sounds, and spell your name.",
        },
        {
          q: "Do I have to start in Unit 1?",
          a: "The placement assessment guides your starting point. If you already know some English, you can start farther along the pathway.",
        },
        {
          q: "Are classes live?",
          a: "Classes are recorded and can be replayed. Live interaction with the avatar is used in designated speaking assessments.",
        },
        {
          q: "How long is the program?",
          a: "The full pathway takes 24 months. If you start in a later unit, your timeline depends on your starting point and progress.",
        },
        {
          q: "Do I receive a certificate when I finish?",
          a: null,
        },
        {
          q: "Can I study on a smartphone and on a computer?",
          a: null,
        },
        {
          q: "Is there a contract? Can I leave the program whenever I want?",
          a: "There are no contracts. Tuition is month to month, and there is no enrollment fee.",
        },
        {
          q: "How does the placement assessment count toward my first month?",
          a: "The placement assessment costs COP 50,000. If you place into Unit 1 (Beginner / Alphabet level), your COP 50,000 assessment fee is credited 100% toward your first month of study. If you place into Unit 8 or higher, the fee covers your live AI avatar evaluation and academic review, and regular monthly tuition begins when you enroll in your assigned unit.",
        },
        {
          q: "What does the C1 target mean?",
          a: "The program is designed to build advanced skills. Your assessments show what you can do in English and what you should keep practicing.",
        },
      ],
    },
  },

  contact: {
    es: {
      title: "¿En qué podemos ayudarte?",
      intro:
        "Escríbenos si tienes preguntas sobre la evaluación de ingreso, el programa, la mensualidad o el acceso a tu cuenta.",
      fields: {
        name: "Nombre completo",
        email: "Correo electrónico",
        topic: "Motivo de la consulta",
        message: "Mensaje",
        phone: "WhatsApp o teléfono (opcional)",
      },
      responseTime: "Respondemos en un plazo de 24 horas.",
      whatsapp: "Chatear por WhatsApp",
      image: "Asesora de atención al estudiante con audífonos en una oficina luminosa",
      topics: [
        { value: "inscripcion", label: "Inscripción" },
        { value: "evaluacion", label: "Evaluación de ingreso" },
        { value: "pagos", label: "Pagos" },
        { value: "acceso", label: "Acceso y soporte" },
        { value: "otra", label: "Otra consulta" },
      ],
      submit: "Enviar mensaje",
      success: "Recibimos tu mensaje. Te responderemos al correo que indicaste.",
      error: "No se pudo enviar el mensaje. Intenta de nuevo.",
      errors: {
        name: "Escribe tu nombre completo.",
        email: "Escribe un correo electrónico válido.",
        topic: "Selecciona un motivo de consulta.",
        message: "Escribe un mensaje.",
        messageShort: "Escribe al menos 10 caracteres.",
      },
    },
    en: {
      title: "How can we help?",
      intro:
        "Write to us with questions about placement, the program, tuition, or access to your account.",
      fields: {
        name: "Full name",
        email: "Email address",
        topic: "Topic",
        message: "Message",
        phone: "WhatsApp or phone number (optional)",
      },
      responseTime: "We respond within 24 hours.",
      whatsapp: "Chat on WhatsApp",
      image: "Student support advisor with a headset at a bright office desk",
      topics: [
        { value: "inscripcion", label: "Enrollment" },
        { value: "evaluacion", label: "Placement assessment" },
        { value: "pagos", label: "Payments" },
        { value: "acceso", label: "Account access and support" },
        { value: "otra", label: "Other" },
      ],
      submit: "Send message",
      success: "We received your message. We’ll reply to the email address you provided.",
      error: "We couldn’t send your message. Please try again.",
      errors: {
        name: "Enter your full name.",
        email: "Enter a valid email address.",
        topic: "Select a topic.",
        message: "Enter a message.",
        messageShort: "Enter at least 10 characters.",
      },
    },
  },

  myspace: {
    es: {
      title: "Mi espacio",
      accessTitle: "Acceso del estudiante",
      access:
        "Ingresa a tu cuenta para retomar tus lecciones, consultar tu progreso y revisar los resultados de tus evaluaciones.",
      emailLabel: "Correo electrónico",
      passwordLabel: "Contraseña",
      signIn: "Iniciar sesión",
      createAccount: "Crear cuenta",
      forgot: "Olvidé mi contraseña",
      menuTitle: "Menú del estudiante",
      menu: ["Continuar mi lección", "Mi progreso", "Mis evaluaciones", "Ayuda"],
      notice: "Las credenciales del portal del estudiante se envían por correo al confirmar tu inscripción.",
      lockedHint: "Bloqueado hasta iniciar sesión",
      dashboardImage: "Vista previa del panel del estudiante",
    },
    en: {
      title: "My Space",
      accessTitle: "Student access",
      access:
        "Sign in to resume your lessons, check your progress, and review your assessment results.",
      emailLabel: "Email address",
      passwordLabel: "Password",
      signIn: "Sign in",
      createAccount: "Create account",
      forgot: "Forgot my password",
      menuTitle: "Student menu",
      menu: ["Continue my lesson", "My progress", "My assessments", "Help"],
      notice: "Student portal credentials are sent by email upon enrollment confirmation.",
      lockedHint: "Locked until you sign in",
      dashboardImage: "Student dashboard preview",
    },
  },

  partners: {
    es: {
      title: "Alianzas para colegios e institutos técnicos",
      intro:
        "Ofrece a tus estudiantes una ruta de inglés de 24 meses, con niveles de A1 a C1 como meta, clases guiadas, seguimiento del progreso y evaluaciones orales con criterios comunes.",
      benefitsTitle: "Beneficios para instituciones aliadas",
      benefits: [
        "Alineación con el MCER A1–C1 y preparación para el Saber 11",
        "Evaluaciones orales 1 a 1 con IA, sin límite",
        "Seguimiento del progreso por cohorte para rectores y coordinadores",
        "Tarifas institucionales preferenciales para grupos",
      ],
      brochure: "Descargar brochure institucional (PDF)",
      heroImage: "Asesora de apoyo estudiantil revisa un folleto con un estudiante en un espacio del campus",
      cta: "Solicitar un convenio o una demostración",
      fields: {
        institution: "Institución",
        contactName: "Nombre del contacto",
        contactRole: "Cargo del contacto",
        institutionalEmail: "Correo institucional",
        groupSize: "Tamaño estimado del grupo",
        phone: "WhatsApp o teléfono (opcional)",
        city: "Ciudad o municipio (opcional)",
      },
      submit: "Solicitar un convenio o una demostración",
      success: "Recibimos tu mensaje. Te responderemos al correo que indicaste.",
      error: "No se pudo enviar el mensaje. Intenta de nuevo.",
      errors: {
        institution: "Escribe el nombre de la institución.",
        contactName: "Escribe el nombre del contacto.",
        contactRole: "Escribe el cargo del contacto.",
        institutionalEmail: "Escribe un correo institucional válido.",
        groupSize: "Escribe un tamaño de grupo mayor que cero.",
      },
    },
    en: {
      title: "Partnerships for high schools and technical institutes",
      intro:
        "Offer your students a structured 24-month pathway from A1 toward C1, with guided lessons, progress tracking, and speaking assessments scored against consistent criteria.",
      benefitsTitle: "Benefits for partner institutions",
      benefits: [
        "CEFR A1–C1 Alignment & Saber 11 Readiness",
        "Unlimited 1-on-1 AI Speaking Evaluations",
        "Principal & Coordinator Cohort Progress Tracking",
        "Preferential Institutional Group Pricing",
      ],
      brochure: "Download Institutional Brochure (PDF)",
      heroImage: "Student support advisor reviews a brochure with a student in a campus common area",
      cta: "Request a partnership or demo",
      fields: {
        institution: "Institution",
        contactName: "Contact name",
        contactRole: "Contact role",
        institutionalEmail: "Institutional email",
        groupSize: "Estimated group size",
        phone: "WhatsApp or phone number (optional)",
        city: "City or municipality (optional)",
      },
      submit: "Request a partnership or demo",
      success: "We received your message. We’ll reply to the email address you provided.",
      error: "We couldn’t send your message. Please try again.",
      errors: {
        institution: "Enter the institution name.",
        contactName: "Enter the contact name.",
        contactRole: "Enter the contact role.",
        institutionalEmail: "Enter a valid institutional email address.",
        groupSize: "Enter a group size greater than zero.",
      },
    },
  },

  sample: {
    es: {
      title: "Prueba una clase antes de inscribirte",
      text:
        "En esta clase de muestra de dos minutos, un avatar docente te guía en la pronunciación. Haz una pausa para repetir en voz alta y luego practica con un ejercicio interactivo.",
      cta: "Ver clase de muestra gratuita (2 min)",
      backCta: "Comenzar evaluación de ingreso",
    },
    en: {
      title: "Try a class before you enroll",
      text:
        "In this two-minute sample lesson, a teaching avatar guides you through a pronunciation exercise. Pause to repeat aloud, then try an interactive activity.",
      cta: "Watch the free sample lesson (2 min)",
      backCta: "Start my placement assessment",
    },
  },

  privacy: {
    es: {
      title: "Protección de datos y menores",
      notice: "Aviso de privacidad y autorización del representante legal",
      intro:
        "Consulta cómo tratamos tus datos para gestionar tu inscripción, tu aprendizaje, tus evaluaciones y el soporte. La política explica tus derechos y cómo ejercerlos.",
      minors:
        "Para inscribir a una persona menor de 18 años, su representante legal debe revisar la política y autorizar el tratamiento de datos que corresponda. Las actividades de clase no piden fotos familiares ni requieren divulgar información personal sensible.",
      policyLink: "Política de tratamiento de datos personales",
      legalRefs:
        "Referencias del documento base: Ley 1581 de 2012 y Decreto 1074 de 2015, art. 2.2.2.25.2.9.",
    },
    en: {
      title: "Privacy and Minors",
      notice: "Privacy notice and legal guardian authorization",
      intro:
        "Learn how we process your data for enrollment, learning, assessments and support. The policy explains your rights and how to exercise them.",
      minors:
        "To enroll a learner under 18, their legal guardian must review the policy and authorize the relevant data processing. Class activities do not ask for family photos or require learners to disclose sensitive personal information.",
      policyLink: "Personal Data Processing Policy",
      legalRefs:
        "References listed in the source document: Law 1581 of 2012 and Decree 1074 of 2015, art. 2.2.2.25.2.9.",
    },
  },

  terms: {
    es: {
      title: "Términos de uso",
      pending:
        "El texto de los términos de uso no está incluido en el documento de contenido. Se publicará cuando el texto aprobado esté disponible.",
    },
    en: {
      title: "Terms of Use",
      pending:
        "The terms of use text is not included in the content document. It will be published once the approved text is available.",
    },
  },

  unit1: {
    es: {
      level: "A1 · Mes 01 de 24",
      title: "El alfabeto inglés",
      goal: "Tu meta: lee y escribe las letras en inglés, deletrea un nombre, aclara un código y distingue las vocales de ship y sheep.",
      howTitle: "Cómo usar cada lección",
      how:
        "Usa este cuaderno con los videos y audios de la unidad. Lee las instrucciones en español. Escucha, lee y responde en inglés según la actividad. Practica con otra persona o graba y escucha tu respuesta. Usa nombres y códigos ficticios.",
      lessonsTitle: "Lecciones de la unidad",
      classes: "3 clases de 30 min",
      lettersLink: "Letras y palabras de deletreo",
      directorTitle: "Introducción del director",
      directorText: "Gerardo Mosquera presenta la unidad. El video aún no está disponible.",
    },
    en: {
      level: "A1 · Month 01 of 24",
      title: "The English Alphabet",
      goal: "Your goal: read and write English letters, spell a name, clarify a code, and tell apart the vowels in ship and sheep.",
      howTitle: "How to use each lesson",
      how:
        "Use this notebook with the unit’s videos and audio. Read the instructions in Spanish. Listen, read, and respond in English as the activity asks. Practice with another person or record and listen to your answer. Use made-up names and codes.",
      lessonsTitle: "Unit lessons",
      classes: "3 classes of 30 min",
      lettersLink: "Letters and spelling code words",
      directorTitle: "Director’s Unit 1 introduction",
      directorText: "Gerardo Mosquera introduces the unit. The video is not yet available.",
    },
  },

  letters: {
    es: {
      title: "Letras y palabras de deletreo",
      intro:
        "Lee cada fila en tres partes: la letra escrita en mayúscula y minúscula, el nombre de la letra en inglés y la palabra de deletreo. El IPA es una guía de pronunciación y una referencia opcional para el estudiante. La Z también tiene el nombre zed /zɛd/.",
      col: { letter: "Letra", ipa: "Pronunciación (IPA)", word: "Palabra de deletreo" },
      source: "Palabras de deletreo: NATO, NATO phonetic alphabet, codes & signals (2018).",
      audio: "Audio de referencia pendiente",
    },
    en: {
      title: "Letters and spelling code words",
      intro:
        "Read each row as three separate elements: written letter pair, English letter name, and spelling code word. IPA is a pronunciation guide for production and an optional learner reference. Z also has the name zed /zɛd/.",
      col: { letter: "Letter", ipa: "Pronunciation (IPA)", word: "Spelling code word" },
      source: "Spelling code words: NATO, NATO phonetic alphabet, codes & signals (2018).",
      audio: "Reference audio pending",
    },
  },

  notFound: {
    es: { title: "Página no encontrada", text: "La página que buscas no existe.", cta: "Volver al inicio" },
    en: { title: "Page not found", text: "The page you are looking for does not exist.", cta: "Back to home" },
  },
};

// Unit 1 lesson list, from the notebook index (PDF page 18) and the unit map (PDF pages 19–51).
// Each lesson has three classes of 30 minutes. Titles are the PDF's Spanish/English headings.
export const UNIT_1_LESSONS = [
  { n: 1, page: 2, es: "Letras A–F", en: "Letters A–F" },
  { n: 2, page: 7, es: "Letras G–M", en: "Letters G–M" },
  { n: 3, page: 12, es: "Letras N–T", en: "Letters N–T" },
  { n: 4, page: 17, es: "Letras U–Z", en: "Letters U–Z" },
  { n: 5, page: 22, es: "Mayúsculas y minúsculas", en: "Uppercase and lowercase" },
  { n: 6, page: 25, es: "Deletreo de nombres", en: "Spelling names" },
  { n: 7, page: 28, es: "Alfabeto de deletreo para aclarar letras", en: "Spelling alphabet for clarity" },
  { n: 8, page: 31, es: "Nombres de letras y sonidos del habla", en: "Letter names and speech sounds" },
];

// Letter reference table, PDF page 114 (rows as printed). Letter pair, IPA as printed, code word.
export const LETTER_ROWS = [
  ["A", "a", "/eɪ/", "Alfa"], ["B", "b", "/biː/", "Bravo"], ["C", "c", "/siː/", "Charlie"],
  ["D", "d", "/diː/", "Delta"], ["E", "e", "/iː/", "Echo"], ["F", "f", "/ɛf/", "Foxtrot"],
  ["G", "g", "/dʒiː/", "Golf"], ["H", "h", "/eɪtʃ/", "Hotel"], ["I", "i", "/aɪ/", "India"],
  ["J", "j", "/dʒeɪ/", "Juliett"], ["K", "k", "/keɪ/", "Kilo"], ["L", "l", "/ɛl/", "Lima"],
  ["M", "m", "/ɛm/", "Mike"], ["N", "n", "/ɛn/", "November"], ["O", "o", "/oʊ/", "Oscar"],
  ["P", "p", "/piː/", "Papa"], ["Q", "q", "/kjuː/", "Quebec"], ["R", "r", "/ɑɹ/", "Romeo"],
  ["S", "s", "/ɛs/", "Sierra"], ["T", "t", "/tiː/", "Tango"], ["U", "u", "/juː/", "Uniform"],
  ["V", "v", "/viː/", "Victor"], ["W", "w", "/ˈdʌbəljuː/", "Whiskey"], ["X", "x", "/ɛks/", "Xray"],
  ["Y", "y", "/waɪ/", "Yankee"], ["Z", "z", "/ziː/", "Zulu"],
];

// Director welcome scripts, PDF pages 15–16 (Spanish and English), with timing as printed.
export const DIRECTOR_SCRIPT = {
  es: [
    { time: "0:00–0:30", title: "Saludo", text: "Hola. Soy Gerardo Mosquera, director de Skillbridge English Academy. Me alegra darte la bienvenida. Tal vez quieres aprender inglés para estudiar, trabajar o comunicarte con más confianza cuando viajas o conoces a alguien. Cualquiera que sea tu motivo, queremos ayudarte a convertir ese objetivo en algo que puedas practicar cada semana." },
    { time: "0:30–1:05", title: "Tu punto de partida", text: "Si nunca has estudiado inglés, empezaremos por el alfabeto, los sonidos y cómo deletrear tu nombre. Si ya tienes conocimientos, la evaluación de ingreso nos ayudará a recomendarte desde dónde comenzar. Primero leerás un texto y responderás unas preguntas en línea. Luego tendrás una conversación de ocho minutos con un avatar docente sobre ese mismo texto. Con los dos resultados podremos orientar tu punto de partida." },
    { time: "1:05–1:45", title: "Así vas a aprender", text: "La ruta completa tiene 24 unidades, una por mes. Al comienzo de cada unidad te explicaré qué vas a aprender y dónde podrás usarlo. En las clases verás videos grabados que puedes pausar y repetir. También vas a leer, escribir, escuchar y practicar en voz alta. Por ejemplo, al comenzar podrás escuchar cómo se deletrea un nombre, identificar la letra que falta y practicar cómo pedir que la repitan." },
    { time: "1:45–2:25", title: "La práctica y las evaluaciones", text: "Usamos avatares docentes para ofrecer clases grabadas y mantener una mensualidad de 50.000 pesos colombianos. En las evaluaciones orales, el avatar conversa contigo en tiempo real y hace preguntas según tus respuestas. A medida que avances, pasarás de estas primeras conversaciones a situaciones como una entrevista, una presentación o una discusión en la que necesitas explicar y defender tus ideas en inglés. La meta de la ruta completa es desarrollar habilidades de nivel C1." },
    { time: "2:25–3:00", title: "Invitación", text: "Mi consejo es que hagas un espacio cada semana para estudiar y que uses los ejercicios para hablar en voz alta. Si una palabra o una frase te cuesta, vuelve a escucharla y pruébala de nuevo en una conversación corta. Podrás ver tu avance a medida que resuelves tareas que antes te parecían difíciles. Gracias por estar aquí. Cuando estés listo, selecciona “Comenzar evaluación de ingreso”. Bienvenido a Skillbridge English Academy." },
  ],
  en: [
    { time: "0:00–0:30", title: "Welcome", text: "Hello. I’m Gerardo Mosquera, Director of Skillbridge English Academy. I’m glad you’re here. Maybe you want to learn English for work or school. Maybe you want to speak with more confidence when you travel or meet someone new. Whatever brought you here, we want to help you turn that goal into something you can practice every week." },
    { time: "0:30–1:05", title: "Your starting point", text: "If you’ve never studied English, we’ll begin with the alphabet, the sounds of English, and how to spell your name. If you already know some English, the placement assessment will help us recommend where you should start. First, you’ll read a text and answer questions online. Then you’ll have an eight-minute conversation with a teaching avatar about that same text. We’ll use both results to recommend your starting point." },
    { time: "1:05–1:45", title: "How you’ll learn", text: "The full program has 24 units, one per month. At the start of each unit, I’ll explain what you’ll learn and where you can use it. You’ll watch recorded videos that you can pause and replay. You’ll also read, write, listen, and practice speaking aloud. For example, in an early lesson you can listen to someone spell a name, identify a missing letter, and practice asking someone to repeat it." },
    { time: "1:45–2:25", title: "Practice and assessment", text: "We use teaching avatars to deliver recorded lessons and keep tuition at 50,000 Colombian pesos per month. In speaking assessments, the avatar talks with you in real time and asks follow-up questions based on what you say. As you progress, you’ll move from your first conversations to situations like an interview, a presentation, or a discussion where you need to explain and defend your ideas in English. The full program is designed with C1 as its learning target." },
    { time: "2:25–3:00", title: "Invitation", text: "My advice is to set aside time each week to study and use the exercises to speak aloud. When a word or phrase is difficult, listen again and try it in a short conversation. You’ll see your progress as you handle tasks that once felt difficult. Thank you for being here. When you’re ready, select “Start my placement assessment.” Welcome to Skillbridge English Academy." },
  ],
};

// Free sample lesson and director welcome: production notes in the PDF say the director welcome
// (3 min) and the free sample lesson (2 min) are separate recordings. Video files are not provided.
