# Mi Tribu · Sitio web

Sitio web de una página (one-page) para **Mi Tribu / Tribu**, batidos naturales en Costa Rica.
HTML + CSS + JavaScript puro, sin frameworks. Mobile-first y listo para producción.
Incluye un **panel de administración** para que el negocio edite el menú y las fotos sin tocar código.

## Estructura
```
.
├── index.html        # Estructura y contenido
├── styles.css        # Design system + estilos + responsive
├── script.js         # Render del menú, animaciones, formulario -> WhatsApp
├── data/
│   └── menu.json     # ← FUENTE DE DATOS DEL MENÚ (la edita el panel)
├── admin/
│   ├── index.html    # Panel de administración (Decap CMS)
│   └── config.yml    # Configuración del panel
├── assets/           # Ilustraciones SVG + fotos subidas desde el panel
└── README.md
```

---

## 🛠️ Cómo edita el contenido el NEGOCIO (sin tocar código)

Una vez publicado (ver más abajo), el dueño entra a **`https://TU-SITIO/admin/`**, inicia sesión
y desde ahí puede:
- Agregar / editar / quitar **batidos y categorías**.
- **Subir una foto** por producto (si no sube, se usa una ilustración automática).
- Cambiar **precios y tamaños**.

Al guardar, los cambios quedan publicados en 1–2 minutos. **El botón "Pedir" sigue funcionando
por WhatsApp automáticamente** — eso no cambia.

> El menú se lee de `data/menu.json`. Si por alguna razón ese archivo no carga, la web usa una
> copia de respaldo que está dentro de `script.js` (`DEFAULT_MENU`), así nunca se ve vacía.

---

## 🚀 Publicar + activar el panel (recomendado: Netlify, gratis)

El panel necesita login, y **Netlify** lo da sin servidores ni base de datos:

1. Subí el proyecto a un repositorio de **GitHub** (rama `main`).
2. Entrá a https://netlify.com → **Add new site → Import from GitHub** y elegí el repo. Deploy.
3. En el sitio de Netlify: **Site configuration → Identity → Enable Identity**.
4. En **Identity → Services → Git Gateway** → *Enable Git Gateway*.
5. En **Identity → Registration** poné *Invite only* (para que solo el dueño entre).
6. **Identity → Invite users** → invitá el correo del dueño. Le llega un email para crear su clave.
7. Listo: el dueño entra a `https://TU-SITIO.netlify.app/admin/` y edita el menú.

### Alternativa: GitHub Pages
También funciona en GitHub Pages (**Settings → Pages → rama `main`**), pero el panel `/admin`
ahí requiere configurar un proveedor de login OAuth aparte. Para mantenerlo simple, **se recomienda
Netlify** si querés el panel de administración.

---

## ✏️ Mantenimiento alternativo por código (opcional)
Si preferís editar a mano en vez del panel, el menú está en `data/menu.json`, agrupado por categoría:
```json
{ "n": "Mango · Fresa · Piña" }                          // batido simple
{ "n": "Proteínico", "d": "Naranja, banano y soya" }     // con descripción
{ "n": "Extras", "p": "₡500" }                           // con precio propio
{ "n": "Tropical", "img": "assets/tropical.jpg" }        // con foto
```
- `n` = nombre · `d` = descripción (opcional) · `p` = precio propio (opcional) · `img` = foto (opcional).
- Si no hay `p`, usa los `sizes` de la categoría · si no hay `img`, usa ilustración automática.

> 👀 **Vista previa local:** abrir `index.html` con doble clic muestra el menú de respaldo.
> Para ver `data/menu.json` cargando de verdad, serví la carpeta con un servidor local
> (ej: extensión *Live Server* de VS Code, o `npx serve`).

## ⚙️ Antes de publicar
1. **Ubicación:** reemplazá el link de Google Maps en `index.html` por la dirección real.
2. **WhatsApp:** ya está configurado (8854-4807). Para cambiarlo, editá `WHATSAPP_NUMBER` en `script.js`.
3. **Colores/tipografía:** variables al inicio de `styles.css` (`:root`).
