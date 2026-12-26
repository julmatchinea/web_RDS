# Qué actualizar en la web de RDS para mantenerla al día

Casi todo lo que cambia está en **`assets/js/data.js`**. Cada punto indica la parte de ese
archivo que hay que tocar. Después de cambiar algo: revisar en la vista previa, subir los cambios
y subir el número `?v=` de las páginas (para que los celulares vean la versión nueva).

---

## Cada semana · lunes (después del domingo)

| ✓ | Qué | Dónde | Cómo saber si falta |
|---|-----|-------|---------------------|
| ☐ | **Video del domingo en Inicio** (con el minuto de la alabanza para la vista previa) | `homeVideo` | El video de Inicio no es el del último domingo |
| ☐ | **Mensajes nuevos** del domingo y del miércoles (título, predicador, duración, tema) | `messages` (arriba de la lista) | En YouTube hay videos que no aparecen en la página Mensajes |
| ☐ | **Eventos de las próximas 2 semanas**: hora y lugar confirmados | `events` | Algún evento dice "Hora por confirmar" o "Por confirmar" |
| ☐ | **Quitar o pasar a "anteriores"** los eventos que ya pasaron | `events` | Hay eventos con fecha pasada |
| ☐ | **Devocionales**: que haya al menos **2 semanas** listas por delante | `devotionals` y `devotionalSeries` | El último devocional cargado vence en menos de 14 días |
| ☐ | Avisos especiales de la semana (cambios de horario, servicios especiales) | `services` / `events` | Lo anuncian en el servicio y no está en la web |

## Cada mes · antes del día 25

| ✓ | Qué | Dónde |
|---|-----|-------|
| ☐ | **Tema del mes** del mes siguiente: título, versículo y flyer | `monthTheme` (+ imagen en `assets/img/`) |
| ☐ | **Calendario de eventos** del mes siguiente | `events` |
| ☐ | **Serie de mensajes** actual, si empieza una nueva | `currentSeries` |
| ☐ | Fotos nuevas de servicios y actividades (con permiso de los padres si hay niños) | `assets/img/…` |

**De dónde salen las fotos y los documentos:** Google Drive, carpeta **«Recursos para la Web – Servidores de RDS»**.
Hay una subcarpeta por ministerio, más «Sube aquí tus fotos, videos o documentos», que es donde llega lo que
envían los servidores con el formulario. Antes del día 25, revisar lo nuevo de cada subcarpeta.

## Cuando cambie algo (sin fecha fija)

- Líderes, pastores o ministerios nuevos → `staff`, `ministries`
- Horarios de servicio → `services`
- Teléfono, correo, dirección, redes, enlaces de la app → `church`, `links`
- Fotos pendientes del equipo y de ministerios (ver la lista en `README.md`)

## Pendientes antes del lanzamiento (domingo 13 de diciembre de 2026)

- [x] **Formularios que se envían solos** a rds@rosadesaron.com (FormSubmit, sin cuenta).
      - [x] Activado el 5 de diciembre de 2026 (la prueba de «Planifica tu visita» llegó bien).
      - [ ] Al pasar la web al dominio propio, enviar otra prueba: si FormSubmit pide activar
            de nuevo, abrir su correo en rds@rosadesaron.com y tocar «Activate Form».
      - Si cambia el correo de la iglesia: cambiar `church.email` en `data.js` y activarlo otra vez.
- [ ] Discipulado: horarios del Nivel 1, Nivel 2 y la Escuela de Servidores (Zoom)
- [ ] Discipulado: fotos de los tres niveles y de la tarjeta de Inicio
- [x] Liderazgo: el Rev. Julio Chinea sigue como «Pastor de Operaciones». Además dirige Discipulado y Capacitación, y tiene a cargo Bienvenida y Hospitalidad.
- [ ] Biblia en un año: fotos para la transición de la portada (`assets/img/biblia/`)
- [ ] Nosotros · Nuestra historia: la iglesia prepara la **línea de tiempo** (4 o 5 momentos reales con su año).
      Mientras tanto se publica solo el texto de la historia.
- [ ] Nosotros · Historias de gracia: testimonios reales (foto o video, nombre y un párrafo corto),
      **con permiso de cada persona**. Se agregan en `testimonies` de `data.js`.
- [ ] Nosotros · Video de bienvenida de los pastores (60-90 s). Al subirlo a YouTube, poner su código
      en `welcomeVideo` de `data.js` y la sección aparece sola.
- [ ] Jóvenes (`jovenes.html`): la reunión ya está puesta en `youth.meet` (miércoles 7:30 pm, gimnasio).
      Si un miércoles hay un evento especial, se anuncia en el calendario general (Eventos).
      Fotos y videos de los jóvenes (**con permiso de los padres si son menores**) → `youth.moments`.
      El formulario "Ministry Of Youth" de Breeze está en inglés: decidir con Gilbert y Débora si se traduce.
- [ ] Jóvenes Adultos (`jovenes-adultos.html`): la reunión ya está puesta en `youngAdults.meet` (miércoles 7:30 pm, en la iglesia).
      Formulario de registro (si crean uno en Breeze) → `youngAdults.form`; mientras tanto los botones van a Contacto.
      Testimonios reales (con permiso) → `youngAdults.testimonies`. Retiros y eventos con foto y fecha → `youngAdults.activities`.
      Fotos propias de los jóvenes adultos para la portada y los 4 pilares.
- [x] Matrimonios: foto nueva de los Pastores Aparcedo frente a la cortina negra (`equipo/aparcedo.jpg`, 13 dic 2026).
- [ ] Damas (`damas.html`): testimonios reales (con permiso) → `women.testimonies`. Cada celebración o retiro nuevo es un álbum en `women.albums` (el más nuevo primero).
- [ ] Media & Creativo (`media.html`): crear en Breeze el formulario, las etiquetas y los permisos; pegar el enlace en `media.form` (`assets/js/data.js`). Más fotos del equipo (cámaras, pantallas, sonido, transmisión). Fotos en `assets/img/media/`.
- [ ] Seguridad (`seguridad.html`): crear en Breeze el formulario, las etiquetas y los permisos; pegar el enlace en `security.form` (`assets/js/data.js`). Fotos del equipo cuando las haya. No publicar procedimientos, posiciones ni turnos.
- [ ] Servicio & ProTemplo (`servicio.html`): próxima venta → `service.sale`; testimonios reales → `service.testimonies`.
- [ ] Hospitalidad (`hospitalidad.html`): testimonios reales → `hospitality.testimonies`. El registro de visitas está en `hospitality.form`.
- [ ] Adoración (`adoracion.html`): crear el formulario en Breeze y pegar el enlace en `worship.form` (`assets/js/data.js`). Testimonios reales → `worship.testimonies`.
- [ ] Caballeros (`caballeros.html`): testimonios reales (con permiso) → `men.testimonies`. Cada retiro o actividad nueva es un álbum en `men.albums` (el más nuevo primero).
- [ ] Evangelismo: anunciar las próximas salidas en `evangelism.announcements` (se ocultan solas cuando pasa la fecha) y añadir un álbum nuevo después de cada salida (`evangelism.albums`, el más nuevo primero).
- [ ] Evangelismo: testimonios reales en `evangelism.testimonies`, con permiso de la persona. Evitar fotos donde se reconozca a personas sin hogar sin su permiso.
      Video del encuentro «El amor puede permanecer» → `marriage.albums[0].videos`. Testimonios de parejas (con permiso) → `marriage.testimonies`.
      Cada nuevo taller o encuentro se añade como un álbum nuevo en `marriage.albums` (el más nuevo primero).
- [x] Devocionales: cargadas las series 03 «El año se está acabando» (20–26 dic) y 04 «El pasado atrás, lo nuevo por venir» (27 dic – 2 ene 2027). Cargada la serie 05 «Mi Servicio, Su Gloria» (3–9 ene 2027). Preparar la serie 06 (desde el 10 de enero) antes del 2 de enero.
- [x] Vista previa para compartir en todas las páginas: una foto por página en `assets/img/compartir/` (1200×630)
- [x] `noindex` quitado, `sitemap.xml` y `robots.txt` listos para Google
- [ ] Comprimir el video `assets/video/evangelismo-caminata.mp4` (12 MB)
- [ ] Dominio rosadesaron.com: el DNS está en Wix. Cambiar SOLO los registros A de la raíz y el CNAME de `www`.
      No tocar MX ni TXT (correo de Google) y no cancelar Wix mientras el DNS siga allí.
      `about-us`, `connect`, `contact` y `giving-1` llevan de la web vieja a la nueva: no borrar.

## Cada año · diciembre

- Tema del año (`church.theme2026` → el del nuevo año) y `currentSeries`
- Revisar textos de "Planifica tu visita", "Bautismo" y "Niños"

---

### Quién lo hace

- **Claude, cada lunes:** revisa la web contra el canal de YouTube y las fechas de `data.js`,
  y prepara un reporte con lo que está atrasado y los cambios listos para aplicar.
  **No publica nada sin tu aprobación.**
- **Tú (o el equipo de Media):** envías el enlace del domingo si algo no está claro, confirmas
  horas de eventos, mandas el tema del mes, los devocionales y las fotos nuevas.

## Calendario del año (Eventos)

- Todas las fechas están en un solo lugar: `assets/js/data.js` → `events`. Al cambiar una fecha ahí, cambia sola en
  Eventos (año, próximos y calendario), en la página del ministerio ("Aparta la fecha"), en Evangelismo ("Próximas salidas"),
  en Servicio y ProTemplo (próximo domingo) y en "Próximo alcance". Las fechas que pasan se quitan solas de los ministerios.
- `cat` es el color; `min` son las páginas de ministerio donde sale; `end` es el último día; `tentative: true` escribe "Fecha tentativa".
- `instead: true` ocupa el lugar del servicio normal de ese día; `closed: true` = no hay servicio (24 de noviembre de 2027).
- Servicios Unidos de Ministerios: último miércoles de cada mes desde el 31 de marzo de 2027. No hay en noviembre.
- En diciembre de 2027 hay que cargar el calendario de 2028: la sección cambia de año sola cuando ya no quedan fechas de 2027.
- Portada de Eventos: `data.js` → `eventsHero` (fecha del evento + foto horizontal). El calendario transparente marca ese día solo.

## Inicio: temas y bienvenida (todo en `assets/js/data.js`)
- Tema del mes: añade el siguiente a `monthThemes` (año, mes, título, versículo y volante). Entra solo el día 1.
- Tema del año: `yearThemes`. Cambia solo el 1 de enero.
- Video de bienvenida de los pastores: pon el código de YouTube en `welcomeVideo`. Aparece en Inicio y en Nosotros.
- Palabras de los pastores: `welcomeNote` y `welcomeNote_en`. Vacío = se ve el texto de Nosotros.
- Próximos encuentros: salen solos del calendario (`events`).

## Modo App

La Church App abre las páginas de la web con `?app=1` al final (ejemplo: `visita.html?app=1`): se esconden el menú, el pie,
WhatsApp y los botones de descarga, y aparece «Volver». Con una sección va antes del `#`: `eventos.html?app=1#ano`.
No cambiar los nombres de las páginas: la App apunta a ellas.
