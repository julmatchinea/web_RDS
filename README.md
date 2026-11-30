# web_RDS — Sitio web de la Iglesia Rosa de Sarón

Nueva versión del sitio de **Iglesia Rosa de Sarón (RDS)**, Fort Myers, FL.
Inspirado en sitios de iglesias modernas (Mariners Church, The Village Church): foto protagonista, horarios visibles, "Planifica tu visita", mensajes en video y recorridos interactivos.

Sitio estático: **HTML + CSS + JavaScript**, sin dependencias ni proceso de compilación. Se puede alojar gratis en GitHub Pages, Netlify o Cloudflare Pages.

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: hero, horarios con cuenta regresiva, formas de conectar, último mensaje, 5 propósitos, próximos eventos, tema del año, ministerios, galería, ofrendas, mapa |
| `visita.html` | Planifica tu visita: horarios, qué esperar, niños, mapa, preguntas frecuentes, formulario "avísanos que vienes" |
| `nosotros.html` | Identidad, misión, visión, pilares, valores cardinales, pastores y equipo pastoral |
| `ministerios.html` | Todos los ministerios con sus líderes + Millennium Christian Academy |
| `mensajes.html` | Transmisión en vivo (YouTube) + biblioteca de mensajes con filtros |
| `eventos.html` | Próximos eventos + calendario mensual / lista, botón "agregar a mi calendario" |
| `ofrendar.html` | Ofrendar en línea (Tithe.ly), por la app, en persona (QR) |
| `contacto.html` | Contacto, petición de oración y "quiero conectarme" + mapa |

## Cómo actualizar el contenido

Casi todo el contenido vive en **`assets/js/data.js`**:

- `services` — horarios semanales (se usan en el hero, el calendario, el contador y el indicador "En vivo").
- `events` — eventos especiales. Agrega uno así:
  ```js
  { date: "2026-12-24", time: "19:00", title: "Servicio de Nochebuena", place: "Santuario principal", img: "assets/img/fotos/f05.jpg", desc: "…" }
  ```
- `messages` — prédicas de YouTube (el primero aparece destacado en Inicio y Mensajes). Solo se necesita el ID del video (`youtube.com/watch?v=ESTE_ID`).
- `ministries`, `seniorPastors`, `staff` — ministerios y liderazgo.
- `links` — redes sociales, enlace de ofrendas, apps.

Fotos en `assets/img/fotos/`. Logo en `assets/img/logo-rds.png`.

## Ver el sitio en tu computadora

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```
Luego abre http://localhost:8080

## Pendientes antes de publicar

- [ ] Revisar las descripciones de cada ministerio con sus líderes (son borradores).
- [ ] Fotos individuales de pastores y líderes (hoy se muestran iniciales).
- [ ] Conectar los formularios a un servicio (Formspree, Tithe.ly, Planning Center…). Hoy abren el correo del visitante con el mensaje listo.
- [ ] Confirmar texto de "Estacionamiento", idiomas y duración del servicio en Planifica tu visita.
- [ ] Agregar eventos especiales (Navidad, Año Nuevo, etc.) en `data.js`.
- [ ] Varias miniaturas de YouTube repiten la misma imagen ("Iglesia de Tiatira"); conviene subir miniaturas propias por mensaje.
- [ ] Elegir hosting y apuntar el dominio `rosadesaron.com`.
