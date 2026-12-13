/* =========================================================
   CONTENIDO DEL SITIO — edita aquí y se actualiza en todas las páginas.
   Los campos que terminan en _en son la versión en inglés (carpeta /en/).
   Si un campo no tiene _en, la página en inglés usa el texto en español.
   ========================================================= */
window.RDS = {
  church: {
    name: "Iglesia Rosa de Sarón",
    short: "RDS",
    tagline: "Una Iglesia, Una Familia y Una Misión",
    tagline_en: "One Church, One Family, One Mission",
    affiliation: "Asambleas de Dios",
    affiliation_en: "Assemblies of God",
    phone: "(239) 694-8777",
    phoneHref: "tel:+12396948777",
    email: "rds@rosadesaron.com",
    emailHref: "mailto:rds@rosadesaron.com",   // aquí llegan TODOS los formularios del sitio
    whatsapp: "17868057734",                   // solo WhatsApp (botón flotante y enlaces): 1 + número, sin espacios
    whatsappMsg: "Hola, quisiera más información sobre la Iglesia Rosa de Sarón.",
    whatsappMsg_en: "Hi, I would like more information about Rosa de Sarón Church.",
    whatsappVisitMsg: "Hola, estoy interesado en visitar Rosa de Sarón AD y quisiera más información.",
    whatsappVisitMsg_en: "Hi, I am interested in visiting Rosa de Sarón AG and would like more information.",
    address: "13235 Palm Beach Blvd",
    city: "Fort Myers, FL 33905",
    mapsQuery: "13235 Palm Beach Blvd, Fort Myers, FL 33905",
    theme2026: { title: "Año de las Bondades del Señor", title_en: "Year of the Lord’s Goodness", verse: "Tú coronas el año con tus bienes, y tus nubes destilan grosura.", verse_en: "You crown the year with your bounty, and your carts overflow with abundance.", ref: "Salmos 65:11", ref_en: "Psalm 65:11" }
  },

  /* Tema del mes (aparece en Inicio y Eventos). month: 0 = enero … 11 = diciembre */
  monthTheme: {
    year: 2026, month: 11,
    title: "Gozo",
    title_en: "Joy",
    verse: "Alégrense siempre en el Señor; otra vez digo: ¡Alégrense!",
    verse_en: "Rejoice in the Lord always! Again I will say, rejoice!",
    ref: "Filipenses 4:4",
    ref_en: "Philippians 4:4",
    flyer: "assets/img/eventos-diciembre-2026.jpg"
  },

  /* Serie de mensajes actual (aparece junto al último mensaje en Inicio).
     Si hay una serie de prédicas con nombre propio, cámbiala aquí. */
  currentSeries: { title: "Año de las Bondades del Señor", title_en: "Year of the Lord’s Goodness", note: "Tema 2026", note_en: "2026 theme" },

  /* Declaración de fe (pie de página) — BORRADOR: revisar con el Pastor */
  /* Devocionales de RDS para la página "Biblia en un año".
     Cada SÁBADO se sube la serie de la semana siguiente: 7 devocionales, de domingo a sábado.
     Cada uno aparece SOLO cuando llega su fecha (hora de Fort Myers).
     Clave = fecha "AAAA-MM-DD". Separa los párrafos con una línea en blanco (\n\n).
     Los campos _en (inglés) son opcionales: si faltan, la página en inglés muestra el español.
     Formato de las series (como en los documentos de Word):
     "2026-12-06": {
       series: "clave-de-la-serie", n: 1,                       // serie (ver devotionalSeries) y número del día
       title: "Título del devocional",
       passage: "Isaías 9:2; Juan 8:12",                        // Pasaje bíblico (como se muestra)
       passage_en: "Isaiah 9:2; John 8:12",                     // mismos pasajes en inglés (se usan para abrir BibleGateway)
       intro: "Introducción para reflexionar...",
       thought: "Pensamiento inspiracional y profético para vivir..."
     }
     También se puede usar el formato sencillo: title, verse, ref, author y text. */
  devotionalSeries: {
    "llego-la-navidad": {
      title: "Llegó la Navidad",
      subtitle: "7 devocionales para vivir la temporada con fe, esperanza y propósito",
      motto: "Llegó la Navidad... porque llegó Jesús; y cuando Jesús llega, la esperanza renace, las promesas se cumplen y una nueva historia comienza.",
      mottoRef: "Basado en Lucas 2:10-11", mottoRef_en: "Based on Luke 2:10-11",
      days: 7
    },
    "viviendo-la-navidad": {
      title: "Viviendo la Navidad",
      subtitle: "Más que celebrar la Navidad, somos llamados a vivir cada día las verdades que el nacimiento de Cristo nos revela.",
      motto: "Viviendo la Navidad es permitir que Cristo nazca cada día en nuestras decisiones, brille en nuestras acciones y se refleje en nuestra forma de amar.",
      mottoVerse: "«Y el Verbo se hizo carne, y habitó entre nosotros.»",   // versículo que acompaña el lema (opcional)
      mottoRef: "Juan 1:14", mottoRef_en: "John 1:14",
      days: 7
    }
  },
  devotionals: {
    /* ===== Serie 01 · Llegó la Navidad · 6 al 12 de diciembre de 2026 ===== */
    "2026-12-06": {
      series: "llego-la-navidad", n: 1,
      title: "Llegó la Navidad… y la Luz venció las tinieblas",
      passage: "Isaías 9:2; Juan 8:12", passage_en: "Isaiah 9:2; John 8:12",
      intro: "La primera Navidad no ocurrió en un palacio lleno de luces, sino en medio de una noche común, en un pesebre sencillo de Belén. Isaías había profetizado que el pueblo que andaba en tinieblas vería gran luz, y aquella noche la promesa tomó forma humana. Jesús mismo lo declaró: Él es la Luz del mundo, y quien le sigue no anda en oscuridad. La Navidad nos recuerda que no hay noche tan densa que Dios no pueda iluminar.",
      thought: "Dios sigue encendiendo luz donde otros solo ven sombras. Tal vez este año has caminado entre dudas, temores o decisiones que no sabías cómo enfrentar. Hoy el Señor te dice: la oscuridad no tiene la última palabra. Esta temporada marca el fin de los tiempos de confusión y el comienzo de una nueva claridad espiritual. Lo que parecía oculto será revelado, y el Señor te mostrará el próximo paso con dirección y paz. Abre tu corazón a Su luz; deja que alumbre tus pensamientos, tu hogar y tus planes. Donde Cristo entra, las tinieblas retroceden. Esta Navidad, decide caminar en la luz: renuncia al temor, rechaza la confusión y abraza la verdad de Su Palabra. Hoy tu camino se aclara."
    },
    "2026-12-07": {
      series: "llego-la-navidad", n: 2,
      title: "Llegó la Navidad… y Dios cumplió Su promesa",
      passage: "Lucas 2:25-32; Números 23:19", passage_en: "Luke 2:25-32; Numbers 23:19",
      intro: "Durante siglos Israel esperó al Mesías. Generaciones nacieron y murieron sin verlo, pero Dios jamás olvidó Su palabra. Simeón, un hombre justo y piadoso, esperó con fe hasta que el Espíritu Santo lo guió al templo. Allí tomó al niño en sus brazos y bendijo a Dios, porque sus ojos habían visto la salvación. Dios no es hombre para que mienta; lo que Él dice, lo hace.",
      thought: "Las promesas de Dios no caducan. Aunque la espera haya sido larga y las respuestas parezcan tardar, el Señor sigue trabajando a tu favor, aun cuando no lo ves. La Navidad es la prueba de que cuando Dios promete, también cumple. Como Simeón, mantente en el lugar de la fe, la oración y la obediencia. No sueltes la palabra que el Señor sembró en tu corazón. Prepárate, porque verás respuestas que parecían demoradas manifestarse en el tiempo perfecto del Padre. Lo que Dios habló sobre tu vida, tu familia y tu llamado, Él lo llevará a cumplimiento. Esta Navidad, en lugar de contar los días de espera, cuenta las veces que Dios ha sido fiel. Su historia contigo no ha terminado."
    },
    "2026-12-08": {
      series: "llego-la-navidad", n: 3,
      title: "Llegó la Navidad… y la esperanza volvió a nacer",
      passage: "Lucas 2:10-11; Romanos 15:13", passage_en: "Luke 2:10-11; Romans 15:13",
      intro: "Los pastores cuidaban sus rebaños en la noche cuando el ángel les trajo un anuncio que transformó su temor en expectativa: «No teman». Las nuevas eran de gran gozo para todo el pueblo: había nacido un Salvador. El nacimiento de Jesús introdujo esperanza donde había desánimo, y Pablo nos recuerda que Dios es el Dios de esperanza, que nos llena de gozo y paz en el creer.",
      thought: "Dios está renovando tu esperanza. Quizás algo en ti se cansó de esperar, o un sueño quedó guardado en el fondo del corazón. Pero lo que parecía terminado no ha terminado para Él. Hay sueños dormidos que volverán a despertar y proyectos que recibirán nueva vida. El mismo Dios que habló a unos pastores sencillos te habla hoy: «No temas». No permitas que el desánimo defina tu temporada. La esperanza que nace en Cristo no es un deseo vacío; es una certeza anclada en Su fidelidad. La esperanza que nace en Cristo siempre tiene un futuro, y ese futuro te incluye. Esta Navidad, levanta la mirada, vuelve a orar por aquello que dejaste de pedir y atrévete a creer otra vez. Dios no ha cambiado de planes contigo."
    },
    "2026-12-09": {
      series: "llego-la-navidad", n: 4,
      title: "Llegó la Navidad… y el cielo se acercó a la tierra",
      passage: "Juan 1:14; Mateo 1:23", passage_en: "John 1:14; Matthew 1:23",
      intro: "Jesús es Emanuel, que significa «Dios con nosotros». Juan escribe que el Verbo se hizo carne y habitó entre nosotros, lleno de gracia y de verdad. La Navidad es la evidencia más grande de que Dios no permanece distante ni indiferente, sino que decide acercarse a nuestra realidad, caminar nuestras calles y conocer nuestras luchas.",
      thought: "No caminarás solo en la próxima temporada. El mismo Dios que descendió a un pesebre desciende hoy a tus circunstancias. Su presencia te acompañará en cada decisión, en cada desafío y en cada nueva oportunidad. Donde antes sentías abandono, experimentarás cercanía divina; donde había incertidumbre, recibirás dirección sobrenatural. Emanuel no es solo un nombre para cantar en diciembre; es una realidad para vivir todos los días del año. Haz espacio para Él en tu agenda, en tu casa y en tu corazón. Cuando el cielo se acerca, la tierra se transforma, y tu vida se convierte en un lugar donde Dios habita. Esta Navidad, no busques a Dios lejos; Él ya vino a ti. Habla con Él, escúchale y descansa en Su compañía. Su presencia es tu mayor regalo, y nada ni nadie te la podrá quitar."
    },
    "2026-12-10": {
      series: "llego-la-navidad", n: 5,
      title: "Llegó la Navidad… y comenzó un nuevo tiempo",
      passage: "Gálatas 4:4-5; Eclesiastés 3:1", passage_en: "Galatians 4:4-5; Ecclesiastes 3:1",
      intro: "Pablo afirma que Jesús nació cuando vino «el cumplimiento del tiempo». Nada fue casual ni apresurado. Dios actúa en temporadas y conoce exactamente cuándo abrir puertas y cuándo iniciar nuevos ciclos. Como enseña Eclesiastés, todo tiene su tiempo, y todo lo que se quiere debajo del cielo tiene su hora.",
      thought: "El Señor está cerrando capítulos de desgaste y abriendo una temporada de renovación. Tal vez el año que termina estuvo marcado por pruebas, pérdidas o largas esperas, pero nada de eso fue desperdiciado en las manos de Dios. Lo que aprendiste en el proceso será la base para lo que Él hará después. Su reloj nunca se atrasa ni se adelanta. Así como Jesús llegó en el momento exacto, Dios tiene un tiempo preciso para tu vida, tu familia y tu ministerio. Recibe este nuevo tiempo con fe y disposición. Suelta lo que ya cumplió su propósito y abraza lo que viene. Un nuevo tiempo comienza bajo la mano de Dios. Esta Navidad, agradece por lo vivido, ora por lo que viene y prepárate para avanzar. Tu mejor temporada no está detrás, sino delante."
    },
    "2026-12-11": {
      series: "llego-la-navidad", n: 6,
      title: "Llegó la Navidad… y los humildes fueron exaltados",
      passage: "Lucas 2:8-18; Santiago 4:10", passage_en: "Luke 2:8-18; James 4:10",
      intro: "Los primeros invitados al nacimiento del Rey no fueron sacerdotes ni gobernantes, sino pastores sencillos que velaban en el campo. Dios eligió manifestar Su gloria a quienes tenían un corazón dispuesto. Ellos fueron con prisa, encontraron al niño y luego dieron a conocer lo que habían visto y oído.",
      thought: "Dios sigue levantando a personas que le honran en lo secreto. Él no busca vitrinas, sino corazones humildes. Santiago nos exhorta a humillarnos delante del Señor, y Él nos exaltará. Quizás sientes que tu servicio pasa desapercibido, que tu fidelidad no es reconocida. Pero el cielo toma nota. Lo que has sembrado con fidelidad será visto por el Señor. Vienen oportunidades, favor y puertas abiertas que reflejarán Su gracia sobre tu vida. Mantén un corazón sencillo, dispuesto y agradecido. Como los pastores, responde con prontitud a Su voz y comparte lo que Dios ha hecho. La humildad es el camino por donde Dios conduce a Su gloria. Esta Navidad, sirve con alegría donde Dios te ha puesto, sin buscar aplausos. Lo pequeño hecho con amor es grande ante los ojos del Padre, y Él sabe recompensar."
    },
    "2026-12-12": {
      series: "llego-la-navidad", n: 7,
      title: "Llegó la Navidad… y nació el Salvador",
      passage: "Lucas 2:11; 2 Corintios 5:17", passage_en: "Luke 2:11; 2 Corinthians 5:17",
      intro: "La esencia de la Navidad no son los regalos, las luces ni las celebraciones, sino Jesús. El anuncio del ángel fue claro: os ha nacido un Salvador, que es Cristo el Señor. Él vino para salvar, restaurar y reconciliar a la humanidad con Dios. Todo lo demás es decoración; Cristo es el centro.",
      thought: "Cristo sigue transformando vidas. Pablo declara que si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron y todas son hechas nuevas. No importa cuán difícil haya sido este año, Dios tiene poder para hacer nuevas todas las cosas. Él puede sanar heridas, restaurar relaciones y devolver el propósito. La Navidad es una invitación a comenzar de nuevo, a caminar en fe y a recibir el propósito eterno que Él preparó para ti. Si nunca le has abierto tu corazón, hoy puede ser tu nuevo comienzo. Y si ya le conoces, renueva tu entrega. Que esta Navidad no solo se celebre en tu casa, sino que se viva en tu corazón. Él nació en Belén para nacer también en ti. Recíbelo hoy como Salvador y Señor, y comienza a escribir con Él una nueva historia."
    },

    /* ===== Serie 02 · Viviendo la Navidad · 13 al 19 de diciembre de 2026 ===== */
    "2026-12-13": {
      series: "viviendo-la-navidad", n: 1,
      title: "Viviendo la Navidad… con un corazón disponible",
      passage: "Lucas 1:38", passage_en: "Luke 1:38",
      intro: "Cuando el ángel Gabriel anunció a María el propósito de Dios para su vida, ella no tenía todas las respuestas. Era joven, sencilla y sabía que aquel llamado traería preguntas y desafíos. Sin embargo, respondió con una actitud de total rendición: «Hágase conmigo conforme a tu palabra». La Navidad comenzó en el corazón de una mujer dispuesta a creer y obedecer. La obra de Dios siempre encuentra espacio en corazones abiertos a Su voluntad.",
      thought: "Dios sigue buscando personas disponibles más que personas perfectas. No necesitas tenerlo todo resuelto; necesitas un sí sincero. Cuando entregas tus planes al Señor, Él transforma lo ordinario en extraordinario. Esta temporada es una invitación a decir nuevamente: «Aquí estoy». El cielo aún responde a corazones dispuestos, y Dios abrirá nuevas oportunidades para quienes caminan en obediencia. Lo que hoy parece imposible se convertirá en testimonio del poder de Dios en tu vida. Esta Navidad, pon sobre el altar tus sueños, tu tiempo y tus talentos. Un corazón disponible es el lugar donde Dios escribe Sus mejores historias. Como María, quizás no entiendas todo el camino, pero puedes confiar plenamente en Aquel que te llamó y que es fiel para completar la obra."
    },
    "2026-12-14": {
      series: "viviendo-la-navidad", n: 2,
      title: "Viviendo la Navidad… caminando en esperanza",
      passage: "Romanos 15:13", passage_en: "Romans 15:13",
      intro: "La primera Navidad llegó en un tiempo de gran expectativa. Después de siglos de silencio profético, el pueblo seguía esperando la llegada del Mesías, y Dios respondió enviando a Jesús. Pablo describe al Señor como el Dios de esperanza, que nos llena de gozo y paz en el creer. La esperanza bíblica no es un deseo incierto; es la confianza firme de que Dios cumplirá lo que ha prometido.",
      thought: "Aunque algunas puertas parezcan cerradas, Dios sigue obrando detrás de escena. Lo que tú no ves, Él ya lo está ordenando. La esperanza que nace en Cristo fortalece el alma y renueva las fuerzas. Declara hoy que tus mejores días no quedaron atrás. El Señor está preparando caminos nuevos y oportunidades inesperadas. Lo que has esperado con fe comenzará a tomar forma conforme avances confiando en Su palabra. Esta Navidad, no camines mirando lo que perdiste, sino lo que Dios prometió. Llena tu boca de fe, tu corazón de gozo y tus pasos de confianza. La esperanza en Cristo nunca avergüenza. El mismo Dios que cumplió la promesa de enviar a Su Hijo cumplirá también cada palabra que ha hablado sobre tu vida y tu casa."
    },
    "2026-12-15": {
      series: "viviendo-la-navidad", n: 3,
      title: "Viviendo la Navidad… reflejando la luz de Cristo",
      passage: "Mateo 5:14-16", passage_en: "Matthew 5:14-16",
      intro: "Jesús vino como la Luz del mundo para disipar la oscuridad del pecado, el temor y la desesperanza. Pero en el Sermón del Monte también nos dijo algo asombroso: «Vosotros sois la luz del mundo». Quienes hemos recibido esa luz somos llamados a reflejarla en medio de nuestra familia, comunidad y entorno, para que otros vean nuestras buenas obras y glorifiquen al Padre que está en los cielos.",
      thought: "Hay personas a tu alrededor que necesitan ver la luz de Cristo reflejada en tu vida. Tal vez no lean la Biblia, pero sí leen tu manera de vivir. Tu testimonio será una respuesta para quienes buscan dirección. Dios te posicionará estratégicamente para influenciar, inspirar y bendecir a otros. No escondas lo que Dios ha puesto en ti; tu luz brillará con mayor intensidad en esta nueva temporada. Esta Navidad, deja que tu bondad, tu paciencia y tu fe hablen más fuerte que las luces de la calle. Una vida encendida por Cristo ilumina a muchos. No subestimes el poder de una vida coherente: una sola lámpara encendida basta para que otros encuentren el camino hacia el Salvador."
    },
    "2026-12-16": {
      series: "viviendo-la-navidad", n: 4,
      title: "Viviendo la Navidad… sirviendo con amor",
      passage: "Marcos 10:45", passage_en: "Mark 10:45",
      intro: "El Rey del universo eligió nacer en humildad, en un pesebre y no en un palacio. Toda Su vida fue una expresión de servicio, desde sanar a los enfermos hasta lavar los pies de Sus discípulos. Jesús declaró que no vino para ser servido, sino para servir y dar Su vida en rescate por muchos. Así nos enseñó que la verdadera grandeza no está en ser servidos, sino en servir a otros con amor.",
      thought: "Cada acto de amor sembrado en favor de otros produce frutos eternos. Una palabra de aliento, una visita, una mano extendida: nada de eso pasa desapercibido en el cielo. Dios honra a quienes sirven con un corazón sincero. La semilla de servicio que hoy plantas será una cosecha de favor, influencia y bendición mañana. El Señor abrirá puertas donde tu disposición a servir refleje el carácter de Cristo. Esta Navidad, mira a tu alrededor y pregúntale a Dios a quién puedes bendecir. El mejor regalo que puedes dar es el amor de Cristo expresado en acción. Sirve en tu hogar, en tu iglesia y en tu comunidad con alegría, sabiendo que lo que haces por otros, lo haces para el Señor."
    },
    "2026-12-17": {
      series: "viviendo-la-navidad", n: 5,
      title: "Viviendo la Navidad… adorando en toda circunstancia",
      passage: "Lucas 2:13-14", passage_en: "Luke 2:13-14",
      intro: "La llegada de Jesús provocó adoración en los cielos y en la tierra. Una multitud de las huestes celestiales alabó a Dios diciendo: «¡Gloria a Dios en las alturas!». Aquella adoración no ocurrió en un templo, sino en un campo, de noche, ante unos pastores sencillos. La adoración verdadera no depende de las circunstancias; nace del reconocimiento de quién es Dios y de Su fidelidad.",
      thought: "Mientras adoras, tu perspectiva cambia y tu fe se fortalece. Dios habita en medio de la alabanza de Su pueblo. Lo que te preocupaba comenzará a perder fuerza cuando enfoques tu mirada en el Señor. La adoración no niega el problema, pero coloca a Dios por encima de él. En esta temporada experimentarás una renovación espiritual que llenará tu corazón de paz y confianza. Esta Navidad, no permitas que el afán, la prisa o la tristeza apaguen tu canto. Adora en la abundancia y en la escasez, en la alegría y en la prueba. Donde hay adoración, hay presencia de Dios. Y donde está Su presencia, hay plenitud de gozo, nuevas fuerzas y la certeza de que Él sigue en control de todo."
    },
    "2026-12-18": {
      series: "viviendo-la-navidad", n: 6,
      title: "Viviendo la Navidad… compartiendo buenas noticias",
      passage: "Lucas 2:17-18", passage_en: "Luke 2:17-18",
      intro: "Los pastores no guardaron para sí el mensaje que habían recibido. Después de encontrar al Niño Jesús, tal como el ángel les había dicho, dieron a conocer a otros lo que habían visto y oído, y todos los que escuchaban se maravillaban. Un encuentro genuino con Cristo siempre produce un deseo de compartirlo.",
      thought: "Dios te ha confiado un mensaje de esperanza para quienes te rodean. No necesitas un púlpito para anunciar a Cristo; tu mesa, tu trabajo y tu vecindario son campos preparados. Tus palabras tendrán un impacto mayor de lo que imaginas. El Señor abrirá conversaciones divinas y oportunidades para animar corazones. Donde compartas fe, esperanza y amor, Él producirá transformación y vida. Esta temporada, muchas personas están más abiertas a hablar de Dios que en cualquier otro momento del año. Aprovecha cada encuentro. Invita, ora, comparte tu testimonio. La mejor noticia de la Navidad merece ser contada, y Dios quiere contarla a través de ti. No subestimes una conversación sencilla; a veces una palabra dicha con amor es la semilla que Dios usa para transformar una vida entera para siempre."
    },
    "2026-12-19": {
      series: "viviendo-la-navidad", n: 7,
      title: "Viviendo la Navidad… llevando a Cristo todos los días",
      passage: "Colosenses 2:6-7", passage_en: "Colossians 2:6-7",
      intro: "La Navidad no termina cuando concluye una celebración o cambia el calendario. Pablo exhorta a los creyentes a andar en Cristo de la misma manera en que le recibieron: arraigados, sobreedificados y confirmados en la fe, abundando en acciones de gracias. El propósito de Dios es que Cristo viva y gobierne cada área de nuestra vida durante todo el año.",
      thought: "Dios está llamándote a una fe constante y madura. La misma presencia de Cristo que celebras en Navidad quiere acompañarte cada día, en lo cotidiano y en lo extraordinario. El próximo año puede convertirse en una temporada de crecimiento, estabilidad y fruto espiritual. Permanece arraigado en Jesús, porque donde Él gobierna, florecen la paz, el propósito y la bendición. Cuando se apaguen las luces y se guarden los adornos, que tu fe siga encendida. Lleva a Cristo a tus decisiones, a tu hogar y a tu trabajo. Vivir la Navidad es dejar que Jesús sea el Señor de cada día del año. Que este nuevo tiempo te encuentre firme, agradecido y lleno de Su presencia, caminando cada paso tomado de Su mano."
    }
  },

  faith: "Creemos en un solo Dios verdadero, revelado como Padre, Hijo y Espíritu Santo; en la Biblia como la Palabra inspirada de Dios; en la salvación por gracia, por medio de la fe en Jesucristo, quien murió y resucitó; en el bautismo en el Espíritu Santo, en la sanidad divina y en el regreso de nuestro Señor. Como iglesia de las Asambleas de Dios, afirmamos sus 16 Verdades Fundamentales.",
  faith_en: "We believe in one true God, revealed as Father, Son and Holy Spirit; in the Bible as the inspired Word of God; in salvation by grace through faith in Jesus Christ, who died and rose again; in the baptism in the Holy Spirit, divine healing and the return of our Lord. As an Assemblies of God church, we affirm its 16 Fundamental Truths.",

  // Fondo animado de Inicio (portada + tarjetas). Cada foto tiene dos versiones en assets/img/inicio:
  // "inicio-NN.jpg" (1920x1080, computadora) y "inicio-NN-m.jpg" (900x1200, celular).
  // Los videos van en assets/video como { video: "nombre", pos: "x% y%" } (pos = qué parte del video
  // se ve cuando la pantalla lo recorta; se reproducen completos y sin sonido).
  // Para cambiar, quitar o reordenar, basta con editar esta lista.
  heroPhotos: [
    "inicio-01",
    { video: "inicio-v1", pos: "50% 34%" },
    "inicio-03", "inicio-04",
    { video: "inicio-v3", pos: "42% 50%" },   // bienvenida en la puerta (6 dic 2026)
    "inicio-05", "inicio-06", "inicio-07",
    "inicio-17", "inicio-02", "inicio-08", "inicio-18", "inicio-09",
    { video: "inicio-v2", pos: "50% 42%" },
    "inicio-10", "inicio-11", "inicio-12", "inicio-13", "inicio-14",
    "inicio-19", "inicio-15", "inicio-20", "inicio-16"   // 17-20: adoración y abrazos (6 dic 2026)
  ],

  // Arco de "Planifica tu visita": tarjetas 4:3 (assets/img/visita/visita-NN.jpg, 840x630)
  // y los videos de bienvenida de Inicio (assets/video). Giran solas cada ~3 s.
  visitCards: [
    "visita-01", "visita-02", { video: "inicio-v1", pos: "50% 38%" }, "visita-03", "visita-04",
    "visita-05", "visita-06", { video: "inicio-v2", pos: "50% 45%" }, "visita-07", "visita-08",
    "visita-09", "visita-13", "visita-10", "visita-14", { video: "inicio-v3", pos: "42% 50%" },
    "visita-11", "visita-15", "visita-12", "visita-16"
  ],

  // Arco de la página de Bautismo (assets/img/bautismo/…)
  baptismCards: [
    "bautismo-01", "bautismo-02", "bautismo-03", "bautismo-04", "bautismo-05", "bautismo-06", "bautismo-07",
    "bautismo-08", "bautismo-09", "bautismo-10", "bautismo-11", "bautismo-12", "bautismo-13", "bautismo-14"
  ],

  // Fotos que se funden en "Un lugar para toda la familia" (Planifica tu visita → assets/img/ninos/…)
  kidsCards: ["ninos-07", "ninos-08", "ninos-01", "ninos-09", "ninos-10", "ninos-03", "ninos-11", "ninos-12"],

  // Tarjetas de "Siguientes pasos" en Inicio (assets/img/pasos/…, 1000x720): giran como la de Bautismo
  stepCards: {
    disc: ["disc-01", "disc-02", "disc-03", "disc-04"],
    sirve: ["sirve-01", "sirve-02", "sirve-03", "sirve-04", "sirve-05"],
    visita: ["visita-01", "visita-03", "visita-04", "visita-05"],
    ofrenda: ["ofrenda-01", "ofrenda-02", "ofrenda-03", "ofrenda-04"]
  },

  // Portadas con fotos que se funden: Iglesia de Niños (assets/img/ninos/portada-NN.jpg, 1000x750)
  // y Discipulado (assets/img/discipulado/portada-NN.jpg, 720x960)
  kidsHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05"],
  discHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05", "portada-06", "portada-07", "portada-08", "portada-09"],
  // Discipulado → Escuela de Servidores: fotos del Taller de Servidores (assets/img/discipulado/taller-NN.jpg, 1200x900)
  discTaller: ["taller-01", "taller-02", "taller-03", "taller-04", "taller-05", "taller-06"],
  // Ofrendar (assets/img/ofrendar/portada-NN.jpg, 1000x750)
  giveHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05"],
  // Ministerios (assets/img/ministerios/portada-NN.jpg, 1000x750)
  minHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05", "portada-08", "portada-06", "portada-07", "portada-09"],
  aboutHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05", "portada-06"],
  yaHero: ["portada-01", "portada-02", "portada-03", "portada-04"],
  aboutStory: ["historia-01", "historia-02", "historia-03", "historia-04", "historia-05", "historia-06", "historia-07"],
  // Turkey Drive a la comunidad, noviembre 2026 (assets/img/comunidad)
  giveServe: ["turkey-01", "turkey-08", "turkey-07", "turkey-04", "turkey-09"],

  links: {
    youtube: "https://www.youtube.com/@IglesiaRDS_AD/streams",
    youtubeChannelId: "UCaggG_1K_uLRgpx5SzU4JSQ",
    facebook: "https://www.facebook.com/IglesiaRDSAG",
    instagram: "https://www.instagram.com/iglesiardsag/",
    give: "https://give.tithe.ly/?formId=130296b4-1351-43e9-a965-7df7ff4e892a",
    appIOS: "https://apps.apple.com/us/app/church-app-tithe-ly/id565301194",
    appAndroid: "https://play.google.com/store/apps/details?id=com.churchlinkapp",
    mca: "https://www.millenniumchristian.academy",
    /* Formulario de registro del Ministerio de Niños (Breeze). El código QR de ninos.html abre este mismo formulario. */
    kidsForm: "https://rosadesaronassemblyofgod.breezechms.com/form/f4e30f",
    discipleshipForm: "https://rosadesaronassemblyofgod.breezechms.com/form/656ad88486",
    /* Formulario "Ministry Of Youth" (Breeze) del Ministerio de Jóvenes */
    youthForm: "https://rosadesaronassemblyofgod.breezechms.com/form/656ad8842"
  },

  /* day: 0 = domingo … 6 = sábado · hora en formato 24h · dur en minutos */
  services: [
    { day: 0, time: "10:30", dur: 90, name: "Servicio de Ministración", name_en: "Sunday Worship Service", short: "Servicio dominical", short_en: "Sunday service",
      desc: "Adoración, Palabra y ministración del Espíritu Santo. Iglesia de niños disponible.", desc_en: "Worship, the Word and ministry of the Holy Spirit. Children's church available.", live: true },
    { day: 3, time: "19:30", dur: 90, name: "Reunión de Ministerios", name_en: "Ministries Meeting", short: "Reunión de Ministerios", short_en: "Ministries meeting",
      desc: "Cada miércoles en la noche se reúnen nuestros ministerios para crecer juntos y servir.", desc_en: "Every Wednesday night our ministries meet to grow together and serve.", live: true },
    { day: 6, time: "06:00", dur: 90, name: "Ayuno & Oración", name_en: "Fasting & Prayer", short: "Ayuno y oración", short_en: "Fasting & prayer",
      desc: "Comenzamos el fin de semana buscando el rostro de Dios.", desc_en: "We start the weekend seeking the face of God.", live: false }
  ],

  /* Eventos especiales: agrega aquí. date: "AAAA-MM-DD" · time: "HH:MM" (déjalo "" si la hora no está confirmada) */
  events: [
    { date: "2026-12-05", time: "", title: "Banquete Navideño", title_en: "Christmas Banquet", tag: "Evento seccional", tag_en: "Sectional event", place: "Por confirmar", place_en: "Location TBA", img: "assets/img/fotos/f13.jpg",
      desc: "Banquete navideño del evento seccional.", desc_en: "Sectional Christmas banquet." },
    { date: "2026-12-12", time: "", title: "Taller de Capacitación con Pastor Chinea", title_en: "Training Workshop with Pastor Chinea", tag: "Capacitación", tag_en: "Training", place: "RDS Fort Myers", img: "assets/img/fotos/f12.jpg",
      desc: "Taller de capacitación con el Pastor Chinea.", desc_en: "Training workshop with Pastor Chinea." },
    { date: "2026-12-13", time: "", title: "RDS Actividad Navideña", title_en: "RDS Christmas Activity", tag: "Children's Church", place: "RDS Fort Myers", img: "assets/img/fotos/f09.jpg",
      desc: "Actividad navideña de la Iglesia de Niños.", desc_en: "Christmas activity for Children's Church." },
    { date: "2026-12-16", time: "", title: "RDS Nuestro Convivio Navideño", title_en: "RDS Christmas Fellowship", tag: "Toda la familia", tag_en: "The whole family", place: "RDS Fort Myers", img: "assets/img/fotos/f17.jpg",
      desc: "Convivio navideño de la familia RDS.", desc_en: "Christmas fellowship for the RDS family." },
    { date: "2026-12-18", time: "", title: "CAS Toy Drive · Preparaciones", title_en: "CAS Toy Drive · Preparation", tag: "Alcance comunitario", tag_en: "Community outreach", place: "RDS Fort Myers", img: "assets/img/fotos/f20.jpg",
      desc: "Preparación de los juguetes para la entrega.", desc_en: "Getting the toys ready for the giveaway." },
    { date: "2026-12-19", time: "", title: "CAS Toy Drive · Entrega de juguetes", title_en: "CAS Toy Drive · Toy Giveaway", tag: "Alcance comunitario", tag_en: "Community outreach", place: "RDS Fort Myers", img: "assets/img/fotos/f11.jpg",
      desc: "Entrega de juguetes a las familias de la comunidad.", desc_en: "Giving toys to families in our community." }
  ],

  /* Video de Inicio (sección "Último mensaje"). Para cambiarlo cada semana:
     - id: el código del video de YouTube (lo que va después de watch?v= en el enlace)
     - preview: el segundo donde empieza el fragmento sin sonido que se ve en movimiento
       (por ejemplo 1500 = minuto 25:00). Se repiten unos 45 segundos desde ahí.
     Si el video está en la lista de abajo, toma de ahí el título y la duración. */
  homeVideo: { id: "noYnUW1sTA0", preview: 1430 },

  /* Mensajes recientes (YouTube) — el primero aparece destacado.
     Las prédicas son en español: los títulos se muestran igual en las dos versiones. */
  messages: [
    { id: "noYnUW1sTA0", title: "¡Las siete trompetas del juicio! ¿Qué sucederá cuando suenen?", speaker: "Pastor Julio Chinea", dur: "1:35:21", tags: ["Servicios"] },
    { id: "1gGuFk1qF4Q", title: "¿De dónde viene nuestro gozo?", speaker: "Pastor & Evangelista José Zárate", dur: "2:06:44", tags: ["Servicios"] },
    { id: "2iODPXN7XRE", title: "La gratitud cambia tu perspectiva", speaker: "Pastor Jimiro Feliciano", dur: "2:14:19", tags: ["Vida cristiana"] },
    { id: "Cn8k0QIENRA", title: "Servicio dominical · 29 de noviembre", speaker: "Iglesia RDS", dur: "2:12:25", tags: ["Servicios"] },
    { id: "qEbCyDTVlEU", title: "El Rapto y la puerta abierta", speaker: "Iglesia RDS", dur: "1:27:52", tags: ["Profecía"] },
    { id: "cnUDOAxP2Zk", title: "La importancia de honrar a nuestros pastores", speaker: "Iglesia RDS", dur: "2:39:44", tags: ["Vida cristiana"] },
    { id: "r92x93JA9Xc", title: "¿Qué enfrenta la iglesia hoy?", speaker: "Iglesia RDS", dur: "2:13:13", tags: ["Profecía"] },
    { id: "NHGjHtfDJ6M", title: "La revelación de Jesús explicada", speaker: "Pastor Jimiro Feliciano", dur: "2:27:21", tags: ["Profecía"] },
    { id: "hf_QRMArplQ", title: "El libro de Apocalipsis · Sesión 6", speaker: "Iglesia RDS", dur: "1:31:37", tags: ["Profecía"] },
    { id: "PZ2AF8DbG-k", title: "Construidos diferentes", speaker: "Iglesia RDS", dur: "2:09:12", tags: ["Vida cristiana"] },
    { id: "dgvHky4-T-A", title: "Sé de Dios cuando el desierto prueba mi corazón", speaker: "Iglesia RDS", dur: "2:07:50", tags: ["Vida cristiana"] },
    { id: "vsvOAV5ewJo", title: "Dios me conoce en el desierto", speaker: "Iglesia RDS", dur: "2:02:32", tags: ["Vida cristiana"] },
    { id: "ZX-KGb6S72k", title: "Una generación que discipula a la siguiente", speaker: "Iglesia RDS", dur: "2:30:42", tags: ["Discipulado"] },
    { id: "vY-TjRjWo9M", title: "Venciendo las barreras", speaker: "Iglesia RDS", dur: "2:25:57", tags: ["Vida cristiana"] },
    { id: "dhfykS7ayAk", title: "Las cuatro sillas de tu vida", speaker: "Iglesia RDS", dur: "2:28:54", tags: ["Discipulado"] },
    { id: "i9DipKMYbmw", title: "Amado antes de servir", speaker: "Iglesia RDS", dur: "2:17:51", tags: ["Discipulado"] },
    { id: "LXBlteW8JvU", title: "El llamado al discipulado auténtico", speaker: "Iglesia RDS", dur: "1:50:04", tags: ["Discipulado"] },
    { id: "vwy4y5cUPxo", title: "Legado que permanece y se multiplica", speaker: "Iglesia RDS", dur: "2:06:12", tags: ["Discipulado"] },
    { id: "QiqWzT8MlhY", title: "Mi Redentor", speaker: "Iglesia RDS", dur: "3:06:08", tags: ["Servicios"] }
  ],

  /* Ministerios — descripciones en borrador: revisar con cada líder.
     photo: foto del líder (opcional). Fotos del equipo en assets/img/equipo/
     page: (opcional) página propia del ministerio, por ejemplo "ministerios/jovenes.html".
           Cada tarjeta es una "puerta": sin page muestra "Próximamente"; con page se vuelve un enlace "Entrar". */
  ministries: [
    // Discipulado: el corazón de la iglesia (sin foto por ahora; la puerta muestra el nombre)
    { key: "discipulado", name: "Discipulado", name_en: "Discipleship", icon: "book", leaders: "Pastor Rev. Julio Chinea", leaders_en: "Pastor Rev. Julio Chinea", page: "discipulado.html", photo: "assets/img/equipo/equipo-12.jpg",
      desc: "Discípulos que hacen discípulos: Nivel 1 Primeros Pasos, Nivel 2 Expansión y Servicio, y la Escuela de Servidores.", desc_en: "Disciples who make disciples: Level 1 First Steps, Level 2 Expansion and Service, and the School of Servants." },
    { key: "ninos", name: "Iglesia de Niños", name_en: "Children's Church", icon: "kids", leaders: "Pastora Rev. Martha Chinea", leaders_en: "Pastor Rev. Martha Chinea", page: "ninos.html", photo: "assets/img/equipo/equipo-14.jpg",
      desc: "Un lugar seguro y lleno de gozo donde los niños, de bebés a 5.º grado, conocen a Jesús cada domingo y miércoles.", desc_en: "A safe, joy-filled place where kids, from babies to 5th grade, get to know Jesus every Sunday and Wednesday." },
    { key: "jovenes", name: "Jóvenes", name_en: "Youth", icon: "youth", leaders: "Pastores Gilbert & Débora Torres", leaders_en: "Pastors Gilbert & Débora Torres", page: "jovenes.html", photo: "assets/img/equipo/equipo-03.jpg",
      desc: "Una generación apasionada por Dios: adoración, Palabra y amistad que transforma.", desc_en: "A generation passionate about God: worship, the Word and friendships that transform." },
    { key: "jovenes-adultos", name: "Jóvenes Adultos", name_en: "Young Adults", icon: "users", leaders: "Jael & Johana Paterson", leaders_en: "Jael & Johana Paterson", page: "jovenes-adultos.html", photo: "assets/img/equipo/equipo-04.jpg",
      desc: "Comunidad para jóvenes adultos que buscan crecer en su fe, su propósito y sus relaciones.", desc_en: "A community for young adults who want to grow in their faith, purpose and relationships." },
    { key: "damas", name: "Damas", name_en: "Women", icon: "heart", leaders: "Yajaira Burgos", photo: "assets/img/equipo/equipo-02.jpg",
      desc: "Mujeres que crecen juntas en fe, oración y propósito, apoyándose en cada etapa de la vida.", desc_en: "Women growing together in faith, prayer and purpose, supporting each other in every season of life." },
    { key: "caballeros", name: "Caballeros", name_en: "Men", icon: "shield", leaders: "Roberto Santana", photo: "assets/img/equipo/equipo-01.jpg",
      desc: "Hombres firmes en la Palabra, líderes en su hogar y siervos en su comunidad.", desc_en: "Men grounded in the Word, leaders at home and servants in their community." },
    { key: "matrimonios", name: "Matrimonios", name_en: "Marriages", icon: "rings", leaders: "Pastores Carlos & Ana Aparcedo", leaders_en: "Pastors Carlos & Ana Aparcedo", page: "matrimonios.html", photo: "assets/img/equipo/equipo-17.jpg?v=2",
      desc: "Fortalecemos los matrimonios con principios bíblicos, consejería y comunión entre parejas.", desc_en: "We strengthen marriages with biblical principles, counseling and fellowship between couples." },
    { key: "evangelismo", name: "Evangelismo", name_en: "Evangelism", icon: "megaphone", leaders: "Néstor & Karem Hernández", page: "evangelismo.html", photo: "assets/img/equipo/equipo-06.jpg",
      desc: "Salimos a las calles y a nuestra comunidad para compartir las buenas nuevas de Jesucristo.", desc_en: "We go out to the streets and our community to share the good news of Jesus Christ." },
    { key: "misiones", name: "Misiones", name_en: "Missions", icon: "globe", leaders: "Daniel & Ileana Martínez",
      desc: "Llevamos el evangelio a las naciones y apoyamos la obra misionera con oración y recursos.", desc_en: "We take the gospel to the nations and support missionary work with prayer and resources." },
    { key: "servicio", name: "Servicio & ProTemplo", name_en: "Service & ProTemplo", icon: "hands", leaders: "Joel & Lismary Concepción", photo: "assets/img/equipo/equipo-07.jpg",
      desc: "Servidores que preparan la casa de Dios y reciben a cada persona con excelencia.", desc_en: "Servants who prepare God's house and welcome every person with excellence." },
    { key: "media", name: "Media & Creativo", name_en: "Media & Creative", icon: "camera", leaders: "Kaylee Concepción", photo: "assets/img/equipo/equipo-16.jpg",
      desc: "Transmisiones, diseño, fotografía y redes para llevar el mensaje más lejos.", desc_en: "Livestreams, design, photography and social media to take the message further." },
    { key: "seguridad", name: "Seguridad", name_en: "Security", icon: "lock", leaders: "Alex Seda", photo: "assets/img/equipo/equipo-05.jpg",
      desc: "Cuidamos a cada familia para que todos puedan adorar en un ambiente seguro.", desc_en: "We look after every family so everyone can worship in a safe environment." }
  ],

  /* Nosotros · Video de bienvenida de los pastores (60-90 s).
     Pon aquí el código de YouTube (lo que va después de watch?v=) y la sección aparece sola. Vacío = oculta. */
  welcomeVideo: "",

  /* Nosotros · Historias de gracia. SOLO testimonios reales y con permiso de la persona.
     Mientras la lista esté vacía se ven tarjetas de "Próximamente". Formato:
     { name: "Ana y Luis", detail: "Miembros desde 2015", detail_en: "Members since 2015",
       photo: "assets/img/testimonios/ana-luis.jpg",   // o video: "códigoDeYouTube"
       text: "Párrafo corto del testimonio…", text_en: "Short paragraph…" }, */
  testimonies: [],

  /* Jóvenes (jovenes.html)
     meet: día y hora de la reunión semanal (vacío = no se muestra). Ej.: "Viernes · 7:30 PM"
     stack: fotos de la portada (assets/img/jovenes/), se barajan como fotos instantáneas.
     moments: tarjetas de "Momentos". Agrega fotos o videos reales (con permiso de los padres si son menores):
       { photo: "assets/img/jovenes/momento-01.jpg", caption: "Retiro 2027", caption_en: "2027 Retreat" }
       { video: "códigoDeYouTube", caption: "…", caption_en: "…" }
     Mientras haya pocas, se completan con tarjetas de "Próximamente" hasta llenar las filas. */
  youth: {
    meet: "Miércoles · 7:30 pm · Gimnasio de la iglesia", meet_en: "Wednesdays · 7:30 PM · Church gym",
    stack: ["foto-01", "foto-02", "foto-03", "foto-05", "foto-04"],
    moments: [
      { photo: "assets/img/jovenes/foto-03.jpg", caption: "Adoración", caption_en: "Worship" },
      { photo: "assets/img/jovenes/foto-02.jpg", caption: "La Palabra", caption_en: "The Word" },
      { photo: "assets/img/jovenes/foto-05.jpg", caption: "Encuentro con Dios", caption_en: "Meeting God" },
      { photo: "assets/img/jovenes/foto-01.jpg", caption: "Amistad", caption_en: "Friendship" }
    ]
  },

  /* JÓVENES ADULTOS (jovenes-adultos.html)
     - meet: día y hora de la reunión (aparece en la portada y en la tarjeta "Reuniones"). Vacío = "Próximamente".
     - form: enlace del formulario de registro (Breeze) cuando exista. Vacío = los botones llevan a Contacto.
     - activities: tarjetas de "¿Cómo te conectas?". Se pueden añadir más, por ejemplo un retiro:
         { icon: "calendar", title: "Retiro 2027", title_en: "2027 Retreat", text: "…", text_en: "…",
           date: "Marzo 2027", date_en: "March 2027", photo: "assets/img/jovenes-adultos/retiro.jpg", href: "eventos.html" }
     - testimonies: historias reales (con permiso de la persona). Mientras esté vacío se ve la invitación a compartir.
         { name: "Nombre", detail: "Joven adulto", detail_en: "Young adult", text: "…", text_en: "…",
           photo: "assets/img/jovenes-adultos/nombre.jpg" }   ← o  video: "códigoDeYouTube" */
  youngAdults: {
    meet: "Miércoles · 7:30 pm · En la iglesia", meet_en: "Wednesdays · 7:30 PM · At the church",
    form: "",
    activities: [
      { icon: "calendar", key: "meet", title: "Reuniones", title_en: "Gatherings",
        text: "Adoración, Palabra y comunidad cada miércoles. Si hay un evento especial, lo anunciamos en el calendario.", text_en: "Worship, the Word and community every Wednesday. If there is a special event, we announce it on the calendar." },
      { icon: "users", title: "Grupos pequeños", title_en: "Small groups",
        text: "Grupos por afinidad o etapa de vida, para conocerte y crecer juntos.", text_en: "Groups by shared interests or stage of life, to know each other and grow together." },
      { icon: "hands", title: "Sirve", title_en: "Serve", href: "ministerios.html",
        text: "Encuentra tu lugar en los ministerios de Rosa de Sarón.", text_en: "Find your place in the ministries of Rosa de Sarón." },
      { icon: "heart", title: "Retiros y eventos", title_en: "Retreats & events", href: "eventos.html",
        text: "Momentos especiales durante el año para crecer y compartir.", text_en: "Special moments throughout the year to grow and spend time together." },
      { icon: "ig", title: "En línea", title_en: "Online", href: "https://www.instagram.com/iglesiardsag/",
        text: "Síguenos y comparte con tus amigos lo que Dios está haciendo.", text_en: "Follow us and share with your friends what God is doing." }
    ],
    testimonies: []
  },

  /* MATRIMONIOS (matrimonios.html)
     - hero: fotos de la portada (carpeta assets/img/matrimonios), cambian solas.
     - albums: cada encuentro o taller es un álbum de fotos y videos. Para añadir uno nuevo, copia el bloque:
         { title: "Renovando el Pacto", title_en: "Renewing the Covenant", date: "Febrero 2027", date_en: "February 2027",
           photos: ["taller27-01", "taller27-02"],          ← nombres de las fotos en assets/img/matrimonios (sin .jpg)
           videos: [{ id: "códigoDeYouTube", caption: "Resumen", caption_en: "Highlights" }] }
       El álbum más nuevo va primero. Si no tiene videos, se ve la tarjeta "Video: próximamente".
     - testimonies: historias reales de parejas (con su permiso). Mientras esté vacío se ve la invitación a compartir.
         { name: "Carlos y Ana", detail: "15 años de casados", detail_en: "Married 15 years", text: "…", text_en: "…",
           photo: "assets/img/matrimonios/historia-01.jpg" }   ← o  video: "códigoDeYouTube" */
  marriage: {
    hero: ["pareja-12", "pareja-03", "pareja-14", "pareja-07", "pareja-15", "pareja-09"],
    albums: [
      { title: "Hablar para entendernos", title_en: "Talking to understand each other", date: "Taller práctico para matrimonios · Septiembre 2026", date_en: "Practical workshop for couples · September 2026",
        photos: ["sep-01", "sep-02", "sep-03", "sep-04", "sep-05", "sep-06", "sep-07", "sep-08", "sep-09", "sep-10", "sep-11", "sep-12", "sep-13",
                 "sep-14", "sep-15", "sep-16", "sep-17"],
        videos: [] },
      { title: "El amor puede permanecer", title_en: "Love can last", date: "Encuentro de Matrimonios · Febrero 2026", date_en: "Marriage gathering · February 2026", soon: true,
        photos: ["escenario", "pareja-12", "pareja-01", "grupo", "pareja-03", "pareja-09", "confraternidad", "pareja-14", "pareja-05",
                 "pareja-02", "pareja-11", "pareja-07", "pareja-04", "pareja-06", "pareja-08", "pareja-10", "pareja-13", "pareja-15",
                 "pareja-16", "pareja-17", "pareja-18"],
        videos: [] }
    ],
    testimonies: []
  },

  /* EVANGELISMO (evangelismo.html)
     - form: enlace del formulario público de Breeze "RDS_Ministerio Evangelismo" (para unirse al equipo).
       Vacío = los botones "Únete al equipo" llevan a Contacto.
     - hero: fotos de la portada (carpeta assets/img/evangelismo).
     - announcements: tarjetas de "Próximas salidas". Se muestran solo las que no han pasado. Ejemplo:
         { date: "2027-01-16", time: "9:00 am", title: "Amor en Acción", title_en: "Love in Action",
           place: "Salimos desde la iglesia", place_en: "We leave from the church",
           text: "Preparamos y repartimos comida y oramos con quienes lo pidan.", text_en: "…",
           photo: "assets/img/evangelismo/amor-04.jpg" }
     - albums: cada salida es un álbum de fotos y videos (el más nuevo primero), igual que en Matrimonios.
       Video propio: { file: "assets/video/archivo.mp4", poster: "assets/img/…jpg", caption: "…" }; de YouTube: { id: "código" }.
     - testimonies: historias reales (con permiso de la persona). */
  evangelism: {
    form: "https://rosadesaronassemblyofgod.breezechms.com/form/800e11",   // público: «RDS_Ministerio Evangelismo» (unirse al equipo). El formulario 5a2659 es interno del equipo: no se publica
    hero: ["caminata-02", "amor-03", "caminata-07", "amor-04", "caminata-01", "amor-13"],
    announcements: [],
    albums: [
      { title: "Caminata de Oración y Evangelismo", title_en: "Prayer & Evangelism Walk", date: "31 de octubre de 2026", date_en: "October 31, 2026",
        photos: ["caminata-01", "caminata-02", "caminata-07", "caminata-03", "caminata-09", "caminata-11", "caminata-04", "caminata-08",
                 "caminata-13", "caminata-05", "caminata-10", "caminata-06", "caminata-12", "caminata-14", "caminata-15"],
        videos: [{ file: "assets/video/evangelismo-caminata.mp4", poster: "assets/img/evangelismo/caminata-12.jpg", caption: "Caminata de oración", caption_en: "Prayer walk" }] },
      { title: "Amor en Acción", title_en: "Love in Action", date: "Comida, oración y el nombre de Jesús · 2026", date_en: "Food, prayer and the name of Jesus · 2026",
        photos: ["amor-03", "amor-02", "amor-01", "amor-04", "amor-13", "amor-06", "amor-09", "amor-05", "amor-10", "amor-08", "amor-07",
                 "amor-12", "amor-11", "amor-14", "amor-15", "amor-16", "amor-17"],
        videos: [] }
    ],
    testimonies: []
  },

  /* Liderazgo */
  seniorPastors: { name: "Dr. Rev. Jimiro & Lucy Feliciano", role: "Pastores Principales", role_en: "Senior Pastors" },
  staff: [
    { name: "Pastores José & Evelyn Zárate", name_en: "Pastors José & Evelyn Zárate", role: "Pastor Ejecutivo", role_en: "Executive Pastor", photo: "assets/img/equipo/equipo-10.jpg" },
    { name: "Rev. Julio & Martha Chinea", role: "Pastor de Operaciones", role_en: "Operations Pastor", photo: "assets/img/equipo/equipo-12.jpg" },
    { name: "Dr. Edwin & Lady Alberto", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/equipo-09.jpg" },
    { name: "Rev. Fernando & María Costas", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/equipo-11.jpg" },
    { name: "Rev. Martha Lovato", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/equipo-08.jpg" },
    { name: "Yuleimy García", role: "Tesorera", role_en: "Treasurer", photo: "assets/img/equipo/equipo-13.jpg" },
    { name: "Grisel Paz", role: "Secretaria RDS", role_en: "RDS Secretary", photo: "assets/img/equipo/equipo-15.jpg" }
  ]
};
