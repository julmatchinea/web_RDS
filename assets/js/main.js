/* =========================================================
   RDS — comportamiento del sitio
   ========================================================= */
(function () {
  const D = window.RDS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const TZ = "America/New_York";
  /* ---------- Idioma: las páginas en inglés viven en /en/ con <html lang="en"> ---------- */
  const EN = (document.documentElement.lang || "").startsWith("en");
  const B = EN ? "../" : "";                       // ruta hasta la carpeta assets
  const asset = p => !p || /^(https?:|data:|\.\.\/)/.test(p) ? p : B + p;
  const tx = (o, k) => (EN && o && o[k + "_en"] != null ? o[k + "_en"] : o && o[k]);
  const L = (es, en) => (EN ? en : es);
  const DAYS = EN ? ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
                  : ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const DAYS_SHORT = EN ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] : ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const MONTHS = EN ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
                    : ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const MON_SHORT = EN ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
                       : ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const TAGS_EN = { "Vida cristiana": "Christian Living", "Servicios": "Services", "Profecía": "Prophecy", "Discipulado": "Discipleship" };
  const tagName = t => (EN && TAGS_EN[t]) || t;
  const speaker = s => (EN && s === "Iglesia RDS" ? "RDS Church" : s);

  /* ---------- Modo App ----------
     Cuando la Church App abre una página con ?app=1 (ej. visita.html?app=1) se esconden el menú, el pie,
     WhatsApp y los botones de descarga: la App ya tiene su propio menú. Dura mientras la ventana esté abierta
     y sigue al pasar de una página a otra. ?app=0 lo apaga. */
  const APP = (() => {
    const q = new URLSearchParams(location.search).get("app");
    try {
      if (q === "1") sessionStorage.setItem("rds-app", "1");
      if (q === "0") sessionStorage.removeItem("rds-app");
      return q === "1" || (q !== "0" && sessionStorage.getItem("rds-app") === "1");
    } catch (e) { return q === "1"; }
  })();
  if (APP) {
    document.documentElement.classList.add("in-app");
    // Dentro de una app no hay pestañas nuevas: los enlaces externos se abren en la misma ventana
    document.addEventListener("click", e => {
      const l = e.target.closest && e.target.closest('a[target="_blank"]');
      if (l) l.removeAttribute("target");
    }, true);
  }

  /* ---------- Íconos ---------- */
  const I = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 22h8M10 9.5v5l4-2.5z"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/></svg>',
    phoneApp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>',
    church: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M10 4h4M6 22V11l6-4 6 4v11M3 22h18M10 22v-4a2 2 0 0 1 4 0v4"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.02V8.98L15.5 12z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>',
    android: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.6 2.2 13.4 12l-9.8 9.8c-.4-.2-.6-.7-.6-1.2V3.4c0-.5.2-1 .6-1.2zm11 11 2.5 2.5-11.3 6.4 8.8-8.9zm3.8-3.6 2.8 1.6c.8.5.8 1.3 0 1.8l-2.8 1.6-2.8-2.8 2.8-2.2zM5.8 1.9l11.3 6.4-2.5 2.5-8.8-8.9z"/></svg>',
    kids: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2M4 11l2 2M20 11l-2 2"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a5 5 0 0 0-4-4.9"/></svg>',
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/></svg>',
    youth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    rings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="14" r="6"/><circle cx="15" cy="14" r="6"/><path d="m10 4 2-2 2 2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M12 7v6M9 10h6"/></svg>',
    hands: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 11V6a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v8a8 8 0 0 1-8 8h-1a7 7 0 0 1-6-3.5L2.5 15a2 2 0 0 1 3.4-2L7 14"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="11" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    shirt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.4 6.6 16 4a4 4 0 0 1-8 0L3.6 6.6a1 1 0 0 0-.5 1.2l1.2 3.4a1 1 0 0 0 1.3.6L7 11.3V20a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8.7l1.4.5a1 1 0 0 0 1.3-.6l1.2-3.4a1 1 0 0 0-.5-1.2z"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 17H3v-5l2-5h14l2 5v5h-2M5 12h14"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
    hello: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',
    live: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/></svg>'
  };
  window.RDS_ICONS = I;

  /* ---------- Hora local de la iglesia (Fort Myers) ---------- */
  function churchNow() {
    const p = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).reduce((a, x) => (a[x.type] = x.value, a), {});
    return new Date(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  }
  function fmtTime(hhmm) {
    if (!hhmm) return L("Hora por confirmar", "Time TBA");
    const [h, m] = hhmm.split(":").map(Number);
    const ap = h >= 12 ? "pm" : "am";
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${ap}`;
  }
  function occurrence(s, base) {
    const [h, m] = s.time.split(":").map(Number);
    const d = new Date(base);
    d.setDate(d.getDate() + ((s.day - d.getDay() + 7) % 7));
    d.setHours(h, m, 0, 0);
    return d;
  }
  const ymdOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dayOf = str => { const [y, m, d] = str.split("-").map(Number); return new Date(y, m - 1, d); };
  function serviceStatus() {
    const now = churchNow();
    let liveNow = null, next = null;
    D.services.forEach(s => {
      for (const offset of [-7, 0, 7]) {
        const base = new Date(now); base.setDate(base.getDate() + offset);
        const start = occurrence(s, base);
        if (D.events.some(e => e.closed && ymdOf(start) === e.date)) continue; // ese día no hay servicio
        const end = new Date(start.getTime() + s.dur * 60000);
        if (now >= start && now < end) liveNow = { s, start, end };
        if (start > now && (!next || start < next.start)) next = { s, start };
      }
    });
    // Los eventos con hora y duración ("dur") también cuentan en "Próximo servicio"
    D.events.filter(e => e.dur && e.time && !e.closed).forEach(e => {
      const start = dayOf(e.date), [h, m] = e.time.split(":").map(Number);
      start.setHours(h, m);
      const end = new Date(start.getTime() + e.dur * 60000), s = { ...e, name: e.title, name_en: e.title_en };
      if (now >= start && now < end) liveNow = { s, start, end };
      if (start > now && (!next || start < next.start)) next = { s, start };
    });
    return { now, liveNow, next };
  }

  /* ---------- Header y footer compartidos ---------- */
  /* Navegación principal */
  const NAV = [
    ["index.html", L("Inicio", "Home")],
    ["visita.html", L("Planifica tu visita", "Plan your visit")],
    ["nosotros.html", L("Nosotros", "About")],
    ["ministerios.html", L("Ministerios", "Ministries")],
    ["mensajes.html", L("Mensajes", "Messages")],
    ["eventos.html", L("Eventos", "Events")],
    ["contacto.html", L("Contacto", "Contact")]
  ];
  const LIVE_HREF = "mensajes.html#en-vivo";
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  // Enlace a la misma página en el otro idioma
  const otherLang = $(".nf") ? "en/index.html" : EN ? "../" + page : "en/" + page;
  const langLink = cls => `<a class="${cls}" href="${otherLang}" hreflang="${EN ? "es" : "en"}" lang="${EN ? "es" : "en"}" aria-label="${EN ? "Ver en español" : "View in English"}">${EN ? "ES" : "EN"}</a>`;

  /* Barra principal: cinco secciones. "items" es lo que se despliega en el menú;
     "foot" es la lista del pie de página, que añade las partes de cada página. */
  const MENU = [
    { t: L("Visítanos", "Visit us"), h: "visita.html", items: [
      ["visita.html", L("Planifica tu visita", "Plan your visit")],
      ["visita.html#horarios", L("Horarios de servicio", "Service times")],
      ["visita.html#mapa", L("Localización", "Location")],
      ["ninos.html", L("Iglesia de Niños", "Children's Church")]
    ], foot: [
      ["visita.html", L("Planifica tu visita", "Plan your visit")],
      ["visita.html#que-esperar", L("Qué esperar", "What to expect")],
      ["visita.html#avisanos", L("Avísanos que vienes", "Let us know you're coming")],
      ["visita.html#horarios", L("Horarios de servicio", "Service times")],
      ["visita.html#mapa", L("Localización", "Location")],
      ["ninos.html", L("Iglesia de Niños", "Children's Church")],
      ["hospitalidad.html", L("Hospitalidad", "Hospitality")],
      ["visita.html#preguntas", L("Preguntas frecuentes", "FAQ")]
    ]},
    { t: L("Nosotros", "About"), h: "nosotros.html", items: [
      ["nosotros.html", L("Quiénes somos", "Who we are")],
      ["ministerios.html", L("Ministerios", "Ministries")],
      ["ministerios.html#mca", "Millennium Christian Academy"],
      ["contacto.html", L("Contáctanos", "Contact us")]
    ], foot: [
      ["nosotros.html#identidad", L("Quiénes somos", "Who we are")],
      ["nosotros.html#mision", L("Misión y visión", "Mission & vision")],
      ["nosotros.html#historia", L("Nuestra historia", "Our story")],
      ["creemos.html", L("Lo que creemos", "What we believe")],
      ["nosotros.html#liderazgo", L("Nuestros pastores", "Our pastors")],
      ["nosotros.html#equipo", L("Liderazgo", "Leadership")],
      ["nosotros.html#testimonios", L("Historias de gracia", "Stories of grace")],
      ["ministerios.html", L("Ministerios", "Ministries")],
      ["ministerios.html#mca", "Millennium Christian Academy"],
      ["contacto.html", L("Contáctanos", "Contact us")]
    ]},
    { t: L("Crece y sirve", "Grow & serve"), h: "lecciones.html", items: [
      ["lecciones.html", L("Lecciones de Grupos", "Group Lessons")],
      ["grupos.html", L("Grupos de Extensión", "Extension Groups")],
      ["discipulado.html", L("Discipulado", "Discipleship")],
      ["biblia.html", L("Biblia en un año", "Bible in a year")],
      ["bautismo.html", L("Bautismo y presentación de niños", "Baptism & child dedication")],
      ["ministerios.html#servicio", L("Sirve en un equipo", "Serve on a team")],
      ["app.html", L("Nuestra App", "Our App")]
    ], foot: [
      ["lecciones.html", L("Lecciones de Grupos", "Group Lessons")],
      ["grupos.html", L("Grupos de Extensión", "Extension Groups")],
      ["discipulado.html", L("Discipulado", "Discipleship")],
      ["biblia.html", L("Biblia en un año", "Bible in a year")],
      ["bautismo.html", L("Bautismo", "Baptism")],
      ["bautismo.html#presentacion", L("Presentación de niños", "Child dedication")],
      ["ministerios.html#servicio", L("Sirve en un equipo", "Serve on a team")],
      ["app.html", L("Nuestra App", "Our App")],
      ["oracion.html", L("Pide oración", "Ask for prayer")]
    ]},
    { t: L("Eventos", "Events"), h: "eventos.html", items: [
      ["eventos.html#proximos", L("Próximos eventos", "Upcoming events")],
      ["eventos.html#ano", L("Calendario", "Calendar")],
      ["eventos.html#tema-del-mes", L("Tema del mes", "Theme of the month")]
    ]},
    { t: L("Mensajes", "Messages"), h: "mensajes.html", live: true, items: [
      [LIVE_HREF, L("Ver en vivo", "Watch live")],
      ["mensajes.html", L("Mensajes anteriores", "Past messages")]
    ]},
    { t: L("Pide oración", "Ask for prayer"), h: "oracion.html", btn: "nav-pray" },
    { t: L("Donar", "Give"), h: "ofrendar.html", btn: "btn btn-gold nav-give" }
  ];
  // Pie de página: los mismos cinco grupos del menú
  const GROUPS = MENU.filter(m => m.items).map(m => [m.t, m.foot || m.items]);
  const groupLink = ([h, t, ext]) => `<li><a href="${h}"${ext ? ' target="_blank" rel="noopener"' : ""}>${t}</a></li>`;
  // Páginas para buscadores (Google): salen a la vista en la línea "Conoce más" del pie. Añade aquí las nuevas.
  const MORE = [
    ["iglesia-hispana-fort-myers.html", L("Iglesia hispana en Fort Myers", "Hispanic church in Fort Myers")],
    ["iglesia-para-la-familia-fort-myers.html", L("Iglesia para toda la familia", "A church for the whole family")],
    ["iglesia-asambleas-de-dios-fort-myers.html", L("¿Qué es una iglesia Asambleas de Dios?", "What is an Assemblies of God church?")],
    ["oracion-y-ayuda-fort-myers.html", L("¿Pasas por un momento difícil?", "Going through a hard time?")]
  ];
  const here = h => h.split("#")[0] === page;

  function renderHeader() {
    const host = $("#site-header");
    if (!host) return;
    const nav = MENU.map((m, i) => {
      if (m.btn) return `<a class="${m.btn}" href="${m.h}">${m.t}</a>`;
      const label = m.live ? `<span class="live-dot" data-live-pill><span class="dot" aria-hidden="true"></span><span data-live-text>${m.t}</span></span>` : m.t;
      if (!m.items) return `<a class="nav-top" href="${m.h}"${here(m.h) && !m.h.includes("#") ? ' aria-current="page"' : ""}>${label}</a>`;
      const on = here(m.h) || (m.foot || m.items).some(([h]) => !h.includes("#") && here(h)) ? " is-current" : "";
      return `<div class="nav-item${on}">
          <button class="nav-top" type="button" aria-expanded="false" aria-controls="sub-${i}">${label}<span class="caret" aria-hidden="true"></span></button>
          <div class="sub" id="sub-${i}"><ul>${m.items.map(groupLink).join("")}</ul></div>
        </div>`;
    }).join("");
    host.outerHTML = `
      <a class="skip-link" href="#main">${L("Saltar al contenido", "Skip to content")}</a>
      <header class="site-header" id="top">
        <div class="bar">
          <div class="bar-left">
            <a class="brand" href="index.html" aria-label="${L("Iglesia Rosa de Sarón — inicio", "Rosa de Sarón Church — home")}">
              <img src="${B}assets/img/logo-rds.png" alt="" width="81" height="42">
              <span class="brand-text"><strong>Rosa de Sarón</strong></span>
            </a>
            <a class="new-link" href="visita.html">${L("¿Nuevo en RDS?", "New to RDS?")}<span class="chev chev-r" aria-hidden="true"></span></a>
          </div>
          <nav class="main-nav" aria-label="${L("Principal", "Main")}">${nav}</nav>
          <div class="header-actions">
            ${langLink("lang-switch")}
            <button class="menu-toggle" aria-label="${L("Abrir menú", "Open menu")}" aria-expanded="false" aria-controls="mobile-menu"><span></span></button>
          </div>
        </div>
      </header>
      <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
        <div class="menu-inner">
          <!-- Menú del celular: primero solo las secciones; cada una se despliega al tocarla -->
          <nav class="menu-acc" aria-label="${L("Principal", "Main")}">${MENU.filter(m => !m.btn).map(m => m.items
            ? `<details name="menu-acc"><summary>${m.t}<span class="acc-caret" aria-hidden="true"></span></summary><ul>${m.items.map(groupLink).join("")}</ul></details>`
            : `<a class="acc-link" href="${m.h}">${m.t}</a>`).join("")}</nav>
          <div class="menu-foot">
            <a class="btn btn-gold" href="ofrendar.html">${L("Donar", "Give")}</a>
            <a class="btn btn-outline" href="oracion.html">${L("Pide oración", "Ask for prayer")}</a>
            <div class="socials">${socials()}</div>
          </div>
        </div>
      </div>`;
  }
  /* Menús desplegables: se abren al pasar el mouse o con clic/toque; se cierran con Esc o al hacer clic afuera */
  function initDropdowns() {
    const items = $$(".nav-item");
    const close = except => items.forEach(it => { if (it !== except) { it.classList.remove("open"); $(".nav-top", it).setAttribute("aria-expanded", "false"); } });
    items.forEach(it => {
      const btn = $(".nav-top", it);
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const open = !it.classList.contains("open");
        close(it);
        it.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open);
      });
      it.addEventListener("mouseleave", () => { it.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); });
    });
    document.addEventListener("click", () => close());
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }
  function socials() {
    return `<a class="yt" href="${D.links.youtube}" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">${I.yt}</a>
      <a class="fb" href="${D.links.facebook}" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">${I.fb}</a>
      <a class="ig" href="${D.links.instagram}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">${I.ig}</a>`;
  }
  function renderFooter() {
    const host = $("#site-footer");
    if (!host) return;
    const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(D.church.mapsQuery)}`;
    host.outerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            ${GROUPS.map(([title, items], i) => `<div class="f-col"><h4><button type="button" class="f-toggle" aria-expanded="false" aria-controls="f-list-${i}">${title}<span class="f-chev" aria-hidden="true"></span></button></h4><ul id="f-list-${i}">${items.map(groupLink).join("")}</ul></div>`).join("")}
            <div class="footer-brand">
              <img src="${B}assets/img/logo-rds.png" alt="RDS — ${L("Iglesia Rosa de Sarón", "Rosa de Sarón Church")}" width="112" height="58">
              <div class="socials">${socials()}</div>
              <form class="newsletter" data-mailto="${L("Quiero recibir el boletín de RDS", "I want to receive the RDS newsletter")}">
                <label for="nl-email">${L("Recibe noticias de RDS", "Get RDS updates")}</label>
                <div><input id="nl-email" type="email" name="email" placeholder="${L("tu@correo.com", "you@email.com")}" required>
                <button class="btn btn-gold" type="submit">${L("Suscribirme", "Subscribe")}</button></div>
              </form>
            </div>
          </div>
          <div class="footer-bottom">
            <address class="f-addr">
              <b>${L("Iglesia Rosa de Sarón", "Rosa de Sarón Church")}</b>
              <a href="${maps}" target="_blank" rel="noopener">${D.church.address}<br>${D.church.city}</a>
              <a href="${D.church.phoneHref}">${D.church.phone}</a>
            </address>
            <a class="btn btn-light" href="contacto.html">${L("Contáctanos", "Contact us")}</a>
            <div class="f-more"><b>${L("Conoce más", "Learn more")}</b><ul>${MORE.map(groupLink).join("")}</ul></div>
            <span class="copy">© ${new Date().getFullYear()} ${L("Iglesia Rosa de Sarón", "Rosa de Sarón Church")} · ${tx(D.church, "affiliation")}</span>
          </div>
        </div>
      </footer>
      <div class="lightbox" role="dialog" aria-modal="true" aria-label="${L("Foto ampliada", "Enlarged photo")}">
        <button class="close" aria-label="${L("Cerrar", "Close")}">${I.close}</button>
        <button class="prev" aria-label="${L("Anterior", "Previous")}">${I.arrowL}</button>
        <img alt="">
        <button class="next" aria-label="${L("Siguiente", "Next")}">${I.arrowR}</button>
      </div>`;
    // Columnas plegables: solo se ven los títulos; al tocar uno se despliega su lista
    $$(".f-toggle").forEach(b => b.addEventListener("click", () => {
      const col = b.closest(".f-col"), open = !col.classList.contains("open");
      col.classList.toggle("open", open);
      b.setAttribute("aria-expanded", String(open));
    }));
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- Menú móvil y header al hacer scroll ---------- */
  function initHeader() {
    const header = $(".site-header");
    // Modo App: en lugar del logo, "Volver" si se llegó desde otra página de la web
    if (APP && header && document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
      const back = document.createElement("button");
      back.type = "button"; back.className = "app-back";
      back.innerHTML = `${I.arrowL}${L("Volver", "Back")}`;
      back.addEventListener("click", () => history.back());
      $(".bar", header).prepend(back);
    }
    const toggle = $(".menu-toggle");
    const menu = $("#mobile-menu");
    const onScroll = () => header && header.classList.toggle("solid", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // La portada de cada página sube por detrás de la barra (vidrio sobre la foto, no sobre blanco).
    // Se le suma a su espacio de arriba la altura de la barra para que el texto quede en el mismo lugar.
    const first = $("main > :first-child");
    if (header && first) {
      document.body.classList.add("hdr-over");
      const fit = () => { first.style.paddingTop = ""; first.style.paddingTop = (parseFloat(getComputedStyle(first).paddingTop) + header.offsetHeight) + "px"; };
      fit(); addEventListener("resize", fit, { passive: true });
    }
    if (toggle) toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? L("Cerrar menú", "Close menu") : L("Abrir menú", "Open menu"));
      menu.setAttribute("aria-hidden", !open);
    });
    $$("#mobile-menu a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));
    // Solo una sección abierta a la vez (también en navegadores sin soporte de <details name>)
    const acc = $$(".menu-acc details");
    acc.forEach(d => d.addEventListener("toggle", () => { if (d.open) acc.forEach(o => { if (o !== d) o.open = false; }); }));
    document.addEventListener("keydown", e => { if (e.key === "Escape") document.body.classList.remove("menu-open"); });
  }

  /* ---------- En vivo / próximo servicio ---------- */
  function initLive() {
    const update = () => {
      const { now, liveNow, next } = serviceStatus();
      const live = liveNow && liveNow.s.live;
      $$("[data-live-pill]").forEach(p => p.classList.toggle("is-live", !!live));
      $$("[data-live-text]").forEach(t => t.textContent = live ? L("En vivo ahora", "Live now") : L("Mensajes", "Messages"));
      $$("[data-countdown]").forEach(el => {
        if (liveNow) {
          el.innerHTML = `<b>${L("¡Estamos reunidos ahora!", "We're gathered right now!")}</b> ${tx(liveNow.s, "name")}${liveNow.s.live ? ` · <a href="mensajes.html#en-vivo" style="color:inherit">${L("Míralo en vivo", "Watch live")}</a>` : ""}`;
          return;
        }
        if (!next) return;
        let diff = Math.max(0, next.start - now) / 1000;
        const d = Math.floor(diff / 86400); diff -= d * 86400;
        const h = Math.floor(diff / 3600); diff -= h * 3600;
        const m = Math.floor(diff / 60); const s = Math.floor(diff - m * 60);
        const parts = (d ? `${d}d ` : "") + `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
        el.innerHTML = `${L("Próximo", "Next")}: <strong>${tx(next.s, "name")}</strong> · ${cap(DAYS[next.start.getDay()])} ${fmtTime(next.s.time)}<br>${L("Comienza en", "Starts in")} <b>${parts}</b>`;
      });
    };
    update();
    setInterval(update, 1000);
  }

  /* ---------- Listas de servicios ---------- */
  function renderServiceLists() {
    $$("[data-services]").forEach(ul => {
      ul.innerHTML = [...D.services].sort((a, b) => a.day - b.day)
        .map(s => `<li><strong>${cap(DAYS[s.day])}</strong><span>${fmtTime(s.time)} · ${tx(s, "short")}</span></li>`).join("");
    });
  }

  /* ---------- Animación al aparecer ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Carruseles ---------- */
  function initRails() {
    $$("[data-rail-prev],[data-rail-next]").forEach(btn => {
      const rail = $(btn.dataset.railPrev || btn.dataset.railNext);
      btn.addEventListener("click", () => {
        const card = rail.firstElementChild;
        const step = card ? card.getBoundingClientRect().width + 20 : 300;
        rail.scrollBy({ left: btn.hasAttribute("data-rail-next") ? step : -step, behavior: "smooth" });
      });
    });
  }

  /* ---------- Pestañas (próximo paso, formularios) ---------- */
  function initTabs() {
    $$("[role=tablist]").forEach(list => {
      const tabs = $$("[role=tab]", list);
      const select = t => {
        tabs.forEach(x => {
          const on = x === t;
          x.setAttribute("aria-selected", on);
          x.tabIndex = on ? 0 : -1;
          const panel = document.getElementById(x.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
      };
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => select(t));
        t.addEventListener("keydown", e => {
          const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (dir) { e.preventDefault(); const n = tabs[(i + dir + tabs.length) % tabs.length]; n.focus(); select(n); }
        });
      });
      // abrir una pestaña desde la dirección (…#f-presentacion) o desde un enlace con data-tab
      const fromHash = tabs.find(t => "#" + t.getAttribute("aria-controls") === location.hash);
      if (fromHash) select(fromHash);
      $$("a[data-tab]").forEach(a => { const t = tabs.find(x => x.id === a.dataset.tab); if (t) a.addEventListener("click", () => select(t)); });
    });
  }

  /* ---------- Video ligero (carga YouTube al hacer clic) ---------- */
  function videoHTML(id, title, opts = {}) {
    const src = opts.live
      ? `https://www.youtube.com/embed/live_stream?channel=${D.links.youtubeChannelId}&autoplay=1`
      : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    const poster = opts.live
      ? `<div class="poster fx-poster"><div class="fx-bg"><i></i><i></i><i></i></div><b>RDS ${L("en vivo", "live")}</b></div>`
      : `<img class="poster" src="${opts.poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}" alt="" loading="lazy">`;
    return `<div class="video" data-src="${src}">
      ${poster}
      <button class="play" aria-label="${L("Reproducir", "Play")}: ${title.replace(/"/g, "&quot;")}"><span>${I.play}</span></button>
    </div>`;
  }
  function initVideos(root = document) {
    $$(".video[data-src]", root).forEach(v => {
      const b = $("button.play", v);
      if (!b || b.dataset.bound) return;
      b.dataset.bound = "1";
      b.addEventListener("click", () => {
        v.innerHTML = `<iframe src="${v.dataset.src}" title="${L("Video de Iglesia Rosa de Sarón", "Rosa de Sarón Church video")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      });
    });
  }

  /* ---------- Grupos de Extensión (grupos.html): lista de zonas ---------- */
  function initGroups() {
    const host = $("[data-gx-zones]"), G = D.groups;
    if (G) $$("[data-gx-meet]").forEach(e => { e.textContent = tx(G, "meet"); });
    if (host && G) host.innerHTML = (G.zones || []).map(z => `<li><a href="contacto.html?grupo=${encodeURIComponent(z.name)}#f-conectar">
        <b>${z.name}</b>
        <span class="gx-when">${z.soon ? L("Próximamente", "Coming soon") : tx(z, "meet") || tx(G, "meet")}</span>
        <span class="gx-go">${z.soon ? L("Avísame", "Let me know") : L("Quiero participar", "I want to join")}${I.arrowR}</span></a></li>`).join("");
    // Contacto: si vienes de una zona, "Me interesa" ya queda escogido (contacto.html?grupo=Babcock%20Ranch)
    const sel = $("#x-int"), q = new URLSearchParams(location.search).get("grupo");
    if (sel && q !== null) {
      const zone = ((G && G.zones) || []).find(z => z.name === q);
      const o = $$("option", sel).find(x => x.hasAttribute("data-gx"));
      if (o) { if (zone) o.textContent += " · " + zone.name; sel.value = o.value; }
    }
  }

  /* ---------- Vista previa en movimiento (Inicio) ----------
     Reproduce sin sonido unos 45 s del video desde el segundo indicado en data.js (homeVideo.preview),
     en bucle, solo mientras se ve. Al tocar el botón se abre el video completo con sonido. */
  function initPreview(v, id, start) {
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const LEN = 45;
    const box = document.createElement("div");
    box.className = "yt-preview";
    const holder = document.createElement("div");
    box.appendChild(holder);
    v.insertBefore(box, v.firstChild); // debajo de la portada: no se ve negro mientras carga
    const tag = document.createElement("span");
    tag.className = "preview-tag";
    tag.textContent = L("Vista previa · sin sonido", "Preview · muted");
    v.appendChild(tag);
    let player, timer;
    const inView = () => { const r = v.getBoundingClientRect(); return !document.hidden && r.bottom > 0 && r.top < innerHeight; };
    const tick = () => {
      if (!v.contains(box)) { clearInterval(timer); return; } // ya se abrió el video completo
      if (!player || !player.getCurrentTime) return;
      if (!inView()) { player.pauseVideo(); return; }
      if (player.getPlayerState() !== 1) player.playVideo(); else v.classList.add("is-moving");
      const t = player.getCurrentTime();
      if (t > start + LEN || t < start - 2) player.seekTo(start, true);
    };
    const make = () => {
      player = new YT.Player(holder, {
        host: "https://www.youtube-nocookie.com", videoId: id,
        playerVars: { autoplay: 1, mute: 1, controls: 0, start, playsinline: 1, rel: 0, disablekb: 1, iv_load_policy: 3, fs: 0 },
        events: {
          onReady: e => { e.target.mute(); e.target.playVideo(); timer = setInterval(tick, 1000); },
          onStateChange: e => { if (e.data === 1) v.classList.add("is-moving"); }
        }
      });
    };
    const load = () => {
      if (window.YT && YT.Player) return make();
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); make(); };
      if (!$('script[src*="youtube.com/iframe_api"]')) {
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
      }
    };
    // se carga solo cuando la sección está por verse
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: "300px" });
    io.observe(v);
  }

  /* ---------- Mensajes ---------- */
  function msgCard(m) {
    return `<button class="msg-card reveal" data-play="${m.id}" data-title="${m.title.replace(/"/g, "&quot;")}">
      <div class="thumb"><img src="https://i.ytimg.com/vi/${m.id}/hqdefault.jpg" alt="" loading="lazy">${m.dur ? `<span class="dur">${m.dur}</span>` : ""}</div>
      <h3>${m.title}</h3>
      <span class="meta">${speaker(m.speaker)} · ${m.tags.map(tagName).join(" · ")}</span>
    </button>`;
  }
  function renderMessages() {
    const feat = $("[data-msg-feature]");
    if (feat) {
      // En Inicio (data-preview) se usa D.homeVideo si existe; si no, el mensaje más reciente
      const hv = feat.hasAttribute("data-preview") && D.homeVideo;
      const m = hv ? { ...(D.messages.find(x => x.id === hv.id) || {}), ...hv } : D.messages[0];
      feat.innerHTML = videoHTML(m.id, m.title);
      if (hv && hv.preview != null) initPreview($(".video", feat), m.id, +hv.preview);
      const t = $("[data-msg-feature-title]"); if (t) t.textContent = m.title;
      const s = $("[data-msg-feature-speaker]"); if (s) s.textContent = [speaker(m.speaker), m.dur].filter(Boolean).join(" · ");
    }
    // Serie actual
    $$("[data-series]").forEach(el => {
      const se = D.currentSeries;
      if (!se) { el.hidden = true; return; }
      el.innerHTML = `${L("Serie actual", "Current series")}: <b>${tx(se, "title")}</b>${se.note ? ` · ${tx(se, "note")}` : ""}`;
    });
    $$("[data-msg-list]").forEach(list => {
      const limit = +list.dataset.limit || D.messages.length;
      const start = +list.dataset.start || 0;
      const draw = tag => {
        const items = D.messages.slice(start).filter(m => !tag || m.tags.includes(tag)).slice(0, limit);
        list.innerHTML = items.map(msgCard).join("") || `<p>${L("No hay mensajes en esta categoría todavía.", "No messages in this category yet.")}</p>`;
        $$(".reveal", list).forEach(e => e.classList.add("in"));
        bindMsgClicks(list);
      };
      draw();
      const filters = $(list.dataset.filters || "#none");
      if (filters) {
        const tags = ["", ...new Set(D.messages.flatMap(m => m.tags))];
        filters.innerHTML = tags.map((t, i) => `<button type="button" data-tag="${t}" aria-pressed="${i === 0}">${t ? tagName(t) : L("Todos", "All")}</button>`).join("");
        $$("button", filters).forEach(b => b.addEventListener("click", () => {
          $$("button", filters).forEach(x => x.setAttribute("aria-pressed", x === b));
          draw(b.dataset.tag);
        }));
      }
    });
    const live = $("[data-live-embed]");
    if (live) { live.innerHTML = videoHTML("live", L("Transmisión en vivo", "Live stream"), { live: true }); }
    initVideos();
  }
  function bindMsgClicks(root) {
    $$("[data-play]", root).forEach(b => b.addEventListener("click", () => {
      const player = $("[data-msg-feature]");
      if (player) {
        player.innerHTML = videoHTML(b.dataset.play, b.dataset.title);
        initVideos(player);
        $("button.play", player).click();
        const t = $("[data-msg-feature-title]"); if (t) t.textContent = b.dataset.title;
        const m = D.messages.find(x => x.id === b.dataset.play);
        const s = $("[data-msg-feature-speaker]"); if (s && m) s.textContent = [speaker(m.speaker), m.dur].filter(Boolean).join(" · ");
        player.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        window.open(`https://www.youtube.com/watch?v=${b.dataset.play}`, "_blank", "noopener");
      }
    }));
  }

  /* ---------- Ministerios y liderazgo ---------- */
  function renderMinistries() {
    $$("[data-ministries]").forEach(g => {
      const limit = +g.dataset.limit || D.ministries.length;
      // En vistas resumidas (Inicio) se muestran primero los que tienen foto
      const list = g.dataset.limit ? [...D.ministries].sort((a, b) => !!b.photo - !!a.photo) : D.ministries;
      // Cada ministerio es una "puerta": la foto es la hoja que se abre y deja ver el acceso.
      // Cuando un ministerio tenga su propia página, agrega page: "clave.html" en data.js (y crea también en/clave.html).
      g.innerHTML = list.slice(0, limit).map((m, i) => {
        const name = tx(m, "name");
        const tag = m.page ? "a" : "div";
        const href = m.page ? ` href="${m.page}"` : ""; // misma carpeta en cada idioma
        // Portal en arco: marco con clave dorada, túnel de arcos que se alejan, dos hojas que se abren desde el centro
        // (la foto queda partida entre las dos hojas) y escalones con la luz que sale al abrir.
        const face = m.photo ? `<img src="${asset(m.photo)}" alt="" loading="lazy">`
                             : `<div class="door-blank"><div class="fx-bg" aria-hidden="true"><i></i><i></i><i></i></div><b>${name}</b></div>`;
        return `
        <${tag} class="door-card reveal ${i % 3 ? "reveal-d" + (i % 3) : ""}" id="${m.key}"${href} tabindex="0">
          <div class="door" style="--i:${i % 4}"${m.photo ? ` role="img" aria-label="${tx(m, "leaders")}"` : ""}>
            <span class="door-shine" aria-hidden="true"></span>
            <span class="door-key" aria-hidden="true"></span>
            <span class="door-impost l" aria-hidden="true"></span><span class="door-impost r" aria-hidden="true"></span>
            <div class="door-portal">
              <div class="door-inside">
                <div class="fx-bg" aria-hidden="true"><i></i><i></i><i></i></div>
                <span class="door-depth" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="door-label">${m.page ? L("Entrar", "Enter") : L("Próximamente", "Coming soon")}</span>
                <b>${name}</b>
                <small>${L("Visión y trabajo del ministerio", "Ministry vision and work")}</small>
              </div>
              <div class="door-leaf l"><div class="leaf-face">${face}</div><span class="knob" aria-hidden="true"></span></div>
              <div class="door-leaf r"><div class="leaf-face">${face}</div><span class="knob" aria-hidden="true"></span></div>
            </div>
            <span class="door-light" aria-hidden="true"></span>
            <span class="door-steps" aria-hidden="true"><i></i><i></i></span>
          </div>
          <div class="door-info">
            <h3>${name}</h3>
            <p>${tx(m, "desc")}</p>
            <div class="leaders">${tx(m, "leaders")}</div>
          </div>
        </${tag}>`;
      }).join("");
    });
  }
  /* ---------- Nosotros: video de bienvenida e Historias de gracia (data.js) ---------- */
  function renderAbout() {
    // Video de bienvenida: la sección solo aparece cuando hay un código de YouTube en D.welcomeVideo
    $$("[data-welcome]").forEach(sec => {
      const id = D.welcomeVideo;
      if (!id) { sec.hidden = true; return; }
      $("[data-welcome-video]", sec).innerHTML = videoHTML(id, L("Un mensaje de nuestros pastores", "A message from our pastors"));
    });
    // Testimonios reales (con permiso). Mientras no haya, se ve la invitación a compartir
    $$("[data-testimonies]").forEach(g => {
      const list = D.testimonies || [];
      if (!list.length) {
        g.className = "ts-open reveal";
        g.innerHTML = `
          <div class="ts-open-ph" data-cycle="slides" data-dir="nosotros" data-slides="portada-04|historia-04|portada-06"><img src="${B}assets/img/nosotros/portada-04.jpg" alt="${L("Dos hermanas se abrazan en la iglesia", "Two women hug at church")}" loading="lazy"></div>
          <div class="ts-open-in">
            <h3>${L("¿Qué ha hecho Dios en tu vida?", "What has God done in your life?")}</h3>
            <p>${L("Una oración contestada, una sanidad, una familia restaurada… Tu historia puede darle esperanza a alguien que hoy la necesita.", "An answered prayer, a healing, a restored family… Your story can give hope to someone who needs it today.")}</p>
            <a class="btn btn-gold" href="contacto.html">${L("Cuéntanos tu historia", "Tell us your story")}</a>
            <small>${L("Solo la compartiremos aquí con tu permiso.", "We will only share it here with your permission.")}</small>
          </div>`;
        return;
      }
      const media = t => t.video ? videoHTML(t.video, tx(t, "name"))
        : t.photo ? `<img src="${asset(t.photo)}" alt="${tx(t, "name")}" loading="lazy">`
        : `<span class="ts-initial" aria-hidden="true">${tx(t, "name").trim()[0] || ""}</span>`;
      const cards = list.map((t, i) => `
        <article class="ts-card reveal ${i % 3 ? "reveal-d" + (i % 3) : ""}">
          <div class="ts-media${t.video ? " has-video" : ""}">${media(t)}</div>
          <blockquote>${tx(t, "text")}</blockquote>
          <p class="ts-name">${tx(t, "name")}${t.detail ? `<span>${tx(t, "detail")}</span>` : ""}</p>
        </article>`).join("");
      g.innerHTML = cards + `
        <a class="ts-card ts-invite reveal reveal-d3" href="contacto.html">
          <span class="ts-ico">${I.mail || ""}</span>
          <b>${L("¿Dios ha hecho algo en tu vida?", "Has God done something in your life?")}</b>
          <span>${L("Comparte tu historia: puede animar a alguien que la necesita.", "Share your story: it may encourage someone who needs it.")}</span>
          <em>${L("Cuéntanos", "Tell us")}</em>
        </a>`;
    });
    initVideos(document);
  }
  /* ---------- Jóvenes (jovenes.html): palabra que cambia, fotos instantáneas, tarjetas que giran y Momentos ---------- */
  function renderYouth() {
    const Y = D.youth;
    if (!Y || !$(".yt-page")) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reunión semanal (solo si data.js la tiene)
    $$("[data-yt-meet]").forEach(el => { const m = tx(Y, "meet"); if (m) { el.querySelector("b").textContent = m; el.hidden = false; } });
    $$("[data-yt-form]").forEach(a => { a.href = D.links.youthForm; a.target = "_blank"; a.rel = "noopener"; });

    // Palabra que cambia en el título: "Una generación que adora / crece / conecta / impacta"
    $$("[data-yt-rotate]").forEach(el => {
      const words = el.dataset.ytRotate.split("|");
      el.innerHTML = words.map((w, i) => `<span class="${i ? "" : "on"}">${w}</span>`).join("");
      if (still) return;
      let k = 0;
      setInterval(() => {
        if (document.hidden) return;
        const s = el.children; s[k].classList.replace("on", "off") || s[k].classList.add("off");
        const p = k; setTimeout(() => s[p].classList.remove("off"), 700);
        k = (k + 1) % s.length; s[k].classList.add("on");
      }, 2400);
    });

    // Fotos instantáneas que se barajan: la de arriba se va al fondo (cada 3.5 s o al tocarlas)
    $$("[data-yt-stack]").forEach(st => {
      const caps = (st.dataset.caps || "").split("|");
      st.innerHTML = Y.stack.map((n, i) => `
        <figure class="yt-pol" style="--r:${[-6, 5, -2, 7, -4][i % 5]}deg">
          <img src="${B}assets/img/jovenes/${n}.jpg" alt="" ${i > 1 ? 'loading="lazy"' : ""}>
          <figcaption>${caps[i % caps.length] || ""}</figcaption>
        </figure>`).join("");
      const cards = $$(".yt-pol", st);
      let order = cards.map((_, i) => i);
      const lay = () => order.forEach((c, pos) => { cards[c].style.zIndex = cards.length - pos; cards[c].dataset.pos = pos; });
      lay();
      const next = () => {
        const top = cards[order[0]];
        top.classList.add("fly");
        setTimeout(() => { top.classList.remove("fly"); order.push(order.shift()); lay(); }, 520);
      };
      st.addEventListener("click", next);
      st.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } });
      if (!still) setInterval(() => { const r = st.getBoundingClientRect(); if (!document.hidden && r.bottom > 0 && r.top < innerHeight) next(); }, 3000);
    });

    // Tarjetas que giran: al pasar el ratón o al tocarlas
    $$(".yt-flip").forEach(c => {
      const t = () => c.classList.toggle("is-flipped");
      c.addEventListener("click", t);
      c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); t(); } });
    });

    // Momentos: fotos o videos reales; con slides, el recuadro va cambiando de foto
    $$("[data-yt-moments]").forEach(g => {
      const list = Y.moments || [];
      const real = list.map((m, i) => {
        const cap = tx(m, "caption");
        const media = m.video ? videoHTML(m.video, cap) : `<img src="${asset(m.photo)}" alt="${cap}" loading="lazy">`;
        return `<figure class="yt-mo tilt reveal ${i % 4 ? "reveal-d" + (i % 4) : ""}"${m.video ? "" : ` data-lightbox="${asset(m.photo)}"`}${m.slides ? ` data-cycle="slides" data-dir="jovenes" data-slides="${m.slides.join("|")}"` : ""}>${media}<figcaption>${cap}</figcaption><span class="glare" aria-hidden="true"></span></figure>`;
      });
      g.innerHTML = real.join("");
    });

    // Luz que sigue al dedo o al ratón en las secciones oscuras
    if (!still) $$(".yt-glow").forEach(s => s.addEventListener("pointermove", e => {
      const r = s.getBoundingClientRect();
      s.style.setProperty("--mx", `${e.clientX - r.left}px`); s.style.setProperty("--my", `${e.clientY - r.top}px`);
    }));
    initVideos(document);
  }
  /* ---------- Jóvenes Adultos (jovenes-adultos.html): pilares que se abren, palabras que se iluminan, tarjetas e historias ---------- */
  function renderYA() {
    const Y = D.youngAdults;
    if (!Y || !$(".ya-page")) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = el => { const r = el.getBoundingClientRect(); return !document.hidden && r.bottom > 0 && r.top < innerHeight; };
    const meet = tx(Y, "meet");

    $$("[data-ya-meet]").forEach(el => { if (meet) { el.querySelector("b").textContent = meet; el.hidden = false; } });
    if (Y.form) $$("[data-ya-form]").forEach(a => { a.href = Y.form; a.target = "_blank"; a.rel = "noopener"; });

    // Pilares: se abre uno a la vez (al pasar, tocar o con el teclado); si nadie toca, avanzan solos
    $$("[data-ya-pillars]").forEach(box => {
      const ps = $$(".ya-pill", box);
      let k = 0, touched = false;
      const open = i => { k = i; ps.forEach((p, j) => p.classList.toggle("is-open", j === i)); };
      ps.forEach((p, i) => {
        const go = () => { touched = true; open(i); };
        p.addEventListener("mouseenter", go); p.addEventListener("click", go); p.addEventListener("focus", go);
      });
      if (!still) setInterval(() => { if (!touched && seen(box)) open((k + 1) % ps.length); }, 4500);   // paneles con texto: 4.5 s para poder leer
    });

    // Temas: las palabras se iluminan una por una
    $$("[data-ya-words]").forEach(ul => {
      const ws = $$("li", ul);
      let k = 0;
      const on = i => { k = i; ws.forEach((w, j) => w.classList.toggle("on", j === i)); };
      on(0);
      ws.forEach((w, i) => w.addEventListener("mouseenter", () => on(i)));
      if (!still) setInterval(() => { if (seen(ul) && !ul.matches(":hover")) on((k + 1) % ws.length); }, 1700);
    });

    // ¿Cómo te conectas?: tarjetas desde data.js + una tarjeta final para invitar
    $$("[data-ya-cards]").forEach(g => {
      const cards = (Y.activities || []).map((a, i) => {
        const ext = /^https?:/.test(a.href || "");
        const tag = a.href ? "a" : "div";
        const attrs = a.href ? ` href="${a.href}"${ext ? ' target="_blank" rel="noopener"' : ""}` : "";
        const badge = a.key === "meet" ? (meet || L("Día y hora: próximamente", "Day & time: coming soon")) : tx(a, "date");
        return `<${tag} class="ya-card tilt reveal ${i % 3 ? "reveal-d" + (i % 3) : ""}${a.photo ? " has-photo" : ""}"${attrs}>
          ${a.photo ? `<img src="${asset(a.photo)}" alt="" loading="lazy">` : ""}
          <span class="ya-card-ico">${I[a.icon] || I.heart}</span>
          ${badge ? `<span class="ya-badge">${badge}</span>` : ""}
          <h3>${tx(a, "title")}</h3><p>${tx(a, "text")}</p>
          ${a.href ? `<span class="ya-go" aria-hidden="true">${I.arrowR}</span>` : ""}
          <span class="glare" aria-hidden="true"></span>
        </${tag}>`;
      });
      const formHref = Y.form || "contacto.html";
      cards.push(`<a class="ya-card ya-card-cta reveal reveal-d2" href="${formHref}"${Y.form ? ' target="_blank" rel="noopener"' : ""}>
        <span class="ya-card-ico">${I.hello}</span>
        <h3>${L("Trae a un amigo", "Bring a friend")}</h3><p>${L("Lo mejor se vive acompañado. ¡Escríbenos y te esperamos!", "The best things are shared. Write to us, we'll be waiting for you!")}</p>
        <span class="ya-go" aria-hidden="true">${I.arrowR}</span>
      </a>`);
      g.innerHTML = cards.join("");
    });

  }
  /* ---------- Matrimonios (matrimonios.html): camino de 4 etapas y álbumes de fotos y videos ---------- */
  function renderMarriage() {
    const M = D.marriage;
    if (!M || !$(".mt-page")) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Camino del matrimonio: al tocar una etapa se muestra su detalle; si nadie toca, avanza sola
    $$("[data-mt-path]").forEach(box => {
      const steps = $$(".mt-step", box), panels = $$(".mt-panel", box);
      let k = 0, touched = false;
      const show = i => {
        k = i;
        steps.forEach((s, j) => { s.classList.toggle("is-on", j === i); s.classList.toggle("is-done", j < i); s.setAttribute("aria-selected", j === i); });
        panels.forEach((p, j) => p.classList.toggle("is-on", j === i));
        box.style.setProperty("--p", i / (steps.length - 1));
      };
      steps.forEach((s, i) => s.addEventListener("click", () => { touched = true; show(i); }));
      show(0);
      if (!still) setInterval(() => {
        const r = box.getBoundingClientRect();
        if (!touched && !document.hidden && r.bottom > 0 && r.top < innerHeight) show((k + 1) % steps.length);
      }, 4500);   // paneles con texto: 4.5 s para poder leer
    });


    // Corazones que suben en la portada
    $$("[data-mt-hearts]").forEach(h => {
      if (still) return;
      h.innerHTML = Array.from({ length: 12 }, (_, i) => `<i style="--l:${(i * 8.3 + 3) % 100}%; --s:${.6 + (i % 4) * .25}; --t:${9 + (i % 5) * 2}s; --d:-${i * 1.3}s"></i>`).join("");
    });
  }
  /* ---------- Evangelismo (evangelismo.html): cintas de fotos en movimiento y anuncios de próximas salidas ---------- */
  function renderEvangelism() {
    const E = D.evangelism;
    if (!E || !$(".ev-page")) return;
    if (E.form) $$("[data-ev-form]").forEach(a => { a.href = E.form; a.target = "_blank"; a.rel = "noopener"; });

    // Dos cintas de fotos que se mueven en sentidos opuestos (se repiten para que no se corten)
    const all = (E.albums || []).flatMap(a => a.photos || []);
    $$("[data-ev-strip]").forEach((s, si) => {
      const list = all.filter((_, i) => i % 2 === si);
      const cells = list.map(n => `<img src="${B}assets/img/evangelismo/${n}.jpg" alt="" loading="lazy">`).join("");
      s.innerHTML = `<div class="ev-strip-in">${cells}${cells}</div>`;
    });

    // Próximas salidas: solo las que no han pasado; si no hay, una tarjeta para invitar
    $$("[data-ev-news]").forEach(g => {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      // salidas de data.js → evangelism.announcements + las del calendario (events con min: ["evangelismo"])
      const cal = D.events.filter(e => e.cat === "comunidad" && (e.min || []).includes("evangelismo")).map(e => ({ ...e, time: e.time ? fmtTime(e.time) : L("hora por confirmar", "time TBA"), text: e.desc, text_en: e.desc_en, photo: e.img }));
      const next = [...(E.announcements || []), ...cal].filter(a => { const [y, m, d] = a.date.split("-").map(Number); return new Date(y, m - 1, d) >= today; })
        .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
      const fmt = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString(L("es-ES", "en-US"), { weekday: "long", day: "numeric", month: "long" }); };
      const formHref = E.form || "contacto.html";
      const ext = E.form ? ' target="_blank" rel="noopener"' : "";
      g.innerHTML = next.length ? next.map((a, i) => {
        const [, m, d] = a.date.split("-").map(Number);
        const mon = new Date(2000, m - 1, 1).toLocaleDateString(L("es-ES", "en-US"), { month: "short" }).replace(".", "");
        return `<article class="ev-news tilt reveal ${i % 3 ? "reveal-d" + (i % 3) : ""}">
          ${a.photo ? `<img src="${asset(a.photo)}" alt="" loading="lazy">` : ""}
          <div class="ev-news-date"><b>${d}</b><small>${mon}</small></div>
          <div class="ev-news-body"><span class="ev-news-tag">${L("Próxima salida", "Next outreach")}</span>
            <h3>${tx(a, "title")}</h3>
            <p class="ev-news-when"><span>${fmt(a.date)}</span>${a.time ? " · " + a.time : ""}${tx(a, "place") ? "<br>" + tx(a, "place") : ""}</p>
            ${tx(a, "text") ? `<p>${tx(a, "text")}</p>` : ""}${a.tentative ? tentative(a) + "<br>" : ""}
            <a class="btn btn-gold" href="${formHref}"${ext}>${L("Quiero ir", "I want to go")}</a></div>
          <span class="glare" aria-hidden="true"></span>
        </article>`;
      }).join("") : `
        <article class="ev-news ev-news-soon reveal">
          <div class="ev-news-date"><span>${I.calendar}</span></div>
          <div class="ev-news-body"><span class="ev-news-tag">${L("Próxima salida", "Next outreach")}</span>
            <h3>${L("Muy pronto anunciaremos la fecha", "We'll announce the date very soon")}</h3>
            <p>${L("Únete al equipo y te avisamos de la próxima salida.", "Join the team and we'll let you know about the next outreach.")}</p>
            <a class="btn btn-gold" href="${formHref}"${ext}>${L("Únete al equipo", "Join the team")}</a></div>
        </article>`;
    });
  }
  /* ---------- Misiones (misiones.html): próximo proyecto, proyectos realizados y organizaciones aliadas ---------- */
  function renderMissions() {
    const M = D.missions;
    if (!M || !$(".mi-page")) return;
    const formHref = M.form || "contacto.html", ext = M.form ? ' target="_blank" rel="noopener"' : "";
    if (M.form) $$("[data-mi-form]").forEach(a => { a.href = M.form; a.target = "_blank"; a.rel = "noopener"; });

    // Próximo proyecto: tarjeta de anuncio; vacía = "Pronto anunciaremos…"
    $$("[data-mi-next]").forEach(box => {
      const n = M.next || {};
      box.innerHTML = n.title ? `
        <article class="mi-next has-photo reveal">
          ${n.photo ? `<img src="${asset(n.photo)}" alt="" loading="lazy">` : ""}
          <div class="mi-next-in">
            <span class="mi-tag">${L("Próximo proyecto", "Next project")}${tx(n, "date") ? " · " + tx(n, "date") : ""}</span>
            <h3>${tx(n, "title")}</h3>${tx(n, "text") ? `<p>${tx(n, "text")}</p>` : ""}
            <div class="hero-ctas"><a class="btn btn-white" href="${formHref}"${ext}>${L("Quiero ayudar", "I want to help")}</a><a class="btn btn-outline" href="ofrendar.html">${L("Ofrendar", "Give")}</a></div>
          </div>
        </article>` : `
        <article class="mi-next reveal">
          <span class="mi-next-ico">${I.megaphone}</span>
          <div class="mi-next-in">
            <span class="mi-tag">${L("Próximo proyecto", "Next project")}</span>
            <h3>${L("Aquí anunciaremos el próximo proyecto misionero", "Our next mission project will be announced here")}</h3>
            <p>${L("Déjanos tus datos y serás de los primeros en saber cómo orar, dar o ir.", "Leave us your details and you'll be among the first to know how to pray, give or go.")}</p>
            <div class="hero-ctas"><a class="btn btn-white" href="${formHref}"${ext}>${L("Avísame", "Let me know")}</a></div>
          </div>
        </article>`;
    });

    // Proyectos realizados: foto, lugar, título y lo que se hizo
    $$("[data-mi-projects]").forEach(g => {
      g.innerHTML = (M.projects || []).map((p, i) => {
        const items = (L(p.items, p.items_en || p.items) || []);
        return `
        <article class="mi-proj tilt reveal ${i % 3 ? "reveal-d" + (i % 3) : ""}">
          ${p.photo ? `<button type="button" class="mi-proj-ph"${(p.slides || []).length > 1 ? ` data-cycle="mi-${i}" data-dir="misiones"` : ""} data-lightbox="${asset(p.photo)}" aria-label="${L("Ver foto", "View photo")}"><img src="${asset(p.photo)}" alt="" loading="lazy"><span class="mi-proj-place">${I.pin}${tx(p, "place")}</span></button>`
            : `<div class="mi-proj-ph is-ico"><span class="mi-proj-big">${I[p.icon] || I.globe}</span><span class="mi-proj-place">${I.pin}${tx(p, "place")}</span></div>`}
          <div class="mi-proj-in">
            ${p.stat ? `<b class="mi-proj-stat">${p.stat}<small>${tx(p, "statLabel")}</small></b>` : ""}
            <span class="eyebrow">${tx(p, "date")}</span>
            <h3>${tx(p, "title")}</h3>
            <ul>${items.map(t => `<li>${t}</li>`).join("")}</ul>
            ${p.album ? `<a class="link-arrow" href="#momentos">${L("Ver fotos", "See photos")}</a>` : ""}
          </div>
          <span class="glare" aria-hidden="true"></span>
        </article>`;
      }).join("");
    });

    // Organizaciones aliadas
    $$("[data-mi-partners]").forEach(g => {
      g.innerHTML = (M.partners || []).map((p, i) => `
        <article class="mi-partner reveal ${i % 3 ? "reveal-d" + (i % 3) : ""}">
          <span class="mi-partner-ico">${I[p.icon] || I.globe}</span>
          ${p.place ? `<small>${tx(p, "place")}</small>` : ""}<h3>${p.name}</h3><p>${tx(p, "text")}</p>${p.url ? `<a class="link-arrow" href="${p.url}" target="_blank" rel="noopener">${L("Visitar sitio", "Visit website")}</a>` : ""}
        </article>`).join("");
    });
  }
  /* ---------- Álbumes de fotos y videos (Matrimonios, Evangelismo…): data-albums="mat" o "ev" ---------- */
  function renderAlbums() {
    // Álbumes: fotos (con lupa) + videos; se ven 11 fotos (llenan las filas) y el botón muestra el resto
  $$("[data-albums]").forEach(box => {
    const src = { mat: [D.marriage, "matrimonios"], ev: [D.evangelism, "evangelismo"], mis: [D.missions, "misiones"], uj: [D.ushers, "ujieres"], wm: [D.women, "damas"], cb: [D.men, "caballeros"], ad: [D.worship, "adoracion"], ho: [D.hospitality, "hospitalidad"], sv: [D.service, "servicio"], kids: [D.kids, "ninos"] }[box.dataset.albums];
    if (!src || !src[0]) return;
    const [data, dir] = src;
    // Sin álbumes todavía: tarjetas "Próximamente"
    if (!(data.albums || []).length && box.dataset.soon) {
      box.innerHTML = `<div class="mi-soon-grid">${[L("Fotos", "Photos"), L("Videos", "Videos"), L("Proyectos", "Projects")].map((t, i) => `
        <div class="mi-soon reveal ${i ? "reveal-d" + i : ""}"><span class="mi-soon-ico">${i === 1 ? I.play : I.camera}</span><b>${t}</b><small>${L("Próximamente", "Coming soon")} · ${box.dataset.soon}</small></div>`).join("")}</div>`;
      return;
    }
    box.innerHTML = (data.albums || []).map((a, ai) => {
      // cuántas fotos se ven al inicio para llenar las filas: 11 si hay una tarjeta de video, 13 si no
      const cut = (a.videos || []).length || a.soon ? 11 : 13;   // a.soon: muestra la tarjeta «Video · Próximamente»
      const photos = (a.photos || []).map(p => p.split("@")).map(([n, pos], i) => `
        <button type="button" class="mt-ph reveal ${i % 3 ? "reveal-d" + (i % 3) : ""}${i >= cut ? " is-more" : ""}" data-lightbox="${B}assets/img/${dir}/${n}.jpg" aria-label="${L("Ver foto", "View photo")}">
          <img src="${B}assets/img/${dir}/${n}.jpg" alt="" loading="lazy"${pos ? ` style="object-position:${pos}"` : ""}>
        </button>`).join("");
      const vids = (a.videos || []).length
        ? a.videos.map(v => `<figure class="mt-vid reveal">${v.file ? `<video class="mt-file" src="${asset(v.file)}" ${v.poster ? `poster="${asset(v.poster)}"` : ""} controls playsinline preload="none"></video>` : videoHTML(v.id, tx(v, "caption"))}<figcaption>${tx(v, "caption")}</figcaption></figure>`).join("")
        : !a.soon ? "" : `<div class="mt-vid mt-vid-soon reveal"><span class="mt-vid-ico">${I.play}</span><b>${L("Video del encuentro", "Gathering video")}</b><small>${L("Próximamente", "Coming soon")}</small></div>`;
      const more = (a.photos || []).length > cut;
      return `
        <article class="mt-album">
          <header class="mt-album-head reveal"><span class="eyebrow">${tx(a, "date")}</span><h3>${L("«", "“")}${tx(a, "title")}${L("»", "”")}</h3><span class="mt-count">${(a.photos || []).length} ${L("fotos", "photos")}</span></header>
          <div class="mt-album-grid">${vids}${photos}</div>
          ${more ? `<button type="button" class="btn btn-outline mt-more" data-mt-more>${L("Ver todas las fotos", "See all photos")}</button>` : ""}
        </article>`;
    }).join("");
    $$("[data-mt-more]", box).forEach(b => b.addEventListener("click", () => {
      const al = b.closest(".mt-album");
      al.classList.add("show-all");
      $$(".is-more", al).forEach(p => p.classList.add("in"));
      b.remove();
    }));
    initVideos(box);
  });
  }
  /* ---------- Historias o testimonios (Jóvenes Adultos, Matrimonios): data-stories="ya" o "mat" ---------- */
  function renderStories() {
    // Historias: tarjetas que se deslizan; mientras no haya, invitación a compartir
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    $$("[data-stories]").forEach(box => {
      const src = { ya: D.youngAdults, mat: D.marriage, ev: D.evangelism, mis: D.missions, wm: D.women, cb: D.men, ad: D.worship, ho: D.hospitality, sv: D.service }[box.dataset.stories];
      const list = (src && src.testimonies) || [];
      if (!list.length) {
        box.classList.add("is-empty");
        box.innerHTML = `
          <div class="ya-story ya-story-invite reveal">
            <span class="ya-quote-mark" aria-hidden="true">“</span>
            <h3>${box.dataset.inviteH || L("Tu historia puede inspirar a otros.", "Your story can inspire others.")}</h3>
            <p>${box.dataset.inviteP || L("¿Qué ha hecho Dios en tu vida? Cuéntanos y, con tu permiso, la compartiremos aquí.", "What has God done in your life? Tell us and, with your permission, we'll share it here.")}</p>
            <a class="btn btn-gold" href="contacto.html">${L("Comparte tu historia", "Share your story")}</a>
          </div>
          <div class="ya-story ya-story-soon reveal reveal-d1"><span class="ya-quote-mark" aria-hidden="true">“</span><b>${L("Próximamente", "Coming soon")}</b><small>${box.dataset.soon || L("Historias de nuestros jóvenes adultos", "Stories from our young adults")}</small></div>
          <div class="ya-story ya-story-soon reveal reveal-d2"><span class="ya-quote-mark" aria-hidden="true">“</span><b>${L("Próximamente", "Coming soon")}</b><small>${box.dataset.soon || L("Historias de nuestros jóvenes adultos", "Stories from our young adults")}</small></div>`;
        return;
      }
      box.innerHTML = list.map((t, i) => `
        <figure class="ya-story reveal ${i % 3 ? "reveal-d" + (i % 3) : ""}">
          ${t.video ? videoHTML(t.video, t.name) : t.photo ? `<img class="ya-story-ph" src="${asset(t.photo)}" alt="${t.name}" loading="lazy">` : ""}
          <span class="ya-quote-mark" aria-hidden="true">“</span>
          <blockquote>${tx(t, "text")}</blockquote>
          <figcaption><b>${t.name}</b>${tx(t, "detail") ? `<small>${tx(t, "detail")}</small>` : ""}</figcaption>
        </figure>`).join("");
      const arrows = box.parentElement.querySelector("[data-ya-arrows]");
      if (arrows && list.length > 1) {
        arrows.hidden = false;
        $$("button", arrows).forEach(b => b.addEventListener("click", () => {
          const card = $(".ya-story", box);
          box.scrollBy({ left: +b.dataset.dir * (card ? card.offsetWidth + 20 : 320), behavior: still ? "auto" : "smooth" });
        }));
      }
      initVideos(box);
    });
  }
  function initials(name) {
    return name.replace(/(Dr\.|Rev\.|Evang\.|Pastores)/g, "").trim().split(/\s+/).filter(w => /^[A-ZÁÉÍÓÚÑ]/.test(w)).slice(0, 2).map(w => w[0]).join("");
  }
  function renderTeam() {
    $$("[data-team]").forEach(g => {
      g.innerHTML = D.staff.map((p, i) => p.photo ? `
        <figure class="person-card tilt reveal reveal-d${i % 4}">
          <div class="pc-photo"><img src="${asset(p.photo)}" alt="${tx(p, "name")}" loading="lazy"></div>
          <span class="glare" aria-hidden="true"></span>
          <figcaption><h3>${tx(p, "name")}</h3><p>${tx(p, "role")}</p></figcaption>
        </figure>` : `
        <div class="person reveal"><div class="avatar" aria-hidden="true">${initials(p.name)}</div>
        <div><h3>${tx(p, "name")}</h3><p>${tx(p, "role")}</p></div></div>`).join("");
    });
  }

  /* ---------- Eventos: servicios recurrentes + especiales ---------- */
  // Color y nombre de cada tipo de actividad (data.js → events[].cat)
  const CATS = {
    iglesia: L("Toda la iglesia", "Whole church"), unido: L("Servicios unidos", "United services"), comunidad: L("Comunidad", "Community"),
    damas: L("Damas", "Women"), caballeros: L("Caballeros", "Men"), jovenes: L("Jóvenes", "Youth"), ninos: L("Niños", "Kids"),
    matrimonios: L("Matrimonios", "Marriages"), capacitacion: L("Capacitación", "Training"), protemplo: "ProTemplo", seccion: L("Sección y Distrito", "Section & District")
  };
  const catOf = e => CATS[e.cat] ? e.cat : "iglesia";
  const evOf = e => ({ ...e, raw: e, title: tx(e, "title"), tag: tx(e, "tag") || CATS[catOf(e)], place: tx(e, "place"), desc: tx(e, "desc"), img: asset(e.img), date: dayOf(e.date), last: dayOf(e.end || e.date), special: true });
  const onDay = (e, d) => d >= e.date && d <= (e.last || e.date);
  const dayMon = d => EN ? `${MON_SHORT[d.getMonth()]} ${d.getDate()}` : `${d.getDate()} ${MON_SHORT[d.getMonth()].toLowerCase()}`;
  // "12" · "12–13" · "29 jun – 3 jul"
  function evDays(e) {
    const a = e.date, b = e.last || a;
    if (+a === +b) return `${a.getDate()}`;
    return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()}` : `${dayMon(a)} – ${dayMon(b)}`;
  }
  const evWeek = e => cap(DAYS[e.date.getDay()]) + (e.last && +e.last !== +e.date ? L(" a ", " to ") + DAYS[e.last.getDay()] : "");
  function buildEvents(from, to) {
    const list = [];
    const own = D.events.map(evOf);
    const d = new Date(from); d.setHours(0, 0, 0, 0);
    while (d <= to) {
      // un evento con "instead" o "closed" ocupa el lugar del servicio normal de ese día
      if (!own.some(e => (e.instead || e.closed) && onDay(e, d))) D.services.forEach(s => {
        if (d.getDay() === s.day) list.push({ date: new Date(d), last: new Date(d), time: s.time, title: tx(s, "name"), desc: tx(s, "desc"), place: L("Santuario principal", "Main sanctuary"), special: false });
      });
      d.setDate(d.getDate() + 1);
    }
    own.forEach(e => { if (e.last >= from && e.date <= to) list.push(e); });
    return list.sort((a, b) => a.date - b.date || (b.special - a.special) || (a.time || "99").localeCompare(b.time || "99"));
  }
  const evTime = e => e.closed ? "" : fmtTime(e.time);
  const evLabel = e => (e.time ? fmtTime(e.time) + " " : "") + e.title;
  // "Hora y lugar por confirmar" en vez de repetirlo dos veces
  const noPlace = e => /^(Lugar )?por confirmar$|^Location TBA$/i.test(e.place || "");
  const evInfo = (e, week) => {
    const both = !e.time && noPlace(e) && !e.closed;
    return [week ? evWeek(e) : "", both ? L("Hora y lugar por confirmar", "Time and place TBA") : evTime(e), both ? "" : e.place].filter(Boolean).join(" · ");
  };
  const evMeta = e => [evWeek(e), evTime(e)].filter(Boolean).join(" · ");
  const tentative = e => e.tentative ? `<span class="ev-tent">${L("Fecha tentativa", "Tentative date")}</span>` : "";
  function renderUpcoming() {
    $$("[data-upcoming]").forEach(g => {
      const now = churchNow(); const start = new Date(now); start.setHours(0, 0, 0, 0);
      const end = new Date(start); end.setDate(end.getDate() + 21);
      let evs = buildEvents(start, end).filter(e => {
        const [h, m] = (e.time && +e.last === +e.date ? e.time : "23:59").split(":").map(Number);
        const t = new Date(e.last); t.setHours(h, m); return t > now;
      });
      // Primero los eventos especiales, luego los servicios semanales que quepan
      const limit = +g.dataset.limit || 6;
      const specials = evs.filter(e => e.special);
      const regular = evs.filter(e => !e.special).slice(0, Math.max(2, limit - specials.length));
      evs = [...specials, ...regular].sort((a, b) => a.date - b.date).slice(0, limit);
      g.innerHTML = evs.map(e => `
        <a class="event-card${e.special ? ` special cat-${catOf(e)}` : ""}" href="eventos.html${e.special ? "#ano" : "#calendario"}">
          <div class="ev-head"><small>${MON_SHORT[e.date.getMonth()]}</small><b${+e.last !== +e.date ? ' class="is-range"' : ""}>${evDays(e)}</b><span>${evWeek(e)}</span></div>
          <div class="body">
            ${e.special ? `<span class="pill cat">${e.tag}</span>` : `<span class="pill">${L("Cada semana", "Every week")}</span>`}
            <h3>${e.title}</h3>
            <div class="meta"><span>${evInfo({ ...e, place: e.closed ? "" : e.place || "RDS Fort Myers" }, true)}</span>${tentative(e)}</div>
          </div>
        </a>`).join("");
    });
  }
  function initCalendar() {
    const host = $("[data-calendar]");
    if (!host) return;
    const title = $("[data-cal-title]");
    const agenda = $("[data-agenda]");
    let view = churchNow(); view = new Date(view.getFullYear(), view.getMonth(), 1);
    const today = churchNow(); today.setHours(0, 0, 0, 0);
    const draw = () => {
      const y = view.getFullYear(), m = view.getMonth();
      title.textContent = `${cap(MONTHS[m])} ${y}`;
      const first = new Date(y, m, 1);
      const gridStart = new Date(first); gridStart.setDate(1 - first.getDay());
      const gridEnd = new Date(gridStart); gridEnd.setDate(gridStart.getDate() + 41);
      const evs = buildEvents(gridStart, gridEnd);
      let html = DAYS_SHORT.map(d => `<div class="dow">${d}</div>`).join("");
      for (let i = 0; i < 42; i++) {
        const d = new Date(gridStart); d.setDate(gridStart.getDate() + i);
        const dayEvs = evs.filter(e => onDay(e, d));
        html += `<div class="day${d.getMonth() !== m ? " out" : ""}${d.getTime() === today.getTime() ? " today" : ""}">
          <span class="num">${d.getDate()}</span>
          ${dayEvs.map(e => `<span class="ev${e.special ? ` special cat-${catOf(e)}` : ""}${+e.last !== +e.date ? " is-long" : ""}" title="${[e.title, evMeta(e)].join(" · ")}">${evLabel(e)}</span>`).join("")}
        </div>`;
      }
      host.innerHTML = html;
      if (agenda) {
        const monthEvs = evs.filter(e => e.date <= new Date(y, m + 1, 0) && e.last >= first && e.last >= today);
        agenda.innerHTML = monthEvs.map(e => `
          <div class="agenda-item${e.special ? ` cat-${catOf(e)}` : ""}">
            <div class="d"><small>${DAYS_SHORT[e.date.getDay()]}</small><b${+e.last !== +e.date ? ' class="is-range"' : ""}>${evDays(e)}</b><small>${MON_SHORT[e.date.getMonth()]}</small></div>
            <div><h3>${e.title} ${e.special ? `<span class="pill cat">${e.tag}</span>` : ""} ${tentative(e)}</h3>${e.closed ? "" : `<p>${evInfo({ ...e, place: e.place || L("Santuario principal", "Main sanctuary") })}${e.desc ? " — " + e.desc : ""}</p>`}</div>
            ${e.closed ? "" : `<a class="btn btn-outline" href="${icsHref(e)}" download="rds-evento.ics">${L("Agregar al calendario", "Add to calendar")}</a>`}
          </div>`).join("") || `<p>${L("No hay más eventos este mes.", "No more events this month.")}</p>`;
      }
    };
    $("[data-cal-prev]").addEventListener("click", () => { view.setMonth(view.getMonth() - 1); draw(); });
    $("[data-cal-next]").addEventListener("click", () => { view.setMonth(view.getMonth() + 1); draw(); });
    $$("[data-view]").forEach(b => b.addEventListener("click", () => {
      $$("[data-view]").forEach(x => x.setAttribute("aria-pressed", x === b));
      $("[data-cal-wrap]").hidden = b.dataset.view !== "mes";
      $("[data-agenda-wrap]").hidden = b.dataset.view !== "lista";
    }));
    draw();
  }
  function icsHref(e) {
    const ymd = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const f = d => `${ymd(d)}T${String(d.getHours()).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}00`;
    let when;
    if (e.time && (!e.last || +e.last === +e.date)) {
      const [h, mi] = e.time.split(":").map(Number);
      const s = new Date(e.date); s.setHours(h, mi);
      const en = new Date(s.getTime() + (e.raw && e.raw.dur || 90) * 60000);
      when = [`DTSTART;TZID=${TZ}:${f(s)}`, `DTEND;TZID=${TZ}:${f(en)}`];
    } else {
      const next = new Date(e.last || e.date); next.setDate(next.getDate() + 1);
      when = [`DTSTART;VALUE=DATE:${ymd(e.date)}`, `DTEND;VALUE=DATE:${ymd(next)}`];
    }
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//RDS//ES", "BEGIN:VEVENT",
      ...when, `SUMMARY:${e.title} — ${L("Iglesia Rosa de Sarón", "Rosa de Sarón Church")}`,
      `LOCATION:${/confirmar|TBA/.test(e.place || "") ? e.place : /Downtown|Buckingham/.test(e.place || "") ? e.place : D.church.mapsQuery}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
  }

  /* ---------- El año completo (eventos.html#ano) ----------
     Los meses arriba, los ministerios como filtros, y la foto cambia con la actividad que se señala.
     Un enlace como eventos.html?ver=damas#ano abre la página ya filtrada. */
  const inCat = (e, c) => catOf(e) === c || (e.min || []).includes({ protemplo: "servicio", capacitacion: "discipulado" }[c] || c);
  function initYear() {
    const box = $("[data-year]");
    if (!box) return;
    const now = churchNow(); const today = new Date(now); today.setHours(0, 0, 0, 0);
    const left = D.events.map(evOf).filter(e => e.last >= today);
    if (!left.length) { box.closest("section").hidden = true; return; }
    const Y = left.reduce((a, e) => e.date < a.date ? e : a).date.getFullYear();
    const all = D.events.map(evOf).filter(e => e.date.getFullYear() === Y).sort((a, b) => a.date - b.date || (a.time || "99").localeCompare(b.time || "99"));
    const inMonth = (e, m) => e.date <= new Date(Y, m + 1, 0) && e.last >= new Date(Y, m, 1);
    $$("[data-year-n]").forEach(x => { x.textContent = Y; });
    let month = Y === now.getFullYear() ? now.getMonth() : 0, cat = "";
    while (month < 11 && !all.some(e => inMonth(e, month) && e.last >= today)) month++;
    const q = new URLSearchParams(location.search).get("ver");
    if (q && CATS[q]) cat = q;
    box.innerHTML = `
      <div class="yr-months" role="group" aria-label="${L("Meses", "Months")}">${MONTHS.map((n, m) => `<button type="button" data-m="${m}" aria-label="${cap(n)}"><b>${MON_SHORT[m]}</b><small>${all.filter(e => inMonth(e, m)).length}</small></button>`).join("")}</div>
      <div class="yr-cats" role="group" aria-label="${L("Filtrar por ministerio", "Filter by ministry")}"><button type="button" data-c="">${L("Todo", "All")}</button>${Object.keys(CATS).filter(c => all.some(e => inCat(e, c))).map(c => `<button type="button" class="cat-${c}" data-c="${c}">${CATS[c]}</button>`).join("")}</div>
      <div class="yr-body"><figure class="yr-stage" aria-hidden="true"><img alt=""><img alt=""><figcaption></figcaption></figure><div class="yr-side"><h3 class="yr-title" aria-live="polite"></h3><ol class="yr-list"></ol></div></div>`;
    const pics = $$(".yr-stage img", box), figc = $(".yr-stage figcaption", box), ol = $(".yr-list", box);
    let front = 0, shown = [], seq = 0;
    const stage = i => {
      const e = shown[i]; if (!e) return;
      $$("li", ol).forEach((li, j) => li.classList.toggle("is-on", j === i));
      const my = ++seq, im = new Image();
      im.onload = () => {
        if (my !== seq) return;
        front = 1 - front; pics[front].src = im.src;
        pics.forEach((p, j) => p.classList.toggle("is-on", j === front));
      };
      im.src = e.img;
      figc.className = `cat-${catOf(e)}`;
      figc.innerHTML = `<span class="yr-big">${evDays(e)}</span><span><small>${cap(MONTHS[e.date.getMonth()])}</small><b>${e.title}</b></span>`;
    };
    const draw = () => {
      shown = cat ? all.filter(e => inCat(e, cat)) : all.filter(e => inMonth(e, month));
      $$("[data-m]", box).forEach(b => {
        const m = +b.dataset.m; b.setAttribute("aria-pressed", !cat && m === month);
        b.classList.toggle("is-empty", !!cat && !shown.some(e => inMonth(e, m)));
      });
      $$("[data-c]", box).forEach(b => b.setAttribute("aria-pressed", b.dataset.c === cat));
      $(".yr-title", box).innerHTML = cat ? `${CATS[cat]} <span>${Y}</span>` : `${cap(MONTHS[month])} <span>${Y}</span>`;
      ol.classList.toggle("is-tight", shown.length > 6);
      ol.innerHTML = shown.map((e, i) => `
        <li class="cat-${catOf(e)}${e.last < today ? " is-past" : ""}${e.closed ? " is-closed" : ""}" style="--i:${Math.min(i, 8)}">
          <div class="yr-d"><b class="${+e.last !== +e.date ? "is-range" : ""}">${evDays(e)}</b><small>${cat ? MON_SHORT[e.date.getMonth()] : DAYS_SHORT[e.date.getDay()] + (+e.last !== +e.date ? "–" + DAYS_SHORT[e.last.getDay()] : "")}</small></div>
          <div class="yr-t"><span class="yr-tag">${e.tag}</span>${tentative(e)}<h4>${e.title}</h4><p>${e.closed ? L("Disfruta el día con tu familia.", "Enjoy the day with your family.") : evInfo(e, cat)}</p>${e.desc ? `<p class="yr-desc">${e.desc}</p>` : ""}</div>
          ${e.closed || e.last < today ? "" : `<a class="yr-add" href="${icsHref(e)}" download="rds-evento.ics" title="${L("Agregar a mi calendario", "Add to my calendar")}" aria-label="${L("Agregar a mi calendario", "Add to my calendar")}: ${e.title}">${I.calendar}</a>`}
        </li>`).join("");
      $$("li", ol).forEach((li, i) => { li.addEventListener("mouseenter", () => stage(i)); li.addEventListener("click", () => stage(i)); li.addEventListener("focusin", () => stage(i)); });
      stage(Math.max(0, shown.findIndex(e => e.last >= today)));
    };
    $$("[data-m]", box).forEach(b => b.addEventListener("click", () => { month = +b.dataset.m; cat = ""; draw(); }));
    $$("[data-c]", box).forEach(b => b.addEventListener("click", () => { cat = b.dataset.c; draw(); }));
    draw();
    if (location.hash === "#ano" && q) setTimeout(() => $("#ano").scrollIntoView(), 60);
  }

  /* ---------- Portada de Eventos: fotos que se funden y un calendario transparente ----------
     Cada foto trae el mes y el día de su evento (data.js → eventsHero). */
  function initEventsHero() {
    const hero = $("[data-ev-cover]");
    if (!hero) return;
    const today = churchNow(); today.setHours(0, 0, 0, 0);
    const all = D.events.map(evOf);
    const slides = (D.eventsHero || []).map(h => { const e = all.find(x => x.raw.date === h.date && !x.closed); return e && { e, img: asset(h.img) }; }).filter(s => s && s.e.last >= today);
    const cal = $(".ec-cal", hero), cap2 = $(".ec-next", hero), bg = $(".bg", hero);
    if (!slides.length) { cal.hidden = cap2.hidden = true; return; }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let k = -1, busy = false, hover = false, month = "";
    const show = n => {
      if (busy) return;
      busy = true;
      const s = slides[n], e = s.e, im = new Image();
      im.alt = "";
      const go = () => {
        busy = false; k = n;
        if (im.naturalWidth) {
          bg.appendChild(im); void im.offsetWidth; im.classList.add("on");
          $$("img", bg).slice(0, -2).forEach(x => x.remove());
        }
        const y = e.date.getFullYear(), m = e.date.getMonth(), key = y + "-" + m;
        const first = new Date(y, m, 1).getDay(), total = new Date(y, m + 1, 0).getDate();
        const mine = all.filter(x => !x.closed && x.date <= new Date(y, m, total) && x.last >= new Date(y, m, 1));
        let cells = "";
        for (let i = 0; i < 42; i++) {
          const d = i - first + 1, day = new Date(y, m, d), out = d < 1 || d > total;
          const other = !out && mine.some(x => onDay(x, day));
          cells += `<span class="${out ? "is-out" : onDay(e, day) ? "is-now" : other ? "has-ev" : ""}">${out ? "" : d}</span>`;
        }
        cal.className = `ec-cal cat-${catOf(e)}${key !== month ? " is-turn" : ""}`;
        month = key;
        cal.innerHTML = `<div class="ec-sheet"><p><b>${cap(MONTHS[m])}</b> ${y}</p><div class="ec-grid">${DAYS_SHORT.map(d => `<i>${d}</i>`).join("")}${cells}</div></div>`;
        cap2.className = `ec-next cat-${catOf(e)}`;
        cap2.innerHTML = `<span class="ec-day"><b>${evDays(e)}</b><small>${MON_SHORT[m]}</small></span><span class="ec-what"><b>${e.title}</b><small>${evInfo(e, true)}</small></span><a class="yr-add" href="${icsHref(e)}" download="rds-evento.ics" title="${L("Agregar a mi calendario", "Add to my calendar")}" aria-label="${L("Agregar a mi calendario", "Add to my calendar")}: ${e.title}">${I.calendar}</a>`;
        new Image().src = slides[(n + 1) % slides.length].img;   // deja lista la siguiente
      };
      im.onload = im.onerror = go; im.src = s.img;
    };
    show(0);
    if (still || slides.length < 2) return;
    // se detiene mientras la persona señala la actividad, para que alcance a tocar el botón
    cap2.addEventListener("mouseenter", () => { hover = true; }); cap2.addEventListener("mouseleave", () => { hover = false; });
    cap2.addEventListener("focusin", () => { hover = true; }); cap2.addEventListener("focusout", () => { hover = false; });
    setInterval(() => { if (!hover && !document.hidden && hero.getBoundingClientRect().bottom > 80) show((k + 1) % slides.length); }, 5000);
  }

  /* ---------- Inicio: bienvenida de los pastores y próximos encuentros ---------- */
  function initHome() {
    const box = $("[data-home-welcome]"), note = $("[data-welcome-note]");
    if (box && D.welcomeVideo) {
      const poster = $("img", box).getAttribute("src");
      box.classList.add("has-video");
      box.innerHTML = videoHTML(D.welcomeVideo, L("Un mensaje de nuestros pastores", "A message from our pastors"), { poster });
      initVideos(box);
    }
    if (note && tx(D, "welcomeNote")) { note.innerHTML = `<blockquote></blockquote>`; $("blockquote", note).textContent = tx(D, "welcomeNote"); }
    const sec = $("[data-home-next]");
    if (!sec) return;
    const today = churchNow(); today.setHours(0, 0, 0, 0);
    // actividades de nuestra iglesia (las de Sección y las capacitaciones quedan en el calendario)
    const list = D.events.map(evOf).filter(e => e.last >= today && !e.closed && !["seccion", "capacitacion"].includes(e.cat)).sort((a, b) => a.date - b.date).slice(0, 3);
    if (!list.length) { sec.hidden = true; return; }
    const cover = e => { const h = (D.eventsHero || []).find(x => x.date === e.raw.date); return h ? asset(h.img) : e.img; };
    $(".hn-grid", sec).innerHTML = list.map((e, i) => `
      <article class="hn-card cat-${catOf(e)} reveal ${i ? "reveal-d" + i : ""}" style="--i:${i}">
        <img src="${cover(e)}" alt="" loading="lazy">
        <span class="hn-date"><b class="${+e.last !== +e.date ? "is-range" : ""}">${evDays(e)}</b><small>${cap(MONTHS[e.date.getMonth()])}</small></span>
        <div class="hn-body"><small>${e.tag}</small><h3><a href="eventos.html#ano">${e.title}</a></h3><p>${evInfo(e, true)}</p>${tentative(e)}</div>
        <a class="yr-add" href="${icsHref(e)}" download="rds-evento.ics" title="${L("Agregar a mi calendario", "Add to my calendar")}" aria-label="${L("Agregar a mi calendario", "Add to my calendar")}: ${e.title}">${I.calendar}</a>
      </article>`).join("");
  }

  /* ---------- Fechas de cada ministerio (data-min-dates="damas" …) y próximo alcance ---------- */
  function renderMinistryDates() {
    const today = churchNow(); today.setHours(0, 0, 0, 0);
    const next = D.events.map(evOf).filter(e => e.last >= today && !e.closed).sort((a, b) => a.date - b.date);
    $$("[data-min-dates]").forEach(sec => {
      const k = sec.dataset.minDates, list = next.filter(e => (e.min || []).includes(k) || (sec.dataset.also || "").split(" ").includes(e.cat));
      if (!list.length) { sec.hidden = true; return; }
      const grid = $("[data-dates]", sec), max = +sec.dataset.max || 8;
      grid.classList.add("md-n" + Math.min(list.length, max));
      grid.innerHTML = list.slice(0, max).map((e, i) => `
        <a class="md-card cat-${catOf(e)} reveal ${i % 4 ? "reveal-d" + Math.min(i % 4, 3) : ""}" href="eventos.html${CATS[k] ? "?ver=" + k : ""}#ano">
          <img src="${e.img}" alt="" loading="lazy">
          <span class="md-date"><b class="${+e.last !== +e.date ? "is-range" : ""}">${evDays(e)}</b><small>${cap(MONTHS[e.date.getMonth()])}</small></span>
          <span class="md-body"><small>${e.tag}</small><b>${e.title}</b><span>${evInfo(e, true)}</span>${tentative(e)}</span>
        </a>`).join("");
    });
    $$("[data-next-cat]").forEach(box => {
      const e = next.find(x => x.cat === box.dataset.nextCat);
      if (!e) { box.hidden = true; return; }
      const when = e.date.toLocaleDateString(L("es-ES", "en-US"), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      box.innerHTML = `<small>${L("Próximo alcance", "Next outreach")}</small><b>${e.title}</b><span>${cap(when)}${e.place ? " · " + e.place : ""}</span>${tentative(e)}`;
    });
    // Servicio y ProTemplo: los próximos domingos de venta
    $$("[data-sv-sale]").forEach(box => {
      const list = next.filter(e => e.cat === "protemplo"); if (!list.length || (D.service && D.service.sale)) return;
      box.innerHTML = `<div class="sv-sale"><div><small>${L("Próximo domingo ProTemplo", "Next ProTemplo Sunday")}</small><h3>${EN ? `${MONTHS[list[0].date.getMonth()]} ${list[0].date.getDate()}` : `${list[0].date.getDate()} de ${MONTHS[list[0].date.getMonth()]}`}</h3></div>${list.length > 1 ? `<p><b>${L("Y después", "Then")}</b><br>${list.slice(1).map(e => dayMon(e.date)).join(" · ")}</p>` : ""}</div>`;
    });
  }

  /* ---------- Temas del mes y del año: se escoge el que toca según la fecha ---------- */
  function pickThemes() {
    const now = churchNow(), key = t => t.year * 12 + (t.month || 0);
    const pick = (list, k) => [...(list || [])].sort((a, b) => key(a) - key(b)).filter(t => key(t) <= k).pop() || (list || [])[0];
    D.monthTheme = pick(D.monthThemes, now.getFullYear() * 12 + now.getMonth());
    const y = D.yearTheme = pick(D.yearThemes, now.getFullYear() * 12);
    D.currentSeries = y && { ...y, note: `Tema ${y.year}`, note_en: `${y.year} theme` };
    const sec = $("[data-year-theme]");
    if (!sec || !y) return;
    $$("[data-yt]", sec).forEach(x => { x.textContent = x.dataset.yt === "year" ? y.year : tx(y, x.dataset.yt); });
    D.stepCards.yearTheme = y.photos;
    $("img", sec).src = `${B}assets/img/${y.photos[0]}.jpg`;
  }

  /* ---------- Tema del mes ---------- */
  function renderMonthTheme() {
    const t = D.monthTheme;
    if (!t) return;
    const now = churchNow();
    // Se muestra desde la última semana del mes anterior hasta el final del mes del tema
    const start = new Date(t.year, t.month, 1); start.setDate(start.getDate() - 7);
    const end = new Date(t.year, t.month + 1, 1);
    const active = now >= start && now < end;
    $$("[data-month-theme]").forEach(el => {
      if (!active) { el.hidden = true; return; }
      $$("[data-mt]", el).forEach(x => {
        const k = x.dataset.mt;
        if (k === "month") x.textContent = cap(MONTHS[t.month]);
        else if (k === "flyer") { x.src = asset(t.flyer); if (x.parentElement.dataset.lightbox !== undefined) x.parentElement.dataset.lightbox = asset(t.flyer); }
        else x.textContent = tx(t, k);
      });
      // Mes sin versículo: en su lugar va la frase del volante
      const bq = $("blockquote", el);
      if (bq && !t.verse) { if (t.note) bq.textContent = tx(t, "note"); else bq.hidden = true; }
      const list = $("[data-mt-events]", el);
      if (list) {
        const evs = D.events.filter(e => { const [y, m] = e.date.split("-").map(Number); return y === t.year && m - 1 === t.month; });
        list.innerHTML = evs.map(e => {
          const d = new Date(...e.date.split("-").map((n, i) => i === 1 ? n - 1 : +n));
          return `<li><span class="d${e.end ? " is-range" : ""}">${evDays(evOf(e))}</span><span><b>${tx(e, "title")}</b><small>${e.tag ? tx(e, "tag") + " · " : ""}${cap(DAYS[d.getDay()])}${e.time ? " · " + fmtTime(e.time) : ""}</small></span></li>`;
        }).join("");
      }
    });
  }

  /* ---------- Galería con lightbox ---------- */
  function initLightbox() {
    const lb = $(".lightbox");
    const items = $$("[data-lightbox]");
    if (!lb || !items.length) return;
    const img = $("img", lb);
    let idx = 0;
    const show = i => { idx = (i + items.length) % items.length; img.src = items[idx].dataset.lightbox; lb.classList.add("open"); };
    items.forEach((b, i) => b.addEventListener("click", () => show(i)));
    $(".close", lb).addEventListener("click", () => lb.classList.remove("open"));
    $(".prev", lb).addEventListener("click", () => show(idx - 1));
    $(".next", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", e => { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "ArrowLeft") show(idx - 1);
    });
  }

  /* ---------- Formularios: se envían solos al correo de la iglesia (FormSubmit) ----------
     Todos llegan a D.church.email. La PRIMERA vez que alguien envíe un formulario, FormSubmit
     manda un correo de activación a esa dirección: hay que abrirlo y tocar "Activate Form".
     Si el envío falla, se ofrece WhatsApp y el teléfono. */
  function initForms() {
    // edad mínima o máxima según la fecha de nacimiento (bautismo desde 12 años; presentación hasta 11)
    const age = v => { const b = new Date(v + "T12:00"), n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--; return a; };
    $$("input[data-min-age], input[data-max-age]").forEach(i => i.addEventListener("input", () => {
      const a = i.value ? age(i.value) : null, min = +i.dataset.minAge, max = i.dataset.maxAge === undefined ? Infinity : +i.dataset.maxAge;
      i.setCustomValidity(a !== null && (a < (min || 0) || a > max) ? i.dataset.ageMsg : "");
    }));
    const endpoint = `https://formsubmit.co/ajax/${D.church.email}`;
    $$("form[data-mailto]").forEach(f => {
      // Campo trampa para robots (las personas no lo ven)
      const hp = document.createElement("input");
      Object.assign(hp, { type: "text", name: "_honey", tabIndex: -1, autocomplete: "off" });
      hp.className = "hp-field"; hp.setAttribute("aria-hidden", "true"); f.appendChild(hp);
      // "Correo o teléfono": al menos uno de los campos con data-one-of
      const oneOf = $$("[data-one-of]", f);
      const checkOneOf = () => {
        const filled = oneOf.some(i => i.value.trim());
        oneOf.forEach(i => i.setCustomValidity(filled ? "" : L("Escribe tu correo o tu teléfono para poder contactarte.", "Enter your email or phone so we can reach you.")));
      };
      oneOf.forEach(i => i.addEventListener("input", checkOneOf)); if (oneOf.length) checkOneOf();
      let ok = $(".form-success", f);
      if (!ok) { ok = document.createElement("div"); ok.className = "form-success"; ok.setAttribute("role", "status"); ok.textContent = L("¡Gracias! Recibimos tu información.", "Thank you! We received your information."); f.appendChild(ok); }
      const err = document.createElement("div");
      err.className = "form-error"; err.setAttribute("role", "alert");
      err.innerHTML = `${L("No pudimos enviar tu mensaje. Escríbenos por", "We couldn't send your message. Message us on")} <a href="${waLink()}" target="_blank" rel="noopener">WhatsApp</a> ${L("o llámanos al", "or call us at")} <a href="${D.church.phoneHref}">${D.church.phone}</a>.`;
      f.appendChild(err);
      f.addEventListener("submit", async e => {
        if (f.getAttribute("action")) return; // usa otro servicio conectado
        e.preventDefault();
        const btn = $("button[type=submit]", f), label = btn ? btn.innerHTML : "";
        const data = { _subject: `${f.dataset.mailto} · RDS`, _template: "table", _captcha: "false", "Página": location.pathname.split("/").pop() || "index.html" };
        new FormData(f).forEach((v, k) => { if (String(v).trim()) data[k] = v; });
        ok.classList.remove("show"); err.classList.remove("show");
        if (btn) { btn.disabled = true; btn.textContent = L("Enviando…", "Sending…"); }
        try {
          const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
          const j = await r.json().catch(() => ({}));
          if (!r.ok || String(j.success) !== "true") throw new Error(j.message || r.status);
          f.reset(); if (oneOf.length) checkOneOf();
          f.classList.add("is-sent"); ok.classList.add("show");
          ok.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        } catch (x) {
          err.classList.add("show");
        } finally {
          if (btn) { btn.disabled = false; btn.innerHTML = label; }
        }
      });
    });
  }

  /* ---------- WhatsApp: enlace con mensaje listo y botón flotante ---------- */
  function waLink(visit) {
    const msg = visit ? tx(D.church, "whatsappVisitMsg") : tx(D.church, "whatsappMsg");
    return `https://wa.me/${D.church.whatsapp}?text=${encodeURIComponent(msg || "")}`;
  }
  function initWhatsApp() {
    if (!D.church.whatsapp) return;
    const visit = /visita\.html$/.test(location.pathname);
    $$("[data-wa]").forEach(a => { a.href = waLink(visit); a.target = "_blank"; a.rel = "noopener"; });
    const a = document.createElement("a");
    a.className = "wa-float"; a.href = waLink(visit); a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", L("Escríbenos por WhatsApp", "Message us on WhatsApp"));
    a.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.82.83-3.03-.2-.31a8.22 8.22 0 1 1 6.95 3.84Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.8 4.8 0 0 0 1 2.56 11 11 0 0 0 4.21 3.72c1.57.68 2.19.74 2.97.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z"/></svg><span>WhatsApp</span>';
    document.body.appendChild(a);
  }

  /* ---------- Rellenar datos de contacto ---------- */
  function fillData() {
    $$("[data-fill]").forEach(el => {
      const path = el.dataset.fill.split("."), last = path.pop();
      const v = tx(path.reduce((o, k) => o && o[k], D), last);
      if (v != null) el.textContent = v;
    });
    $$("[data-href]").forEach(el => {
      const v = el.dataset.href.split(".").reduce((o, k) => o && o[k], D);
      if (v) { el.href = v; if (el.hasAttribute("data-ext")) { el.target = "_blank"; el.rel = "noopener"; } }
    });
    $$("[data-icon]").forEach(el => el.innerHTML = I[el.dataset.icon] || "");
    $$(".socials:empty").forEach(el => el.innerHTML = socials());
  }

  /* ---------- Mapa animado: primero la Florida, al pasar sobre RDS se acerca y muestra la dirección ---------- */
  function initMapFx() {
    const q = encodeURIComponent(D.church.mapsQuery).replace(/%20/g, "+");
    const dir = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
    $$("[data-map-fx]").forEach(box => {
      box.innerHTML = `
        <iframe class="far" title="${L("Mapa de la Florida", "Map of Florida")}" loading="lazy" tabindex="-1" src="https://www.google.com/maps?q=${q}&z=6&output=embed"></iframe>
        <iframe class="near" title="${L("Mapa de Iglesia Rosa de Sarón", "Map of Rosa de Sarón Church")}" loading="lazy" tabindex="-1" src="https://www.google.com/maps?q=${q}&z=16&output=embed"></iframe>
        <div class="map-shield"></div>
        <span class="map-shine" aria-hidden="true"></span>
        <span class="map-glow" aria-hidden="true"></span>
        <span class="map-tag">Florida</span>
        <button class="beacon" type="button" aria-expanded="false" aria-label="${L("Ver la dirección de RDS", "Show the RDS address")}"><span class="ring"></span><span class="ring r2"></span><span class="core"></span><span class="lbl">RDS</span></button>
        <div class="map-card">
          <small>${L("Iglesia Rosa de Sarón", "Rosa de Sarón Church")}</small>
          <b>${D.church.address}</b>
          <span>${D.church.city}</span>
          <div class="row-actions"><a class="btn btn-gold" href="${dir}" target="_blank" rel="noopener">${L("Cómo llegar", "Get directions")}</a><button class="btn btn-outline map-back" type="button">${L("Ver Florida", "Back to Florida")}</button></div>
        </div>
        <span class="map-hint">${matchMedia("(hover: none)").matches ? L("Toca RDS", "Tap RDS") : L("Pasa el cursor sobre RDS", "Hover over RDS")}</span>`;
      const beacon = $(".beacon", box);
      const set = on => { box.classList.toggle("zoomed", on); beacon.setAttribute("aria-expanded", on); };
      beacon.addEventListener("mouseenter", () => set(true));
      beacon.addEventListener("focus", () => set(true));
      beacon.addEventListener("click", () => set(!box.classList.contains("zoomed")));
      box.addEventListener("mouseleave", () => set(false));
      $(".map-back", box).addEventListener("click", () => set(false));
      // El mapa se inclina suavemente siguiendo el cursor y la luz lo sigue (solo con mouse)
      if (matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        box.addEventListener("pointermove", e => {
          const r = box.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          box.style.transform = `perspective(1100px) rotateX(${(.5 - y) * 5}deg) rotateY(${(x - .5) * 6}deg)`;
          box.style.setProperty("--mx", `${x * 100}%`);
          box.style.setProperty("--my", `${y * 100}%`);
        });
        box.addEventListener("pointerleave", () => { box.style.transform = ""; });
      }
      // En el celular, la primera vez que el mapa aparece en pantalla, RDS da un "salto" para invitar a tocarlo
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(es => es.forEach(en => {
          if (en.isIntersecting) { box.classList.add("in-view"); io.disconnect(); }
        }), { threshold: .5 });
        io.observe(box);
      }
    });
  }

  /* ---------- Inicio: fotos de fondo que pasan como un video ----------
     La primera foto viene en el HTML; las demás (data.js → heroPhotos) se cargan una a una,
     justo antes de mostrarse. Cada foto entra con un fundido y un movimiento lento distinto. */
  function initHeroReel() {
    const pin = $("[data-hero-reel]");
    if (!pin) return;
    const first = $(".hl-slide", pin);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const names = (D.heroPhotos || []).slice(1);
    if (still || !names.length) return;   // sin movimiento: se queda la primera foto

    const HOLD = 3000, FADE = 1100;   // cada foto ~3 s; fundido de ~1 s
    const total = names.length + 1;
    const slides = [first];
    const skip = new Set();           // videos que el teléfono no deja reproducir: se saltan
    const make = item => {
      let p;
      if (item && item.video) {       // video: sin sonido, en línea, se reproduce completo
        p = document.createElement("div");
        p.className = "hl-slide is-video";
        const v = document.createElement("video");
        v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = "auto";
        v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
        if (item.pos) v.style.objectPosition = item.pos;
        v.src = `${B}assets/video/${item.video}.mp4`;
        p.appendChild(v);
        v.load();
      } else {
        p = document.createElement("picture");
        p.className = "hl-slide";
        p.innerHTML = `<source media="(max-width: 700px)" srcset="${B}assets/img/inicio/${item}-m.jpg">` +
          `<img src="${B}assets/img/inicio/${item}.jpg" alt="" decoding="async">`;
      }
      first.parentNode.appendChild(p);
      return p;
    };
    const media = p => $("video, img", p);
    const ready = p => { const m = media(p); return m.tagName === "VIDEO" ? m.readyState >= 3 : m.complete && m.naturalWidth > 0; };

    let cur = 0, timer = 0, waited = 0;
    const kinds = ["", "k2", "k3", "k4"];
    const run = (p, i) => { p.classList.remove("run", "k2", "k3", "k4"); void p.offsetWidth; p.classList.add("run"); if (kinds[i % 4]) p.classList.add(kinds[i % 4]); };
    run(first, 0);

    const preload = i => { if (i > 0 && i < total && !slides[i]) slides[i] = make(names[i - 1]); };
    preload(1); preload(2);

    const after = n => { let k = (n + 1) % total; while (skip.has(k) && k !== cur) k = (k + 1) % total; return k; };
    const next = () => {
      const n = after(cur);
      preload(n);
      const to = slides[n];
      if (!ready(to)) {                                   // aún cargando: esperar un poco
        waited += 700;
        if (waited > 4000 && to.classList.contains("is-video")) { skip.add(n); waited = 0; }
        timer = setTimeout(next, 700); return;
      }
      waited = 0;
      const from = slides[cur];
      const vid = $("video", to);
      let hold = HOLD;
      if (vid) {
        vid.currentTime = 0;
        const pr = vid.play();
        if (pr && pr.catch) pr.catch(() => { skip.add(n); clearTimeout(timer); timer = setTimeout(next, 200); });
        hold = Math.max(HOLD, vid.duration * 1000 - FADE / 2);   // el video se ve completo
      }
      run(to, n);
      to.classList.add("on");
      from.classList.remove("on");
      setTimeout(() => {
        if (from.classList.contains("on")) return;
        from.classList.remove("run");
        const fv = $("video", from); if (fv) fv.pause();
      }, FADE + 100);
      cur = n;
      preload(after(n)); preload((after(n) + 1) % total);   // con 3 s por foto, cargar dos por delante
      timer = setTimeout(next, hold);
    };
    timer = setTimeout(next, HOLD);

    // Pausa cuando la pestaña no está visible
    document.addEventListener("visibilitychange", () => {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(next, HOLD / 2);
    });
  }

  /* ---------- Tarjeta con fotos que se funden una en otra (Inicio → Bautismo) ----------
     <a data-cycle="bautismo"> toma las fotos de D.baptismCards y cambia cada ~3 s,
     empezando por la foto que ya trae la tarjeta. Solo avanza cuando la tarjeta se ve. */
  function initCycle() {
    $$("[data-cycle]").forEach((card, ci) => {
      const list = { bautismo: D.baptismCards, ninos: D.kidsCards, kidsHero: D.kidsHero, discHero: D.discHero, discTaller: D.discTaller, giveHero: D.giveHero, minHero: D.minHero, aboutHero: D.aboutHero, yaHero: D.yaHero, matHero: D.marriage && D.marriage.hero, evHero: D.evangelism && D.evangelism.hero, miHero: D.missions && D.missions.hero, ujHero: D.ushers && D.ushers.hero, cbHero: D.men && D.men.hero, adHero: D.worship && D.worship.hero, hoHero: D.hospitality && D.hospitality.hero, aboutStory: D.aboutStory, giveServe: D.giveServe }[card.dataset.cycle] || (D.stepCards || {})[card.dataset.cycle] || (D.minMosaic || {})[card.dataset.cycle] || ((D.women || {}).petals || {})[card.dataset.cycle]
        || (card.dataset.slides && card.dataset.slides.split("|"))
        || (/^mi-\d+$/.test(card.dataset.cycle) && ((D.missions.projects || [])[+card.dataset.cycle.slice(3)] || {}).slides) || [];
      const first = $("img", card);
      if (!first || list.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const dir = card.dataset.dir || card.dataset.cycle;
      const start = Math.max(0, list.findIndex(n => first.getAttribute("src").includes(n)));
      const order = list.slice(start).concat(list.slice(0, start));
      first.classList.add("cy", "on");
      const imgs = [first];
      const get = i => {
        if (!imgs[i]) {
          const im = document.createElement("img");
          im.className = "cy"; im.alt = ""; im.decoding = "async";
          im.src = `${B}assets/img/${dir}/${order[i]}.jpg`;
          card.insertBefore(im, first);
          imgs[i] = im;
        }
        return imgs[i];
      };
      let k = 0;
      const seen = () => { const r = card.getBoundingClientRect(); return !document.hidden && r.bottom > 0 && r.top < innerHeight; };
      // cada tarjeta empieza un poco después que la anterior, para que no cambien todas a la vez
      setTimeout(() => setInterval(() => {
        if (!seen()) return;
        const n = (k + 1) % order.length, next = get(n);
        get((n + 1) % order.length); // deja lista la siguiente
        if (!next.complete) return;   // espera a que cargue
        imgs[k].classList.remove("on");
        next.classList.add("on");
        k = n;
      }, 3000), ci * 650);   // cada foto ~3 s (igual que la portada y los arcos)
    });
  }

  /* ---------- Planifica tu visita: arco de fotos y videos que gira ----------
     Las tarjetas se colocan sobre una curva (como una rueda) y cada ~3 s avanzan un lugar.
     Al pasar el mouse se detiene; tocar una tarjeta de un lado la trae al centro.
     Los videos solo se cargan y reproducen cuando están cerca del centro. */
  function initArc() {
    const box = $("[data-arc]");
    // data-arc="bautismo" usa las fotos del bautismo; sin valor, las de Planifica tu visita
    const set = box && box.dataset.arc === "bautismo" ? { list: D.baptismCards, dir: "bautismo" } : { list: D.visitCards, dir: "visita" };
    const items = set.list || [];
    if (!box || !items.length) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = items.length;
    const floor = document.createElement("div");
    floor.className = "arc-floor";
    box.appendChild(floor);
    const cards = items.map((it, i) => {
      const c = document.createElement("div");
      c.className = "arc-card";
      if (it && it.video) {
        const v = document.createElement("video");
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = "none";
        v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
        if (it.pos) v.style.objectPosition = it.pos;
        v.dataset.src = `${B}assets/video/${it.video}.mp4`;
        c.appendChild(v);
      } else {
        c.innerHTML = `<img src="${B}assets/img/${set.dir}/${it}.jpg" alt="" loading="${i < 4 || i > N - 3 ? "eager" : "lazy"}" decoding="async">`;
      }
      c.addEventListener("click", () => { k = i; place(); restart(); });
      box.appendChild(c);
      return c;
    });

    let k = 0, timer = 0, geo = null, hover = false;
    const inView = () => { const r = box.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    const measure = () => {
      const W = box.clientWidth, narrow = W < 700;
      const cw = narrow ? W * 0.74 : Math.min(420, Math.max(250, W * 0.24));
      const ch = cw * 0.75;
      const th = (narrow ? 18 : 15) * Math.PI / 180;           // ángulo entre tarjetas
      const R = (narrow ? 1.1 : 1.18) * cw / th;                // radio de la rueda
      const Rw = R - ch * 0.25;                                 // el blanco pasa a 3/4 de la tarjeta del centro
      const cy = ch / 2 + R;
      const edgeY = cy - Math.sqrt(Math.max(Rw * Rw - (W / 2) ** 2, 0));
      box.style.height = Math.max(ch * 1.15, edgeY + 24) + "px";
      Object.assign(floor.style, { width: 2 * Rw + "px", height: 2 * Rw + "px", marginLeft: -Rw + "px", top: cy - Rw + "px" });
      cards.forEach(c => { c.style.width = cw + "px"; c.style.marginLeft = -cw / 2 + "px"; });
      geo = { W, cw, th, R };
    };
    const place = () => {
      const { W, cw, th, R } = geo;
      const seen = inView();
      cards.forEach((c, i) => {
        let s = ((i - k) % N + N) % N;
        if (s > N / 2) s -= N;                                  // lugar: …-2, -1, 0 (centro), 1, 2…
        const a = s * th, x = R * Math.sin(a), y = R * (1 - Math.cos(a));
        const off = Math.abs(x) - cw * 0.75 > W / 2;
        c.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(a * 180 / Math.PI).toFixed(2)}deg)`;
        c.style.zIndex = 10 - Math.abs(s);
        c.classList.toggle("off", off);
        const v = $("video", c);
        if (v) {
          const near = Math.abs(s) <= 2 && !off;
          if (near && !v.src) { v.src = v.dataset.src; v.preload = "auto"; }
          if (near && seen && !still) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
        }
      });
    };
    const step = () => { if (!inView()) return; k = (k + 1) % N; place(); };   // fuera de pantalla: no gira
    const restart = () => { clearInterval(timer); if (!still && !hover && !document.hidden) timer = setInterval(step, 3000); };

    measure(); place();
    // primera colocación sin animación
    cards.forEach(c => { c.style.transition = "none"; });
    requestAnimationFrame(() => cards.forEach(c => { c.style.transition = ""; }));
    let rt = 0;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { measure(); place(); }, 150); });
    // con mouse: se detiene mientras el cursor está encima (en celular no aplica)
    box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hover = true; restart(); } });
    box.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { hover = false; restart(); } });
    document.addEventListener("visibilitychange", restart);
    let st = 0;
    addEventListener("scroll", () => { clearTimeout(st); st = setTimeout(place, 200); }, { passive: true });   // videos: pausa/reanuda
    restart();
  }

  /* ---------- Efectos: luz que sigue el cursor en tarjetas + barra de progreso ---------- */
  function initFx() {
    // En celular y tabletas (pantalla táctil o angosta) no hay mouse:
    // la tarjeta o puerta que pasa por el centro de la pantalla se enciende / se abre sola.
    const touchLike = () => matchMedia("(hover: none), (pointer: coarse), (max-width: 900px)").matches;
    const groups = [[$$(".hl-fam"), "is-lit"], [$$(".vx-5 article"), "is-lit"], [$$(".door-card"), "is-open"]].filter(([els]) => els.length);
    if (groups.length) {
      let ticking = false;
      const light = () => {
        ticking = false;
        const on = touchLike(), mid = innerHeight / 2;
        groups.forEach(([els, cls]) => {
          let best = null, dist = innerHeight * 0.3; // solo si alguna está cerca del centro
          if (on) els.forEach(c => {
            const r = c.getBoundingClientRect();
            const d = r.top <= mid && r.bottom >= mid ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
            if (d < dist) { dist = d; best = c; }
          });
          els.forEach(c => { if (!c.dataset.entering) c.classList.toggle(cls, c === best); });
        });
      };
      const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(light); setTimeout(() => ticking && light(), 120); } };
      addEventListener("scroll", queue, { passive: true });
      addEventListener("resize", queue, { passive: true });
      light();
    }
    // Puertas con página: primero se abre la puerta y luego se entra
    $$("a.door-card").forEach(a => a.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      const wasOpen = a.matches(":hover") && !touchLike() || a.classList.contains("is-open");
      a.dataset.entering = "1";
      a.classList.add("is-open", "is-entering");
      setTimeout(() => { location.href = a.href; }, wasOpen ? 450 : 1000);
    }));
    addEventListener("pageshow", e => { if (e.persisted) $$(".door-card.is-entering").forEach(a => { a.classList.remove("is-entering"); delete a.dataset.entering; }); });
    // Puertas: el portal se inclina con el cursor y el túnel interior se desplaza más que el marco (ilusión de profundidad)
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) $$(".door-card").forEach(c => {
      const d = $(".door", c);
      c.addEventListener("pointermove", e => {
        if (e.pointerType !== "mouse") return;
        const r = d.getBoundingClientRect();
        d.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5).toFixed(3));
        d.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5).toFixed(3));
      });
      c.addEventListener("pointerleave", () => { d.style.setProperty("--px", 0); d.style.setProperty("--py", 0); });
    });
    const sel = ".bp-item, .step-card, .min-card, .event-card, .give-card, .card, .expect-mini article, .expect article, .mvv article";
    document.addEventListener("pointermove", e => {
      const c = e.target.closest && e.target.closest(sel);
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
    // Fotos interactivas: se inclinan siguiendo el cursor y crecen (pastores y liderazgo)
    if (matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $$(".tilt").forEach(el => {
        const scale = el.classList.contains("lead-photo") ? 1.04 : 1.07;
        el.addEventListener("pointermove", e => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          el.style.transition = "transform .12s ease-out, box-shadow .45s";
          el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 10}deg) rotateY(${(x - .5) * 12}deg) scale(${scale})`;
          el.style.setProperty("--gx", `${x * 100}%`);
          el.style.setProperty("--gy", `${y * 100}%`);
        });
        el.addEventListener("pointerleave", () => { el.style.transition = ""; el.style.transform = ""; });
      });
    }
    const header = null;
    if (header) {
      const bar = document.createElement("span");
      bar.className = "progress";
      header.appendChild(bar);
      const upd = () => {
        const h = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      };
      upd();
      addEventListener("scroll", upd, { passive: true });
    }
  }

  /* ---------- Biblia en un año ----------
     Plan propio de RDS (toda la Biblia en 365 días):
     · Antiguo Testamento (sin Salmos ni Proverbios): 2 o 3 capítulos al día
     · Nuevo Testamento: 1 capítulo de lunes a viernes (260 capítulos = 260 días hábiles)
     · Salmos: 1 al día, en ciclo · Proverbios: el capítulo que corresponde al día del mes
     Cada lectura se abre en BibleGateway en una pestaña nueva. */
  const BOOKS_OT = [["Génesis","Genesis",50],["Éxodo","Exodus",40],["Levítico","Leviticus",27],["Números","Numbers",36],["Deuteronomio","Deuteronomy",34],["Josué","Joshua",24],["Jueces","Judges",21],["Rut","Ruth",4],["1 Samuel","1 Samuel",31],["2 Samuel","2 Samuel",24],["1 Reyes","1 Kings",22],["2 Reyes","2 Kings",25],["1 Crónicas","1 Chronicles",29],["2 Crónicas","2 Chronicles",36],["Esdras","Ezra",10],["Nehemías","Nehemiah",13],["Ester","Esther",10],["Job","Job",42],["Eclesiastés","Ecclesiastes",12],["Cantares","Song of Songs",8],["Isaías","Isaiah",66],["Jeremías","Jeremiah",52],["Lamentaciones","Lamentations",5],["Ezequiel","Ezekiel",48],["Daniel","Daniel",12],["Oseas","Hosea",14],["Joel","Joel",3],["Amós","Amos",9],["Abdías","Obadiah",1],["Jonás","Jonah",4],["Miqueas","Micah",7],["Nahúm","Nahum",3],["Habacuc","Habakkuk",3],["Sofonías","Zephaniah",3],["Hageo","Haggai",2],["Zacarías","Zechariah",14],["Malaquías","Malachi",4]];
  const BOOKS_NT = [["Mateo","Matthew",28],["Marcos","Mark",16],["Lucas","Luke",24],["Juan","John",21],["Hechos","Acts",28],["Romanos","Romans",16],["1 Corintios","1 Corinthians",16],["2 Corintios","2 Corinthians",13],["Gálatas","Galatians",6],["Efesios","Ephesians",6],["Filipenses","Philippians",4],["Colosenses","Colossians",4],["1 Tesalonicenses","1 Thessalonians",5],["2 Tesalonicenses","2 Thessalonians",3],["1 Timoteo","1 Timothy",6],["2 Timoteo","2 Timothy",4],["Tito","Titus",3],["Filemón","Philemon",1],["Hebreos","Hebrews",13],["Santiago","James",5],["1 Pedro","1 Peter",5],["2 Pedro","2 Peter",3],["1 Juan","1 John",5],["2 Juan","2 John",1],["3 Juan","3 John",1],["Judas","Jude",1],["Apocalipsis","Revelation",22]];
  const chaptersOf = books => books.flatMap(([es, en, n]) => Array.from({ length: n }, (_, i) => [es, en, i + 1]));
  const OT_CH = chaptersOf(BOOKS_OT), NT_CH = chaptersOf(BOOKS_NT);
  const BIBLE_VERSIONS = EN ? [["NIV", "NIV"], ["NLT", "NLT"], ["KJV", "KJV"]] : [["RVR1960", "RVR1960"], ["NVI", "NVI"], ["NTV", "NTV"]];
  const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function passage(list) {
    const groups = [];
    list.forEach(([es, en, c]) => {
      const g = groups[groups.length - 1];
      if (g && g.en === en && g.to === c - 1) g.to = c; else groups.push({ es, en, from: c, to: c });
    });
    const part = (g, name, dash) => `${name} ${g.from}${g.to > g.from ? dash + g.to : ""}`;
    return {
      label: groups.map(g => part(g, EN ? g.en : g.es, "–")).join("; "),
      query: groups.map(g => part(g, g.en, "-")).join("; ")
    };
  }
  function readingsFor(date) {
    const start = new Date(date.getFullYear(), 0, 1);
    const idx = Math.min(364, Math.round((new Date(date.getFullYear(), date.getMonth(), date.getDate()) - start) / 864e5));
    const ot = OT_CH.slice(Math.floor(OT_CH.length * idx / 365), Math.floor(OT_CH.length * (idx + 1) / 365));
    let wd = 0;
    for (let i = 0; i < idx; i++) { const d = new Date(start); d.setDate(1 + i); if (d.getDay() % 6) wd++; }
    const weekday = date.getDay() % 6 !== 0;
    const list = [{ k: "ot", t: L("Antiguo Testamento", "Old Testament"), ...passage(ot) }];
    if (weekday && wd < NT_CH.length) list.push({ k: "nt", t: L("Nuevo Testamento", "New Testament"), ...passage([NT_CH[wd]]) });
    list.push({ k: "ps", t: L("Salmo", "Psalm"), ...passage([[L("Salmos", "Psalm"), "Psalm", (idx % 150) + 1]]) });
    list.push({ k: "pr", t: L("Proverbio", "Proverb"), ...passage([[L("Proverbios", "Proverbs"), "Proverbs", date.getDate()]]) });
    return list;
  }
  function initBiblePlan() {
    const host = $("[data-bible]");
    if (!host) return;
    const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
    let version = store("rds-biblia-version") || BIBLE_VERSIONS[0][0];
    if (!BIBLE_VERSIONS.some(([v]) => v === version)) version = BIBLE_VERSIONS[0][0];
    const today = churchNow(); today.setHours(0, 0, 0, 0);
    const fromHash = () => { const m = location.hash.match(/^#(\d{4})-(\d{2})-(\d{2})$/); return m ? new Date(+m[1], m[2] - 1, +m[3]) : new Date(today); };
    let day = fromHash();
    const url = q => `https://www.biblegateway.com/passage/?search=${encodeURIComponent(q)}&version=${version}`;
    const fmtDay = (d, long) => long
      ? (EN ? `${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}` : `${cap(DAYS[d.getDay()])} ${d.getDate()} de ${MONTHS[d.getMonth()]}`)
      : (EN ? `${MON_SHORT[d.getMonth()]} ${d.getDate()}` : `${d.getDate()} ${MON_SHORT[d.getMonth()].toLowerCase()}`);
    const shift = n => { const d = new Date(day); d.setDate(d.getDate() + n); return d; };
    const done = () => store("rds-biblia") || {};
    const ext = ` target="_blank" rel="noopener"`;
    const midDay = d => (EN ? fmtDay(d, true) : fmtDay(d, true).replace(/^./, c => c.toLowerCase())); // fecha dentro de una oración
    const paras = t => (t || "").split(/\n\s*\n/).map(p => `<p>${p}</p>`).join("");
    // Devocional del día (formato de serie: pasaje + introducción + pensamiento; o formato sencillo: versículo + texto)
    // Días publicados de una serie (solo hasta hoy) y la serie anterior, para navegar entre devocionales
    const seriesNav = (dev, key) => {
      if (!dev.series) return "";
      const keys = Object.keys(D.devotionals).sort();
      const mine = keys.filter(k => D.devotionals[k].series === dev.series);
      const chips = mine.map(k => {
        const n = D.devotionals[k].n || mine.indexOf(k) + 1;
        if (k === key) return `<span class="is-on" aria-current="page">${L("Día", "Day")} ${n}</span>`;
        return k <= ymd(today) ? `<a href="#${k}">${L("Día", "Day")} ${n}</a>` : `<span class="is-off" title="${L("Aún no disponible", "Not available yet")}">${L("Día", "Day")} ${n}</span>`;
      }).join("");
      const before = keys.filter(k => k < mine[0] && D.devotionals[k].series);
      const prevSeries = before.length ? D.devotionals[before[before.length - 1]].series : null;
      const prevFirst = prevSeries && keys.find(k => D.devotionals[k].series === prevSeries);
      const ps = prevSeries && D.devotionalSeries && D.devotionalSeries[prevSeries];
      return `<nav class="bp-dev-nav" aria-label="${L("Días de la serie", "Series days")}">
        <div class="bp-dev-days">${chips}</div>
        ${prevFirst ? `<a class="bp-dev-prev" href="#${prevFirst}"><span class="chev chev-l" aria-hidden="true"></span>${L("Serie anterior", "Previous series")}: <b>${ps ? tx(ps, "title") : ""}</b></a>` : ""}
      </nav>`;
    };
    // Compartir e imprimir
    const devLink = key => location.href.split("#")[0] + "#" + key;
    const shareText = dev => {
      const p = tx(dev, "passage") || tx(dev, "ref") || "";
      return `${L("Devocional del día", "Daily devotional")}: ${tx(dev, "title") || ""}${p ? `\n📖 ${p}` : ""}\n— Iglesia Rosa de Sarón · Fort Myers`;
    };
    const devTools = (dev, key) => {
      const link = devLink(key), text = shareText(dev);
      const full = `${text}\n\n${L("Léelo aquí", "Read it here")}: ${link}`;
      return `<div class="bp-dev-tools">
        <button type="button" class="bp-tool" data-share aria-expanded="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v13M7 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${L("Compartir", "Share")}</button>
        <button type="button" class="bp-tool" data-print><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>${L("Imprimir", "Print")}</button>
        <div class="bp-share-menu" hidden>
          <a href="https://wa.me/?text=${encodeURIComponent(full)}" target="_blank" rel="noopener">WhatsApp</a>
          <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}" target="_blank" rel="noopener">Facebook</a>
          <a href="mailto:?subject=${encodeURIComponent(L("Devocional RDS", "RDS devotional") + ": " + (tx(dev, "title") || ""))}&body=${encodeURIComponent(full)}">${L("Correo", "Email")}</a>
          <button type="button" data-copy="${link}">${L("Copiar enlace", "Copy link")}</button>
        </div>
      </div>`;
    };
    const bindDevTools = (dev, key) => {
      const share = $("[data-share]", host), menu = $(".bp-share-menu", host);
      if (!share) return;
      share.addEventListener("click", async () => {
        if (navigator.share && matchMedia("(pointer: coarse)").matches) {
          try { await navigator.share({ title: tx(dev, "title") || "Devocional RDS", text: shareText(dev), url: devLink(key) }); } catch (e) { /* cancelado */ }
          return;
        }
        menu.hidden = !menu.hidden;
        share.setAttribute("aria-expanded", String(!menu.hidden));
      });
      $$("[data-copy]", host).forEach(b => b.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(b.dataset.copy); } catch (e) {
          const t = document.createElement("textarea"); t.value = b.dataset.copy; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
        }
        b.textContent = L("¡Enlace copiado!", "Link copied!");
        setTimeout(() => { b.textContent = L("Copiar enlace", "Copy link"); }, 2000);
      }));
      $("[data-print]", host).addEventListener("click", () => {
        document.documentElement.classList.add("print-dev");
        addEventListener("afterprint", () => document.documentElement.classList.remove("print-dev"), { once: true });
        window.print();
      });
    };
    document.addEventListener("click", e => {
      const m = $(".bp-share-menu:not([hidden])", host);
      if (m && !e.target.closest(".bp-dev-tools")) { m.hidden = true; $("[data-share]", host).setAttribute("aria-expanded", "false"); }
    });
    const devHTML = (dev, key) => {
      const se = dev.series && D.devotionalSeries && D.devotionalSeries[dev.series];
      const shown = (tx(dev, "passage") || "").split(";").map(s => s.trim()).filter(Boolean);
      const query = (dev.passage_en || dev.passage || "").split(";").map(s => s.trim()).filter(Boolean);
      const printDate = fmtDay(new Date(...key.split("-").map((n, i) => i === 1 ? n - 1 : +n)), true);
      // Dos columnas en computadora: a la izquierda título, pasaje y lema; a la derecha el texto
      return `<article class="bp-dev${se ? " has-series" : ""}" id="devocional">
        <div class="bp-print-brand" aria-hidden="true">
          <img src="${B}assets/img/logo-rds.png" alt="">
          <div><b>Iglesia Rosa de Sarón</b><span>${L("Devocional del día", "Daily devotional")} · ${printDate}</span></div>
        </div>
        <div class="bp-dev-side">
          <div class="bp-dev-head">
            <span class="bp-kind">${L("Devocional del día", "Daily devotional")}</span>
            ${se ? `<span class="bp-series">${L("Serie", "Series")}: <b>${tx(se, "title")}</b>${dev.n ? ` · ${dev.n} ${L("de", "of")} ${se.days || 7}` : ""}</span>` : ""}
          </div>
          <h2>${tx(dev, "title") || L("Devocional del día", "Daily devotional")}</h2>
          ${dev.author ? `<p class="bp-by">${L("por", "by")} ${dev.author}</p>` : ""}
          ${tx(dev, "verse") ? `<blockquote class="bp-verse">“${tx(dev, "verse")}”${tx(dev, "ref") ? `<cite>${tx(dev, "ref")}</cite>` : ""}</blockquote>` : ""}
          ${shown.length ? `<div class="bp-passage"><span>${L("Pasaje bíblico", "Bible passage")}</span>${shown.map((p, i) => `<a href="${url(query[i] || p)}"${ext}>${p}<span class="bp-ext" aria-hidden="true">↗</span></a>`).join("")}</div>` : ""}
          ${devTools(dev, key)}
          ${se && se.motto ? `<blockquote class="bp-motto">«${tx(se, "motto")}»${tx(se, "mottoVerse") ? `<span class="bp-motto-verse">${tx(se, "mottoVerse")}</span>` : ""}${tx(se, "mottoRef") ? `<cite>${tx(se, "mottoRef")}</cite>` : ""}</blockquote>` : ""}
        </div>
        <div class="bp-dev-body">
          ${tx(dev, "intro") ? `<h3>${L("Introducción para reflexionar", "Introduction to reflect on")}</h3>${paras(tx(dev, "intro"))}` : ""}
          ${tx(dev, "thought") ? `<h3>${L("Pensamiento inspiracional y profético para vivir", "Inspirational and prophetic thought to live by")}</h3>${paras(tx(dev, "thought"))}` : ""}
          ${paras(tx(dev, "text"))}
          ${seriesNav(dev, key)}
        </div>
        <p class="bp-print-foot">${L("Lee el devocional de cada día en", "Read each day's devotional at")} <b>${devLink(key).split("#")[0].replace(/^https?:\/\//, "")}</b> · Iglesia Rosa de Sarón · Fort Myers, FL</p>
      </article>`;
    };
    // Si hoy no hay devocional, avisa cuándo empieza la próxima serie (si es dentro de 7 días)
    const nextSeries = () => {
      if (day.getTime() !== today.getTime() || !D.devotionals) return "";
      const lim = new Date(today); lim.setDate(lim.getDate() + 7);
      const k = Object.keys(D.devotionals).filter(k => k > ymd(today) && k <= ymd(lim)).sort()[0];
      if (!k) return "";
      const dv = D.devotionals[k], se = dv.series && D.devotionalSeries && D.devotionalSeries[dv.series];
      const start = new Date(...k.split("-").map((n, i) => i === 1 ? n - 1 : +n));
      return `<div class="bp-soon bp-next">
        <span class="bp-kind">${L("Próxima serie devocional", "Next devotional series")}</span>
        <b>${se ? tx(se, "title") : tx(dv, "title")}</b>
        ${se && se.subtitle ? `<span>${tx(se, "subtitle")}</span>` : ""}
        <span>${L("Comienza el", "Starts")} ${midDay(start)}.</span>
      </div>`;
    };
    const draw = () => {
      const list = readingsFor(day);
      const key = ymd(day);
      const marks = done()[key] || [];
      const full = list.map(r => r.query).join("; ");
      const all = done();
      const year = String(day.getFullYear());
      const daysDone = Object.keys(all).filter(k => k.startsWith(year) && (all[k] || []).length >= readingsFor(new Date(...k.split("-").map((n, i) => i === 1 ? n - 1 : +n))).length).length;
      const isToday = day.getTime() === today.getTime();
      const dev = key <= ymd(today) && D.devotionals && D.devotionals[key];
      const devSoon = !dev && key > ymd(today) && D.devotionals && D.devotionals[key];
      $$("[data-bible-links]").forEach(ul => {
        ul.innerHTML = list.map(r => `<li><a href="${url(r.query)}"${ext}>${r.label}</a></li>`).join("") +
          `<li><a href="${url(full)}"${ext}>${L("Día completo", "Full day")}</a></li>`;
      });
      host.innerHTML = `
        <div class="container">
          <div class="bp-toolbar">
            <div class="bp-days">
              <button type="button" class="bp-day" data-shift="-1" aria-label="${L("Día anterior", "Previous day")}"><span class="chev chev-l" aria-hidden="true"></span>${fmtDay(shift(-1))}</button>
              <span class="bp-day is-on" aria-current="date">${fmtDay(day)}</span>
              <button type="button" class="bp-day" data-shift="1" aria-label="${L("Día siguiente", "Next day")}">${fmtDay(shift(1))}<span class="chev chev-r" aria-hidden="true"></span></button>
              ${isToday ? "" : `<button type="button" class="bp-today" data-today>${L("Volver a hoy", "Back to today")}</button>`}
            </div>
            <div class="bp-versions" role="group" aria-label="${L("Versión de la Biblia", "Bible version")}">
              ${BIBLE_VERSIONS.map(([v, t]) => `<button type="button" data-version="${v}" aria-pressed="${v === version}">${t}</button>`).join("")}
            </div>
          </div>
          <h2 class="bp-date">${fmtDay(day, true)}</h2>
          <p class="bp-sub">${L("Lecturas de hoy", "Today's readings")} · ${L("Día", "Day")} ${Math.min(365, Math.round((day - new Date(day.getFullYear(), 0, 1)) / 864e5) + 1)} ${L("de", "of")} 365</p>
          <div class="bp-list">
            ${list.map(r => `
              <div class="bp-item${marks.includes(r.k) ? " is-done" : ""}">
                <span class="bp-kind">${r.t}</span>
                <a class="bp-ref" href="${url(r.query)}"${ext}>${r.label}<span class="bp-ext" aria-hidden="true">↗</span></a>
                <label class="bp-check"><input type="checkbox" data-mark="${r.k}"${marks.includes(r.k) ? " checked" : ""}> ${L("Leído", "Read")}</label>
              </div>`).join("")}
          </div>
          <div class="bp-actions">
            <a class="btn btn-gold" href="${url(full)}"${ext}>${L("Leer el día completo", "Read the full day")}</a>
            <span class="bp-progress"><b>${daysDone}</b> ${L(daysDone === 1 ? "día completado" : "días completados", daysDone === 1 ? "day completed" : "days completed")} ${L("en", "in")} ${year}</span>
          </div>
          ${dev ? devHTML(dev, key) : devSoon ? `<p class="bp-soon">${L("El devocional de este día estará disponible el", "This day's devotional will be available on")} ${midDay(day)}.</p>` : nextSeries()}
          <p class="bp-note">${L("Las lecturas se abren en BibleGateway en una pestaña nueva. Para regresar, cierra esa pestaña o toca la pestaña de RDS. Al volver, marca “Leído”: tu progreso se guarda en este dispositivo.", "Readings open on BibleGateway in a new tab. To come back, close that tab or tap the RDS tab. When you return, check “Read”: your progress is saved on this device.")}</p>
          ${list.length === 3 ? `<p class="bp-note">${L("El Nuevo Testamento se lee de lunes a viernes. El fin de semana es buen momento para ponerte al día.", "The New Testament is read Monday to Friday. Weekends are a good time to catch up.")}</p>` : ""}
        </div>`;
      $$("[data-shift]", host).forEach(b => b.addEventListener("click", () => go(shift(+b.dataset.shift))));
      $$("[data-today]", host).forEach(b => b.addEventListener("click", () => go(new Date(today))));
      $$("[data-version]", host).forEach(b => b.addEventListener("click", () => { version = b.dataset.version; store("rds-biblia-version", version); draw(); }));
      $$("[data-mark]", host).forEach(c => c.addEventListener("change", () => {
        const all2 = done();
        const set = new Set(all2[key] || []);
        c.checked ? set.add(c.dataset.mark) : set.delete(c.dataset.mark);
        all2[key] = [...set];
        if (!all2[key].length) delete all2[key];
        store("rds-biblia", all2);
        draw();
      }));
      if (dev) bindDevTools(dev, key);
    };
    const go = d => { day = d; history.replaceState(null, "", "#" + ymd(d)); draw(); };
    // Al llegar por un enlace compartido (o tocar otro día de la serie), se baja directo al devocional
    const toDev = () => { const a = $("#devocional", host); if (a) a.scrollIntoView({ block: "start" }); };
    addEventListener("hashchange", () => { day = fromHash(); draw(); toDev(); });
    draw();
    if (/^#\d{4}-\d{2}-\d{2}$/.test(location.hash)) setTimeout(toDev, 60);
  }

  pickThemes();
  /* ---------- Inicio ---------- */
  renderHeader();
  initDropdowns();
  initMapFx();
  renderFooter();
  fillData();
  renderServiceLists();
  renderMessages();
  renderMinistries();
  renderTeam();
  renderAbout();
  renderYouth();
  renderYA();
  renderMarriage();
  renderEvangelism();
  // Ministerios: la palabra dorada del título («Hay un lugar para…») cambia y enciende su recuadro del mosaico
  $$("[data-mo-words]").forEach(w => {
    const list = JSON.parse(w.dataset.moWords), grid = $(".mo-grid", w.closest("section"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setInterval(() => {
      if (document.hidden || w.getBoundingClientRect().bottom < 0) return;
      i = (i + 1) % list.length;
      w.classList.add("out");
      setTimeout(() => { w.textContent = list[i][0]; w.classList.remove("out"); if (grid) grid.dataset.hi = list[i][1]; }, 350);
    }, 2800);
  });
  // Ujieres: los botones «Únete al equipo» abren el formulario público de Breeze
  // Damas: formulario de registro y paneles que se abren (al tocar o pasar el mouse; si nadie toca, avanzan solos)
  if (D.women && D.women.form) $$("[data-wm-form]").forEach(a => { a.href = D.women.form; a.target = "_blank"; a.rel = "noopener"; });
  if (D.men && D.men.form) $$("[data-cb-form]").forEach(a => { a.href = D.men.form; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-wm-pans], [data-cb-do]").forEach(box => {   // Caballeros usa lo mismo: cada opción enciende su foto grande
    const ps = $$(".wm-pan, .cb-it", box), pics = $$(".cb-stage img", box);
    let k = 0, touched = false;
    const show = i => { k = i; ps.forEach((p, j) => { p.classList.toggle("is-on", j === i); p.setAttribute("aria-expanded", j === i); }); pics.forEach((p, j) => p.classList.toggle("is-on", j === i)); };
    ps.forEach((p, i) => {
      p.addEventListener("click", () => { touched = true; show(i); });
      p.addEventListener("focus", () => { touched = true; show(i); });
      p.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { touched = true; show(i); } });
    });
    show(0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => {
      const r = box.getBoundingClientRect();
      if (!touched && !document.hidden && r.bottom > 0 && r.top < innerHeight) show((k + 1) % ps.length);
    }, 4500);
  });
  /* ---------- Adoración: consola y frase que se enciende ----------
     Cinco canales suben solos al verse; el sexto («Tu voz») lo sube el visitante.
     Con los seis arriba, las seis fotos se vuelven una sola: la iglesia adorando. */
  $$("[data-ad-form]").forEach(a => { if (D.worship && D.worship.form) { a.href = D.worship.form; a.target = "_blank"; a.rel = "noopener"; } });
  $$("[data-mixer]").forEach(box => {
    const chs = $$(".ad-ch", box), you = chs[chs.length - 1], sec = box.parentElement;
    const q = $("[data-mix-v]", sec), ref = $("[data-mix-r]", sec), reset = $("[data-mix-reset]", sec);
    const val = chs.map(() => 0);
    let timers = [], risen = false;
    const read = c => { q.textContent = c.dataset.verse; ref.textContent = c.dataset.ref; };
    const set = (i, v) => {
      val[i] = Math.max(0, Math.min(1, v));
      chs[i].style.setProperty("--v", val[i].toFixed(3));
      $("input", chs[i]).value = Math.round(val[i] * 100);
      you.classList.toggle("is-wait", val[val.length - 1] < .1);
      const one = val.every(x => x > .85);
      box.classList.toggle("is-one", one);
      reset.hidden = !one;
      if (one) read(you);
    };
    const mine = () => { timers.forEach(clearTimeout); chs.forEach((c, i) => { if (c !== you && (c.dataset.auto || !risen) && val[i] < .1) set(i, 1); delete c.dataset.auto; }); risen = true; };
    const rise = () => {
      risen = true; timers.forEach(clearTimeout);
      timers = chs.slice(0, -1).map((c, i) => { c.dataset.auto = "1"; return setTimeout(() => { set(i, 1); read(c); }, 350 + i * 800); });
    };
    chs.forEach((c, i) => {
      set(i, 0);
      let y0 = null, v0 = 0, moved = false;
      c.addEventListener("pointerdown", e => {
        y0 = e.clientY; v0 = val[i]; moved = false;
        if (e.pointerType === "mouse") { e.preventDefault(); c.setPointerCapture(e.pointerId); }
      });
      c.addEventListener("pointermove", e => {                 // con el mouse se arrastra; en el teléfono se toca
        if (y0 === null || e.pointerType !== "mouse") return;
        if (!moved && Math.abs(e.clientY - y0) < 5) return;
        if (!moved) { moved = true; mine(); v0 = val[i]; c.classList.add("is-drag"); read(c); }
        set(i, v0 + (y0 - e.clientY) / (c.clientHeight * .75));
      });
      const up = () => { y0 = null; c.classList.remove("is-drag"); };
      c.addEventListener("pointerup", up);
      c.addEventListener("pointercancel", up);
      c.addEventListener("click", () => {
        if (moved) { moved = false; return; }
        if (box.classList.contains("is-one")) return;
        const v = val[i]; mine(); read(c); set(i, v > .5 ? 0 : 1);
      });
      $("input", c).addEventListener("input", e => { const v = e.target.value / 100; mine(); read(c); set(i, v); });
    });
    reset.addEventListener("click", e => { chs.forEach((c, i) => set(i, 0)); read(chs[0]); if (!e.detail) $("input", you).focus({ preventScroll: true }); rise(); });
    new IntersectionObserver((es, io) => { if (es.some(e => e.isIntersecting)) { io.disconnect(); if (!risen) rise(); } }, { threshold: .35 }).observe(box);
  });
  $$("[data-lit]").forEach(p => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(" ");
    const ws = $$("span", p);
    const lit = () => {
      const r = p.getBoundingClientRect(), k = (innerHeight * .82 - r.top) / (r.height + innerHeight * .22);
      ws.forEach((w, i) => w.classList.toggle("on", i / ws.length < k));
    };
    addEventListener("scroll", lit, { passive: true }); addEventListener("resize", lit); lit();
  });
  /* ---------- Media & Creativo: tomas, enfoque, áreas y pantallas ---------- */
  $$("[data-mc-form]").forEach(a => { if (D.media && D.media.form) { a.href = D.media.form; a.target = "_blank"; a.rel = "noopener"; } });
  // Cambia la foto visible con un corte de estudio: barrido, círculo, persiana o empuje
  const mcCuts = [
    [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
    [{ clipPath: "circle(0% at 60% 45%)" }, { clipPath: "circle(120% at 60% 45%)" }],
    [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
    [{ transform: "translateX(100%)" }, { transform: "none" }]
  ];
  const mcCut = (imgs, i) => {
    const on = imgs.find(x => x.classList.contains("is-on")), nx = imgs[i];
    if (on === nx) return;
    imgs.forEach(x => { x.classList.remove("is-prev"); x.getAnimations().forEach(a => a.cancel()); });
    if (on) { on.classList.remove("is-on"); on.classList.add("is-prev"); }
    nx.classList.add("is-on");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) nx.animate(mcCuts[i % mcCuts.length], { duration: 720, easing: "cubic-bezier(.7,0,.2,1)" });
  };
  // Avanza solo mientras se ve; se detiene para siempre cuando el visitante toma el control
  const mcAuto = (el, step, ms) => {
    let id = 0, off = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = () => { clearInterval(id); id = 0; };
    new IntersectionObserver(es => { stop(); if (es[0].isIntersecting && !off) id = setInterval(step, ms); }, { threshold: .35 }).observe(el);
    return () => { off = true; stop(); };
  };
  $$("[data-switcher]").forEach(box => {
    const shots = $$(".mc-shot", box), cams = $$(".mc-cam", box); let n = 0;
    const go = i => { n = i; mcCut(shots, i); cams.forEach((c, k) => c.setAttribute("aria-pressed", k === i)); };
    const end = mcAuto(box, () => go((n + 1) % shots.length), 4200);
    cams.forEach((c, i) => c.addEventListener("click", () => { end(); go(i); }));
  });
  $$("[data-focus]").forEach(box => {
    const inp = $("input", box); let mine = false;
    const put = () => box.style.setProperty("--f", inp.value / 100);
    inp.addEventListener("input", () => { mine = true; put(); });
    // autoenfoque: al llegar, el lente busca y aclara la foto
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { inp.value = 100; put(); return; }
      let t0 = 0;
      const run = now => {
        if (mine) return;
        t0 = t0 || now;
        const t = Math.min(1, (now - t0) / 2600);
        inp.value = 100 * (t < .5 ? .72 * Math.sin(t * Math.PI) : t < .7 ? .72 - (t - .5) * 1.4 : .44 + (t - .7) / .3 * .56);
        put(); if (t < 1) requestAnimationFrame(run);
      };
      setTimeout(() => requestAnimationFrame(run), 700);
    }, { threshold: .5 });
    io.observe(box); put();
  });
  $$("[data-areas]").forEach(box => {
    const bs = $$(".mc-area", box), imgs = $$(".mc-frame img", box); let n = 0;
    const go = i => { n = i; mcCut(imgs, i); bs.forEach((b, k) => { b.classList.toggle("is-on", k === i); b.setAttribute("aria-expanded", k === i); }); };
    const end = mcAuto(box, () => go((n + 1) % bs.length), 3600);
    bs.forEach((b, i) => b.addEventListener("click", () => { end(); go(i); }));
  });
  $$("[data-formats]").forEach(box => {
    const bs = $$(".mc-fm", box), stage = $(".mc-stage", box), scr = $(".mc-screen", box);
    // proporción (ancho/alto), borde y esquinas de cada pantalla
    const F = { ancha: [2.35, 10, 8], tele: [16 / 9, 14, 16], movil: [9 / 18.5, 9, 36], cuadro: [1, 0, 6] };
    let n = 0;
    const fit = () => {
      const [r, bz, rd] = F[bs[n].dataset.fm], W = stage.clientWidth, H = stage.clientHeight, q = bs[n].dataset.fm === "ancha" && W < 600 ? 1.7 : r, w = Math.min(W, H * q);
      scr.style.setProperty("--w", w + "px"); scr.style.setProperty("--h", w / q + "px");
      scr.style.setProperty("--bz", bz + "px"); scr.style.setProperty("--rd", rd + "px");
    };
    const go = i => {
      n = i; bs.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
      $$("[data-fl]", box).forEach(a => { a.hidden = a.dataset.fl !== bs[i].dataset.fm; }); fit();
    };
    fit(); addEventListener("resize", fit);
    const end = mcAuto(stage, () => go((n + 1) % bs.length), 3400);
    bs.forEach((b, i) => b.addEventListener("click", () => { end(); go(i); }));
  });
  $$(".mc-lens").forEach(box => {
    const reel = $(".mc-reel", box);
    $$("[data-dir]", box).forEach(b => b.addEventListener("click", () => reel.scrollBy({ left: b.dataset.dir * reel.clientWidth * .6, behavior: "smooth" })));
  });
  $$("[data-mc-video]").forEach(el => { const m = D.messages[0]; el.innerHTML = videoHTML(m.id, m.title) + `<p>${m.title}</p>`; initVideos(el); });
  /* ---------- Seguridad: la linterna, las cuatro fotos y las luces de la casa ---------- */
  $$("[data-sg-form]").forEach(a => { if (D.security && D.security.form) { a.href = D.security.form; a.target = "_blank"; a.rel = "noopener"; } });
  $$("[data-lantern]").forEach(sec => {
    const scene = $(".sg-scene", sec), lit = $(".sg-lit", sec), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W, H, x, y, tx, ty, r = 0, hand = 0, seen = true;   // hand: última vez que alguien movió la luz
    const size = () => { W = lit.clientWidth; H = lit.clientHeight; };
    size(); addEventListener("resize", size);
    x = tx = W * .7; y = ty = H * .38;
    const put = () => { lit.style.setProperty("--x", x + "px"); lit.style.setProperty("--y", y + "px"); lit.style.setProperty("--r", r + "px"); };
    if (still) { r = Math.max(W, H) * .5; put(); return; }
    scene.addEventListener("pointermove", e => { const b = scene.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; hand = performance.now(); }, { passive: true });
    new IntersectionObserver(es => { const was = seen; seen = es[0].isIntersecting; if (seen && !was) requestAnimationFrame(tick); }).observe(sec);
    function tick(now) {
      if (!seen) return;
      if (!hand || now - hand > 2600) {   // sin mouse ni dedo, la luz recorre sola a la congregación
        tx = W * (.52 + .4 * Math.sin(now / 2300)); ty = H * (.4 + .13 * Math.sin(now / 1500));
      }
      const go = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / Math.max(1, (sec.offsetHeight - scene.offsetHeight) * .85)));
      const base = Math.max(180, Math.min(W * .3, 420)), full = Math.hypot(W, H) * 2.2;
      r += ((base + (full - base) * go * go) - r) * .12;
      x += (tx - x) * .09; y += (ty - y) * .09;
      put(); requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
  $$("[data-sg-pans]").forEach(box => {
    const ps = $$(".sg-pan", box);
    const open = p => ps.forEach(x => { x.classList.toggle("is-on", x === p); x.setAttribute("aria-expanded", x === p); });
    ps.forEach(p => { p.addEventListener("click", () => open(p)); p.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") open(p); }); });
  });
  $$("[data-sg-house]").forEach(box => {
    const sws = $$(".sg-sw", box), msg = $(".sg-house-p", box), first = msg.textContent;
    sws.forEach(s => s.addEventListener("click", () => {
      s.setAttribute("aria-pressed", s.classList.toggle("is-on"));
      const n = sws.filter(q => q.classList.contains("is-on")).length;
      box.style.setProperty("--on", n);
      msg.textContent = n === sws.length ? msg.dataset.done : first;
    }));
  });
  /* ---------- Servicio & ProTemplo: arma tu turno ----------
     La comanda solo cambia en pantalla; quien quiere servir llena el formulario de Breeze. */
  $$("[data-sv-form]").forEach(a => { if (D.service && D.service.form) { a.href = D.service.form; a.target = "_blank"; a.rel = "noopener"; } });
  $$("[data-sv-order]").forEach(box => {
    const ars = $$(".sv-ar", box), days = $$(".sv-day", box), pics = $$(".sv-ph img", box), paper = $(".sv-paper", box);
    const mark = (b, on) => { b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); };
    const print = () => {
      const i = ars.findIndex(b => b.classList.contains("is-on"));
      $("[data-tk=area]", box).textContent = ars[i].textContent;
      $("[data-tk=what]", box).textContent = ars[i].dataset.what;
      $("[data-tk=days]", box).textContent = days.filter(b => b.classList.contains("is-on")).map(b => b.textContent).join(" · ");
      pics.forEach((p, j) => p.classList.toggle("is-on", j === i));
      paper.classList.remove("is-print"); void paper.offsetWidth; paper.classList.add("is-print");
    };
    ars.forEach(b => b.addEventListener("click", () => { ars.forEach(x => mark(x, x === b)); print(); }));
    days.forEach(b => b.addEventListener("click", () => {
      const on = b.classList.contains("is-on");
      if (on && days.filter(x => x.classList.contains("is-on")).length === 1) return;   // siempre queda un día
      mark(b, !on); print();
    }));
  });
  $$("[data-sv-sale]").forEach(box => {
    const s = D.service && D.service.sale; if (!s) return;
    box.innerHTML = `<div class="sv-sale"><div><small>${L("Próxima venta ProTemplo", "Next ProTemplo sale")}</small><h3>${L(s.title, s.title_en || s.title)}</h3></div><p><b>${L(s.date, s.date_en || s.date)}</b><br>${L(s.goal, s.goal_en || s.goal)}</p></div>`;
  });
  /* ---------- Hospitalidad: gafete y tres momentos ----------
     El nombre que se escribe solo cambia los textos con data-name; no se guarda ni se envía. */
  $$("[data-ho-form]").forEach(a => { if (D.hospitality && D.hospitality.form) { a.href = D.hospitality.form; a.target = "_blank"; a.rel = "noopener"; } });
  if ($("#ho-name")) {
    const inp = $("#ho-name"), els = $$("[data-name]").map(el => ({ el, html: el.innerHTML }));
    let tm;
    const paint = () => {
      const raw = inp.value.trim().replace(/\s+/g, " "), n = raw.charAt(0).toUpperCase() + raw.slice(1);
      els.forEach(({ el, html }) => {
        el.classList.add("is-out");
        setTimeout(() => {
          if (!n) el.innerHTML = html;
          else {
            el.textContent = "";
            el.dataset.name.split("|").forEach((s, i) => { if (i) el.append(document.createElement("br")); el.append(s.replace("{n}", () => n)); });
          }
          el.classList.remove("is-out");
        }, 240);
      });
    };
    inp.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(paint, 450); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") inp.blur(); });
  }
  $$("[data-ho-story]").forEach(box => {
    const st = $$(".ho-step", box), pics = $$(".ho-stage img", box);
    const show = i => { st.forEach((s, j) => s.classList.toggle("is-on", j === i)); pics.forEach((p, j) => p.classList.toggle("is-on", j === i)); };
    show(0);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) show(st.indexOf(e.target)); }), { rootMargin: "-48% 0px -48% 0px" });
    st.forEach(s => io.observe(s));
  });
  /* ---------- Nuestra App (app.html) ----------
     Cada teléfono ve su tienda; copiar el nombre y el código postal; lista que cambia la foto. */
  if ($(".ap-page")) {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) document.body.classList.add("is-android");
    else if (/iphone|ipad|ipod/i.test(ua)) document.body.classList.add("is-ios");
    $$("[data-copy-text]").forEach(btn => btn.addEventListener("click", async () => {
      const say = $(".ap-copy-s", btn);
      try { await navigator.clipboard.writeText(btn.dataset.copyText); } catch (e) {
        const t = document.createElement("textarea"); t.value = btn.dataset.copyText; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
      }
      btn.classList.add("is-ok"); say.textContent = L("Copiado", "Copied");
      setTimeout(() => { btn.classList.remove("is-ok"); say.textContent = L("Copiar", "Copy"); }, 2000);
    }));
    $$("[data-ap-feats]").forEach(box => {
      const items = $$(".ap-feat", box), pics = $$(".ap-stage img", box);
      const show = i => {
        items.forEach((x, j) => { x.classList.toggle("is-on", j === i); $(".ap-feat-b", x).setAttribute("aria-expanded", String(j === i)); });
        pics.forEach((p, j) => p.classList.toggle("is-on", j === i));
      };
      items.forEach((x, i) => {
        const b = $(".ap-feat-b", x);
        b.addEventListener("click", () => show(i));
        if (matchMedia("(hover: hover)").matches) b.addEventListener("mouseenter", () => show(i));
      });
    });
  }
  if (D.ushers && D.ushers.form) $$("[data-uj-form]").forEach(a => { a.href = D.ushers.form; a.target = "_blank"; a.rel = "noopener"; });
  renderMissions();
  renderAlbums();
  renderStories();
  renderUpcoming();
  renderMonthTheme();
  initEventsHero();
  initHome();
  initYear();
  renderMinistryDates();
  initCalendar();
  initHeader();
  initLive();
  initRails();
  initGroups();
  initTabs();
  initLightbox();
  initForms();
  initFx();
  initHeroReel();
  initArc();
  initCycle();
  initBiblePlan();
  initReveal();
  initToTop();
  initWhatsApp();
  initPromos();

  /* ---------- Inicio: cinta de anuncios ----------
     Se mueve sola; se puede arrastrar con el mouse o deslizar con el dedo.
     La tarjeta que pasa por el centro se voltea y muestra los detalles (también al pasar el mouse).
     La tarjeta "Tema del mes" toma el tema, el versículo y el volante de data.js → monthTheme. */
  function initPromos() {
    const box = $(".hl-promos"), track = box && $(".hl-track", box);
    if (!track) return;
    const mt = D.monthTheme, m = $('[data-promo="month"]', track);
    if (mt && m) {
      const months = EN ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
                        : ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
      if (mt.flyer) $(".hp-front img", m).src = asset(mt.flyer);
      $(".hp-front b", m).textContent = tx(mt, "title");
      $(".hp-front span", m).textContent = `${months[mt.month]} ${mt.year}`;
      $(".hp-back b", m).textContent = !mt.verse ? tx(mt, "note") : EN ? `“${tx(mt, "verse")}”` : `«${tx(mt, "verse")}»`;
      $(".hp-back span", m).textContent = tx(mt, "ref");
    }
    // una segunda copia de las tarjetas para que la cinta no tenga fin
    $$(".hl-promo", track).forEach(c => { const k = c.cloneNode(true); k.setAttribute("aria-hidden", "true"); k.tabIndex = -1; track.appendChild(k); });
    const all = $$(".hl-promo", track);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = 0.045; // px por milisegundo (unos 45 px por segundo)
    let pos = 0, last = performance.now(), visible = false, hover = false, touching = false, dragging = false, hold = 0;
    let sx = 0, sl = 0, moved = 0;
    const half = () => track.scrollWidth / 2;
    const place = () => { const h = half(); if (pos >= h) { pos -= h; sl -= h; } else if (pos < 0) { pos += h; sl += h; } box.scrollLeft = pos; };
    const rest = ms => { hold = performance.now() + ms; };

    box.addEventListener("mouseenter", () => { hover = true; });
    box.addEventListener("mouseleave", () => { hover = false; });
    box.addEventListener("touchstart", () => { touching = true; }, { passive: true });
    box.addEventListener("touchend", () => { touching = false; rest(2500); }, { passive: true });
    box.addEventListener("scroll", () => {          // dedo, rueda o trackpad
      if (dragging || Math.abs(box.scrollLeft - pos) < 2) return;
      pos = box.scrollLeft; rest(2500);
      const h = half(); if (pos >= h || pos <= 0) place();
    }, { passive: true });
    box.addEventListener("pointerdown", e => {      // arrastrar con el mouse
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      e.preventDefault();
      dragging = true; moved = 0; sx = e.clientX; sl = pos;
      box.classList.add("dragging");
    });
    addEventListener("pointermove", e => {
      if (!dragging) return;
      const dx = e.clientX - sx;
      moved = Math.max(moved, Math.abs(dx));
      pos = sl - dx; place();
    });
    addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false; box.classList.remove("dragging"); rest(1500);
    });
    box.addEventListener("click", e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } moved = 0; }, true);
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(box);

    const tick = t => {
      const dt = Math.min(t - last, 50); last = t;
      if (visible) {
        if (!reduce && !hover && !touching && !dragging && !document.hidden && t > hold) { pos += speed * dt; place(); }
        const r = box.getBoundingClientRect(), mid = r.left + r.width / 2;
        all.forEach(c => { const q = c.getBoundingClientRect(); c.classList.toggle("flip", Math.abs(q.left + q.width / 2 - mid) < q.width * .42); });
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Botón "volver arriba" (aparece al bajar) ---------- */
  function initToTop() {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "to-top";
    b.setAttribute("aria-label", L("Volver arriba", "Back to top"));
    b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    b.addEventListener("click", () => {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
    document.body.appendChild(b);
    const upd = () => b.classList.toggle("show", window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", upd, { passive: true });
    upd();
  }
})();
