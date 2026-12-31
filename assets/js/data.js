/* =========================================================
   CONTENIDO DEL SITIO — edita aquí y se actualiza en todas las páginas.
   Los campos que terminan en _en son la versión en inglés (carpeta /en/).
   Si un campo no tiene _en, la página en inglés usa el texto en español.
   ========================================================= */
/* Si cambias services o events, corre después: python .github/scripts/eventos.py (los lee la App Faro Pastoral). */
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
    mapsQuery: "13235 Palm Beach Blvd, Fort Myers, FL 33905"
  },

  /* Temas del mes (Inicio y Eventos). month: 0 = enero … 11 = diciembre.
     Cada uno entra solo el día 1 de su mes: añade el siguiente a la lista. Si no hay versículo, déjalo en "". */
  monthThemes: [
    {
      year: 2026, month: 11,
      title: "Gozo",
      title_en: "Joy",
      verse: "Alégrense siempre en el Señor; otra vez digo: ¡Alégrense!",
      verse_en: "Rejoice in the Lord always! Again I will say, rejoice!",
      ref: "Filipenses 4:4",
      ref_en: "Philippians 4:4",
      flyer: "assets/img/diciembre-2026-fin-de-ano.jpg"
    },
    {
      year: 2027, month: 0,
      title: "Mi servicio, Su Gloria", title_en: "My Service, His Glory",
      verse: "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.", verse_en: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.", ref: "Colosenses 3:23", ref_en: "Colossians 3:23",
      note: "¡Sigamos adelante juntos en este nuevo año!", note_en: "Let’s keep moving forward together this new year!",
      flyer: "assets/img/enero-2027-mi-servicio.jpg"
    }
  ],

  /* Tema del año (franja de Inicio y "Serie actual" en Mensajes). Cambia solo el 1 de enero. */
  yearThemes: [
    { year: 2026, title: "Año de las Bondades del Señor", title_en: "Year of the Lord’s Goodness",
      verse: "Tú coronas el año con tus bienes, y tus nubes destilan grosura.", verse_en: "You crown the year with your bounty, and your carts overflow with abundance.", ref: "Salmos 65:11", ref_en: "Psalm 65:11",
      photos: ["fotos/f18", "fotos/f05", "fotos/f10"] },
    { year: 2027, title: "Mi servicio, Su Gloria", title_en: "My Service, His Glory",
      verse: "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.", verse_en: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.", ref: "Colosenses 3:23", ref_en: "Colossians 3:23",
      photos: ["ministerios/portada-08", "ministerios/portada-09", "ministerios/portada-02", "ministerios/portada-06"] }
  ],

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
    },
    "el-ano-se-esta-acabando": {
      title: "El año se está acabando",
      subtitle: "El final de un año no es solamente el cierre de una temporada, sino una oportunidad para reconocer la fidelidad de Dios, aprender de lo vivido y prepararnos para lo nuevo que Él desea hacer.",
      motto: "El año se está acabando, pero la fidelidad de Dios sigue escribiendo nuestra historia. Lo que termina en el calendario, continúa en las manos del Señor.",
      mottoVerse: "«Jesucristo es el mismo ayer, y hoy, y por los siglos.»",
      mottoRef: "Hebreos 13:8", mottoRef_en: "Hebrews 13:8",
      days: 7
    },
    "el-pasado-atras": {
      title: "El pasado atrás, lo nuevo por venir",
      subtitle: "Dios no nos llama a vivir atados a lo que fue, sino expectantes por lo que Él hará. Cada nueva temporada es una invitación a avanzar en fe, dejar atrás las cargas y abrazar los propósitos que el Señor tiene preparados.",
      motto: "El pasado fue una escuela; el futuro es una promesa. Dios no te llama a vivir mirando lo que quedó atrás, sino avanzando hacia todo lo que Él ha preparado para ti.",
      mottoVerse: "«Olvidando ciertamente lo que queda atrás, y extendiéndome a lo que está delante.»",
      mottoRef: "Filipenses 3:13", mottoRef_en: "Philippians 3:13",
      days: 7
    },
    "mi-servicio-su-gloria": {
      title: "Mi Servicio, Su Gloria", title_en: "My Service, His Glory",
      subtitle: "Inspirar a cada creyente a descubrir que servir a Dios no es simplemente realizar una tarea dentro de la iglesia, sino vivir una vida de entrega, excelencia, humildad y fidelidad, donde Cristo sea glorificado.",
      motto: "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.",
      motto_en: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.",
      mottoRef: "Colosenses 3:23 · Tema del año 2027", mottoRef_en: "Colossians 3:23 · Theme of the year 2027",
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
    },

    /* ===== Serie 03 · El año se está acabando · 20 al 26 de diciembre de 2026 ===== */
    "2026-12-20": {
      series: "el-ano-se-esta-acabando", n: 1,
      title: "El año se está acabando… pero Dios sigue siendo fiel",
      passage: "Lamentaciones 3:22-23", passage_en: "Lamentations 3:22-23",
      intro: "Al mirar hacia atrás, encontramos momentos de alegría, desafíos, victorias y lágrimas. Jeremías escribió Lamentaciones en medio de la ruina de Jerusalén, y aun allí declaró que las misericordias del Señor nunca se agotan y que son nuevas cada mañana. En cada estación hay una verdad que permanece inalterable: la fidelidad de Dios. Tal vez algunas cosas no ocurrieron como esperábamos, pero el Señor nunca dejó de sostenernos con Su gracia.",
      thought: "Antes de enfocarte en lo que faltó, contempla todo aquello que Dios sí hizo. Él te levantó cada mañana, te dio fuerzas en la debilidad y te guardó en caminos que ni siquiera conocías. Su fidelidad no termina con el calendario. Así como te sostuvo durante este año, también abrirá camino para el próximo. Lo que hoy reconoces con gratitud se convertirá mañana en la base de una fe más fuerte. Dios no ha concluido Su obra en tu vida; está preparando nuevos testimonios para la siguiente temporada. Cierra este año diciendo con convicción: grande es Tu fidelidad, Señor. El mismo Dios que estuvo contigo en enero estará contigo en diciembre y en cada día del año que viene."
    },
    "2026-12-21": {
      series: "el-ano-se-esta-acabando", n: 2,
      title: "El año se está acabando… es tiempo de agradecer",
      passage: "Salmo 103:1-5", passage_en: "Psalm 103:1-5",
      intro: "David exhorta a su propia alma: «Bendice, alma mía, a Jehová, y no olvides ninguno de sus beneficios». Luego enumera esos beneficios: perdón, sanidad, rescate, misericordia y renovación. La gratitud tiene el poder de cambiar nuestra perspectiva. Cuando recordamos los beneficios del Señor, comprendemos que Su bondad ha estado presente incluso en los días difíciles. Un corazón agradecido reconoce la mano de Dios en cada detalle.",
      thought: "La gratitud abre nuestros ojos para ver las oportunidades que Dios está colocando delante de nosotros. La queja encierra; el agradecimiento ensancha. Mientras agradeces por lo vivido, el Señor ensancha tu visión para lo que está por venir. Las puertas que se abrirán en la próxima temporada encontrarán un corazón preparado para recibirlas con humildad y confianza. Hoy toma un momento para dar gracias por tu familia, tu salud, tu iglesia, tu provisión y aun por las pruebas que te enseñaron a depender más de Él. Haz una lista y preséntala al Señor en oración. Un año que termina en gratitud prepara un año que comienza en bendición. Que tu último canto de este año sea de alabanza, y tu primera palabra del próximo sea gracias."
    },
    "2026-12-22": {
      series: "el-ano-se-esta-acabando", n: 3,
      title: "El año se está acabando… deja atrás las cargas",
      passage: "Hebreos 12:1-2; Mateo 11:28-30", passage_en: "Hebrews 12:1-2; Matthew 11:28-30",
      intro: "El escritor de Hebreos compara la vida cristiana con una carrera que se corre delante de una gran nube de testigos. Para correrla bien, nos exhorta a despojarnos de todo peso y del pecado que nos asedia, y a correr con paciencia puestos los ojos en Jesús. Ningún atleta compite cargando sacos sobre la espalda. Al cerrar el año, el Señor nos invita a revisar qué estamos cargando y a soltar aquello que nos impide avanzar con libertad.",
      thought: "Hay pesos que no fueron diseñados para acompañarte al próximo año: el resentimiento, la preocupación, el cansancio acumulado y las expectativas que otros pusieron sobre ti. Jesús te dice hoy: «Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar». Él no te pide que te esfuerces más, sino que le entregues lo que te agobia y aprendas de Su corazón manso y humilde. Su yugo es fácil y Su carga es ligera. Haz un inventario sincero delante de Dios: nombra cada peso, entrégalo en oración y deja que Él te dé descanso. Corre lo que queda de este año con los ojos puestos en Jesús, el autor y consumador de tu fe. Lo que tú no puedes cargar, Él ya lo llevó."
    },
    "2026-12-23": {
      series: "el-ano-se-esta-acabando", n: 4,
      title: "El año se está acabando… aprende a contar tus bendiciones",
      passage: "Salmo 90:12", passage_en: "Psalm 90:12",
      intro: "Moisés, el autor de este salmo, conoció largos años de desierto y aprendió que la vida es breve. Por eso oró: «Enséñanos de tal modo a contar nuestros días, que traigamos al corazón sabiduría». Es fácil recordar las dificultades y olvidar las bendiciones. Sin embargo, la sabiduría comienza cuando reconocemos cómo Dios ha estado obrando a nuestro favor durante todo el recorrido.",
      thought: "Cuando cuentas tus bendiciones descubres que Dios ha hecho más de lo que imaginabas. Las oraciones respondidas, las puertas que se abrieron, los peligros de los que fuiste librado y las personas que Él puso en tu camino son evidencias de Su amor. La memoria agradecida fortalece la esperanza futura. El Señor quiere que cierres este año viendo Su provisión, Su cuidado y Su amor. Lo que hoy recuerdas con gratitud alimentará tu fe para conquistar nuevos desafíos mañana. Esta semana, escribe tus bendiciones y compártelas con tu familia. Cada recuerdo de Su bondad es una piedra de testimonio para el camino. Quien aprende a contar sus bendiciones aprende también a confiar, porque descubre que Dios nunca ha fallado."
    },
    "2026-12-24": {
      series: "el-ano-se-esta-acabando", n: 5,
      title: "El año se está acabando… prepárate para algo nuevo",
      passage: "Josué 3:5", passage_en: "Joshua 3:5",
      intro: "Israel estaba a la orilla del Jordán, a punto de entrar en la Tierra Prometida después de cuarenta años en el desierto. Antes de cruzar, Josué no les dio una estrategia militar, sino una instrucción espiritual: «Santificaos, porque Jehová hará mañana maravillas entre vosotros». Lo que Dios haría al día siguiente dependía de cómo se prepararan ese día. Los nuevos comienzos de Dios siempre van precedidos por un tiempo de consagración.",
      thought: "Estos últimos días del año no son solo para descansar o celebrar; son días para preparar el corazón. Dios tiene maravillas reservadas para la próxima temporada, pero te llama a consagrarte hoy. Santificarse es apartarse para Dios: ordenar las prioridades, renunciar a lo que estorba y renovar el compromiso con Su presencia. Antes de pedirle al Señor que abra el Jordán, entrégale tu vida en oración, en ayuno y en obediencia a Su Palabra. El mismo Dios que detuvo las aguas para Su pueblo puede abrir caminos donde hoy ves obstáculos. No llegues al nuevo año improvisando; llega preparado. Haz espacio en tu agenda para buscarle y en tu corazón para escucharle. Si te santificas hoy, mañana verás Sus maravillas."
    },
    "2026-12-25": {
      series: "el-ano-se-esta-acabando", n: 6,
      title: "El año se está acabando… fortalece tu esperanza",
      passage: "Romanos 15:13", passage_en: "Romans 15:13",
      intro: "Pablo bendice a los creyentes de Roma pidiendo que el Dios de esperanza los llene de todo gozo y paz en el creer, para que abunden en esperanza por el poder del Espíritu Santo. La esperanza cristiana no depende de las circunstancias, sino del carácter de Dios. Aunque algunos planes no se hayan cumplido todavía, el Señor continúa obrando conforme a Su voluntad perfecta.",
      thought: "Dios está renovando tu esperanza para que enfrentes el futuro con confianza. Lo que parece retrasado no está olvidado por el Señor. Él sigue escribiendo tu historia, y ningún capítulo queda fuera de Su control. La próxima temporada traerá oportunidades para crecer, madurar y ver nuevas manifestaciones de Su gracia. Camina hacia adelante con expectativa, porque Dios aún tiene más para mostrarte. No permitas que las desilusiones de este año definan tus expectativas del próximo. Llena tu mente con Sus promesas y tu boca con declaraciones de fe. El Espíritu Santo es quien hace abundar la esperanza; pídele hoy que te llene de nuevo. Recuerda que tu esperanza no descansa en lo que tú puedes hacer, sino en lo que Dios ya prometió que hará."
    },
    "2026-12-26": {
      series: "el-ano-se-esta-acabando", n: 7,
      title: "El año se está acabando… pero el propósito continúa",
      passage: "Jeremías 29:11", passage_en: "Jeremiah 29:11",
      intro: "Dios dirigió estas palabras a un pueblo que llevaba años en Babilonia, lejos de su tierra. En medio de la espera, les recordó que Sus pensamientos hacia ellos eran de paz y no de mal, para darles el fin que esperaban. Un año termina, pero el llamado de Dios permanece. Los calendarios cambian; el propósito divino sigue avanzando. Cada experiencia vivida forma parte del proceso mediante el cual el Señor nos prepara para Su obra.",
      thought: "No llegaste hasta aquí por casualidad. Dios ha estado formando tu carácter, fortaleciendo tu fe y guiando tus pasos, aun en los momentos que no entendías. El cierre de este año no representa un final, sino una transición. Lo aprendido, lo sembrado y lo perseverado dará fruto en el tiempo correcto. Avanza con la certeza de que el Dios que te acompañó hasta hoy continuará guiándote hacia el cumplimiento de Sus planes. Renueva tu compromiso con el llamado que Él puso en ti. Lo que termina en el calendario continúa en las manos del Señor, y en Sus manos tu futuro está seguro. Jesucristo es el mismo ayer, hoy y por los siglos; Él fue fiel en este año y lo será en el próximo."
    },

    /* ===== Serie 04 · El pasado atrás, lo nuevo por venir · 27 de diciembre de 2026 al 2 de enero de 2027 ===== */
    "2026-12-27": {
      series: "el-pasado-atras", n: 1,
      title: "El pasado atrás… Dios tiene un nuevo comienzo",
      passage: "Isaías 43:18-19", passage_en: "Isaiah 43:18-19",
      intro: "Muchas veces nuestra mirada permanece fija en experiencias pasadas, ya sean buenas o dolorosas. Israel, en el exilio, recordaba con nostalgia las grandes obras de Dios en Egipto, pero el Señor les dijo: «No os acordéis de las cosas pasadas… He aquí que yo hago cosa nueva». Dios nos invita a levantar la vista y reconocer que Él está obrando hoy. Lo que vivimos fue parte de nuestro proceso, pero no define nuestro destino.",
      thought: "No permitas que los éxitos de ayer te conformen ni que las heridas de ayer te detengan. Ambos pueden convertirse en anclas que te impiden avanzar. El Señor está preparando caminos donde parecía no haber salida y ríos donde solo había desierto. Hay oportunidades donde parecía no existir esperanza. Este es un tiempo para mirar adelante con fe. Dios está escribiendo un nuevo capítulo de tu historia y te llama a caminar con expectativa, porque lo mejor de Su propósito aún está por manifestarse. Pregúntale hoy: «Señor, ¿qué cosa nueva quieres hacer en mí?». Abre tus ojos espirituales, porque lo nuevo ya está brotando. ¿No lo conoceréis? Lo que Dios comienza, Él mismo lo completa."
    },
    "2026-12-28": {
      series: "el-pasado-atras", n: 2,
      title: "El pasado atrás… la gracia es mayor que los errores",
      passage: "Filipenses 3:13-14", passage_en: "Philippians 3:13-14",
      intro: "Todos cargamos recuerdos de decisiones equivocadas, oportunidades perdidas o momentos que nos gustaría cambiar. Pablo mismo había perseguido a la iglesia, y aun así escribió: «olvidando ciertamente lo que queda atrás, y extendiéndome a lo que está delante, prosigo a la meta». Él no negó su pasado, pero se negó a vivir atado a él. El Evangelio nos recuerda que la gracia de Dios es más poderosa que nuestros fracasos.",
      thought: "Dios no te define por los errores que cometiste, sino por la obra que Cristo realizó por ti en la cruz. Si confesaste tu pecado, Él es fiel y justo para perdonarte; no sigas castigándote por lo que Dios ya borró. Lo que parecía una derrota será utilizado por el Señor como parte de tu formación. Avanza sin culpa y sin temor. El mismo Dios que te perdonó está preparando nuevos desafíos, nuevas victorias y una nueva temporada de crecimiento espiritual. Levántate, sacude el polvo del ayer y prosigue a la meta. Tu historia no terminó en tu caída; continúa en Su gracia. Donde abundó el pecado, sobreabundó la gracia; esa es la buena noticia que te permite empezar otra vez con esperanza."
    },
    "2026-12-29": {
      series: "el-pasado-atras", n: 3,
      title: "El pasado atrás… la sanidad está por delante",
      passage: "Salmo 147:3", passage_en: "Psalm 147:3",
      intro: "Algunas heridas no son visibles a los ojos humanos, pero Dios las conoce perfectamente. Él ve las decepciones, las pérdidas y las lágrimas que nadie más comprende. El salmista declara que el Señor sana a los quebrantados de corazón y venda sus heridas. El mismo Dios que cuenta las estrellas y las llama por su nombre se inclina con ternura hacia el dolor de Sus hijos.",
      thought: "El Señor está trayendo restauración a áreas que han permanecido sensibles por mucho tiempo. Tal vez aprendiste a vivir con una herida abierta, pero Dios no quiere que la cargues para siempre. Donde hubo tristeza nacerá consuelo; donde hubo pérdida surgirá esperanza; donde hubo rechazo florecerá Su aceptación. Dios está sanando tu corazón para prepararte para el futuro que tiene reservado para ti. Lo nuevo que viene requiere un corazón libre y fortalecido por Su amor. Lleva hoy tu dolor a Su presencia, ora con sinceridad y permite que Él vende cada herida. La sanidad no borra tu historia, pero le quita el poder de seguir lastimándote. Recibe hoy Su consuelo y camina hacia lo nuevo con un corazón restaurado."
    },
    "2026-12-30": {
      series: "el-pasado-atras", n: 4,
      title: "El pasado atrás… Dios renueva nuestras fuerzas",
      passage: "Isaías 40:31", passage_en: "Isaiah 40:31",
      intro: "Hay temporadas que nos dejan cansados física, emocional y espiritualmente. Isaías reconoce que aun los jóvenes se fatigan y los más fuertes caen. Sin embargo, Dios promete que los que esperan en Él tendrán nuevas fuerzas, levantarán alas como las águilas, correrán y no se cansarán, caminarán y no se fatigarán. Esperar en el Señor no es pasividad; es confianza activa en Su poder.",
      thought: "No entrarás en la próxima etapa dependiendo únicamente de tus recursos. Dios te fortalecerá con Su poder. Donde hubo agotamiento habrá renovación; donde hubo desgaste habrá nuevas energías. El Señor te está preparando para correr con perseverancia la carrera que tienes por delante y para alcanzar metas que antes parecían inalcanzables. Como el águila que se eleva sobre la tormenta usando las corrientes del viento, tú te elevarás sobre las circunstancias en el poder del Espíritu. Busca Su presencia, descansa en Sus promesas y aliméntate de Su Palabra. Las fuerzas que el pasado te quitó, Dios te las devolverá multiplicadas para lo que viene. Espera en Él, y verás que Su poder se perfecciona en tu debilidad cada día."
    },
    "2026-12-31": {
      series: "el-pasado-atras", n: 5,
      title: "El pasado atrás… Dios abre nuevas puertas",
      passage: "Apocalipsis 3:8", passage_en: "Revelation 3:8",
      intro: "Jesús habló a la iglesia de Filadelfia, una congregación con poca fuerza, pero fiel a Su palabra. A ella le dijo: «He aquí, he puesto delante de ti una puerta abierta, la cual nadie puede cerrar». Cuando Dios abre una puerta, nadie puede cerrarla. Muchas veces nos enfocamos en las puertas que se cerraron, sin percibir las oportunidades que Él está poniendo delante de nosotros.",
      thought: "Deja de lamentar las oportunidades perdidas. Algunas puertas se cerraron porque no eran parte del plan de Dios para ti. El Señor tiene recursos inagotables y sigue siendo capaz de sorprenderte. Vienen nuevas conexiones, nuevas posibilidades y nuevas experiencias que reflejarán Su fidelidad. Mantente atento a Su dirección, porque Dios está guiando tus pasos hacia oportunidades preparadas por Su mano. No necesitas una fuerza extraordinaria; necesitas fidelidad, como Filadelfia. Guarda Su palabra, no niegues Su nombre y camina en obediencia. Cuando Dios abre, no hay oposición que pueda cerrar. Prepárate para entrar con fe por las puertas que el Señor ya ha abierto delante de ti. Lo que Él abre, nadie lo cierra; lo que Él promete, nadie lo detiene."
    },
    "2027-01-01": {
      series: "el-pasado-atras", n: 6,
      title: "El pasado atrás… vive con una nueva mentalidad",
      passage: "Romanos 12:2", passage_en: "Romans 12:2",
      intro: "La transformación comienza en la mente. Pablo nos exhorta a no conformarnos a este siglo, sino a transformarnos por medio de la renovación de nuestro entendimiento, para comprobar cuál es la buena, agradable y perfecta voluntad de Dios. No podemos experimentar una vida nueva si seguimos pensando de la misma manera que antes. Lo que creemos determina cómo vivimos.",
      thought: "Dios quiere renovar tu manera de ver las circunstancias, a los demás y a ti mismo. Hay pensamientos de derrota, temor y limitación que no vienen de Él y que deben ser reemplazados por Su verdad. Lo que parecía imposible comenzará a verse desde la perspectiva de la fe. El Señor está ampliando tu visión espiritual para que descubras todo lo que puede hacer en tu vida. Un futuro diferente comienza con una mente renovada por Su verdad. Llena tus pensamientos con la Palabra, cuida lo que escuchas y declara lo que Dios dice de ti. Cuando cambia tu mente, cambia tu manera de caminar, y cuando cambia tu caminar, cambia tu destino. Hoy es un buen día para empezar a pensar como Dios piensa y a ver como Él ve."
    },
    "2027-01-02": {
      series: "el-pasado-atras", n: 7,
      title: "El pasado atrás… camina hacia tu futuro con fe",
      passage: "Hebreos 11:8", passage_en: "Hebrews 11:8",
      intro: "Abraham salió de Ur sin conocer todos los detalles del camino. Dejó su tierra, su parentela y su seguridad porque confió en Aquel que lo había llamado. La Escritura dice que salió sin saber a dónde iba. La fe siempre nos impulsa a avanzar más allá de nuestra zona de comodidad, y cada paso de obediencia abre espacio para que Dios cumpla Sus promesas.",
      thought: "No necesitas conocer cada paso para confiar en Dios. Él ya está en el futuro al que te dirige. Lo que hoy parece incierto se convertirá en una prueba de Su fidelidad. Camina con valentía y esperanza. El Señor está guiando tus pasos hacia nuevas oportunidades, nuevas experiencias y una nueva dimensión de crecimiento espiritual que glorificará Su nombre. Así como Abraham llegó a ser padre de multitudes porque obedeció, tu obediencia de hoy será bendición para otros mañana. El pasado fue una escuela; el futuro es una promesa. Toma la mano de Dios y da el siguiente paso con fe. Lo nuevo de Dios te espera. El Dios que llamó a Abraham sigue llamando hoy, y te llama a ti por tu nombre."
    },
    "2027-01-03": {
      series: "mi-servicio-su-gloria", n: 1,
      title: "Mi Servicio, Su Gloria… Un corazón que sirve para Dios",
      passage: "Colosenses 3:23-24; 1 Samuel 16:7", passage_en: "Colossians 3:23-24; 1 Samuel 16:7",
      intro: "No todo servicio nace de un corazón rendido a Dios. Podemos realizar muchas actividades, cumplir responsabilidades y participar en ministerios, pero olvidar para quién lo hacemos. Cuando Samuel fue a ungir al nuevo rey de Israel, Dios le recordó que el hombre mira lo que está delante de sus ojos, pero Jehová mira el corazón. El Señor no solamente observa nuestras acciones; también conoce las motivaciones que las producen. El verdadero servicio comienza cuando dejamos de buscar reconocimiento humano y decidimos honrar a Cristo con todo nuestro corazón.",
      thought: "Este es un tiempo para volver al altar de las motivaciones. Dios nos llama a servir sin competir, a trabajar sin buscar aplausos y a entregar lo mejor aun cuando nadie nos observe. No permitas que la falta de reconocimiento apague tu pasión. El Padre ve lo que otros no ven y conoce la fidelidad de tus manos; Él es quien recompensa.\n\nQue este año sea una temporada de corazones renovados, donde cada tarea se convierta en adoración y cada esfuerzo en una expresión de amor a Cristo.\n\nCuando tu corazón sirve para Dios, tu servicio comienza a reflejar Su gloria."
    },
    "2027-01-04": {
      series: "mi-servicio-su-gloria", n: 2,
      title: "Mi Servicio, Su Gloria… Fiel en lo pequeño, preparado para lo grande",
      passage: "Lucas 16:10; Mateo 25:21", passage_en: "Luke 16:10; Matthew 25:21",
      intro: "Vivimos en una sociedad que celebra lo grande, lo visible y lo extraordinario. Sin embargo, en el Reino de Dios, la fidelidad no se mide por el tamaño de una responsabilidad, sino por la integridad con que la cumplimos. Jesús enseñó que el que es fiel en lo muy poco, también en lo más es fiel. David cuidaba ovejas antes de gobernar una nación; su preparación comenzó lejos de los escenarios y del reconocimiento.",
      thought: "No menosprecies lo que Dios ha puesto hoy en tus manos. Quizás tu servicio parezca sencillo, repetitivo o poco visible, pero cada acto de obediencia tiene valor delante del Señor. Este año, permite que Dios fortalezca tu carácter en las responsabilidades cotidianas. Lo pequeño también puede convertirse en un escenario para manifestar Su grandeza.\n\nNo te apresures buscando posiciones; procura crecer en fidelidad. El Señor sabe cuándo confiar nuevas responsabilidades a quienes han aprendido a honrarlo en las actuales. Un día escucharás: «Bien, buen siervo y fiel; sobre poco has sido fiel, sobre mucho te pondré».\n\nLo que haces con fidelidad en lo secreto puede convertirse en un testimonio público de la gloria de Dios."
    },
    "2027-01-05": {
      series: "mi-servicio-su-gloria", n: 3,
      title: "Mi Servicio, Su Gloria… Llamados a servir, no a ser servidos",
      passage: "Marcos 10:43-45; Juan 13:14-15", passage_en: "Mark 10:43-45; John 13:14-15",
      intro: "Jesús, siendo el Señor y Maestro, se ciñó una toalla y se inclinó para lavar los pies de Sus discípulos. Aquella escena transformó para siempre el significado de la grandeza. Luego les dijo que les había dado ejemplo, para que hicieran lo mismo. En el Reino de Dios, servir no es una posición inferior, sino una manifestación del carácter de Cristo. La verdadera autoridad espiritual no se impone mediante títulos; se expresa a través del amor y la humildad.",
      thought: "Dios está llamando a Su iglesia a recuperar la belleza del servicio desinteresado. No fuimos llamados a construir nuestra propia grandeza, sino a manifestar la grandeza de Aquel que nos salvó. El que quiera hacerse grande entre nosotros será nuestro servidor.\n\nQue este año desaparezcan las barreras del orgullo, la competencia y la indiferencia. Que nuestras manos estén dispuestas a levantar al caído, abrazar al herido y acompañar al necesitado. Una iglesia que sirve con humildad se convierte en un testimonio vivo del Evangelio, y una comunidad que ama así atrae a otros a Cristo.\n\nCuando nos inclinamos para servir a otros, levantamos el nombre de Cristo."
    },
    "2027-01-06": {
      series: "mi-servicio-su-gloria", n: 4,
      title: "Mi Servicio, Su Gloria… La excelencia también es adoración",
      passage: "Colosenses 3:23; Daniel 6:3; Proverbios 22:29", passage_en: "Colossians 3:23; Daniel 6:3; Proverbs 22:29",
      intro: "Servir a Dios con excelencia no significa alcanzar la perfección humana, sino ofrecer lo mejor de nosotros con responsabilidad, preparación y amor. Daniel, exiliado en Babilonia, se distinguió por un espíritu superior en medio de sus responsabilidades, al punto que el rey pensó ponerlo sobre todo el reino. Su compromiso reflejaba una vida íntegra delante de Dios y de los hombres. La excelencia espiritual comienza cuando comprendemos que aun nuestras tareas más sencillas pueden honrar al Señor.",
      thought: "Este año, Dios nos invita a abandonar la mediocridad, la improvisación innecesaria y la indiferencia. Cada ministerio, cada responsabilidad y cada oportunidad de servir merece nuestra mejor disposición.\n\nPrepárate, aprende, mejora y desarrolla los dones que el Señor te ha confiado. No para impresionar a los hombres, sino para honrar a quien te llamó. Llega a tiempo, cumple lo que prometes y cuida los detalles. Que la iglesia sea reconocida no solamente por lo que hace, sino por el amor, la integridad y la excelencia con que lo realiza.\n\nLa excelencia no busca nuestra gloria; prepara nuestro servicio para reflejar la gloria de Dios."
    },
    "2027-01-07": {
      series: "mi-servicio-su-gloria", n: 5,
      title: "Mi Servicio, Su Gloria… Diferentes dones, un mismo propósito",
      passage: "1 Pedro 4:10-11; 1 Corintios 12:4-7", passage_en: "1 Peter 4:10-11; 1 Corinthians 12:4-7",
      intro: "Dios no nos creó a todos iguales en capacidades, talentos y funciones, pero sí nos llamó a participar de una misma misión. Pablo enseña que hay diversidad de dones, pero el Espíritu es el mismo. Algunos enseñan, otros cantan, administran, interceden, evangelizan o sirven silenciosamente. Cada don encuentra su verdadero propósito cuando se utiliza para edificar el cuerpo de Cristo. Nadie tiene todos los dones, pero todos tenemos algo que aportar.",
      thought: "Este es un tiempo para despertar los dones que han permanecido inactivos. No compares tu llamado con el de otros ni permitas que la inseguridad te impida servir. Pedro nos exhorta a ministrar cada uno según el don que ha recibido, como buenos administradores de la multiforme gracia de Dios.\n\nLo que Dios depositó en ti tiene valor para Su obra. Pon tus capacidades a disposición del Señor y permite que Él las forme y las utilice. Que durante este año surjan nuevos servidores, se fortalezcan los ministerios y cada miembro descubra su lugar en la misión de la iglesia.\n\nCuando cada uno entrega su don al servicio de Dios, la iglesia crece y Cristo recibe la gloria."
    },
    "2027-01-08": {
      series: "mi-servicio-su-gloria", n: 6,
      title: "Mi Servicio, Su Gloria… Sirviendo aun cuando nadie nos ve",
      passage: "Hebreos 6:10; Mateo 6:3-4", passage_en: "Hebrews 6:10; Matthew 6:3-4",
      intro: "Existen servicios que nunca aparecen en una plataforma, no reciben aplausos y pocas veces son mencionados. Son las oraciones silenciosas, las visitas discretas, las manos que limpian, preparan, organizan y ayudan sin esperar reconocimiento. Sin embargo, ninguno de esos actos pasa inadvertido delante de Dios. Jesús enseñó que el Padre que ve en lo secreto recompensará en público. Él conoce el esfuerzo y el amor de quienes sirven por causa de Su nombre.",
      thought: "Si alguna vez has sentido que tu esfuerzo no es valorado, recuerda que Dios no es injusto para olvidar tu obra y el trabajo de amor que has mostrado hacia Su nombre. Cada silla acomodada, cada comida preparada y cada oración ofrecida quedan registradas en el cielo.\n\nNo permitas que el cansancio o la indiferencia de otros apaguen tu compromiso. Busca descanso en Su presencia y renueva las fuerzas para continuar. Que este año aprendamos a honrar a quienes sirven silenciosamente y a reconocer que cada miembro tiene un lugar importante en la obra.\n\nEl servicio que permanece oculto a los ojos humanos nunca está oculto ante los ojos de Dios."
    },
    "2027-01-09": {
      series: "mi-servicio-su-gloria", n: 7,
      title: "Mi Servicio, Su Gloria… Que Él crezca y yo disminuya",
      passage: "Juan 3:30; Mateo 5:16; 1 Corintios 10:31", passage_en: "John 3:30; Matthew 5:16; 1 Corinthians 10:31",
      intro: "Juan el Bautista tenía multitudes que lo seguían, pero cuando Jesús comenzó Su ministerio, comprendió una de las verdades más profundas del servicio cristiano: «Es necesario que él crezca, pero que yo mengüe». Nuestra misión no consiste en atraer las miradas hacia nosotros, sino en dirigirlas hacia Cristo. Todo ministerio, talento, logro y oportunidad pierde su verdadero sentido cuando deja de glorificar al Señor.",
      thought: "Que este año marque una transformación profunda en nuestra manera de servir. Que nuestras palabras anuncien a Cristo, nuestras acciones revelen Su amor y nuestros frutos den testimonio de Su poder. No busquemos construir nombres personales, sino levantar el nombre que es sobre todo nombre.\n\nQue cada familia, ministerio y servidor de Rosa de Sarón sea un instrumento dispuesto en las manos de Dios. Y cuando lleguen las victorias, los testimonios y los frutos de nuestro trabajo, recordemos siempre quién merece la honra. Ya sea que comamos, bebamos o hagamos otra cosa, hagámoslo todo para la gloria de Dios.\n\nQue nuestras manos realicen el servicio, pero que toda la gloria sea solamente para Él."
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
    "inicio-05", "inicio-06", "inicio-21",
    "inicio-17", "inicio-02", "inicio-08", "inicio-18", "inicio-09",
    { video: "inicio-v2", pos: "50% 42%" },
    "inicio-10", "inicio-11", "inicio-12", "inicio-13", "inicio-14",
    "inicio-19", "inicio-15", "inicio-20", "inicio-16", "inicio-22"   // 17-20: adoración y abrazos (6 dic 2026); 21-22: adoración (13 dic 2026)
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
    famNinos: ["ninos/navidad-01", "ninos/vbs26-01", "ninos/navidad-07", "ninos/vbs26-05"],
    famJovenes: ["jovenes/foto-03", "ministerios/mo-jov-1", "jovenes/grupo-01", "jovenes/foto-05"],
    famYa: ["jovenes-adultos/portada-01", "jovenes-adultos/portada-02", "jovenes-adultos/portada-04", "jovenes-adultos/portada-03"],
    famMat: ["matrimonios/grupo", "matrimonios/sep-05", "matrimonios/sep-01", "matrimonios/sep-03"],
    famDamas: ["damas/servicio-01", "damas/madres-04", "damas/madres-01", "damas/servicio-03"],
    famCab: ["caballeros/retiro-14", "caballeros/retiro-10", "caballeros/padres-01", "caballeros/retiro-12"],
    disc: ["disc-01", "disc-02", "disc-03", "disc-04"],
    sirve: ["sirve-01", "sirve-02", "sirve-03", "sirve-04", "sirve-05"],
    visita: ["visita-01", "visita-03", "visita-04", "visita-05"],
    ofrenda: ["ofrenda-01", "ofrenda-02", "ofrenda-03", "ofrenda-04"]
  },

  // Iglesia de Niños → Momentos: álbumes (assets/img/ninos/…). "foto@50% 80%" = qué parte se ve en el recuadro.
  // Solo fotos con permiso de los padres. El más nuevo primero.
  kids: {
    albums: [
      { title: "Navidad en la Iglesia de Niños", title_en: "Christmas at Children’s Church", date: "20 de diciembre de 2026", date_en: "December 20, 2026",
        photos: ["navidad-01@60% 50%", "navidad-02@50% 90%", "navidad-03@50% 90%", "navidad-04@45% 60%", "navidad-05@50% 90%", "navidad-06@50% 90%",
                 "navidad-07@60% 50%", "navidad-08@50% 90%", "navidad-09@50% 90%", "navidad-10@50% 90%", "navidad-11@50% 90%", "navidad-12@50% 90%", "navidad-13@40% 50%"] },
      { title: "VBS · Rainforest Falls", title_en: "VBS · Rainforest Falls", date: "Julio de 2026", date_en: "July 2026",
        photos: ["vbs26-01@70% 50%", "vbs26-02@88% 50%", "vbs26-03@45% 50%", "vbs26-04@30% 60%", "vbs26-05@55% 50%", "vbs26-06@12% 60%", "vbs26-07@60% 60%", "vbs26-08@15% 50%", "vbs26-09@42% 50%"] }
    ]
  },

  // Portadas con fotos que se funden: Iglesia de Niños (assets/img/ninos/portada-NN.jpg, 1000x750)
  // y Discipulado (assets/img/discipulado/portada-NN.jpg, 720x960)
  kidsHero: ["portada-01", "portada-07", "portada-02", "portada-06", "portada-03", "portada-04", "portada-05"],
  discHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05", "portada-06", "portada-07", "portada-08", "portada-09"],
  // Discipulado → Escuela de Servidores: fotos del Taller de Servidores (assets/img/discipulado/taller-NN.jpg, 1200x900)
  discTaller: ["taller-01", "taller-02", "taller-03", "taller-04", "taller-05", "taller-06"],
  // Ofrendar (assets/img/ofrendar/portada-NN.jpg, 1000x750)
  giveHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05"],
  // Ministerios (assets/img/ministerios/portada-NN.jpg, 1000x750)
  /* Ministerios · mosaico vivo de la portada: cada recuadro cambia entre estas fotos (assets/img/ministerios/) */
  minMosaic: {
    "mo-fam": ["mo-fam-1", "mo-fam-2"],
    "mo-nin": ["mo-nin-1", "mo-nin-2", "mo-nin-3"],
    "mo-jov": ["mo-jov-1", "mo-jov-2", "mo-jov-3"],
    "mo-ado": ["mo-ado-1", "mo-ado-2", "mo-ado-3"],
    "mo-gen": ["mo-gen-1", "mo-gen-2"],
    "mo-ser": ["mo-ser-1", "mo-ser-2", "mo-ser-3"]
  },
  minHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05", "portada-08", "portada-06", "portada-07", "portada-09"],
  aboutHero: ["portada-01", "portada-02", "portada-03", "portada-04", "portada-05", "portada-06", "portada-07"],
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

  /* Portada de Eventos: cada foto va con la fecha de un evento de la lista de abajo (events).
     El calendario transparente pasa a ese mes y marca el día. Las fechas que pasan se quitan solas. */
  eventsHero: [
    { date: "2027-01-29", img: "assets/img/damas/servicio-03.jpg" },
    { date: "2027-01-31", img: "assets/img/comunidad/turkey-02.jpg" },
    { date: "2027-02-12", img: "assets/img/matrimonios/grupo.jpg" },
    { date: "2027-03-19", img: "assets/img/adoracion/culto-06.jpg" },
    { date: "2027-03-28", img: "assets/img/fotos/f10.jpg" },
    { date: "2027-04-23", img: "assets/img/caballeros/retiro-14.jpg" },
    { date: "2027-05-09", img: "assets/img/damas/servicio-01.jpg" },
    { date: "2027-06-19", img: "assets/img/caballeros/padres-01.jpg" },
    { date: "2027-07-17", img: "assets/img/damas/madres-01.jpg" },
    { date: "2027-07-31", img: "assets/img/evangelismo/caminata-12.jpg" },
    { date: "2027-10-30", img: "assets/img/fotos/f05.jpg" },
    { date: "2027-12-12", img: "assets/img/ninos/navidad-01.jpg" }
  ],

  /* Eventos especiales: agrega aquí. date: "AAAA-MM-DD" · time: "HH:MM" (déjalo "" si la hora no está confirmada)
     - end: último día, si dura varios días.
     - dur: minutos que dura. Con time y dur, el evento sale en "Próximo servicio" (como los servicios de cada semana).
     - cat: color y filtro del calendario: iglesia, unido, comunidad, damas, caballeros, jovenes, ninos, matrimonios, capacitacion, protemplo, seccion.
     - min: páginas donde también sale la fecha: ["damas"], ["caballeros"], ["jovenes"], ["ninos"], ["matrimonios"], ["misiones"], ["adoracion"], ["discipulado"], ["evangelismo"], ["servicio"].
     - instead: true = ocupa el lugar del servicio normal de ese día. closed: true = ese día no hay servicio. tentative: true = "Fecha tentativa".
     Fuente: RDS_Calendario 2027_OK.docx (22 dic 2026). En 2027 no hay VBS. */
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
      desc: "Entrega de juguetes a las familias de la comunidad.", desc_en: "Giving toys to families in our community." },
    { date: "2026-12-31", time: "21:30", dur: 180, title: "Servicio Especial de Fin de Año", title_en: "New Year’s Eve Special Service", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/fotos/f18.jpg",
      desc: "Despedimos el año juntos, en la casa de Dios.", desc_en: "We close the year together in the house of God." },
    /* Enero 2027 */
    { date: "2027-01-09", time: "", title: "Retiro de Líderes y Pastores de Jóvenes", title_en: "Youth Leaders & Pastors Retreat", cat: "seccion", min: ["jovenes"], place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/jovenes/foto-03.jpg" },
    { date: "2027-01-11", end: "2027-01-31", time: "", title: "Ayuno Congregacional", title_en: "Congregational Fast", cat: "iglesia", place: "Toda la iglesia", place_en: "The whole church", img: "assets/img/adoracion/culto-07.jpg", desc: "Comenzamos el año buscando juntos el rostro de Dios.", desc_en: "We begin the year seeking the face of God together." },
    { date: "2027-01-29", end: "2027-01-30", time: "", title: "Retiro de Damas", title_en: "Women’s Retreat", cat: "seccion", min: ["damas"], place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/damas/servicio-03.jpg" },
    { date: "2027-01-31", time: "", title: "Alcance de Salud a la Comunidad", title_en: "Community Health Outreach", cat: "comunidad", min: ["evangelismo"], place: "RDS Fort Myers", img: "assets/img/comunidad/turkey-02.jpg", desc: "Servimos a nuestra comunidad con amor.", desc_en: "We serve our community with love." },
    /* Febrero 2027 */
    { date: "2027-02-06", time: "", title: "Junta de Obreros", title_en: "Workers’ Meeting", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/nosotros/portada-03.jpg", desc: "Reunión seccional para ministros y obreros.", desc_en: "Sectional meeting for ministers and workers." },
    { date: "2027-02-06", time: "", title: "Jóvenes: noche de estudio bíblico", title_en: "Youth: Bible Study Night", cat: "jovenes", min: ["jovenes"], place: "RDS Fort Myers", img: "assets/img/jovenes/foto-02.jpg", desc: "Una noche para estudiar la Palabra juntos.", desc_en: "A night to study the Word together." },
    { date: "2027-02-12", end: "2027-02-13", time: "", title: "Actividad Matrimonial con la Pastora Bienvenida", title_en: "Marriage Event with Pastor Bienvenida", cat: "matrimonios", min: ["matrimonios"], place: "RDS Fort Myers", img: "assets/img/matrimonios/escenario.jpg", desc: "Dos días para fortalecer tu matrimonio.", desc_en: "Two days to strengthen your marriage." },
    { date: "2027-02-20", time: "08:00", title: "Desayuno de Caballeros", title_en: "Men’s Breakfast", cat: "caballeros", min: ["caballeros"], place: "RDS Fort Myers", img: "assets/img/caballeros/retiro-04.jpg", desc: "Desayuno y compañerismo entre hombres de Dios.", desc_en: "Breakfast and fellowship among men of God." },
    { date: "2027-02-25", end: "2027-02-27", time: "", title: "Calibrate · Retiro Pastoral", title_en: "Calibrate · Pastors’ Retreat", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/hospitalidad/familia-02.jpg", desc: "Retiro seccional para pastores.", desc_en: "Sectional retreat for pastors." },
    { date: "2027-02-28", time: "", title: "Domingo ProTemplo", title_en: "ProTemplo Sunday", cat: "protemplo", min: ["servicio"], place: "RDS Fort Myers", img: "assets/img/servicio/cocina-01.jpg", desc: "Domingo especial de Servicio y ProTemplo. Lo que se recauda apoya los proyectos de la iglesia.", desc_en: "Special Service & ProTemplo Sunday. Proceeds support the church’s projects." },
    /* Marzo 2027 */
    { date: "2027-03-12", end: "2027-03-13", time: "", title: "Bellas Artes", title_en: "Fine Arts", cat: "seccion", min: ["jovenes", "adoracion"], place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/adoracion/culto-01.jpg" },
    { date: "2027-03-13", time: "", title: "Capacitación de Evangelismo con el Pastor José Zarate", title_en: "Evangelism Training with Pastor José Zarate", cat: "seccion", min: ["evangelismo"], place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/evangelismo/amor-04.jpg" },
    { date: "2027-03-19", time: "", title: "Noche de Adoración", title_en: "Worship Night", cat: "seccion", min: ["adoracion"], place: "RDS Fort Myers", img: "assets/img/adoracion/culto-06.jpg", desc: "Las iglesias de la Sección adoran juntas en RDS.", desc_en: "The churches of the Section worship together at RDS." },
    { date: "2027-03-20", time: "", title: "Taller de Capacitación con el Pastor Chinea", title_en: "Training Workshop with Pastor Chinea", cat: "capacitacion", min: ["discipulado"], place: "RDS Fort Myers", img: "assets/img/discipulado/taller-03.jpg", desc: "Formación para líderes y servidores de RDS.", desc_en: "Training for RDS leaders and servants." },
    { date: "2027-03-24", time: "19:30", title: "Por Su llaga fuimos curados", title_en: "By His Stripes We Were Healed", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/fotos/f02.jpg", desc: "Noche especial de Semana Santa.", desc_en: "Special Holy Week night.", instead: true },
    { date: "2027-03-26", time: "", title: "Noche de las 5 Copas", title_en: "Night of the 5 Cups", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/fotos/f18.jpg", desc: "Viernes de Semana Santa en RDS.", desc_en: "Holy Week Friday at RDS." },
    { date: "2027-03-28", time: "10:30", title: "Domingo de Resurrección", title_en: "Resurrection Sunday", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/fotos/f10.jpg", desc: "Servicio con un especial del Hno. Nestor y su equipo.", desc_en: "Service with a special presentation by Brother Nestor and his team.", instead: true },
    { date: "2027-03-31", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/fotos/f17.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true },
    /* Abril 2027 */
    { date: "2027-04-03", time: "", title: "Junta de Obreros", title_en: "Workers’ Meeting", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/nosotros/portada-03.jpg", desc: "Reunión seccional para ministros y obreros.", desc_en: "Sectional meeting for ministers and workers." },
    { date: "2027-04-10", time: "", title: "Primer Taller de Maestras", title_en: "First Teachers’ Workshop", cat: "ninos", min: ["ninos"], place: "RDS Fort Myers", img: "assets/img/ninos/portada-05.jpg", desc: "Con la Pastora Martita, para maestras de la Iglesia de Niños.", desc_en: "With Pastor Martita, for Children’s Church teachers." },
    { date: "2027-04-17", time: "", title: "Evangelismo bajo carpa", title_en: "Tent Evangelism", cat: "comunidad", min: ["evangelismo"], place: "RDS Fort Myers", img: "assets/img/evangelismo/caminata-01.jpg", desc: "Llevamos el mensaje de Jesús a nuestra comunidad.", desc_en: "We bring the message of Jesus to our community." },
    { date: "2027-04-23", end: "2027-04-24", time: "", title: "Campamento de Caballeros", title_en: "Men’s Camp", cat: "caballeros", min: ["caballeros"], place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/caballeros/retiro-14.jpg", desc: "Dos días para crecer junto al fuego.", desc_en: "Two days to grow around the fire." },
    { date: "2027-04-25", time: "", title: "Domingo ProTemplo", title_en: "ProTemplo Sunday", cat: "protemplo", min: ["servicio"], place: "RDS Fort Myers", img: "assets/img/servicio/bandejas.jpg", desc: "Domingo especial de Servicio y ProTemplo. Lo que se recauda apoya los proyectos de la iglesia.", desc_en: "Special Service & ProTemplo Sunday. Proceeds support the church’s projects." },
    { date: "2027-04-28", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/fotos/f15.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true },
    /* Mayo 2027 */
    { date: "2027-05-08", time: "", title: "Celebración del Día de las Madres", title_en: "Mother’s Day Celebration", cat: "damas", min: ["damas"], place: "RDS Fort Myers", img: "assets/img/damas/madres-10.jpg", desc: "Celebramos a todas las madres de RDS.", desc_en: "We celebrate every mother at RDS." },
    { date: "2027-05-09", time: "10:30", title: "Servicio del Día de las Madres", title_en: "Mother’s Day Service", cat: "iglesia", min: ["damas"], place: "RDS Fort Myers", img: "assets/img/damas/servicio-01.jpg", desc: "Un domingo para honrar a mamá.", desc_en: "A Sunday to honor Mom.", instead: true },
    { date: "2027-05-12", time: "19:30", title: "Recibiréis Poder", title_en: "You Shall Receive Power", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/adoracion/culto-08.jpg", desc: "Noche especial de la semana de Pentecostés.", desc_en: "Special night of Pentecost week.", instead: true },
    { date: "2027-05-14", time: "", title: "Congreso de Caballeros", title_en: "Men’s Conference", cat: "seccion", min: ["caballeros"], place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/caballeros/retiro-15.jpg" },
    { date: "2027-05-16", time: "10:30", title: "Domingo de Pentecostés", title_en: "Pentecost Sunday", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/adoracion/culto-05.jpg", desc: "Celebramos la venida del Espíritu Santo.", desc_en: "We celebrate the coming of the Holy Spirit.", instead: true },
    { date: "2027-05-21", time: "19:00", title: "Vigilia de Ministerios e Iglesia", title_en: "Ministries & Church Prayer Vigil", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/fotos/f22.jpg", desc: "Noche de oración con el Pastor Chinea.", desc_en: "A night of prayer with Pastor Chinea." },
    { date: "2027-05-26", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/fotos/f06.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true },
    { date: "2027-05-30", time: "", title: "Día Internacional de Misiones", title_en: "International Missions Day", cat: "iglesia", min: ["misiones"], place: "RDS Fort Myers", img: "assets/img/misiones/dia-2026-01.jpg", desc: "Celebramos las naciones y la obra misionera.", desc_en: "We celebrate the nations and missionary work." },
    /* Junio 2027 */
    { date: "2027-06-05", time: "", title: "Junta de Obreros", title_en: "Workers’ Meeting", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/nosotros/portada-03.jpg", desc: "Reunión seccional para ministros y obreros.", desc_en: "Sectional meeting for ministers and workers." },
    { date: "2027-06-12", time: "", title: "Taller de Capacitación con el Pastor Chinea", title_en: "Training Workshop with Pastor Chinea", cat: "capacitacion", min: ["discipulado"], place: "RDS Fort Myers", img: "assets/img/discipulado/taller-04.jpg", desc: "Formación para líderes y servidores de RDS.", desc_en: "Training for RDS leaders and servants." },
    { date: "2027-06-19", time: "", title: "Celebración del Día de los Padres", title_en: "Father’s Day Celebration", cat: "caballeros", min: ["caballeros"], place: "RDS Fort Myers", img: "assets/img/caballeros/padres-01.jpg", desc: "Juegos, comida y compañerismo para los padres.", desc_en: "Games, food and fellowship for our fathers." },
    { date: "2027-06-19", time: "", title: "Pre-campamento de Jóvenes", title_en: "Youth Pre-Camp Service", cat: "seccion", min: ["jovenes"], place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/jovenes/foto-05.jpg" },
    { date: "2027-06-20", time: "10:30", title: "Servicio del Día de los Padres", title_en: "Father’s Day Service", cat: "iglesia", min: ["caballeros"], place: "RDS Fort Myers", img: "assets/img/caballeros/padres-02.jpg", desc: "Un domingo para honrar a papá.", desc_en: "A Sunday to honor Dad.", instead: true },
    { date: "2027-06-26", time: "", title: "Jóvenes: día de playa", title_en: "Youth Beach Day", cat: "jovenes", min: ["jovenes"], place: "Playa por confirmar", place_en: "Beach TBA", img: "assets/img/jovenes/foto-01.jpg", desc: "Un día de sol, juegos y amistad.", desc_en: "A day of sun, games and friendship." },
    { date: "2027-06-29", end: "2027-07-03", time: "", title: "Convención Distrital", title_en: "District Convention", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/fotos/f18.jpg", desc: "Convención del Distrito FMD. Las actividades de RDS continúan.", desc_en: "FMD District convention. RDS activities continue.", tag: "Distrito FMD", tag_en: "FMD District" },
    { date: "2027-06-30", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/fotos/f16.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true },
    /* Julio 2027 */
    { date: "2027-07-10", time: "08:00", title: "Desayuno de Caballeros", title_en: "Men’s Breakfast", cat: "caballeros", min: ["caballeros"], place: "RDS Fort Myers", img: "assets/img/caballeros/retiro-03.jpg", desc: "Desayuno y compañerismo entre hombres de Dios.", desc_en: "Breakfast and fellowship among men of God." },
    { date: "2027-07-11", time: "10:30", title: "Servicio especial: celebramos a nuestros pastores", title_en: "Special Service: Celebrating Our Pastors", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/pastores-feliciano.jpg", desc: "Damos gracias a Dios por el Pastor Jimiro y la Pastora Lucy.", desc_en: "We thank God for Pastor Jimiro and Pastor Lucy.", instead: true },
    { date: "2027-07-17", time: "", title: "Family Fun Day", title_en: "Family Fun Day", cat: "comunidad", place: "RDS Fort Myers", img: "assets/img/damas/madres-01.jpg", desc: "RDS y CAS: un día de diversión para las familias y la comunidad.", desc_en: "RDS and CAS: a fun day for families and the community." },
    { date: "2027-07-22", end: "2027-07-24", time: "", title: "Campamento de Jóvenes", title_en: "Youth Camp", cat: "seccion", min: ["jovenes"], place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/jovenes/foto-03.jpg", desc: "Los jóvenes de RDS participan en el campamento de la Sección.", desc_en: "RDS youth take part in the sectional camp." },
    { date: "2027-07-25", time: "", title: "Domingo ProTemplo", title_en: "ProTemplo Sunday", cat: "protemplo", min: ["servicio"], place: "RDS Fort Myers", img: "assets/img/servicio/mesa-01.jpg", desc: "Domingo especial de Servicio y ProTemplo. Lo que se recauda apoya los proyectos de la iglesia.", desc_en: "Special Service & ProTemplo Sunday. Proceeds support the church’s projects." },
    { date: "2027-07-28", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/fotos/f11.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true },
    { date: "2027-07-31", time: "", title: "Evangelismo en Downtown", title_en: "Downtown Evangelism", cat: "comunidad", min: ["evangelismo"], place: "Downtown Fort Myers", place_en: "Downtown Fort Myers", img: "assets/img/evangelismo/caminata-12.jpg", desc: "Salimos a compartir a Jesús en el centro de la ciudad.", desc_en: "We go out to share Jesus downtown." },
    /* Agosto 2027 */
    { date: "2027-08-02", end: "2027-08-06", time: "", title: "Concilio General", title_en: "General Council", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/fotos/f07.jpg", desc: "Concilio nacional de las Asambleas de Dios. Las actividades de RDS continúan.", desc_en: "National council of the Assemblies of God. RDS activities continue.", tag: "Nacional", tag_en: "National" },
    { date: "2027-08-06", end: "2027-08-07", time: "", title: "Congreso de Damas", title_en: "Women’s Conference", cat: "damas", min: ["damas"], place: "Buckingham", place_en: "Buckingham", img: "assets/img/damas/acompanar.jpg", desc: "Dos días de adoración, Palabra y amistad.", desc_en: "Two days of worship, the Word and friendship." },
    { date: "2027-08-07", time: "", title: "Junta de Obreros", title_en: "Workers’ Meeting", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/nosotros/portada-03.jpg", desc: "Reunión seccional para ministros y obreros.", desc_en: "Sectional meeting for ministers and workers." },
    { date: "2027-08-25", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/fotos/f05.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true },
    { date: "2027-08-29", time: "", title: "Domingo ProTemplo", title_en: "ProTemplo Sunday", cat: "protemplo", min: ["servicio"], place: "RDS Fort Myers", img: "assets/img/servicio/cocina-04.jpg", desc: "Domingo especial de Servicio y ProTemplo. Lo que se recauda apoya los proyectos de la iglesia.", desc_en: "Special Service & ProTemplo Sunday. Proceeds support the church’s projects." },
    /* Septiembre 2027 */
    { date: "2027-09-12", time: "", title: "Domingo ProTemplo", title_en: "ProTemplo Sunday", cat: "protemplo", min: ["servicio"], place: "RDS Fort Myers", img: "assets/img/servicio/mesa-03.jpg", desc: "Domingo especial de Servicio y ProTemplo. Lo que se recauda apoya los proyectos de la iglesia.", desc_en: "Special Service & ProTemplo Sunday. Proceeds support the church’s projects." },
    { date: "2027-09-18", time: "", title: "Taller de Capacitación con el Pastor Chinea", title_en: "Training Workshop with Pastor Chinea", cat: "capacitacion", min: ["discipulado"], place: "RDS Fort Myers", img: "assets/img/discipulado/taller-02.jpg", desc: "Formación para líderes y servidores de RDS.", desc_en: "Training for RDS leaders and servants." },
    { date: "2027-09-25", time: "", title: "Evangelismo bajo carpa", title_en: "Tent Evangelism", cat: "comunidad", min: ["evangelismo"], place: "RDS Fort Myers", img: "assets/img/evangelismo/amor-09.jpg", desc: "Llevamos el mensaje de Jesús a nuestra comunidad.", desc_en: "We bring the message of Jesus to our community." },
    { date: "2027-09-29", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/adoracion/culto-04.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true },
    /* Octubre 2027 */
    { date: "2027-10-02", time: "", title: "Junta de Obreros", title_en: "Workers’ Meeting", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/nosotros/portada-03.jpg", desc: "Reunión seccional para ministros y obreros.", desc_en: "Sectional meeting for ministers and workers." },
    { date: "2027-10-08", time: "19:00", title: "Vigilia de Ministerios e Iglesia", title_en: "Ministries & Church Prayer Vigil", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/fotos/f19.jpg", desc: "Noche de oración con el Pastor Chinea.", desc_en: "A night of prayer with Pastor Chinea." },
    { date: "2027-10-09", time: "17:00", title: "Madres e Hijas", title_en: "Mothers & Daughters", cat: "damas", min: ["damas"], place: "RDS Fort Myers", img: "assets/img/damas/madres-04.jpg", desc: "Una tarde especial con la Hna. Yahaira.", desc_en: "A special evening with Sister Yahaira." },
    { date: "2027-10-16", time: "", title: "Segundo Taller de Maestras", title_en: "Second Teachers’ Workshop", cat: "ninos", min: ["ninos"], place: "RDS Fort Myers", img: "assets/img/ninos/ninos-01.jpg", desc: "Con la Pastora Martita, para maestras de la Iglesia de Niños.", desc_en: "With Pastor Martita, for Children’s Church teachers." },
    { date: "2027-10-23", time: "", title: "Fall Fest", title_en: "Fall Fest", cat: "seccion", place: "RDS Fort Myers", img: "assets/img/misiones/dia-2025-04.jpg", desc: "La Sección celebra el Fall Fest en RDS.", desc_en: "The Section celebrates Fall Fest at RDS." },
    { date: "2027-10-24", time: "", title: "Día del Pastor", title_en: "Pastor Appreciation Day", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/nosotros/portada-03.jpg", desc: "Un domingo para honrar a nuestros pastores.", desc_en: "A Sunday to honor our pastors." },
    { date: "2027-10-27", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/adoracion/culto-10.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true },
    { date: "2027-10-30", end: "2027-10-31", time: "", title: "Campaña con el Hno. Nehemías Santiago", title_en: "Revival with Brother Nehemías Santiago", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/fotos/f05.jpg", desc: "Dos días de Palabra y adoración.", desc_en: "Two days of the Word and worship." },
    { date: "2027-10-31", time: "", title: "Domingo ProTemplo", title_en: "ProTemplo Sunday", cat: "protemplo", min: ["servicio"], place: "RDS Fort Myers", img: "assets/img/servicio/cocina-03.jpg", desc: "Domingo especial de Servicio y ProTemplo. Lo que se recauda apoya los proyectos de la iglesia.", desc_en: "Special Service & ProTemplo Sunday. Proceeds support the church’s projects." },
    /* Noviembre 2027 */
    { date: "2027-11-17", time: "19:30", title: "Tiempo de Acción de Gracias", title_en: "A Time of Thanksgiving", cat: "iglesia", place: "RDS Fort Myers", img: "assets/img/fotos/f13.jpg", desc: "Damos gracias a Dios juntos.", desc_en: "We give thanks to God together.", instead: true },
    { date: "2027-11-20", time: "", title: "Turkey Drive", title_en: "Turkey Drive", cat: "comunidad", min: ["evangelismo"], place: "RDS Fort Myers", img: "assets/img/comunidad/turkey-01.jpg", desc: "Entrega de pavos a familias de la comunidad.", desc_en: "Turkey giveaway for families in our community.", tentative: true },
    { date: "2027-11-24", time: "", title: "No hay servicio · Acción de Gracias", title_en: "No service · Thanksgiving", cat: "iglesia", place: "", img: "assets/img/fotos/f13.jpg", closed: true },
    /* Diciembre 2027 */
    { date: "2027-12-04", time: "", title: "Celebración de Navidad de la Sección 3", title_en: "Section 3 Christmas Celebration", cat: "seccion", place: "Lugar por confirmar", place_en: "Location TBA", img: "assets/img/fotos/f09.jpg" },
    { date: "2027-12-11", time: "", title: "Taller de Capacitación con el Pastor Chinea", title_en: "Training Workshop with Pastor Chinea", cat: "capacitacion", min: ["discipulado"], place: "RDS Fort Myers", img: "assets/img/discipulado/taller-01.jpg", desc: "Formación para líderes y servidores de RDS.", desc_en: "Training for RDS leaders and servants." },
    { date: "2027-12-12", time: "", title: "Fiesta de Navidad de la Iglesia de Niños", title_en: "Children’s Church Christmas Party", cat: "ninos", min: ["ninos"], place: "RDS Fort Myers", img: "assets/img/ninos/navidad-02.jpg", desc: "Los niños celebran el nacimiento de Jesús.", desc_en: "The kids celebrate the birth of Jesus." },
    { date: "2027-12-13", end: "2027-12-17", time: "", title: "Toy Drive · Preparación", title_en: "Toy Drive · Preparation", cat: "comunidad", place: "RDS Fort Myers", img: "assets/img/comunidad/turkey-04.jpg", desc: "Preparamos los juguetes para la entrega.", desc_en: "Getting the toys ready for the giveaway.", tentative: true },
    { date: "2027-12-18", time: "", title: "Toy Drive · Entrega de juguetes", title_en: "Toy Drive · Toy Giveaway", cat: "comunidad", min: ["evangelismo"], place: "RDS Fort Myers", img: "assets/img/fotos/f20.jpg", desc: "Entrega de juguetes a las familias de la comunidad.", desc_en: "Giving toys to families in our community.", tentative: true },
    { date: "2027-12-29", time: "19:30", title: "Servicio Unido de Ministerios", title_en: "United Ministries Service", cat: "unido", place: "RDS Fort Myers", img: "assets/img/fotos/f17.jpg", desc: "Todos los ministerios adoramos juntos. Esta noche no hay lección de grupo.", desc_en: "All ministries worship together. No group lesson tonight.", instead: true }
  ],

  /* Video de Inicio (sección "Último mensaje"). Para cambiarlo cada semana:
     - id: el código del video de YouTube (lo que va después de watch?v= en el enlace)
     - preview: el segundo donde empieza el fragmento sin sonido que se ve en movimiento
       (por ejemplo 1500 = minuto 25:00). Se repiten unos 45 segundos desde ahí.
     Si el video está en la lista de abajo, toma de ahí el título y la duración. */
  homeVideo: { id: "GpTT6NRlFi4", preview: 1500 },

  /* Mensajes recientes (YouTube) — el primero aparece destacado.
     Las prédicas son en español: los títulos se muestran igual en las dos versiones. */
  messages: [
    { id: "GpTT6NRlFi4", title: "Dios Hace Cosa Nueva | Isaias 43:18-19", speaker: "Iglesia RDS", dur: "", tags: ["Servicios"] },
    { id: "jYeVD0Y9qgE", title: "El Verdadero Gozo Está en Cristo | Lucas 2:17-20", speaker: "Iglesia RDS", dur: "", tags: ["Servicios"] },
    { id: "301niCXH9Mo", title: "Un Gozo Que Nadie Te puede Quitar", speaker: "Pastor Fernando Costas", dur: "", tags: ["Servicios"] },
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

  /* Ministerios — 15 puertas (filas completas de 5 en computadora, de 3 en tableta).
     photo: foto del líder recortada para la puerta (assets/img/ministerios/door-*.jpg: personas ~85 % del marco).
     page: (opcional) página propia del ministerio. Sin page la puerta muestra "Próximamente"; con page se vuelve un enlace "Entrar".
     desc: una frase corta (máx. ~45 letras) para que las tarjetas queden parejas en el celular. */
  ministries: [
    { key: "discipulado", name: "Discipulado", name_en: "Discipleship", icon: "book", leaders: "Pastor Rev. Julio Chinea", leaders_en: "Pastor Rev. Julio Chinea", page: "discipulado.html", photo: "assets/img/ministerios/door-discipulado.jpg",
      desc: "Crecemos en Cristo con una fe firme y activa.", desc_en: "Growing in Christ with a firm, active faith." },
    { key: "ninos", name: "Iglesia de Niños", name_en: "Children's Church", icon: "kids", leaders: "Pastora Rev. Martha Chinea", leaders_en: "Pastor Rev. Martha Chinea", page: "ninos.html", photo: "assets/img/ministerios/door-ninos.jpg",
      desc: "Niños que conocen a Jesús con alegría.", desc_en: "Kids getting to know Jesus with joy." },
    { key: "jovenes", name: "Jóvenes", name_en: "Youth", icon: "youth", leaders: "Pastores Gilbert & Débora Torres", leaders_en: "Pastors Gilbert & Débora Torres", page: "jovenes.html", photo: "assets/img/ministerios/door-jovenes.jpg",
      desc: "Una generación apasionada por Jesús.", desc_en: "A generation passionate about Jesus." },
    { key: "jovenes-adultos", name: "Jóvenes Adultos", name_en: "Young Adults", icon: "users", leaders: "Jael & Johana Paterson", leaders_en: "Jael & Johana Paterson", page: "jovenes-adultos.html", photo: "assets/img/ministerios/door-jovenes-adultos.jpg",
      desc: "Creciendo juntos en fe y propósito.", desc_en: "Growing together in faith and purpose." },
    { key: "damas", name: "Damas", name_en: "Women", icon: "heart", leaders: "Yajaira Burgos", page: "damas.html", photo: "assets/img/ministerios/door-damas.jpg",
      desc: "Mujeres que se fortalecen en Cristo.", desc_en: "Women strengthened together in Christ." },
    { key: "caballeros", name: "Caballeros", name_en: "Men", icon: "shield", leaders: "Roberto Santana", page: "caballeros.html", photo: "assets/img/ministerios/door-caballeros.jpg",
      desc: "Hombres que lideran con integridad.", desc_en: "Men who lead with integrity." },
    { key: "matrimonios", name: "Matrimonios", name_en: "Marriages", icon: "rings", leaders: "Pastores Carlos & Ana Aparcedo", leaders_en: "Pastors Carlos & Ana Aparcedo", page: "matrimonios.html", photo: "assets/img/ministerios/door-matrimonios.jpg",
      desc: "Matrimonios firmes en la Palabra y el amor.", desc_en: "Marriages grounded in the Word and love." },
    { key: "adoracion", name: "Adoración y Músicos", name_en: "Worship & Musicians", icon: "heart", leaders: "Pastora Rev. Lucy Feliciano", leaders_en: "Pastor Rev. Lucy Feliciano", page: "adoracion.html", photo: "assets/img/ministerios/door-adoracion.jpg",
      desc: "Músicos y cantores que nos guían a Su presencia.", desc_en: "Musicians and singers leading us into His presence." },
    { key: "evangelismo", name: "Evangelismo", name_en: "Evangelism", icon: "megaphone", leaders: "Néstor & Karem Hernández", page: "evangelismo.html", photo: "assets/img/ministerios/door-evangelismo.jpg",
      desc: "Llevamos a Jesús a nuestra comunidad.", desc_en: "Taking Jesus to our community." },
    { key: "misiones", name: "Misiones", name_en: "Missions", icon: "globe", leaders: "Daniel & Ileana Martínez", page: "misiones.html", photo: "assets/img/ministerios/door-misiones.jpg",
      desc: "Llevamos el evangelio a las naciones.", desc_en: "Taking the gospel to the nations." },
    { key: "hospitalidad", name: "Hospitalidad", name_en: "Hospitality", icon: "home", leaders: "Pastores Fernando & María Costas", leaders_en: "Pastors Fernando & María Costas", page: "hospitalidad.html", photo: "assets/img/ministerios/door-hospitalidad.jpg",
      desc: "Que cada persona se sienta en casa.", desc_en: "Helping everyone feel at home." },
    { key: "ujieres", name: "Ujieres", name_en: "Ushers", icon: "hello", leaders: "Hnos. Ricardo & Esperanza Salas", leaders_en: "Ricardo & Esperanza Salas", page: "ujieres.html", photo: "assets/img/ministerios/door-ujieres.jpg?v=2",
      desc: "Orden, servicio y una cálida bienvenida.", desc_en: "Order, service and a warm welcome." },
    { key: "servicio", name: "Servicio & ProTemplo", name_en: "Service & ProTemplo", icon: "hands", leaders: "Joel & Liz Mary Concepción", page: "servicio.html", photo: "assets/img/ministerios/door-servicio.jpg?v=2",
      desc: "Preparamos la casa de Dios con excelencia.", desc_en: "Preparing God's house with excellence." },
    { key: "media", name: "Media & Creativo", name_en: "Media & Creative", icon: "camera", leaders: "Kaylee Concepción", page: "media.html", photo: "assets/img/ministerios/door-media.jpg",
      desc: "Creatividad y tecnología para el evangelio.", desc_en: "Creativity and technology for the gospel." },
    { key: "seguridad", name: "Seguridad", name_en: "Security", icon: "lock", leaders: "Alex Seda", page: "seguridad.html", photo: "assets/img/ministerios/door-seguridad.jpg",
      desc: "Un lugar seguro para cada familia.", desc_en: "A safe place for every family." }
  ],

  /* Nosotros · Video de bienvenida de los pastores (60-90 s).
     Pon aquí el código de YouTube (lo que va después de watch?v=) y la sección aparece sola. Vacío = oculta. */
  welcomeVideo: "",
  /* Inicio · Palabras de bienvenida de los pastores (dos o tres frases). Vacío = se ve el texto de Nosotros. */
  welcomeNote: "", welcomeNote_en: "",

  /* Nosotros · Historias de gracia. SOLO testimonios reales y con permiso de la persona.
     Mientras la lista esté vacía se ve la invitación a contar tu historia; con el primero salen las tarjetas. Formato:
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
    stack: ["grupo-01", "voces-04", "teclado-01", "foto-05", "foto-04"],
    /* 6 fotos (o videos) llenan la cuadrícula; con más, sigue completándose. slides: otras fotos que van cambiando en ese recuadro */
    moments: [
      { photo: "assets/img/jovenes/grupo-01.jpg", slides: ["grupo-01", "foto-03"], caption: "Una generación unida", caption_en: "One generation, together" },
      { photo: "assets/img/jovenes/palabra-01.jpg", caption: "Sirviendo", caption_en: "Serving" },
      { photo: "assets/img/jovenes/teclado-01.jpg", caption: "Talento para Dios", caption_en: "Talent for God" },
      { photo: "assets/img/jovenes/voces-01.jpg", slides: ["voces-01", "voces-02", "voces-03"], caption: "Adoración", caption_en: "Worship" },
      { photo: "assets/img/jovenes/foto-01.jpg", caption: "Amistad", caption_en: "Friendship" },
      { photo: "assets/img/jovenes/foto-05.jpg", caption: "Encuentro con Dios", caption_en: "Meeting God" }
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

  /* MISIONES (misiones.html)
     - form: formulario público de Breeze «RDS_Ministerio Misiones» (botones "Quiero colaborar", "Avísame"…).
     - next: PRÓXIMO PROYECTO que se anuncia arriba de los proyectos. Vacío (title: "") = "Aquí anunciaremos el próximo proyecto".
         Ejemplo: { title: "Campaña de ropa para Cuba", title_en: "Clothing drive for Cuba", date: "Enero 2027", date_en: "January 2027",
                    text: "Qué se necesita, fechas y lugares de entrega.", text_en: "…", photo: "assets/img/misiones/foto.jpg" }
     - hero: fotos del fondo de la portada (carpeta assets/img/misiones), cambian solas.
     - projects: proyectos realizados (el más nuevo primero). stat = número grande (opcional); album = true si tiene álbum en Momentos;
       slides = fotos que van cambiando en la tarjeta (la primera debe ser la misma de "photo").
     - partners: organizaciones aliadas.
     - albums: fotos y videos de cada proyecto (carpeta assets/img/misiones), igual que en Evangelismo.
     - testimonies: historias reales del campo misionero (con permiso de la persona). */
  missions: {
    form: "https://rosadesaronassemblyofgod.breezechms.com/form/16bac6",
    hero: ["dia-2026-01", "honduras-06", "camaguey-01", "mochilas-01", "dia-2026-04", "honduras-02"],   // fondo de la portada (cambian solas)
    next: { title: "", title_en: "", date: "", date_en: "", text: "", text_en: "", photo: "" },
    projects: [
      { title: "Viaje misionero a Honduras", title_en: "Mission trip to Honduras", place: "Honduras", date: "Noviembre 2026", date_en: "November 2026",
        photo: "assets/img/misiones/honduras-01.jpg", slides: ["honduras-01", "honduras-02", "honduras-06", "honduras-03", "honduras-07"], stat: "13", statLabel: "jóvenes bautizados", statLabel_en: "young adults baptized", album: true,
        items: ["Misión de corto plazo del equipo de Misiones RDS", "Biblias, útiles, conferencias y talleres en la universidad", "Biblias para misioneros en las montañas", "Equipos e instrumentos musicales"],
        items_en: ["Short-term trip by the RDS Missions team", "Bibles, supplies, conferences and workshops at the university", "Bibles for missionaries in the mountains", "Sound equipment and musical instruments"] },
      { title: "Unidos en la necesidad y en la fe", title_en: "United in need and in faith", place: "Camagüey, Cuba", date: "Cada domingo", date_en: "Every Sunday",
        photo: "assets/img/misiones/camaguey-02.jpg", slides: ["camaguey-02", "camaguey-03", "camaguey-07", "camaguey-10", "camaguey-05"], stat: "250+", statLabel: "familias alimentadas cada domingo", statLabel_en: "families fed every Sunday", album: true,
        items: ["Preparamos alimentos cada domingo para más de 250 familias"],
        items_en: ["We prepare meals every Sunday for more than 250 families"] },
      { title: "Proyecto Colón", title_en: "Colón Project", place: "Colón, Matanzas, Cuba", date: "2026", date_en: "2026",
        photo: "assets/img/misiones/matanzas-02.jpg", slides: ["matanzas-02", "matanzas-01", "matanzas-06", "matanzas-09", "matanzas-12"], album: true,
        items: ["Pozo de agua para la comunidad, que no tenía agua potable", "Alimentos para pastores y misioneros", "Ropa, zapatos y artículos personales", "Patineta eléctrica para el trabajo misionero"],
        items_en: ["A water well for a community without drinking water", "Food for pastors and missionaries", "Clothing, shoes and personal items", "An electric scooter for mission work"] },
      { title: "Ayuda tras el huracán Melissa", title_en: "Relief after Hurricane Melissa", place: "Santiago de Cuba", date: "2026", date_en: "2026",
        photo: "assets/img/misiones/santiago-01.jpg", slides: ["santiago-01", "santiago-02", "santiago-03"], stat: "50", statLabel: "familias pastorales", statLabel_en: "pastors' families",
        items: ["Ayuda a 50 familias pastorales de la zona oriental", "1,000 libras de útiles, alimentos, medicinas y ropa"],
        items_en: ["Help for 50 pastors' families in eastern Cuba", "1,000 pounds of supplies, food, medicine and clothing"] },
      { title: "Mochilas y útiles escolares", title_en: "Backpacks and school supplies", place: "Cuba", date: "Inicio del curso escolar", date_en: "Back to school",
        photo: "assets/img/misiones/mochilas-01.jpg", slides: ["mochilas-01", "mochilas-04", "mochilas-05", "mochilas-06", "mochilas-08"], album: true, stat: "250", statLabel: "familias alcanzadas", statLabel_en: "families reached",
        items: ["Mochilas y útiles escolares para niños"],
        items_en: ["Backpacks and school supplies for children"] },
      { title: "Nevera comercial para Teen Challenge", title_en: "Commercial refrigerator for Teen Challenge", place: "Nicaragua", date: "2026", date_en: "2026",
        photo: "assets/img/misiones/nicaragua-01.jpg", slides: ["nicaragua-01", "nicaragua-02", "nicaragua-04"], album: true,
        items: ["Compramos una nevera comercial para la institución de Teen Challenge"],
        items_en: ["We bought a commercial refrigerator for the Teen Challenge center"] }
    ],
    partners: [
      { name: "Distrito Multicultural de la Florida", place: "Ministerio de Misiones (FMD)", place_en: "Missions Ministry (FMD)", icon: "globe", url: "https://fmdag.org/es/missions/",
        text: "Junto a su Ministerio de Misiones sostenemos a 21 misioneros en Asia, el Medio Oriente y Centroamérica.",
        text_en: "Together with its Missions Ministry we support 21 missionaries in Asia, the Middle East and Central America." },
      { name: "Hogar El Buen Samaritano", place: "República Dominicana", place_en: "Dominican Republic", icon: "kids",
        text: "Apoyamos económicamente este hogar para niños sin amparo familiar.",
        text_en: "We give financial support to this home for children without family care." },
      { name: "Teen Challenge", place: "Nicaragua", place_en: "Nicaragua", icon: "hands",
        text: "Una institución que ayuda a personas a salir de las adicciones. Les donamos una nevera comercial.",
        text_en: "A center that helps people overcome addiction. We donated a commercial refrigerator." },
      { name: "World Vision", place: "En todo el mundo", place_en: "Worldwide", icon: "heart", url: "https://www.worldvision.org/",
        text: "Organización cristiana que sirve a niños, familias y comunidades en todo el mundo.",
        text_en: "A Christian organization serving children, families and communities around the world." }
    ],
    albums: [
      { title: "Viaje misionero a Honduras", title_en: "Mission trip to Honduras", date: "Noviembre 2026", date_en: "November 2026",
        photos: ["honduras-01", "honduras-02", "honduras-03", "honduras-04", "honduras-05", "honduras-06", "honduras-07", "honduras-08", "honduras-09", "honduras-10"] },
      { title: "Unidos en la necesidad y en la fe · Camagüey", title_en: "United in need and in faith · Camagüey", date: "Noviembre y diciembre 2026", date_en: "November and December 2026",
        photos: ["camaguey-01", "camaguey-02", "camaguey-03", "camaguey-04", "camaguey-05", "camaguey-06", "camaguey-07", "camaguey-08", "camaguey-09", "camaguey-10", "camaguey-11", "camaguey-12"] },
      { title: "Proyecto Colón · Matanzas", title_en: "Colón Project · Matanzas", date: "2026", date_en: "2026",
        photos: ["matanzas-01", "matanzas-02", "matanzas-03", "matanzas-04", "matanzas-05", "matanzas-06", "matanzas-07", "matanzas-08", "matanzas-09", "matanzas-10", "matanzas-11", "matanzas-12"] },
      { title: "Mochilas y útiles escolares · Cuba", title_en: "Backpacks and school supplies · Cuba", date: "Inicio del curso escolar", date_en: "Back to school",
        photos: ["mochilas-01", "mochilas-02", "mochilas-03", "mochilas-04", "mochilas-05", "mochilas-06", "mochilas-07", "mochilas-08", "mochilas-09", "mochilas-10"] },
      { title: "Nevera para Teen Challenge · Nicaragua", title_en: "Refrigerator for Teen Challenge · Nicaragua", date: "2026", date_en: "2026",
        photos: ["nicaragua-01", "nicaragua-02", "nicaragua-03", "nicaragua-04"] },
      { title: "Día Internacional de Misiones", title_en: "International Missions Day", date: "24 de mayo de 2026", date_en: "May 24, 2026",
        photos: ["dia-2026-01", "dia-2026-02", "dia-2026-03", "dia-2026-04", "dia-2026-05", "dia-2026-06", "dia-2026-07", "dia-2026-08"] },
      { title: "Día Internacional de Misiones", title_en: "International Missions Day", date: "2025", date_en: "2025",
        photos: ["dia-2025-01", "dia-2025-02", "dia-2025-03", "dia-2025-04", "dia-2025-05", "dia-2025-06", "dia-2025-07"] }
    ],
    testimonies: []
  },

  /* Ujieres (ujieres.html) — fotos en assets/img/ujieres/
     form: formulario público de Breeze «RDS_Ministerio Ujieres» (unirse al equipo).
     hero: fotos verticales que cambian dentro de la puerta de la portada (puerta-01…). */
  /* Damas (damas.html)
     petals: fotos de los 4 pétalos de la portada. albums: el más nuevo primero ("foto@50% 40%" elige qué parte se ve en el recuadro).
     testimonies: solo reales y con permiso; mismo formato que en los demás ministerios. */
  women: {
    form: "https://rosadesaronassemblyofgod.breezechms.com/form/656ad8",   // público: «RDS_Ministerio Damas» (el mismo del código QR)
    petals: {
      wmIdentidad: ["petalo-01", "petalo-02", "petalo-03"],
      wmCaracter: ["petalo-05", "petalo-06", "petalo-04"],
      wmLlamado: ["petalo-09", "petalo-07", "petalo-08"],
      wmComunidad: ["petalo-10", "petalo-12", "petalo-11"]
    },
    albums: [
      { title: "Feliz Día de las Madres", title_en: "Happy Mother's Day", date: "Servicio especial · 11 de mayo de 2025", date_en: "Special service · May 11, 2025",
        photos: ["servicio-01@50% 75%", "servicio-02@20% 50%", "servicio-05@25% 50%", "servicio-04@50% 80%", "servicio-03@80% 70%", "servicio-06@40% 50%"],
        videos: [] },
      { title: "Un día para celebrarlas", title_en: "A day to celebrate them", date: "Celebración de las madres en el parque · 10 de mayo de 2025", date_en: "Mothers' celebration at the park · May 10, 2025",
        photos: ["madres-01@50% 40%", "madres-02@22% 40%", "madres-03@82% 40%", "madres-04@50% 40%", "madres-05@85% 40%", "madres-06@85% 40%", "madres-07@50% 40%", "madres-08@55% 40%",
                 "madres-09@35% 40%", "madres-10@50% 50%", "madres-11@50% 30%", "madres-12@55% 60%", "madres-13@50% 40%"],
        videos: [] }
    ],
    testimonies: []
  },

  /* Caballeros (caballeros.html): igual que Damas. hero: fotos de la portada (assets/img/caballeros/). */
  men: {
    form: "https://rosadesaronassemblyofgod.breezechms.com/form/656ad884",   // formulario público de Caballeros (el mismo del código QR)
    hero: ["retiro-14", "retiro-11", "retiro-07", "retiro-04"],
    albums: [
      { title: "Alrededor del fuego", title_en: "Around the fire", date: "Retiro de Caballeros", date_en: "Men's retreat",
        photos: ["retiro-01", "retiro-02@40% 40%", "retiro-03@80% 40%", "retiro-04@50% 40%", "retiro-05", "retiro-06@60% 30%", "retiro-07", "retiro-08@62% 40%", "retiro-09@75% 40%", "retiro-10@30% 40%",
                 "retiro-11@14% 40%", "retiro-12@60% 50%", "retiro-13"],
        videos: [] },
      { title: "Día del Padre", title_en: "Father's Day", date: "Celebración de los padres · 14 de junio de 2025", date_en: "Fathers' celebration · June 14, 2025",
        photos: ["padres-01@50% 40%", "padres-02@42% 40%", "padres-03@50% 60%", "padres-04@50% 30%", "padres-05@60% 50%", "padres-06", "padres-07@50% 50%", "padres-08@30% 50%", "padres-09@55% 60%"],
        videos: [] }
    ],
    testimonies: []
  },

  /* Adoración (adoracion.html). form: cuando exista el formulario en Breeze, pegar aquí el enlace;
     mientras esté vacío, los botones abren Contacto → Conectarme. hero: fotos de la portada. */
  worship: {
    form: "https://rosadesaronassemblyofgod.breezechms.com/form/16bac65321",
    hero: ["equipo-03", "equipo-01", "culto-04", "culto-07"],
    albums: [
      { title: "Domingos en casa", title_en: "Sundays at home", date: "Nuestros servicios", date_en: "Our services",
        photos: ["culto-01@50% 60%", "culto-02", "culto-03@60% 50%", "culto-04@50% 50%", "culto-05", "culto-06@42% 50%", "culto-07@30% 40%", "culto-08", "culto-09@60% 50%", "culto-10@42% 50%", "culto-11", "culto-12", "culto-13"],
        videos: [] },
      { title: "Noche de Talentos", title_en: "Talent Night", date: "30 de julio y 29 de octubre de 2025", date_en: "July 30 and October 29, 2025",
        photos: ["noche-01@50% 40%", "noche-02@60% 50%", "noche-03@38% 50%", "noche-04@50% 40%", "noche-05@30% 50%", "noche-06@60% 50%", "noche-07@50% 60%", "noche-08@62% 60%", "noche-09@30% 60%", "noche-10@55% 60%", "noche-11@50% 60%", "noche-12@30% 50%", "noche-13@28% 50%"],
        videos: [] }
    ],
    testimonies: []
  },

  /* Media & Creativo (media.html). form: enlace del formulario de Breeze cuando exista.
     Mientras esté vacío, los botones llevan a "Conectarme" en contacto.html. El video es el primero de "messages". */
  media: { form: "https://rosadesaronassemblyofgod.breezechms.com/form/16bac6532185" },

  /* Seguridad (seguridad.html). form: enlace del formulario de Breeze cuando exista.
     Mientras esté vacío, los botones llevan a "Conectarme" en contacto.html. */
  security: { form: "https://rosadesaronassemblyofgod.breezechms.com/form/16bac653218528" },

  /* Servicio & ProTemplo (servicio.html). form: voluntarios en Breeze (público).
     sale: próxima venta. Mientras sea null no aparece nada. Ejemplo:
     { title: "Venta de pasteles", title_en: "Pasteles sale", date: "Domingo 10 de enero", date_en: "Sunday, January 10", goal: "Para Misiones", goal_en: "For Missions" } */
  service: {
    form: "https://rosadesaronassemblyofgod.breezechms.com/form/16bac653",
    sale: null,
    albums: [
      { title: "Cena en familia", title_en: "Family dinner", date: "16 de diciembre de 2026", date_en: "December 16, 2026",
        photos: ["cocina-02", "carrito@50% 60%", "cocina-03", "mesa-01", "mesa-02", "cena-01"],
        videos: [] }
    ],
    testimonies: []
  },

  /* GRUPOS DE EXTENSIÓN (grupos.html). Se reúnen en casas de familias y el lugar cambia cada semana:
     aquí va SOLO el nombre de la zona, nunca direcciones ni nombres de las familias.
     - meet: día y hora general. Una zona con otro horario lleva su propio "meet".
     - soon: true → la zona se anuncia como "Próximamente". Para añadir una zona, copia una línea. */
  groups: {
    meet: "Martes · 7:30 pm", meet_en: "Tuesdays · 7:30 PM",
    zones: [
      { name: "Babcock Ranch", meet: "Martes · 7:00 pm", meet_en: "Tuesdays · 7:00 PM" },
      { name: "Portico", soon: true }
    ]
  },

  /* Hospitalidad (hospitalidad.html). form: registro de visitas en Breeze (público). */
  hospitality: {
    form: "https://rosadesaronassemblyofgod.breezechms.com/form/ce077a",
    hero: ["mesa-01", "puerta-01", "abrazo-02", "familia-01"],
    albums: [
      { title: "Bienvenidos a casa", title_en: "Welcome home", date: "Domingos en Rosa de Sarón", date_en: "Sundays at Rosa de Sarón",
        photos: ["familia-02", "puerta-06@60% 40%", "abrazo-04", "familia-03", "abrazo-03@55% 40%", "puerta-05@55% 60%"],
        videos: [] }
    ],
    testimonies: []
  },

  ushers: {
    form: "https://rosadesaronassemblyofgod.breezechms.com/form/c58661",
    hero: ["puerta-01", "puerta-02", "puerta-03", "puerta-04", "puerta-06"],
    albums: [
      { title: "Bienvenidos a casa", title_en: "Welcome home", date: "Orden, bienvenida y servicio en el santuario", date_en: "Order, welcome and service in the sanctuary",
        photos: ["uj-01", "uj-02", "uj-03", "uj-18", "uj-06", "uj-04", "uj-12", "uj-15", "uj-13", "uj-05", "uj-17"],
        videos: [] }
    ]
  },

  /* Liderazgo */
  seniorPastors: { name: "Dr. Rev. Jimiro & Lucy Feliciano", role: "Pastores Principales", role_en: "Senior Pastors" },
  staff: [
    { name: "Pastores José & Evelyn Zárate", name_en: "Pastors José & Evelyn Zárate", role: "Pastor Ejecutivo", role_en: "Executive Pastor", photo: "assets/img/equipo/equipo-10.jpg" },
    { name: "Rev. Julio & Martha Chinea", role: "Pastor de Operaciones", role_en: "Operations Pastor", photo: "assets/img/equipo/equipo-12.jpg" },
    { name: "Dr. Edwin & Lady Alberto", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/alberto.jpg" },
    { name: "Rev. Fernando & María Costas", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/equipo-11.jpg" },
    { name: "Rev. Martha Lovato", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/lovato.jpg" },
    { name: "Yuleimy García", role: "Tesorera", role_en: "Treasurer", photo: "assets/img/equipo/equipo-13.jpg" },
    { name: "Grisel Paz", role: "Secretaria RDS", role_en: "RDS Secretary", photo: "assets/img/equipo/equipo-15.jpg" }
  ]
};
