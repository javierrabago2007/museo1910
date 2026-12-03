/* =====================================================================
   retratos.js — Imágenes del museo.
   - RETRATOS.retrato(id): FOTO REAL del personaje (carpeta «Personajes históricos»).
       Si la foto no existe todavía, se muestra un dibujo de respaldo.
   - RETRATOS.cargarFotos(raiz): cambia los dibujos por las fotos cuando existen.
   - RETRATOS.nino() / nina(): Mateo y Lupita, los niños detectives guía.
   - RETRATOS.escena(), banderas(), locomotora(), mapa(): ilustraciones decorativas.
   ===================================================================== */
window.RETRATOS = (function () {
  'use strict';
  let cuenta = 0; // ids únicos dentro de los SVG

  /* ------------------------------------------------------------------
     FOTOS REALES
     Coloca las fotos en la carpeta «Personajes históricos» (junto a index.html)
     con estos nombres. Sirven .jpg, .jpeg, .png o .webp.
     ------------------------------------------------------------------ */
  const CARPETA = 'Personajes históricos/';
  const NOMBRES_FOTO = {
    diaz: ['Porfirio Díaz', 'Porfirio Diaz', 'Porfirio_Diaz'],
    madero: ['Francisco I. Madero', 'Francisco I Madero', 'Francisco Madero', 'Francisco_I_Madero'],
    zapata: ['Emiliano Zapata', 'Emiliano_Zapata'],
    villa: ['Francisco Villa', 'Pancho Villa', 'Francisco_Villa'],
    carranza: ['Venustiano Carranza', 'Venustiano_Carranza'],
    calles: ['Plutarco Elías Calles']
  };
  const EXT = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];
  const encontradas = {}; // id -> ruta encontrada, o null si no hay foto

  function buscarFoto(id) {
    if (id in encontradas) return Promise.resolve(encontradas[id]);
    const rutas = [];
    (NOMBRES_FOTO[id] || []).forEach(n => EXT.forEach(e => rutas.push(CARPETA + n + '.' + e)));
    return new Promise(resolve => {
      let i = 0;
      (function probar() {
        if (i >= rutas.length) { encontradas[id] = null; resolve(null); return; }
        const ruta = encodeURI(rutas[i++]);
        const img = new Image();
        img.onload = () => { encontradas[id] = ruta; resolve(ruta); };
        img.onerror = probar;
        img.src = ruta;
      })();
    });
  }

  // Devuelve el lugar del retrato (con dibujo de respaldo). oculto = no decir el nombre (misiones).
  function retrato(id, oculto) {
    const alt = oculto ? 'Retrato del personaje misterioso' : (NOMBRES_FOTO[id] ? 'Fotografía de ' + NOMBRES_FOTO[id][0] : '');
    return `<span class="foto" data-foto="${id}" data-alt="${alt}" ${oculto ? 'data-oculto="1"' : ''}>${dibujar(id, alt)}</span>`;
  }
  // Las fotos son TARJETAS completas (marco amarillo + nombre, 420 × 617 px).
  // - Normalmente se muestra la tarjeta entera, sin el marco de la página encima.
  // - En las misiones (oculto) se recorta solo la fotografía para no revelar el nombre (ver .foto.recorte en styles.css).
  function cargarFotos(raiz) {
    (raiz || document).querySelectorAll('[data-foto]:not([data-lista])').forEach(el => {
      el.dataset.lista = '1';
      buscarFoto(el.dataset.foto).then(ruta => {
        if (!ruta) return;
        el.innerHTML = `<img src="${ruta}" alt="${el.dataset.alt}" loading="lazy">`;
        if (el.dataset.oculto) { el.classList.add('recorte'); return; }
        el.classList.add('tarjeta-foto');
        const marco = el.closest('figure');
        if (marco) marco.classList.add('con-tarjeta');
      });
    });
  }

  /* ------------------------------------------------------------------
     DIBUJOS DE RESPALDO (se ven solo si falta la foto)
     ------------------------------------------------------------------ */
  const C = { piel: '#e9bf94', sombra: '#cf9f72', ojos: '#2b1d14', pelo: '#3a2a1d', canas: '#f1ebe0', ropa: '#3b3f4f', camisa: '#fffaf0', oro: '#e0a92a' };
  function base(alt, o) {
    const n = ++cuenta;
    return `<svg viewBox="0 0 200 240" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="fondo${n}" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#fff4d6"/><stop offset="1" stop-color="#f3d79b"/></radialGradient></defs>
      <rect width="200" height="240" fill="url(#fondo${n})"/>
      <path d="M14 240 C20 192 58 172 100 172 C142 172 180 192 186 240Z" fill="${o.ropa || C.ropa}"/>
      ${o.pecho || ''}
      <rect x="85" y="138" width="30" height="42" rx="12" fill="${C.sombra}"/>
      ${o.cuello || ''}
      <ellipse cx="59" cy="112" rx="7" ry="11" fill="${C.sombra}"/><ellipse cx="141" cy="112" rx="7" ry="11" fill="${C.sombra}"/>
      <ellipse cx="100" cy="108" rx="${o.ancho || 40}" ry="48" fill="${C.piel}"/>
      ${o.pelo || ''}
      <path d="M76 95 q9 -6 18 0" stroke="${o.cejas || C.pelo}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M106 95 q9 -6 18 0" stroke="${o.cejas || C.pelo}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="85" cy="105" rx="4" ry="3.2" fill="${C.ojos}"/><ellipse cx="115" cy="105" rx="4" ry="3.2" fill="${C.ojos}"/>
      <path d="M100 106 q-7 15 -2 19 q4 2 8 -1" stroke="${C.sombra}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M90 140 q10 5 20 0" stroke="#a0603e" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${o.cara || ''}${o.encima || ''}
    </svg>`;
  }
  const saco = () => `<path d="M100 178 L80 240 H120Z" fill="${C.camisa}"/><path d="M100 176 L70 186 L88 240 H100Z M100 176 L130 186 L112 240 H100Z" fill="${C.ropa}"/>`;
  const DIBUJOS = {
    diaz: (alt) => base(alt, {
      ropa: '#2d3550',
      pecho: `<rect x="22" y="186" width="36" height="12" rx="5" fill="${C.oro}"/><rect x="142" y="186" width="36" height="12" rx="5" fill="${C.oro}"/><circle cx="70" cy="214" r="6" fill="${C.oro}"/><circle cx="86" cy="218" r="6" fill="#c8312a"/><circle cx="130" cy="214" r="6" fill="${C.oro}"/>`,
      cuello: `<rect x="78" y="164" width="44" height="16" rx="4" fill="#2d3550" stroke="${C.oro}" stroke-width="2"/>`,
      pelo: `<path d="M62 100 q-2 -42 38 -46 q40 4 38 46 q-6 -26 -38 -28 q-32 2 -38 28Z" fill="${C.canas}"/>`, cejas: '#d8cfbd',
      cara: `<path d="M64 126 q18 -14 36 -6 q18 -8 36 6 q-6 14 -20 9 q-8 -3 -16 -1 q-8 -2 -16 1 q-14 5 -20 -9Z" fill="${C.canas}"/>`
    }),
    madero: (alt) => base(alt, {
      pecho: saco() + `<path d="M88 180 l12 7 l12 -7 l0 12 l-12 -6 l-12 6Z" fill="#1d1612"/>`,
      pelo: `<path d="M64 96 q-2 -36 24 -42 q-14 14 -10 22 q-8 6 -14 20Z M136 96 q2 -36 -24 -42 q14 14 10 22 q8 6 14 20Z" fill="${C.pelo}"/>`,
      cara: `<path d="M84 126 q16 -8 32 0 q-6 6 -16 4 q-10 2 -16 -4Z" fill="${C.pelo}"/><path d="M84 138 q16 8 32 0 q-4 18 -16 30 q-12 -12 -16 -30Z" fill="${C.pelo}"/>`
    }),
    zapata: (alt) => base(alt, {
      pecho: saco() + `<path d="M84 178 q16 14 32 0 l-4 14 q-12 6 -24 0Z" fill="#c8312a"/>`,
      pelo: `<path d="M62 100 q2 -20 14 -26 h48 q12 6 14 26 q-8 -14 -38 -16 q-30 2 -38 16Z" fill="${C.pelo}"/>`,
      cara: `<path d="M70 128 q14 -12 30 -4 q16 -8 30 4 q-4 12 -14 8 q-8 -4 -16 -2 q-8 -2 -16 2 q-10 4 -14 -8Z" fill="${C.pelo}"/>`,
      encima: `<path d="M64 70 q4 -46 36 -48 q32 2 36 48Z" fill="#7a5233"/><path d="M66 62 h68" stroke="${C.oro}" stroke-width="4"/><ellipse cx="100" cy="72" rx="98" ry="16" fill="#8c6240"/>`
    }),
    villa: (alt) => base(alt, {
      ancho: 45,
      pecho: `<path d="M100 176 L86 240 H114Z" fill="${C.camisa}"/><path d="M30 196 L170 240" stroke="#7a5233" stroke-width="16"/><path d="M30 196 L170 240" stroke="${C.oro}" stroke-width="6" stroke-dasharray="4 5"/><path d="M170 196 L30 240" stroke="#7a5233" stroke-width="16"/><path d="M170 196 L30 240" stroke="${C.oro}" stroke-width="6" stroke-dasharray="4 5"/>`,
      pelo: `<path d="M58 100 q2 -22 16 -28 h52 q14 6 16 28 q-10 -14 -42 -16 q-32 2 -42 16Z" fill="${C.pelo}"/>`,
      cara: `<path d="M74 128 q12 -10 26 -4 q14 -6 26 4 q-4 10 -13 7 q-7 -3 -13 -1 q-6 -2 -13 1 q-9 3 -13 -7Z" fill="${C.pelo}"/>`,
      encima: `<path d="M70 70 q2 -36 30 -38 q28 2 30 38Z" fill="#b08455"/><ellipse cx="100" cy="72" rx="66" ry="11" fill="#c09464"/>`
    }),
    carranza: (alt) => base(alt, {
      pecho: saco(),
      pelo: `<path d="M62 100 q-2 -40 38 -44 q40 4 38 44 q-8 -24 -38 -26 q-30 2 -38 26Z" fill="#d9d0bf"/>`, cejas: '#d8cfbd',
      cara: `<path d="M62 112 q4 40 38 92 q34 -52 38 -92 q-6 22 -18 22 q-10 -8 -20 -6 q-10 -2 -20 6 q-12 0 -18 -22Z" fill="${C.canas}"/>`,
      encima: `<circle cx="85" cy="105" r="11" fill="none" stroke="#2b1d14" stroke-width="2.5"/><circle cx="115" cy="105" r="11" fill="none" stroke="#2b1d14" stroke-width="2.5"/><path d="M96 104 h8 M74 104 l-14 -2 M126 104 l14 -2" stroke="#2b1d14" stroke-width="2.5"/>`
    }),
    // Plutarco Elías Calles (mapa, punto de Agua Prieta): dibujo provisional hasta que haya tarjeta con foto.
    calles: (alt) => base(alt, {
      pecho: saco() + `<path d="M90 182 h20 l-4 10 h-12Z" fill="#7a1f1a"/>`,
      pelo: `<path d="M62 98 q0 -40 38 -44 q38 4 38 44 q-6 -22 -38 -24 q-32 2 -38 24Z" fill="${C.pelo}"/>`,
      cara: `<path d="M80 127 q20 -9 40 0 q-6 7 -20 5 q-14 2 -20 -5Z" fill="${C.pelo}"/>`
    })
  };
  function dibujar(id, alt) { return DIBUJOS[id] ? DIBUJOS[id](alt || '') : ''; }

  /* ------------------------------------------------------------------
     NIÑOS DETECTIVES (guías del museo)
     ------------------------------------------------------------------ */
  const O = '#2b1d14', PIEL = '#f4c7a0', PELO = '#4a2a17';
  function ojos(cx1, cx2, cy) {
    return `<ellipse cx="${cx1}" cy="${cy}" rx="9" ry="12" fill="${O}"/><ellipse cx="${cx2}" cy="${cy}" rx="9" ry="12" fill="${O}"/>
      <circle cx="${cx1 + 3}" cy="${cy - 4}" r="3.5" fill="#fff"/><circle cx="${cx2 + 3}" cy="${cy - 4}" r="3.5" fill="#fff"/>`;
  }
  // Ilustraciones oficiales de los guías (carpeta imagenes/). Los SVG de abajo quedan como respaldo.
  function nino() { return '<img src="imagenes/mateo.png" alt="Mateo, niño detective con sombrero y lupa" class="ilustracion-nino">'; }
  function nina() { return '<img src="imagenes/lupita.png" alt="Lupita, niña detective con trenza, rebozo y libreta" class="ilustracion-nino">'; }

  function ninoSVG() {
    return `<svg viewBox="0 0 240 320" role="img" aria-label="Mateo, niño detective con sombrero y lupa" xmlns="http://www.w3.org/2000/svg">
      <g stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        <path d="M44 320 C46 256 78 226 120 226 C162 226 194 256 196 320Z" fill="#f3e3c3"/>
        <path d="M80 240 L162 320" stroke="#7a4a24" stroke-width="16"/>
        <path d="M84 224 L156 224 L120 272Z" fill="#c8312a"/>
        <rect x="104" y="194" width="32" height="34" rx="10" fill="#e3a982"/>
        <circle cx="64" cy="150" r="13" fill="${PIEL}"/><circle cx="176" cy="150" r="13" fill="${PIEL}"/>
        <circle cx="120" cy="146" r="56" fill="${PIEL}"/>
        <path d="M66 126 q20 -20 54 -16 q34 -4 54 16 q-14 -4 -24 0 q-10 -10 -30 -6 q-20 -4 -30 6 q-12 -4 -24 0Z" fill="${PELO}"/>
        <path d="M74 100 q6 -56 46 -58 q40 2 46 58Z" fill="#b5762f"/>
        <path d="M76 90 h88" stroke="#6b3e17" stroke-width="10"/>
        <ellipse cx="120" cy="102" rx="96" ry="20" fill="#c4863c"/>
        <path d="M184 262 q14 -18 18 -36" stroke="${O}" stroke-width="30"/>
        <path d="M184 262 q14 -18 18 -36" stroke="#f3e3c3" stroke-width="22"/>
        <path d="M204 222 L214 192" stroke="#4b4b4b" stroke-width="10"/>
        <circle cx="203" cy="226" r="13" fill="${PIEL}"/>
        <circle cx="220" cy="162" r="30" fill="#d4ecf7" stroke="#55606b" stroke-width="7"/>
      </g>
      <path d="M204 150 q8 -10 20 -10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M86 128 q10 -6 20 0 M134 128 q10 -6 20 0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${ojos(98, 142, 148)}
      <circle cx="84" cy="170" r="9" fill="#f29a88" opacity=".6"/><circle cx="156" cy="170" r="9" fill="#f29a88" opacity=".6"/>
      <path d="M100 172 q20 28 40 0Z" fill="#a8302a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M110 184 q10 -6 20 0" fill="#f08b84"/>
    </svg>`;
  }
  function ninaSVG() {
    let trenza = '';
    for (let i = 0; i < 6; i++) trenza += `<ellipse cx="${172 + i * 1.5}" cy="${206 + i * 16}" rx="13" ry="10" fill="${PELO}" stroke="${O}" stroke-width="3"/>`;
    return `<svg viewBox="0 0 240 320" role="img" aria-label="Lupita, niña detective con trenza, rebozo y libreta" xmlns="http://www.w3.org/2000/svg">
      <g stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        <path d="M58 156 q-8 -88 62 -94 q70 6 62 94 l-4 50 q-58 14 -116 0Z" fill="${PELO}"/>
        <path d="M44 320 C46 256 78 226 120 226 C162 226 194 256 196 320Z" fill="#fffaf0"/>
        <path d="M48 300 C58 256 84 238 120 240 C156 238 182 256 192 300 L178 320 L150 268 L120 284 L90 268 L62 320Z" fill="#c8312a"/>
        <rect x="104" y="194" width="32" height="36" rx="10" fill="#e3a982"/>
        <circle cx="120" cy="146" r="56" fill="${PIEL}"/>
        <path d="M64 140 q2 -58 56 -60 q54 2 56 60 q-12 -26 -30 -30 q-10 12 -26 12 q-18 0 -28 -14 q-20 10 -28 32Z" fill="${PELO}"/>
      </g>
      ${trenza}
      <path d="M164 300 l-16 -10 l0 22Z M184 300 l16 -10 l0 22Z" fill="#c8312a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="174" cy="300" r="6" fill="#c8312a" stroke="${O}" stroke-width="3"/>
      <path d="M88 130 q10 -6 20 0 M132 130 q10 -6 20 0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${ojos(98, 142, 150)}
      <circle cx="84" cy="172" r="9" fill="#f29a88" opacity=".6"/><circle cx="156" cy="172" r="9" fill="#f29a88" opacity=".6"/>
      <path d="M104 176 q16 14 32 0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g stroke="${O}" stroke-width="4" stroke-linejoin="round">
        <rect x="40" y="226" width="70" height="84" rx="6" fill="#fff" transform="rotate(-10 75 268)"/>
        <path d="M60 236 l2 10 M76 233 l2 10 M92 230 l2 10" stroke-width="3" transform="rotate(-10 75 268)"/>
        <path d="M60 262 h36 M60 276 h36 M60 290 h26" stroke="#9db8d6" stroke-width="3" transform="rotate(-10 75 268)"/>
        <path d="M100 300 L138 238" stroke="#f5b82e" stroke-width="10"/>
        <circle cx="104" cy="296" r="13" fill="${PIEL}"/>
      </g>
    </svg>`;
  }

  /* ------------------------------------------------------------------
     PAISAJE, BANDERAS Y LOCOMOTORA
     ------------------------------------------------------------------ */
  function cactus(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="#4aa457" stroke="#2c7a3a" stroke-width="4" stroke-linejoin="round">
      <rect x="-12" y="-120" width="24" height="120" rx="12"/>
      <path d="M-12 -60 h-18 a10 10 0 0 1 -10 -10 v-30 a8 8 0 0 1 16 0 v24 h12Z"/>
      <path d="M12 -76 h18 a10 10 0 0 0 10 -10 v-24 a8 8 0 0 0 -16 0 v18 h-12Z"/></g>`;
  }
  function escena() {
    const n = ++cuenta;
    return `<svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><linearGradient id="cielo${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7df"/><stop offset="1" stop-color="#fbe6b4"/></linearGradient></defs>
      <rect width="1200" height="400" fill="url(#cielo${n})"/>
      <g fill="#fff" opacity=".9"><ellipse cx="180" cy="70" rx="60" ry="18"/><ellipse cx="220" cy="58" rx="40" ry="18"/><ellipse cx="980" cy="60" rx="70" ry="18"/><ellipse cx="1020" cy="48" rx="40" ry="16"/></g>
      <path d="M0 260 L120 170 L230 240 L360 150 L500 250 L700 180 L860 250 L1000 160 L1200 250 V400 H0Z" fill="#cfe0c4"/>
      <path d="M0 290 L180 220 L340 280 L560 230 L780 285 L960 225 L1200 285 V400 H0Z" fill="#b6d1a2" opacity=".8"/>
      <g stroke="#c49a5e" stroke-width="3" stroke-linejoin="round">
        <rect x="40" y="190" width="120" height="110" fill="#f3dcaa"/>
        <rect x="70" y="140" width="56" height="60" fill="#f3dcaa"/>
        <path d="M66 142 a32 30 0 0 1 64 0Z" fill="#df7b4e"/>
        <path d="M98 96 v18 M90 104 h16" stroke="#7a4a24" stroke-width="4"/>
        <path d="M88 200 v-24 a10 10 0 0 1 20 0 v24Z" fill="#8a6a48"/>
        <path d="M84 300 v-50 a16 16 0 0 1 32 0 v50Z" fill="#a3784c"/>
        <rect x="900" y="200" width="220" height="100" fill="#f3dcaa"/>
        <path d="M960 200 q50 -60 100 0Z" fill="#f3dcaa"/>
        <path d="M985 300 v-50 a25 25 0 0 1 50 0 v50Z" fill="#a3784c"/>
        <path d="M920 300 v-36 a14 14 0 0 1 28 0 v36Z M1072 300 v-36 a14 14 0 0 1 28 0 v36Z" fill="#e6c98f"/>
      </g>
      <path d="M0 300 Q300 285 600 300 T1200 300 V400 H0Z" fill="#f1d99f"/>
      ${cactus(210, 310, .9)}${cactus(1150, 310, 1)}${cactus(1040, 320, .6)}${cactus(300, 320, .55)}
    </svg>`;
  }
  function banderas() {
    return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M-10 18 Q120 150 330 22" fill="none" stroke="#1f7a3a" stroke-width="22"/>
      <path d="M-10 40 Q120 172 330 44" fill="none" stroke="#fffaf0" stroke-width="22"/>
      <path d="M-10 62 Q120 194 330 66" fill="none" stroke="#c8312a" stroke-width="22"/>
    </svg>`;
  }
  function locomotora() {
    return `<svg viewBox="0 0 340 140" role="img" aria-label="Locomotora de vapor antigua con su vagón" xmlns="http://www.w3.org/2000/svg">
      <g fill="#cfc6bb"><circle cx="70" cy="30" r="14"/><circle cx="92" cy="18" r="17"/><circle cx="120" cy="12" r="12"/></g>
      <g stroke="#1d1d1d" stroke-width="3" stroke-linejoin="round">
        <rect x="64" y="40" width="20" height="30" fill="#2b2b2b"/><rect x="58" y="34" width="32" height="9" rx="3" fill="#c8312a"/>
        <rect x="40" y="66" width="152" height="40" rx="12" fill="#2b2b2b"/>
        <rect x="172" y="36" width="64" height="70" rx="4" fill="#2b2b2b"/><rect x="166" y="28" width="76" height="12" rx="4" fill="#c8312a"/>
        <rect x="184" y="48" width="40" height="26" rx="3" fill="#ffe9b8"/>
        <path d="M20 106 L40 80 V106Z" fill="#c8312a"/>
        <rect x="252" y="62" width="78" height="44" rx="5" fill="#c8312a"/>
      </g>
      <rect x="40" y="76" width="132" height="6" fill="#e0a92a"/><rect x="252" y="70" width="78" height="5" fill="#e0a92a"/>
      <g fill="#c8312a" stroke="#1d1d1d" stroke-width="4">
        <circle cx="76" cy="110" r="16"/><circle cx="122" cy="110" r="16"/><circle cx="208" cy="108" r="19"/><circle cx="274" cy="114" r="11"/><circle cx="308" cy="114" r="11"/>
      </g>
      <g fill="#e0a92a"><circle cx="76" cy="110" r="5"/><circle cx="122" cy="110" r="5"/><circle cx="208" cy="108" r="6"/><circle cx="274" cy="114" r="4"/><circle cx="308" cy="114" r="4"/></g>
      <path d="M76 110 H208" stroke="#e0a92a" stroke-width="5"/>
      <rect x="0" y="126" width="340" height="6" rx="3" fill="#5a3a22"/>
    </svg>`;
  }

  /* ------------------------------------------------------------------
     MAPA ESQUEMÁTICO DE MÉXICO
     ------------------------------------------------------------------ */
  const CONTORNO = [[-117.12,32.53],[-114.72,32.72],[-112.87,31.95],[-111.07,31.33],[-108.21,31.33],[-108.21,31.78],[-106.5,31.75],[-104.9,30.6],[-104.4,29.57],[-103.1,28.98],[-102.4,29.77],[-101.4,29.77],[-100.9,29.3],[-99.5,27.5],[-99.1,26.4],[-97.15,25.95],[-97.4,24.5],[-97.75,22.3],[-97.2,20.6],[-96.1,19.2],[-95.0,18.6],[-94.4,18.15],[-92.7,18.6],[-91.8,18.65],[-90.6,19.7],[-90.4,20.9],[-89.6,21.3],[-88.0,21.6],[-86.8,21.25],[-87.4,20.2],[-87.8,19.3],[-88.3,18.5],[-88.9,17.9],[-89.15,17.8],[-90.98,17.82],[-90.98,17.25],[-91.4,17.25],[-90.4,16.07],[-91.73,16.07],[-92.2,15.25],[-92.25,14.53],[-93.4,15.6],[-94.6,16.2],[-95.2,16.15],[-96.5,15.65],[-98.0,16.1],[-99.9,16.8],[-101.5,17.6],[-102.2,17.95],[-103.5,18.3],[-104.3,19.05],[-105.0,19.8],[-105.3,20.6],[-105.25,21.5],[-105.7,22.5],[-106.4,23.2],[-107.4,24.3],[-108.2,25.2],[-109.2,25.6],[-109.4,26.5],[-110.5,27.5],[-110.9,27.9],[-111.9,28.8],[-112.8,30.1],[-113.1,31.2],[-114.0,31.5],[-114.8,31.8],[-114.8,30.9],[-114.3,29.8],[-113.2,28.9],[-112.3,27.3],[-111.4,26.0],[-110.7,24.8],[-110.3,24.2],[-109.4,23.2],[-109.9,22.88],[-110.3,23.6],[-111.5,24.4],[-112.2,25.2],[-112.1,26.0],[-113.2,26.8],[-114.1,27.6],[-115.1,27.85],[-114.3,28.1],[-114.4,28.8],[-115.7,29.9],[-116.1,30.8],[-116.6,31.85],[-117.12,32.53]];
  const K = 30;
  const px = (lon) => ((lon + 118) * K).toFixed(1);
  const py = (lat) => ((33 - lat) * K).toFixed(1);
  // Mapa con tu ilustración de fondo y los puntos numerados encima
  function mapa(marcadores) {
    const W = 1604, H = 981;
    // Cada punto se puede enfocar con el teclado (Tab) y tocar en el celular: app.js muestra su tarjeta.
    const marcas = marcadores.map((m, i) => `<g class="punto-mapa" data-punto="${i}" tabindex="0" role="button" aria-label="${i + 1}. ${m.lugar}: ${m.que}. Ver qué pasó aquí">
      <circle cx="${m.x}" cy="${m.y + 4}" r="22" fill="rgba(0,0,0,.25)"/>
      <circle cx="${m.x}" cy="${m.y}" r="22" fill="#c8312a" stroke="#fff" stroke-width="5"/>
      <text x="${m.x}" y="${m.y + 9}" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="Fredoka,Lexend,sans-serif">${i + 1}</text></g>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Mapa de México con ${marcadores.length} lugares numerados" xmlns="http://www.w3.org/2000/svg">
      <image href="imagenes/mapa-mexico.webp" x="0" y="0" width="${W}" height="${H}"/>
      ${marcas}
    </svg>`;
  }

  function mapaEsquematico(marcadores) {
    const puntos = CONTORNO.map(([lon, lat]) => px(lon) + ',' + py(lat)).join(' ');
    const marcas = marcadores.map((m, i) => `<g><circle cx="${px(m.lon)}" cy="${py(m.lat)}" r="13" fill="#c8312a" stroke="#fff" stroke-width="3"/>
      <text x="${px(m.lon)}" y="${(+py(m.lat) + 6).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="bold" fill="#fff" font-family="Segoe UI,sans-serif">${i + 1}</text></g>`).join('');
    return `<svg viewBox="0 0 960 570" role="img" aria-label="Mapa esquemático de México con ${marcadores.length} lugares numerados; la lista de lugares está junto al mapa" xmlns="http://www.w3.org/2000/svg">
      <rect width="960" height="570" fill="#cfe9f5"/>
      <polygon points="${puntos}" fill="#fff3d0" stroke="#2c7a3a" stroke-width="4" stroke-linejoin="round"/>
      <text x="700" y="140" font-size="22" font-style="italic" fill="#2f6fc0" font-family="Segoe UI,sans-serif">Golfo de México</text>
      <text x="120" y="470" font-size="22" font-style="italic" fill="#2f6fc0" font-family="Segoe UI,sans-serif">Océano Pacífico</text>
      <text x="440" y="40" font-size="18" fill="#5a3a22" font-family="Segoe UI,sans-serif">Estados Unidos de América ↑</text>
      ${marcas}
      <g transform="translate(900,500)"><circle r="28" fill="#fff" stroke="#5a3a22" stroke-width="2"/><path d="M0 -24 L7 0 L0 24 L-7 0Z" fill="#c8312a"/><text y="-32" text-anchor="middle" font-size="16" fill="#5a3a22" font-family="Segoe UI,sans-serif">N</text></g>
    </svg>`;
  }

  return { retrato, cargarFotos, dibujar, nino, nina, ninoSVG, ninaSVG, escena, banderas, locomotora, mapa };
})();
