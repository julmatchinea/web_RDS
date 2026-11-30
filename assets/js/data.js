/* =========================================================
   CONTENIDO DEL SITIO — edita aquí y se actualiza en todas las páginas.
   ========================================================= */
window.RDS = {
  church: {
    name: "Iglesia Rosa de Sarón",
    short: "RDS",
    tagline: "Una Iglesia, Una Familia y Una Misión",
    affiliation: "Asambleas de Dios",
    phone: "(239) 694-8777",
    phoneHref: "tel:+12396948777",
    email: "rds@rosadesaron.com",
    emailHref: "mailto:rds@rosadesaron.com",
    address: "13235 Palm Beach Blvd",
    city: "Fort Myers, FL 33905",
    mapsQuery: "13235 Palm Beach Blvd, Fort Myers, FL 33905",
    theme2026: { title: "Dios tu Sanador", verse: "Yo soy Jehová tu sanador.", ref: "Éxodo 15:26" }
  },

  /* Tema del mes (aparece en Inicio y Eventos). month: 0 = enero … 11 = diciembre */
  monthTheme: {
    year: 2026, month: 11,
    title: "Gozo",
    verse: "Alégrense siempre en el Señor; otra vez digo: ¡Alégrense!",
    ref: "Filipenses 4:4",
    flyer: "assets/img/eventos-diciembre-2026.jpg"
  },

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
    { day: 0, time: "10:30", dur: 150, name: "Servicio de Ministración", short: "Servicio dominical", desc: "Adoración, Palabra y ministración del Espíritu Santo. Iglesia de niños disponible.", live: true },
    { day: 3, time: "19:30", dur: 90, name: "Estudio Bíblico & Discipulado", short: "Estudio bíblico", desc: "Crecemos juntos en la Palabra cada miércoles en la noche.", live: true },
    { day: 6, time: "06:00", dur: 90, name: "Ayuno & Oración", short: "Ayuno y oración", desc: "Comenzamos el fin de semana buscando el rostro de Dios.", live: false }
  ],

  /* Eventos especiales: agrega aquí. date: "AAAA-MM-DD" · time: "HH:MM" (déjalo "" si la hora no está confirmada) */
  events: [
    { date: "2026-12-05", time: "", title: "Banquete Navideño", tag: "Evento seccional", place: "Por confirmar", img: "assets/img/fotos/f13.jpg", desc: "Banquete navideño del evento seccional." },
    { date: "2026-12-12", time: "", title: "Taller de Capacitación con Pastor Chinea", tag: "Capacitación", place: "RDS Fort Myers", img: "assets/img/fotos/f12.jpg", desc: "Taller de capacitación con el Pastor Chinea." },
    { date: "2026-12-13", time: "", title: "RDS Actividad Navideña", tag: "Children's Church", place: "RDS Fort Myers", img: "assets/img/fotos/f09.jpg", desc: "Actividad navideña de la Iglesia de Niños." },
    { date: "2026-12-16", time: "", title: "RDS Nuestro Convivio Navideño", tag: "Toda la familia", place: "RDS Fort Myers", img: "assets/img/fotos/f17.jpg", desc: "Convivio navideño de la familia RDS." },
    { date: "2026-12-18", time: "", title: "CAS Toy Drive · Preparaciones", tag: "Alcance comunitario", place: "RDS Fort Myers", img: "assets/img/fotos/f20.jpg", desc: "Preparación de los juguetes para la entrega." },
    { date: "2026-12-19", time: "", title: "CAS Toy Drive · Entrega de juguetes", tag: "Alcance comunitario", place: "RDS Fort Myers", img: "assets/img/fotos/f11.jpg", desc: "Entrega de juguetes a las familias de la comunidad." }
  ],

  /* Mensajes recientes (YouTube) — el primero aparece destacado */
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
     photo: foto del líder (opcional). Fotos del equipo en assets/img/equipo/ */
  ministries: [
    { key: "ninos", name: "Iglesia de Niños", icon: "kids", leaders: "Rev. Martha Chinea", desc: "Un lugar seguro y divertido donde los niños conocen a Jesús con enseñanza a su nivel cada domingo." },
    { key: "jovenes", name: "Jóvenes", icon: "youth", leaders: "Pastores Gilbert & Débora Torres", photo: "assets/img/equipo/equipo-03.jpg", desc: "Una generación apasionada por Dios: adoración, Palabra y amistad que transforma." },
    { key: "jovenes-adultos", name: "Jóvenes Adultos", icon: "users", leaders: "Jhoel & Joanna Patterson", photo: "assets/img/equipo/equipo-04.jpg", desc: "Comunidad para jóvenes adultos que buscan crecer en su fe, su propósito y sus relaciones." },
    { key: "damas", name: "Damas", icon: "heart", leaders: "Yajaira Burgos", photo: "assets/img/equipo/equipo-02.jpg", desc: "Mujeres que crecen juntas en fe, oración y propósito, apoyándose en cada etapa de la vida." },
    { key: "caballeros", name: "Caballeros", icon: "shield", leaders: "Roberto Santana", photo: "assets/img/equipo/equipo-01.jpg", desc: "Hombres firmes en la Palabra, líderes en su hogar y siervos en su comunidad." },
    { key: "matrimonios", name: "Matrimonios", icon: "rings", leaders: "Pastores Carlos & Ana Aparcedo", desc: "Fortalecemos los matrimonios con principios bíblicos, consejería y comunión entre parejas." },
    { key: "evangelismo", name: "Evangelismo", icon: "megaphone", leaders: "Néstor & Karen Hernández", photo: "assets/img/equipo/equipo-06.jpg", desc: "Salimos a las calles y a nuestra comunidad para compartir las buenas nuevas de Jesucristo." },
    { key: "misiones", name: "Misiones", icon: "globe", leaders: "Daniel & Ileana Martínez", desc: "Llevamos el evangelio a las naciones y apoyamos la obra misionera con oración y recursos." },
    { key: "servicio", name: "Servicio & ProTemplo", icon: "hands", leaders: "Joel & Lismary Concepción", photo: "assets/img/equipo/equipo-07.jpg", desc: "Servidores que preparan la casa de Dios y reciben a cada persona con excelencia." },
    { key: "media", name: "Media & Creativo", icon: "camera", leaders: "Kaylee Concepción", desc: "Transmisiones, diseño, fotografía y redes para llevar el mensaje más lejos." },
    { key: "seguridad", name: "Seguridad", icon: "lock", leaders: "Alex Seda", photo: "assets/img/equipo/equipo-05.jpg", desc: "Cuidamos a cada familia para que todos puedan adorar en un ambiente seguro." }
  ],

  /* Liderazgo */
  seniorPastors: { name: "Dr. Rev. Jimiro & Lucy Feliciano", role: "Pastores Principales" },
  staff: [
    { name: "Pastores José & Evelyn Zárate", role: "Pastor Ejecutivo", photo: "assets/img/equipo/equipo-10.jpg" },
    { name: "Rev. Julio & Martha Chinea", role: "Pastor de Operaciones", photo: "assets/img/equipo/equipo-12.jpg" },
    { name: "Dr. Edwin & Lady Alberto", role: "Staff Pastoral", photo: "assets/img/equipo/equipo-09.jpg" },
    { name: "Rev. Fernando & María Costas", role: "Staff Pastoral", photo: "assets/img/equipo/equipo-11.jpg" },
    { name: "Rev. Martha Lovato", role: "Staff Pastoral", photo: "assets/img/equipo/equipo-08.jpg" },
    { name: "Yuleimy García", role: "Tesorera", photo: "assets/img/equipo/equipo-13.jpg" },
    { name: "Grisel Paz", role: "Secretaria RDS" }
  ]
};
