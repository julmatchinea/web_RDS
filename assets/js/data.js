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
    emailHref: "mailto:rds@rosadesaron.com",
    address: "13235 Palm Beach Blvd",
    city: "Fort Myers, FL 33905",
    mapsQuery: "13235 Palm Beach Blvd, Fort Myers, FL 33905",
    theme2026: { title: "Dios tu Sanador", title_en: "God Your Healer", verse: "Yo soy Jehová tu sanador.", verse_en: "I am the LORD who heals you.", ref: "Éxodo 15:26", ref_en: "Exodus 15:26" }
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
  currentSeries: { title: "Dios tu Sanador", title_en: "God Your Healer", note: "Tema 2026", note_en: "2026 theme" },

  /* Declaración de fe (pie de página) — BORRADOR: revisar con el Pastor */
  /* Devocionales de RDS para la página "Biblia en un año".
     Se suben de 7 en 7 (cada domingo en la tarde). Cada uno aparece SOLO cuando llega su fecha.
     Clave = fecha "AAAA-MM-DD". Separa los párrafos con una línea en blanco (\n\n).
     Los campos _en (inglés) son opcionales: si faltan, la página en inglés muestra el español.
     Ejemplo:
     "2027-01-04": {
       title: "Un nuevo comienzo", title_en: "A new beginning",
       verse: "He aquí, yo hago nuevas todas las cosas.", verse_en: "Behold, I am making all things new.",
       ref: "Apocalipsis 21:5", ref_en: "Revelation 21:5",
       author: "Pastor Jimiro Feliciano",
       text: "Primer párrafo...\n\nSegundo párrafo...", text_en: "First paragraph...\n\nSecond paragraph..."
     }, */
  devotionals: {},

  faith: "Creemos en un solo Dios verdadero, revelado como Padre, Hijo y Espíritu Santo; en la Biblia como la Palabra inspirada de Dios; en la salvación por gracia, por medio de la fe en Jesucristo, quien murió y resucitó; en el bautismo en el Espíritu Santo, en la sanidad divina y en el regreso de nuestro Señor. Como iglesia de las Asambleas de Dios, afirmamos sus 16 Verdades Fundamentales.",
  faith_en: "We believe in one true God, revealed as Father, Son and Holy Spirit; in the Bible as the inspired Word of God; in salvation by grace through faith in Jesus Christ, who died and rose again; in the baptism in the Holy Spirit, divine healing and the return of our Lord. As an Assemblies of God church, we affirm its 16 Fundamental Truths.",

  links: {
    youtube: "https://www.youtube.com/@IglesiaRDS_AD/streams",
    youtubeChannelId: "UCaggG_1K_uLRgpx5SzU4JSQ",
    facebook: "https://www.facebook.com/IglesiaRDSAG",
    instagram: "https://www.instagram.com/iglesiardsag/",
    give: "https://give.tithe.ly/?formId=130296b4-1351-43e9-a965-7df7ff4e892a",
    appIOS: "https://apps.apple.com/us/app/church-app-tithe-ly/id565301194",
    appAndroid: "https://play.google.com/store/apps/details?id=com.churchlinkapp",
    mca: "https://www.millenniumchristian.academy"
  },

  /* day: 0 = domingo … 6 = sábado · hora en formato 24h · dur en minutos */
  services: [
    { day: 0, time: "10:30", dur: 150, name: "Servicio de Ministración", name_en: "Sunday Worship Service", short: "Servicio dominical", short_en: "Sunday service",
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

  /* Mensajes recientes (YouTube) — el primero aparece destacado.
     Las prédicas son en español: los títulos se muestran igual en las dos versiones. */
  messages: [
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
    { key: "ninos", name: "Iglesia de Niños", name_en: "Children's Church", icon: "kids", leaders: "Rev. Martha Chinea",
      desc: "Un lugar seguro y divertido donde los niños conocen a Jesús con enseñanza a su nivel cada domingo.", desc_en: "A safe and fun place where kids get to know Jesus, with teaching at their level every Sunday." },
    { key: "jovenes", name: "Jóvenes", name_en: "Youth", icon: "youth", leaders: "Pastores Gilbert & Débora Torres", leaders_en: "Pastors Gilbert & Débora Torres", photo: "assets/img/equipo/equipo-03.jpg",
      desc: "Una generación apasionada por Dios: adoración, Palabra y amistad que transforma.", desc_en: "A generation passionate about God: worship, the Word and friendships that transform." },
    { key: "jovenes-adultos", name: "Jóvenes Adultos", name_en: "Young Adults", icon: "users", leaders: "Jhoel & Joanna Patterson", photo: "assets/img/equipo/equipo-04.jpg",
      desc: "Comunidad para jóvenes adultos que buscan crecer en su fe, su propósito y sus relaciones.", desc_en: "A community for young adults who want to grow in their faith, purpose and relationships." },
    { key: "damas", name: "Damas", name_en: "Women", icon: "heart", leaders: "Yajaira Burgos", photo: "assets/img/equipo/equipo-02.jpg",
      desc: "Mujeres que crecen juntas en fe, oración y propósito, apoyándose en cada etapa de la vida.", desc_en: "Women growing together in faith, prayer and purpose, supporting each other in every season of life." },
    { key: "caballeros", name: "Caballeros", name_en: "Men", icon: "shield", leaders: "Roberto Santana", photo: "assets/img/equipo/equipo-01.jpg",
      desc: "Hombres firmes en la Palabra, líderes en su hogar y siervos en su comunidad.", desc_en: "Men grounded in the Word, leaders at home and servants in their community." },
    { key: "matrimonios", name: "Matrimonios", name_en: "Marriages", icon: "rings", leaders: "Pastores Carlos & Ana Aparcedo", leaders_en: "Pastors Carlos & Ana Aparcedo",
      desc: "Fortalecemos los matrimonios con principios bíblicos, consejería y comunión entre parejas.", desc_en: "We strengthen marriages with biblical principles, counseling and fellowship between couples." },
    { key: "evangelismo", name: "Evangelismo", name_en: "Evangelism", icon: "megaphone", leaders: "Néstor & Karen Hernández", photo: "assets/img/equipo/equipo-06.jpg",
      desc: "Salimos a las calles y a nuestra comunidad para compartir las buenas nuevas de Jesucristo.", desc_en: "We go out to the streets and our community to share the good news of Jesus Christ." },
    { key: "misiones", name: "Misiones", name_en: "Missions", icon: "globe", leaders: "Daniel & Ileana Martínez",
      desc: "Llevamos el evangelio a las naciones y apoyamos la obra misionera con oración y recursos.", desc_en: "We take the gospel to the nations and support missionary work with prayer and resources." },
    { key: "servicio", name: "Servicio & ProTemplo", name_en: "Service & ProTemplo", icon: "hands", leaders: "Joel & Lismary Concepción", photo: "assets/img/equipo/equipo-07.jpg",
      desc: "Servidores que preparan la casa de Dios y reciben a cada persona con excelencia.", desc_en: "Servants who prepare God's house and welcome every person with excellence." },
    { key: "media", name: "Media & Creativo", name_en: "Media & Creative", icon: "camera", leaders: "Kaylee Concepción",
      desc: "Transmisiones, diseño, fotografía y redes para llevar el mensaje más lejos.", desc_en: "Livestreams, design, photography and social media to take the message further." },
    { key: "seguridad", name: "Seguridad", name_en: "Security", icon: "lock", leaders: "Alex Seda", photo: "assets/img/equipo/equipo-05.jpg",
      desc: "Cuidamos a cada familia para que todos puedan adorar en un ambiente seguro.", desc_en: "We look after every family so everyone can worship in a safe environment." }
  ],

  /* Liderazgo */
  seniorPastors: { name: "Dr. Rev. Jimiro & Lucy Feliciano", role: "Pastores Principales", role_en: "Senior Pastors" },
  staff: [
    { name: "Pastores José & Evelyn Zárate", name_en: "Pastors José & Evelyn Zárate", role: "Pastor Ejecutivo", role_en: "Executive Pastor", photo: "assets/img/equipo/equipo-10.jpg" },
    { name: "Rev. Julio & Martha Chinea", role: "Pastor de Operaciones", role_en: "Operations Pastor", photo: "assets/img/equipo/equipo-12.jpg" },
    { name: "Dr. Edwin & Lady Alberto", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/equipo-09.jpg" },
    { name: "Rev. Fernando & María Costas", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/equipo-11.jpg" },
    { name: "Rev. Martha Lovato", role: "Staff Pastoral", role_en: "Pastoral Staff", photo: "assets/img/equipo/equipo-08.jpg" },
    { name: "Yuleimy García", role: "Tesorera", role_en: "Treasurer", photo: "assets/img/equipo/equipo-13.jpg" },
    { name: "Grisel Paz", role: "Secretaria RDS", role_en: "RDS Secretary" }
  ]
};
