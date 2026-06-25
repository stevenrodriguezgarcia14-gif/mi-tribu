/* =========================================================
   MI TRIBU · JS (sin frameworks)
   ========================================================= */
(function () {
  "use strict";

  // ⚙️  CONFIG: cambiá acá tu número real de WhatsApp (formato internacional, sin +, espacios ni guiones)
  //     Costa Rica = 506 + número de 8 dígitos. Ej: 50688887777
  const WHATSAPP_NUMBER = "50688544807"; // Tribu — 8854-4807 (alterno: 8938-5342 -> 50689385342)

  const waText = (t) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("¡Hola Tribu! 🌿 " + t)}`;

  /* =========================================================
     MENÚ COMPLETO  ← EDITÁ AQUÍ PARA MANTENER LA WEB
     ---------------------------------------------------------
     Cada categoría tiene color, precio y su lista de "items".
     • Agregar batido: añadí un objeto a "items":  { n: "Nombre", d: "ingredientes" }
         - d (descripción) es opcional
         - p (precio propio) es opcional, ej:  p: "₡2.000"
     • Quitar batido: borrá su objeto.
     • Nueva categoría: copiá un bloque { cat... } completo.
     Las imágenes se eligen solas según el ingrediente principal.
     ========================================================= */
  const SIZES_AGUA = [{ l: "Grande", p: "₡1.700" }, { l: "Mediano", p: "₡1.600" }];
  const SIZES_FUNC = [{ l: "Grande", p: "₡2.300" }, { l: "Mediano", p: "₡1.700" }];
  const SIZES_YOG  = [{ l: "Grande", p: "₡3.400" }, { l: "Mediano", p: "₡3.100" }];
  const SIZES_SHAKE = [
    { l: "Helado-yogurt Grande", p: "₡3.400" }, { l: "Helado-yogurt Mediano", p: "₡3.100" },
    { l: "Solo leche Grande", p: "₡2.600" }, { l: "Solo leche Mediano", p: "₡2.100" },
  ];

  // Datos por defecto (semilla / fallback si no carga data/menu.json)
  const DEFAULT_MENU = [
    { cat: "Batidos en Agua", color: "#7cae34", sizes: SIZES_AGUA,
      items: [
        { n: "Sandía · Fresa · Limón · Hierbabuena" },
        { n: "Naranja · Fresa · Maracuyá" },
        { n: "Mango · Fresa · Piña" },
        { n: "Banano · Papaya · Naranja" },
        { n: "Limón · Naranja · Piña" },
        { n: "Limonada · Hierbabuena" },
        { n: "Manzana · Banano · Naranja" },
        { n: "Piña · Albahaca" },
        { n: "Banano · Fresa" },
        { n: "Fresa · Guanábana" },
        { n: "Fresa · Hierbabuena" },
        { n: "Mango · Banano · Papaya" },
        { n: "Mora · Fresa · Naranja" },
        { n: "Piña · Naranja · Papaya" },
      ] },
    { cat: "Batidos Funcionales", color: "#f4a81f", sizes: SIZES_FUNC,
      items: [
        { n: "Proteínico", d: "Naranja, banano y proteína de soya" },
        { n: "Pura Energía", d: "Espinaca, remolacha, piña y banano" },
        { n: "Control de Peso", d: "Piña, apio, pepino y perejil" },
        { n: "Control de Ansiedad", d: "Kale, piña y naranja" },
        { n: "Menos Colesterol", d: "Apio, piña, zanahoria y jengibre" },
        { n: "Limonada Especial", d: "Bomba de vitamina C" },
        { n: "Cardio Frutas", d: "Banano, piña, mango y aguacate" },
      ] },
    { cat: "Batidos con Yogurt-Helado", color: "#e93b7a", sizes: SIZES_YOG,
      items: [
        { n: "Tentación Morada", d: "Mora, blueberry, fresa, arándanos y leche" },
        { n: "Deleite Naranja", d: "Naranja, mango, melón y leche" },
        { n: "Manjar Rosado", d: "Fresa, piña, blueberry y leche" },
        { n: "Explosión Roja", d: "Fresa, banano, arándano y leche" },
        { n: "Kiwi Mix", d: "Kiwi, uvas, sandía y agua",
          sizes: [{ l: "Grande", p: "₡2.000" }, { l: "Mediano", p: "₡1.700" }] },
      ] },
    { cat: "Milkshakes", color: "#f47b20", sizes: SIZES_SHAKE,
      items: [
        { n: "Oreo" },
        { n: "Churchill" },
        { n: "Chocomenta" },
        { n: "Mantequilla de Maní", d: "Banano y leche" },
        { n: "Sandía · Banano · Crema de Coco" },
        { n: "Mango · Banano · Papaya" },
        { n: "Fresa · Guanábana" },
        { n: "Sandía · Maracuyá" },
        { n: "Piña · Crema de Coco" },
      ] },
    { cat: "Choco Shakes", color: "#7a4a2b", sizes: SIZES_SHAKE,
      items: [
        { n: "Chocolate · Café" },
        { n: "Chocolate · Banano" },
      ] },
    { cat: "Ensalada de Frutas", color: "#fbc312",
      items: [
        { n: "Solo", p: "₡1.700" },
        { n: "Solo con Granola", p: "₡2.100" },
        { n: "Solo con Yogurt", p: "₡2.100" },
        { n: "Con Yogurt y Granola", p: "₡2.600" },
        { n: "Extras", p: "₡500" },
      ] },
    { cat: "Jugo de Naranja", color: "#e6322a",
      items: [
        { n: "Jugo de Naranja", d: "100% natural, recién exprimido",
          sizes: [{ l: "Pequeño", p: "₡950" }, { l: "Mediano", p: "₡1.700" }, { l: "Grande", p: "₡2.400" }] },
      ] },
    { cat: "Promo", color: "#ef4d6b",
      items: [
        { n: "Banano · Papaya · Leche", d: "La promo del día", p: "₡1.200" },
      ] },
  ];

  // elige una ilustración de fruta según el ingrediente principal
  const FRUIT_RULES = [
    [/fresa/i, "strawberry"],
    [/mora|blueberry|ar[áa]ndano|uva/i, "blueberry"],
    [/kiwi/i, "kiwi-slice"],
    [/naranja|lim[óo]n|limonada|maracuy[áa]|mandarina/i, "orange-slice"],
    [/banano|chocolate|caf[ée]|oreo|churchill|man[íi]|prote/i, "banana"],
  ];
  const pickFruit = (txt) => {
    for (const [re, name] of FRUIT_RULES) if (re.test(txt)) return name;
    return "leaf-mint"; // verdes / tropicales / por defecto
  };

  // tamaños de un item (propios > de la categoría > precio único)
  const sizesOf = (it, c) => it.sizes || c.sizes || (it.p ? [{ l: "", p: it.p }] : []);
  const toNum = (p) => Number(String(p).replace(/[^\d]/g, ""));
  const buildHref = (name, label, price) =>
    waText(`Quiero: ${name}${label ? ` — ${label}` : ""}${price ? ` (${price})` : ""}.`);

  const headerPrice = (c) => {
    if (c.sizes) return c.sizes.map((s) => `${s.l} ${s.p}`).join(" · ");
    const all = c.items.flatMap((it) => sizesOf(it, c).map((s) => s.p)).filter(Boolean);
    if (!all.length) return "";
    return "Desde " + all.reduce((a, b) => (toNum(b) < toNum(a) ? b : a));
  };

  const menuRoot = document.getElementById("menuRoot");

  // imagen del item: la foto subida desde el panel, o una ilustración automática
  const cardImg = (it) =>
    it.img ? it.img : "assets/" + pickFruit(it.n + " " + (it.d || "")) + ".svg";

  function renderMenu(menu, makeVisible) {
    if (!menuRoot || !Array.isArray(menu)) return;
    menuRoot.innerHTML = menu.map((c) => {
      const cards = (c.items || []).map((it) => {
        const sizes = sizesOf(it, c);
        const first = sizes[0] || { l: "", p: "" };
        const img = cardImg(it);
        const select = sizes.length > 1
          ? `<select class="batido-card__size" aria-label="Tamaño de ${it.n}">
               ${sizes.map((s) => `<option value="${s.l}" data-price="${s.p}">${s.l} — ${s.p}</option>`).join("")}
             </select>`
          : "";
        const desc = it.d
          ? `<p class="batido-card__desc">${it.d}</p>`
          : `<p class="batido-card__desc batido-card__desc--muted">Natural y al momento 🌿</p>`;
        return `
          <article class="batido-card reveal" data-name="${it.n}">
            <div class="batido-card__media" style="--g1:${c.color}55;--g2:${c.color}">
              <img class="batido-card__img" src="${img}" alt="${it.n}" loading="lazy" />
            </div>
            <div class="batido-card__body">
              <h3 class="batido-card__name">${it.n}</h3>
              ${desc}
              <div class="batido-card__meta">
                ${select}
                <span class="batido-card__price">${first.p}</span>
              </div>
              <a class="batido-card__btn" href="${buildHref(it.n, first.l, first.p)}" target="_blank" rel="noopener">Pedir 💬</a>
            </div>
          </article>`;
      }).join("");
      return `
        <div class="menu-group reveal">
          <header class="menu-group__head" style="--cat:${c.color}">
            <h3 class="menu-group__title">${c.cat}</h3>
            ${headerPrice(c) ? `<span class="menu-group__price">${headerPrice(c)}</span>` : ""}
          </header>
          <div class="batidos-grid">${cards}</div>
        </div>`;
    }).join("");
    if (makeVisible) menuRoot.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  if (menuRoot) {
    // 1) Render inmediato con los datos por defecto (funciona incluso sin internet)
    renderMenu(DEFAULT_MENU, false);

    // 2) Si existe data/menu.json (editado desde el panel /admin), usamos eso
    fetch("data/menu.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.categorias) && data.categorias.length) {
          renderMenu(data.categorias, true);
        }
      })
      .catch(() => { /* sin servidor (file://) → se queda con DEFAULT_MENU */ });

    // al cambiar el tamaño: actualiza precio visible y el enlace de WhatsApp
    menuRoot.addEventListener("change", (e) => {
      const sel = e.target.closest(".batido-card__size");
      if (!sel) return;
      const card = sel.closest(".batido-card");
      const opt = sel.options[sel.selectedIndex];
      const price = opt.dataset.price;
      const label = sel.value;
      card.querySelector(".batido-card__price").textContent = price;
      card.querySelector(".batido-card__btn").href = buildHref(card.dataset.name, label, price);
    });
  }

  /* ---- Nav: fondo al hacer scroll ---- */
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Menú móvil ---- */
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const closeMenu = () => {
    links.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  /* ---- Reveal on scroll (IntersectionObserver) ---- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---- Formulario -> abre WhatsApp con el pedido armado ---- */
  const form = document.getElementById("orderForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nombre = (data.get("nombre") || "").toString().trim();
    const producto = (data.get("producto") || "").toString().trim();
    const tamano = (data.get("tamano") || "").toString().trim();
    const notas = (data.get("notas") || "").toString().trim();

    let msg = `¡Hola Tribu! 🌿%0A`;
    msg += `Soy ${encodeURIComponent(nombre)}.%0A`;
    msg += `Quiero pedir: ${encodeURIComponent(producto)}`;
    if (tamano && tamano !== "No aplica") msg += ` (${encodeURIComponent(tamano)})`;
    msg += `.`;
    if (notas) msg += `%0ASabor/notas: ${encodeURIComponent(notas)}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
  });

  /* ---- Hero: respeta reduce-motion para efectos ---- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Hero: parallax que sigue el mouse ---- */
  const hero = document.getElementById("inicio");
  const layers = hero ? [...hero.querySelectorAll("[data-depth]")] : [];
  if (hero && layers.length && !reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    let raf = null, tx = 0, ty = 0;
    const apply = () => {
      layers.forEach((l) => {
        const d = parseFloat(l.dataset.depth) || 0;
        l.style.transform = `translate(${tx * d}px, ${ty * d}px)`;
      });
      raf = null;
    };
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    hero.addEventListener("pointerleave", () => {
      tx = ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  }

  /* ---- Hero: ticker de sabores rotando ---- */
  const flavorEl = document.getElementById("flavorWord");
  if (flavorEl) {
    const flavors = [
      "Mango · Fresa · Piña",
      "Sandía · Fresa · Hierbabuena",
      "Tentación Morada",
      "Pura Energía 💪",
      "Naranja · Fresa · Maracuyá",
      "Milkshake de Oreo",
      "Fresa · Guanábana",
      "Cardio Frutas 🥑",
    ];
    let i = 0;
    setInterval(() => {
      flavorEl.classList.add("is-swapping");
      setTimeout(() => {
        i = (i + 1) % flavors.length;
        flavorEl.textContent = flavors[i];
        flavorEl.classList.remove("is-swapping");
      }, 300);
    }, 2600);
  }

  /* ---- Año dinámico en el footer ---- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
