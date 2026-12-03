/* =====================================================================
   app.js — Funcionamiento del Museo Histórico Interactivo.

   Partes:
   1. Estado y puntos (se guardan en el navegador con localStorage)
   2. Utilidades (audio, avisos, ventanas)
   3. Juegos reutilizables: preguntas, ordenar tarjetas, antes y después
   4. Vistas: Sala 1 a Sala 7 y Resultados
   5. Arranque

   El contenido (textos y preguntas) está en datos.js.
   ===================================================================== */
(function () {
  'use strict';

  const D = window.MUSEO;
  const R = window.RETRATOS;
  const CLAVE = 'museoRevolucion_v1';
  const PTS_MISION = 20;

  /* =========================== 1. ESTADO =========================== */
  function estadoNuevo() {
    return {
      nombre: '',      // nombre o apodo (solo se guarda en esta computadora)
      inicial: {},     // respuestas de la evaluación inicial
      items: {},       // { idPregunta: { ok: true/false, pts: n } } solo el PRIMER intento
      misiones: {},    // { m1: true, ... }
      salas: {},       // { 1: true, 2: true, ... }
      pistas: [],      // ids de pistas ganadas
      reflex: {}       // respuestas escritas
    };
  }
  function cargar() {
    try { return Object.assign(estadoNuevo(), JSON.parse(localStorage.getItem(CLAVE)) || {}); }
    catch (e) { return estadoNuevo(); }
  }
  let estado = cargar();

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) { /* modo privado: no pasa nada */ }
    actualizarMarcador();
  }

  // Registra el primer intento de una pregunta. Devuelve los puntos ganados o null si ya se había contestado.
  function registrar(id, ok, pts) {
    if (estado.items[id]) return null;
    estado.items[id] = { ok: !!ok, pts: ok ? pts : 0 };
    guardar();
    return ok ? pts : 0;
  }
  function puntosTotales() {
    let t = 0;
    for (const k in estado.items) t += estado.items[k].pts;
    return t + Object.keys(estado.misiones).length * PTS_MISION;
  }
  function conteo() {
    let bien = 0, mal = 0;
    for (const k in estado.items) estado.items[k].ok ? bien++ : mal++;
    return { bien, mal };
  }
  function salasHechas() { return Object.keys(estado.salas).length; }

  function completarSala(n) {
    if (estado.salas[n]) return;
    estado.salas[n] = true;
    guardar();
    avisar(`🏛️ ¡Completaste la Sala ${n}! Llevas ${salasHechas()} de 7.`);
  }
  function completarMision(id) {
    if (estado.misiones[id]) return false;
    estado.misiones[id] = true;
    guardar();
    avisar(`🎖️ ¡Misión completada! +${PTS_MISION} puntos adicionales`);
    if (D.misiones.every(m => estado.misiones[m.id])) completarSala(7);
    return true;
  }

  function actualizarMarcador() {
    const n = salasHechas();
    document.getElementById('puntos').textContent = puntosTotales();
    document.getElementById('avanceTxt').textContent = `${n} de 7 salas`;
    document.getElementById('avanceBarra').style.width = (n / 7 * 100) + '%';
    document.getElementById('avance').setAttribute('aria-valuenow', n);
  }

  /* =========================== 2. UTILIDADES =========================== */
  const $ = (sel, raiz) => (raiz || document).querySelector(sel);
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function mezclar(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Avisos breves en la parte de abajo
  let tAviso;
  function avisar(texto) {
    const el = $('#aviso');
    el.textContent = texto;
    el.classList.add('ver');
    clearTimeout(tAviso);
    tAviso = setTimeout(() => el.classList.remove('ver'), 3200);
  }

  // Audio: lectura en voz alta con la voz del navegador (no necesita archivos ni internet en la mayoría de equipos)
  let audios = [];
  function botonAudio(texto, grande) {
    audios.push(texto);
    return `<button class="btn audio ${grande ? '' : 'chico'}" type="button" data-audio="${audios.length - 1}">🔊 Escuchar</button>`;
  }
  function hablar(texto, boton) {
    if (!('speechSynthesis' in window)) { avisar('Este navegador no puede leer en voz alta. Pide a alguien que lea contigo.'); return; }
    const s = window.speechSynthesis;
    if (s.speaking && boton && boton.dataset.sonando) { s.cancel(); return; } // segundo clic = detener
    s.cancel();
    document.querySelectorAll('[data-sonando]').forEach(b => { delete b.dataset.sonando; b.textContent = '🔊 Escuchar'; });
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'es-MX'; u.rate = 0.95;
    const voces = s.getVoices();
    const voz = voces.find(v => /es[-_]MX/i.test(v.lang)) || voces.find(v => /^es/i.test(v.lang));
    if (voz) u.voice = voz;
    if (boton) {
      boton.dataset.sonando = '1'; boton.textContent = '⏹ Detener';
      u.onend = u.onerror = () => { delete boton.dataset.sonando; boton.textContent = '🔊 Escuchar'; };
    }
    s.speak(u);
  }

  // Ventanas emergentes (ayuda, salas, libreta)
  function abrir(id) {
    const d = document.getElementById(id);
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  function llenarAyuda() {
    $('#ayudaCuerpo').innerHTML = `
      <ol>${D.instrucciones.map(t => `<li>${t}</li>`).join('')}</ol>
      <h3>Puntuación</h3>
      <table class="tabla"><thead><tr><th>Actividad</th><th>Puntuación</th></tr></thead>
      <tbody>${D.tablaPuntos.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td></tr>`).join('')}</tbody></table>
      <h3 style="margin-top:1rem">¿Dónde se guarda mi avance?</h3>
      <p>Solo en este navegador y en esta computadora. No se envía a internet. Si cambias de computadora, de navegador o borras el historial, el avance se pierde. En una computadora compartida, usa «Empezar de nuevo» en Resultados al terminar.</p>
      <h3 style="margin-top:1rem">📚 Fuentes consultadas</h3>
      <p>Los datos del museo se revisaron en ${D.fuentes.length} fuentes de instituciones mexicanas (SEP, SCJN, CNDH, INAH, AGN, Banco de México y UNAM). <a href="#fuentes">Ver la lista completa para citar</a>.</p>
      <h3 style="margin-top:1rem">📷 Créditos de las fotografías</h3>
      <ul>${D.creditos.map(c => `<li><strong>${c.quien}:</strong> ${esc(c.autor)}. ${esc(c.fuente)}. Licencia: ${c.licencia}.${c.url ? ` <a href="${c.url}" target="_blank" rel="noopener">Ver en ${new URL(c.url).hostname}</a>` : ''}</li>`).join('')}</ul>
      <p class="nota">Las fotografías se presentan dentro de tarjetas con marco y nombre, elaboradas para el museo. Mateo y Lupita son ilustraciones propias del museo.</p>`;
  }
  function llenarSalas() {
    $('#salasCuerpo').innerHTML = `<div class="salas-grid">${D.salas.map(tarjetaSala).join('')}</div>`;
  }
  function llenarLibreta() {
    $('#libretaCuerpo').innerHTML = htmlLibreta();
  }
  function htmlLibreta() {
    if (!estado.pistas.length) return '<p>Aún no tienes pistas. Gánalas en la <a href="#sala-3">Sala 3</a> respondiendo «¿Quién es quién?».</p>';
    return `<ol class="libreta">${estado.pistas.map(id => `<li>${D.pistas[id]}</li>`).join('')}</ol>`;
  }
  function tarjetaSala(s) {
    const hecha = estado.salas[s.n];
    return `<a class="sala-card ${hecha ? 'hecha' : ''}" href="#${s.n === 1 ? 'inicio' : 'sala-' + s.n}">
      <span class="num">Sala ${s.n}</span>
      <span class="nom">${s.icono} ${s.corto}</span>
      <span class="estado">${hecha ? '✔ Completada' : '○ Por visitar'}</span></a>`;
  }

  /* =========================== 3. JUEGOS =========================== */

  // Actividades montadas en la vista actual, para el botón «Repetir actividad»
  let montadas = {};
  function montar(idCont, fn) {
    montadas[idCont] = fn;
    fn(document.getElementById(idCont));
  }
  function bloqueActividad(titulo, instruccion, idCont) {
    return `<section class="tarjeta actividad aparecer" aria-labelledby="t-${idCont}">
      <div class="actividad-cab"><h2 id="t-${idCont}">🎯 Actividad: ${titulo}</h2>
      <button class="btn sec chico" type="button" data-repetir="${idCont}">↺ Repetir actividad</button></div>
      <p class="instruccion">${instruccion}</p>
      <div id="${idCont}"></div></section>`;
  }
  function textoPuntos(p) {
    if (p === null) return ' <em>(Ya la habías contestado: los puntos solo cuentan la primera vez.)</em>';
    if (p > 0) return ` <strong>+${p} puntos</strong>`;
    return ' <em>(Correcto, pero sin puntos porque no fue al primer intento.)</em>';
  }

  /* --- Preguntas de opción múltiple (sirve para clasificar, relacionar y trivia) ---
     cfg: { opciones (si todas comparten las mismas), pts, mezclar, alAcertar(item, tarjeta), alCompletar() } */
  function preguntas(cont, items, cfg) {
    cont.innerHTML = '';
    let resueltas = 0;
    items.forEach((it, i) => {
      const correctas = [].concat(it.correcta);
      let ops = (it.opciones || cfg.opciones).map((t, j) => ({ t, ok: correctas.includes(j) }));
      if (cfg.mezclar) ops = mezclar(ops);
      const tarjeta = document.createElement('div');
      tarjeta.className = 'pregunta';
      tarjeta.innerHTML = `
        <p class="enunciado"><span class="num">${i + 1}</span><span>${it.texto}</span></p>
        ${it.retrato ? `<figure class="marco retrato-preg">${R.retrato(it.retrato, true)}<figcaption>¿Quién es?</figcaption></figure>` : ''}
        <div class="opciones" role="group" aria-label="Opciones de respuesta"></div>
        <div class="retro" aria-live="polite"></div>`;
      const caja = $('.opciones', tarjeta), retro = $('.retro', tarjeta);
      let primerIntento = true;
      ops.forEach((op, j) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'opcion';
        b.innerHTML = `<span class="letra">${String.fromCharCode(65 + j)})</span> ${esc(op.t)}`;
        b.addEventListener('click', () => {
          if (tarjeta.classList.contains('resuelta')) return;
          const pts = primerIntento ? registrar(it.id, op.ok, cfg.pts || 10) : (estado.items[it.id] ? 0 : registrar(it.id, false, 0));
          primerIntento = false;
          if (op.ok) {
            b.classList.add('bien'); b.insertAdjacentHTML('afterbegin', '✔ ');
            tarjeta.classList.add('resuelta');
            caja.querySelectorAll('button').forEach(x => x.disabled = true);
            retro.className = 'retro bien';
            retro.innerHTML = `<strong>✔ ¡Correcto!</strong> ${it.bien || ''}${textoPuntos(pts)}`;
            if (cfg.alAcertar) cfg.alAcertar(it, retro);
            resueltas++;
            if (resueltas === items.length && cfg.alCompletar) cfg.alCompletar();
          } else {
            b.classList.add('mal'); b.disabled = true; b.insertAdjacentHTML('afterbegin', '✘ ');
            retro.className = 'retro mal';
            retro.innerHTML = `<strong>✘ Todavía no.</strong> ${it.mal || D.mensajeIntentar} Intenta otra opción.`;
          }
        });
        caja.appendChild(b);
      });
      cont.appendChild(tarjeta);
    });
    const fin = document.createElement('div');
    fin.className = 'resumen-act'; fin.hidden = true;
    cont.appendChild(fin);
    R.cargarFotos(cont);
    const original = cfg.alCompletar;
    cfg.alCompletar = function () {
      fin.hidden = false;
      fin.textContent = '🏅 ¡Actividad terminada! Puedes repetirla para practicar o pasar a la siguiente.';
      if (original) original();
      cfg.alCompletar = original; // por si se vuelve a montar
    };
  }

  /* --- Ordenar acontecimientos (tarjetas que se mueven con flechas o tocando dos) ---
     ids: ids de la línea del tiempo en el orden CORRECTO */
  function ordenar(cont, ids, prefijo, alCompletar) {
    const eventos = ids.map(id => D.lineaTiempo.find(e => e.id === id));
    let orden = mezclar(eventos.map((_, i) => i));
    while (orden.every((v, i) => v === i)) orden = mezclar(orden);
    let elegida = null, terminado = false;

    cont.innerHTML = `<ol class="orden" aria-label="Tarjetas para ordenar"></ol>
      <div class="fila-botones"><button class="btn" type="button" data-comprobar>✔ Comprobar orden</button></div>
      <div class="retro" aria-live="polite"></div><div class="explicaciones"></div>`;
    const lista = $('.orden', cont), retro = $('.retro', cont);

    function dibujar(marcas) {
      lista.innerHTML = '';
      orden.forEach((idx, pos) => {
        const ev = eventos[idx];
        const li = document.createElement('li');
        if (marcas) li.className = marcas[pos] ? 'bien' : 'mal';
        if (elegida === pos) li.classList.add('elegida');
        li.innerHTML = `<span class="pos">${pos + 1}</span>
          <button type="button" class="txt" aria-pressed="${elegida === pos}" title="Toca para elegir y luego toca otra para intercambiar">${ev.texto}</button>
          ${marcas ? `<span class="marca-res" aria-label="${marcas[pos] ? 'Correcto' : 'Incorrecto'}">${marcas[pos] ? '✔' : '✘'}</span>` : ''}
          <span class="flechas">
            <button type="button" data-mover="-1" aria-label="Subir: ${esc(ev.texto)}" ${pos === 0 || terminado ? 'disabled' : ''}>▲</button>
            <button type="button" data-mover="1" aria-label="Bajar: ${esc(ev.texto)}" ${pos === orden.length - 1 || terminado ? 'disabled' : ''}>▼</button>
          </span>`;
        $('.txt', li).addEventListener('click', () => {
          if (terminado) return;
          if (elegida === null) { elegida = pos; }
          else if (elegida === pos) { elegida = null; }
          else { [orden[elegida], orden[pos]] = [orden[pos], orden[elegida]]; elegida = null; }
          dibujar();
        });
        li.querySelectorAll('[data-mover]').forEach(b => b.addEventListener('click', () => {
          const d = +b.dataset.mover, otra = pos + d;
          [orden[pos], orden[otra]] = [orden[otra], orden[pos]];
          elegida = null; dibujar();
          const foco = lista.children[otra] && lista.children[otra].querySelector(`[data-mover="${d}"]`);
          if (foco && !foco.disabled) foco.focus();
        }));
        lista.appendChild(li);
      });
    }
    dibujar();

    $('[data-comprobar]', cont).addEventListener('click', () => {
      if (terminado) return;
      const marcas = orden.map((idx, pos) => idx === pos);
      // Cada acontecimiento cuenta una sola vez: ¿quedó en su lugar en la primera comprobación? (15 puntos)
      let ganados = 0;
      eventos.forEach((ev, i) => {
        const p = registrar(`${prefijo}-${ev.id}`, orden[i] === i, 15);
        if (p) ganados += p;
      });
      const aciertos = marcas.filter(Boolean).length;
      elegida = null;
      if (aciertos === eventos.length) {
        terminado = true;
        dibujar(marcas);
        retro.className = 'retro bien';
        retro.innerHTML = `<strong>✔ ¡Perfecto! Todos los acontecimientos están en orden.</strong>${ganados ? ` <strong>+${ganados} puntos</strong>` : ''}`;
        $('.explicaciones', cont).innerHTML = `<h3>¿Qué pasó en cada momento?</h3><ol>${eventos.map(e => `<li><strong>${e.fecha}:</strong> ${e.explica}</li>`).join('')}</ol>`;
        $('[data-comprobar]', cont).disabled = true;
        if (alCompletar) alCompletar();
      } else {
        dibujar(marcas);
        retro.className = 'retro mal';
        retro.innerHTML = `<strong>${aciertos} de ${eventos.length} en su lugar.</strong>${ganados ? ` (+${ganados} puntos)` : ''} Mueve las tarjetas marcadas con ✘ y vuelve a comprobar. Puedes revisar la línea del tiempo de la Sala 5.`;
      }
    });
  }

  /* --- Antes y después: cada situación se coloca en una de dos columnas --- */
  function antesDespues(cont, items, alCompletar) {
    cont.innerHTML = `<div class="ad-pendientes"></div>
      <div class="columnas">
        <div class="columna"><h3>⏪ México antes de la Revolución</h3><div data-col="0"></div></div>
        <div class="columna"><h3>México después de los cambios revolucionarios ⏩</h3><div data-col="1"></div></div>
      </div><div class="retro" aria-live="polite" style="margin-top:1rem"></div>`;
    const pend = $('.ad-pendientes', cont);
    let colocadas = 0;
    mezclar(items).forEach(it => {
      const t = document.createElement('div');
      t.className = 'pregunta';
      t.innerHTML = `<p class="enunciado"><span>📌 ${it.texto}</span></p>
        <div class="opciones"><button type="button" class="opcion" data-c="0">⏪ Antes</button><button type="button" class="opcion" data-c="1">Después ⏩</button></div>
        <div class="retro" aria-live="polite"></div>`;
      let primer = true;
      t.querySelectorAll('[data-c]').forEach(b => b.addEventListener('click', () => {
        const c = +b.dataset.c, ok = c === it.correcta;
        const pts = primer ? registrar(it.id, ok, 10) : 0;
        primer = false;
        const r = $('.retro', t);
        if (ok) {
          const item = document.createElement('div');
          item.className = 'item';
          item.innerHTML = `✔ ${it.texto}`;
          $(`[data-col="${c}"]`, cont).appendChild(item);
          t.remove();
          colocadas++;
          const g = $('.columnas + .retro', cont);
          g.className = 'retro bien';
          g.innerHTML = `<strong>✔ ¡Bien!</strong> ${it.bien}${textoPuntos(pts)}`;
          if (colocadas === items.length) {
            g.innerHTML += '<br>🏅 ¡Terminaste! Ahora compara las dos columnas: ¿qué cambió? ¿Qué problemas crees que continuaron?';
            if (alCompletar) alCompletar();
          }
        } else {
          b.classList.add('mal'); b.disabled = true;
          r.className = 'retro mal';
          r.innerHTML = `<strong>✘ Todavía no.</strong> ${it.mal}`;
        }
      }));
      pend.appendChild(t);
    });
  }

  /* --- Preguntas abiertas de reflexión (se guardan solas) --- */
  function reflexiones(lista) {
    return lista.map(p => `<label class="reflex" for="rx-${p.id}">${p.texto}</label>
      <textarea id="rx-${p.id}" data-reflex="${p.id}" placeholder="Escribe aquí tu respuesta con tus propias palabras…">${esc(estado.reflex[p.id] || '')}</textarea>`).join('')
      + '<p class="guardado" aria-live="polite" data-guardado></p>';
  }

  /* =========================== 4. VISTAS =========================== */
  const main = document.getElementById('contenido');

  function cabecera(n, intro) {
    const s = D.salas[n - 1];
    return `<section class="tarjeta aparecer">
      <span class="placa">Sala ${n} de 7</span>
      <h1>${s.icono} ${s.titulo}</h1>
      <p>${intro}</p>${botonAudio(s.titulo + '. ' + intro)}
    </section>`;
  }
  // Guías: 'mateo' y 'lupita' son los niños detectives; los demás son personajes históricos
  const NINOS = { mateo: { nombre: 'Mateo, detective del museo', dibujo: () => R.nino() }, lupita: { nombre: 'Lupita, detective del museo', dibujo: () => R.nina() } };
  function guia(id, texto) {
    const nino = NINOS[id];
    const nombre = nino ? nino.nombre : D.personajes[id].nombre;
    return `<div class="guia aparecer">
      <figure class="marco marco-chico ${nino ? 'nino' : ''}">${nino ? nino.dibujo() : R.retrato(id)}<figcaption>${nombre}</figcaption></figure>
      <div class="bocadillo"><p class="quien">${nombre} dice:</p><p>${texto}</p>
      ${nino ? '' : '<p class="nota">Diálogo imaginado con fines educativos, basado en hechos históricos.</p>'}
      ${botonAudio(nombre + ' dice: ' + texto)}</div></div>`;
  }
  /* ---------- Fuentes consultadas ---------- */
  const fuentePorId = (id) => D.fuentes.find(f => f.id === id);
  function htmlFuente(f) {
    return `<li id="fuente-${f.id}"><span class="ref">${f.ref}</span> <a href="${f.url}" target="_blank" rel="noopener">${f.url.replace(/^https?:\/\//, '').split('/')[0]} ↗</a>
      <span class="respalda">Respalda: ${f.respalda}</span></li>`;
  }
  // Caja plegable al final de cada sala con las fuentes que la respaldan.
  function cajaFuentes(n) {
    const lista = (D.fuentesSala[n] || []).map(fuentePorId).filter(Boolean);
    const txt = n === 7 ? 'Esta sala repasa todo el museo: sus datos vienen de las fuentes de las salas anteriores.' : '';
    return `<details class="tarjeta fuentes">
      <summary>📚 Fuentes consultadas para esta sala${lista.length ? ` (${lista.length})` : ''}</summary>
      ${txt ? `<p>${txt}</p>` : ''}
      ${lista.length ? `<ul class="lista-fuentes">${lista.map(htmlFuente).join('')}</ul>` : ''}
      <p class="nota">Los textos del museo son una adaptación para niñas y niños, redactada con base en estas fuentes. <a href="#fuentes">Ver todas las fuentes del museo</a>.</p>
    </details>`;
  }
  function vistaFuentes() {
    main.innerHTML = `<section class="tarjeta aparecer">
      <span class="placa">Bibliografía del museo</span>
      <h1>📚 Fuentes consultadas</h1>
      <p>Los datos del museo (fechas, lugares, personajes y documentos) se revisaron en estas fuentes de instituciones mexicanas: la Secretaría de Educación Pública (SEP), la Suprema Corte de Justicia de la Nación (SCJN), la Comisión Nacional de los Derechos Humanos (CNDH), el Instituto Nacional de Antropología e Historia (INAH), el Archivo General de la Nación (AGN), el Banco de México y la UNAM. Están escritas en formato APA (7.ª edición), para que puedas citarlas en tus tareas.</p>
      <p class="nota">Los diálogos de los personajes son imaginados con fines educativos, y los fragmentos de documentos están adaptados (no son el texto original). Enlaces revisados el 3 de diciembre de 2026.</p>
      <ol class="lista-fuentes">${D.fuentes.map(htmlFuente).join('')}</ol>
      <h2>📷 Fotografías</h2>
      <ul class="lista-fuentes">${D.creditos.map(c => `<li><span class="ref"><strong>${c.quien}:</strong> ${esc(c.autor)}. ${esc(c.fuente)}. Licencia: ${c.licencia}.</span>${c.url ? ` <a href="${c.url}" target="_blank" rel="noopener">${new URL(c.url).hostname} ↗</a>` : ''}</li>`).join('')}</ul>
    </section>
    <nav class="nav-sala" aria-label="Navegación"><a class="btn sec" href="#inicio">🏛️ Inicio</a><a class="btn" href="#sala-2">Ir a la Sala 2 →</a></nav>`;
  }

  function navSala(n) {
    const prev = n > 1 ? `<a class="btn sec" href="#${n === 2 ? 'inicio' : 'sala-' + (n - 1)}">← Regresar a la Sala ${n - 1}</a>` : '<span></span>';
    const sig = n < 7
      ? `<a class="btn" href="#sala-${n + 1}">Siguiente sala: ${D.salas[n].corto} →</a>`
      : '<a class="btn oro" href="#resultados">🏅 Ver mis resultados</a>';
    return `<nav class="nav-sala" aria-label="Navegación entre salas">${prev}<a class="btn sec" href="#inicio">🏛️ Inicio</a>${sig}</nav>`;
  }

  /* ---------- SALA 1: Bienvenida (pantalla principal) ---------- */
  function vistaInicio() {
    const n = salasHechas();
    const ini = D.evaluacionInicial.map(p => `
      <fieldset><legend>${p.texto}</legend><div class="radios">
      ${p.opciones.map((o, j) => `<label><input type="radio" name="${p.id}" value="${j}" ${estado.inicial[p.id] === j ? 'checked' : ''}> ${o}</label>`).join('')}
      </div></fieldset>`).join('');

    main.innerHTML = `
      <section class="portada aparecer">
        <div class="bandera izq" aria-hidden="true">${R.banderas()}</div>
        <div class="bandera der" aria-hidden="true">${R.banderas()}</div>
        <div class="portada-marco">
          <div class="nino-lado izq">${R.nino()}</div>
          <div class="portada-centro">
            <span class="placa">• Sala 1 de 7 · Bienvenida •</span>
            <h1><span class="h1-linea">Museo Histórico Interactivo:</span><span class="liston">La Revolución Mexicana</span></h1>
            <p class="subtitulo">🔍 Un recorrido de detectives por la historia de México (1910 – 1920)</p>
            <div class="loco">${R.locomotora()}</div>
            <div class="fila-botones">
              <button class="btn" type="button" id="btnComenzar">🗺️ ${estado.salas[1] ? 'Continuar el recorrido' : 'Comenzar el recorrido'} →</button>
              ${botonAudio('¿Qué fue la Revolución Mexicana? ' + D.intro.join(' '), true)}
              <button class="btn ayuda" type="button" data-ayuda>❓ Instrucciones</button>
            </div>
          </div>
          <div class="nino-lado der">${R.nina()}</div>
        </div>
      </section>

      ${guia('mateo', D.bienvenida)}

      <section class="tarjeta aparecer">
        <h2>❦ ¿Qué fue la Revolución Mexicana?</h2>
        ${D.intro.map(p => `<p>${p}</p>`).join('')}
      </section>

      <section class="tarjeta" id="entrada">
        <h2>🎟️ Tu boleto de entrada: ¿qué sabes antes de empezar?</h2>
        <p>No es examen y no da puntos: sirve para que al final compares cuánto aprendiste.</p>
        <form id="formEntrada">
          <label class="reflex" for="nombre">Tu nombre o apodo de detective (solo se guarda en esta computadora):</label>
          <input type="text" id="nombre" maxlength="40" autocomplete="off" value="${esc(estado.nombre)}" placeholder="Ejemplo: Detective Ana o Equipo 3" required>
          <div style="margin-top:1rem">${ini}</div>
          <button class="btn" type="submit">🎟️ Guardar y entrar a la Sala 2</button>
        </form>
      </section>

      <section class="tarjeta">
        <h2>🗺️ Mapa del museo</h2>
        <p>Has completado <strong>${n} de 7</strong> salas. Puedes entrar a cualquier sala, pero te recomendamos seguir el orden.</p>
        <div class="salas-grid">${D.salas.map(tarjetaSala).join('')}</div>
      </section>
      ${cajaFuentes(1)}${navSala(1)}`;

    $('#btnComenzar').addEventListener('click', () => {
      if (estado.salas[1]) { location.hash = 'sala-2'; return; }
      $('#entrada').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#nombre').focus(), 400);
    });
    $('#formEntrada').addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = $('#nombre').value.trim();
      if (!nombre) { $('#nombre').focus(); return; }
      estado.nombre = nombre;
      D.evaluacionInicial.forEach(p => {
        const r = document.querySelector(`input[name="${p.id}"]:checked`);
        if (r) estado.inicial[p.id] = +r.value;
      });
      guardar();
      completarSala(1);
      location.hash = 'sala-2';
    });
  }

  /* ---------- SALA 2: Causas ---------- */
  function vistaSala2() {
    const lista = (arr) => `<ul>${arr.map(t => `<li>${t}</li>`).join('')}</ul>`;
    main.innerHTML = cabecera(2, 'En esta sala conocerás las condiciones políticas, económicas y sociales que existían en México antes del inicio de la Revolución.')
      + guia('diaz', D.personajes.diaz.dialogo)
      + `<section class="tarjeta aparecer"><h2>❦ El Porfiriato</h2>${D.porfiriato.map(p => `<p>${p}</p>`).join('')}</section>
      <div class="vias" aria-hidden="true"></div>
      <h2>Las causas de la Revolución</h2>
      <div class="rejilla">
        <section class="tarjeta causa"><h3>🏛️ Causas políticas</h3>${lista(D.causas.politicas)}</section>
        <section class="tarjeta causa"><h3>💰 Causas económicas</h3>${lista(D.causas.economicas)}</section>
        <section class="tarjeta causa"><h3>👥 Causas sociales</h3>${lista(D.causas.sociales)}</section>
      </div>`
      + guia('madero', D.personajes.madero.dialogo)
      + bloqueActividad('Detectives de las causas', 'Lee cada situación del Porfiriato y decide si es una causa política, económica o social. Algunas situaciones pueden ser de dos tipos: ¡lee la explicación!', 'act2')
      + cajaFuentes(2) + navSala(2);
    montar('act2', c => preguntas(c, D.actCausas, { opciones: D.tiposCausa, pts: 10, alCompletar: () => completarSala(2) }));
  }

  /* ---------- SALA 3: Personajes ---------- */
  function vistaSala3() {
    const orden = ['diaz', 'madero', 'zapata', 'villa', 'carranza'];
    const fichas = orden.map(id => {
      const p = D.personajes[id];
      return `<section class="tarjeta ficha aparecer">
        <figure class="marco">${R.retrato(id)}<figcaption>${p.nombre}</figcaption></figure>
        <div><h3>${p.nombre}</h3>
          <p class="datos">${p.anios} · ${p.origen}</p>
          <p>${p.ficha}</p>
          <p class="ideal"><strong>¿Qué buscaba?</strong> ${p.ideales}</p>
          <ul>${p.hechos.map(h => `<li>${h}</li>`).join('')}</ul>
        </div></section>`;
    }).join('');
    main.innerHTML = cabecera(3, 'Cada personaje tiene una ficha con su participación histórica, sus ideales y los acontecimientos de su vida. Recuerda: no se trata de buenos o malos, sino de entender qué hizo cada uno y por qué.')
      + guia('villa', D.personajes.villa.dialogo)
      + fichas
      + `<section class="tarjeta aparecer"><h2>🗺️ ¿Dónde ocurrió?</h2>
        <div class="mapa-caja"><div>
          <div class="mapa-envoltura" id="mapaEnv">${R.mapa(D.mapa)}${D.mapa.map(tarjetaPunto).join('')}</div>
          <p class="nota">Mapa de la República Mexicana con la división actual de sus estados. Pasa el cursor sobre un número (o tócalo en el celular) para ver qué pasó ahí y quién participó.</p></div>
        <ol>${D.mapa.map(m => `<li><strong>${m.lugar}:</strong> ${m.que}</li>`).join('')}</ol></div></section>`
      + bloqueActividad('¿Quién es quién?', 'Relaciona cada descripción con el personaje correcto. Cada acierto te da una pista para tu 📓 Libreta.', 'act3')
      + cajaFuentes(3) + navSala(3);
    activarMapa();
    montar('act3', c => preguntas(c, D.actQuien, {
      opciones: D.nombresPersonajes, pts: 10,
      alAcertar: (it, retro) => {
        const pista = D.pistas[it.id];
        if (!pista) return;
        const nueva = !estado.pistas.includes(it.id);
        if (nueva) { estado.pistas.push(it.id); guardar(); }
        retro.insertAdjacentHTML('beforeend', `<span class="pista-ganada">📓 ${nueva ? 'Nueva pista guardada' : 'Pista'}: ${pista.replace('Pista: ', '')}</span>`);
      },
      alCompletar: () => completarSala(3)
    }));
  }

  /* ---------- Mapa «¿Dónde ocurrió?»: tarjeta con síntesis y foto de cada punto ---------- */
  // HTML de la tarjeta de un punto (queda oculta hasta que se pasa el cursor o se toca el número).
  function tarjetaPunto(m, i) {
    const f = fuentePorId(m.fuente);
    const autorFuente = f ? f.ref.split('. (')[0] + ' (' + f.ref.split('. (')[1].split(')')[0] + ')' : '';
    return `<div class="info-punto" data-info="${i}" hidden>
      <button class="cerrar-info" type="button" aria-label="Cerrar">✕</button>
      <figure class="info-foto">${R.retrato(m.quien)}</figure>
      <div class="info-texto">
        <p class="info-lugar"><span class="num">${i + 1}</span>${m.lugar} · ${m.anio}</p>
        <p>${m.sintesis}</p>
        <p class="info-quien">👤 <strong>${m.nombre}</strong>: ${m.rol}</p>
        ${f ? `<p class="info-fuente">Fuente: <a href="${f.url}" target="_blank" rel="noopener">${autorFuente} ↗</a></p>` : ''}
      </div>
    </div>`;
  }
  let mapaCierreListo = false;
  function activarMapa() {
    const env = $('#mapaEnv');
    if (!env) return;
    let fijo = null, temporizador = null;
    const ocultar = () => {
      env.querySelectorAll('.info-punto').forEach(el => { el.hidden = true; });
      env.querySelectorAll('.punto-mapa').forEach(el => el.classList.remove('activo'));
    };
    const mostrar = (i) => {
      clearTimeout(temporizador);
      ocultar();
      const info = env.querySelector(`[data-info="${i}"]`);
      const punto = env.querySelector(`[data-punto="${i}"]`);
      info.hidden = false;
      punto.classList.add('activo');
      // Colocar la tarjeta junto al número:
      // - pantalla ancha: a un lado del punto (donde haya más espacio), a su misma altura;
      // - pantalla angosta (celular): debajo del punto, a todo lo ancho.
      const rp = punto.getBoundingClientRect(), re = env.getBoundingClientRect();
      const w = info.offsetWidth, h = info.offsetHeight;
      const cx = rp.left + rp.width / 2 - re.left, cy = rp.top + rp.height / 2 - re.top;
      if (re.width >= w * 1.8) {
        const derecha = cx < re.width / 2;
        const x = derecha ? cx + rp.width / 2 + 12 : cx - rp.width / 2 - 12 - w;
        info.style.left = Math.max(6, Math.min(x, re.width - w - 6)) + 'px';
        info.style.top = Math.max(6, Math.min(cy - h / 2, re.height - h - 6)) + 'px';
      } else {
        info.style.left = Math.max(6, Math.min(cx - w / 2, re.width - w - 6)) + 'px';
        info.style.top = (rp.bottom - re.top + 8) + 'px';
      }
    };
    const ocultarLuego = () => { if (fijo === null) temporizador = setTimeout(ocultar, 250); };

    env.querySelectorAll('.punto-mapa').forEach(p => {
      const i = +p.dataset.punto;
      p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && fijo === null) mostrar(i); });
      p.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') ocultarLuego(); });
      p.addEventListener('click', () => { fijo = (fijo === i ? null : i); fijo === null ? ocultar() : mostrar(i); });
      p.addEventListener('focus', () => mostrar(i));
      p.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fijo = i; mostrar(i); }
        if (e.key === 'Escape') { fijo = null; ocultar(); }
      });
    });
    env.querySelectorAll('.info-punto').forEach(info => {
      info.addEventListener('pointerenter', () => clearTimeout(temporizador));
      info.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') ocultarLuego(); });
      info.querySelector('.cerrar-info').addEventListener('click', () => { fijo = null; ocultar(); });
    });
    env._cerrar = () => { fijo = null; ocultar(); };
    // Tocar o hacer clic fuera del mapa cierra la tarjeta (se registra una sola vez).
    if (!mapaCierreListo) {
      mapaCierreListo = true;
      document.addEventListener('click', e => {
        const m = $('#mapaEnv');
        if (m && m._cerrar && !e.target.closest('#mapaEnv')) m._cerrar();
      });
    }
  }

  /* ---------- SALA 4: Documentos ---------- */
  function vistaSala4() {
    const docs = D.documentos.map(d => `
      <article class="documento aparecer">
        <span class="lacre" aria-hidden="true">${d.anio}</span>
        <h3>📜 ${d.nombre} (${d.anio})</h3>
        <p><strong>Autoría:</strong> ${d.autor}</p>
        <p><strong>Contenido:</strong> ${d.contenido}</p>
        <p><strong>Importancia:</strong> ${d.importancia}</p>
        <blockquote class="fragmento">«${d.fragmento}»<span class="etiqueta">Fragmento en versión adaptada para niñas y niños (no es el texto original).</span></blockquote>
      </article>`).join('');
    let hechas = 0;
    const una = () => { hechas++; if (hechas >= 2) completarSala(4); };
    main.innerHTML = cabecera(4, 'Los documentos históricos son fuentes que nos permiten conocer lo que pensaban, pedían y decidían las personas del pasado. Observa su fecha, su autor, su contenido y su importancia.')
      + guia('carranza', D.personajes.carranza.dialogo)
      + `<div class="rejilla" style="gap:2rem;margin:1.5rem 0">${docs}</div>`
      + guia('zapata', D.personajes.zapata.dialogo)
      + bloqueActividad('Exploradores del pasado', 'Observa los fragmentos de los documentos y responde las preguntas.', 'act4a')
      + bloqueActividad('Relaciona el documento', 'Lee el autor o el propósito y elige a qué documento corresponde.', 'act4b')
      + cajaFuentes(4) + navSala(4);
    montar('act4a', c => preguntas(c, D.actDocs, { pts: 10, alCompletar: una }));
    montar('act4b', c => preguntas(c, D.actRelacionaDocs, { opciones: D.nombresDocumentos, pts: 10, alCompletar: una }));
  }

  /* ---------- SALA 5: Línea del tiempo ---------- */
  function vistaSala5() {
    const linea = D.lineaTiempo.map(e => `
      <li class="estacion aparecer"><div class="tarjeta">
        <span class="fecha">${e.fecha}</span>
        <p><strong>${e.texto}</strong></p>
        <details><summary>🔎 Ver más</summary><p>${e.explica}</p></details>
      </div></li>`).join('');
    main.innerHTML = cabecera(5, 'Sube al tren de la historia: cada estación es un acontecimiento. Observa en qué orden ocurrieron y cómo un suceso llevó al siguiente.')
      + guia('mateo', 'Fíjate bien: en 1910 y en 1911 pasaron dos cosas cada año. Abre «Ver más» para saber en qué mes ocurrió cada una. ¡Eso te ayudará a ordenarlas!')
      + `<section class="tarjeta"><h2>🚂 Línea del tiempo (1876 – 1920)</h2><ol class="linea">${linea}</ol></section>`
      + bloqueActividad('Ordena la historia', 'Las tarjetas están desordenadas. Colócalas del acontecimiento más antiguo (arriba) al más reciente (abajo). Usa las flechas ▲▼, o toca una tarjeta y después otra para intercambiarlas. Luego presiona «Comprobar orden».', 'act5')
      + cajaFuentes(5) + navSala(5);
    montar('act5', c => ordenar(c, D.ordenSala5, 's5', () => completarSala(5)));
  }

  /* ---------- SALA 6: Consecuencias ---------- */
  function vistaSala6() {
    main.innerHTML = cabecera(6, 'La Revolución Mexicana transformó la organización política y social del país, aunque sus consecuencias no aparecieron de manera inmediata y los conflictos continuaron durante varios años.')
      + guia('zapata', 'Muchos campesinos luchamos por la tierra. La Constitución de 1917, en su artículo 27, abrió el camino para que los pueblos recibieran tierras. Pero el reparto fue lento y muchas familias tuvieron que seguir esperando.')
      + `<section class="tarjeta aparecer"><h2>❦ Consecuencias principales</h2>
        <div class="rejilla">${D.consecuencias.map(c => `<div class="pregunta" style="margin:0"><span style="font-size:1.6rem">${c[0]}</span> ${c[1]}</div>`).join('')}</div></section>
      <section class="tarjeta aparecer"><h2>🔁 Cambios y continuidades</h2><p>${D.continuidades}</p></section>`
      + bloqueActividad('Antes y después', 'Decide si cada situación corresponde a México antes de la Revolución o después de los cambios revolucionarios. Al acertar, la tarjeta pasa a su columna.', 'act6')
      + `<section class="tarjeta"><h2>💭 Para reflexionar</h2><p>Escribe tus respuestas. Se guardan solas en esta computadora y aparecerán en tus resultados.</p>${reflexiones(D.reflexConsecuencias)}</section>`
      + cajaFuentes(6) + navSala(6);
    montar('act6', c => antesDespues(c, D.actAntesDespues, () => completarSala(6)));
  }

  /* ---------- SALA 7: Detectives (misiones) ---------- */
  function vistaSala7() {
    const misiones = D.misiones.map(m => `
      <section class="tarjeta actividad mision ${estado.misiones[m.id] ? 'completa' : ''}" id="sec-${m.id}" aria-labelledby="t-${m.id}">
        <div class="actividad-cab"><h2 id="t-${m.id}">${m.titulo}</h2>
          <span class="insignia-mision" data-ins="${m.id}">${estado.misiones[m.id] ? '✔ Completada' : `Recompensa: +${PTS_MISION} puntos`}</span></div>
        <p class="instruccion">${m.instruccion}</p>
        <div id="cont-${m.id}"></div>
        <button class="btn sec chico" type="button" data-repetir="cont-${m.id}" style="margin-top:.5rem">↺ Repetir misión</button>
      </section>`).join('');
    main.innerHTML = cabecera(7, 'Esta es la sala principal del museo. Conviértete en detective histórico y supera las cinco misiones para demostrar cuánto aprendiste.')
      + guia('lupita', `¡Llegaste a la última sala${estado.nombre ? ', ' + esc(estado.nombre) : ''}! Antes de empezar, revisa tu libreta: ahí están las pistas que ganaste. Si te equivocas, no pasa nada: lee la pista y vuelve a intentarlo.`)
      + `<section class="tarjeta"><h2>📓 Tu libreta de pistas</h2>${htmlLibreta()}</section>`
      + misiones
      + `<section class="tarjeta"><h2>💭 Evaluación final: preguntas de reflexión</h2><p>Responde con tus propias palabras. No hay una sola respuesta correcta: explica tus ideas.</p>${reflexiones(D.reflexFinal)}
         <div class="fila-botones"><a class="btn oro" href="#resultados">🏅 Ver mis resultados</a></div></section>`
      + cajaFuentes(7) + navSala(7);

    const alTerminar = (id) => () => {
      if (completarMision(id)) {
        $(`#sec-${id}`).classList.add('completa');
        $(`[data-ins="${id}"]`).textContent = '✔ Completada';
      }
    };
    montar('cont-m1', c => preguntas(c, D.m1, { pts: 10, mezclar: true, alCompletar: alTerminar('m1') }));
    montar('cont-m2', c => preguntas(c, D.m2, { opciones: D.tiposCausa, pts: 10, alCompletar: alTerminar('m2') }));
    montar('cont-m3', c => ordenar(c, D.ordenM3, 'm3', alTerminar('m3')));
    montar('cont-m4', c => preguntas(c, D.m4, { opciones: D.nombresDocumentos, pts: 10, alCompletar: alTerminar('m4') }));
    montar('cont-m5', c => preguntas(c, D.m5, { pts: 10, alCompletar: alTerminar('m5') }));
  }

  /* ---------- RESULTADOS ---------- */
  function vistaResultados() {
    const { bien, mal } = conteo();
    const total = bien + mal;
    const porc = total ? Math.round(bien / total * 100) : 0;
    const msj = D.mensajesFinal.find(m => porc >= m.min);
    const nMis = Object.keys(estado.misiones).length;
    const respIni = D.evaluacionInicial.map(p => `<li>${p.texto} <strong>${estado.inicial[p.id] !== undefined ? p.opciones[estado.inicial[p.id]] : '—'}</strong></li>`).join('');
    const refl = [...D.reflexConsecuencias, ...D.reflexFinal].filter(p => (estado.reflex[p.id] || '').trim())
      .map(p => `<li><strong>${p.texto}</strong><br>${esc(estado.reflex[p.id])}</li>`).join('');

    main.innerHTML = `
      <section class="diploma aparecer">
        <div class="medalla" aria-hidden="true">${porc >= 90 ? '🏆' : porc >= 70 ? '🥇' : porc >= 50 ? '🥈' : '🔎'}</div>
        <span class="placa">Reconocimiento · Museo de la Revolución Mexicana</span>
        <p style="margin-top:1rem">Este reconocimiento se otorga a</p>
        <div class="nombre">${esc(estado.nombre || 'Detective sin nombre')}</div>
        <p>como <strong>${msj.insignia}</strong></p>
        ${total ? '' : '<p><em>Aún no has respondido actividades. ¡Recorre las salas y vuelve aquí!</em></p>'}
        <div class="stats">
          <div class="stat"><b>${puntosTotales()}</b>Puntuación total</div>
          <div class="stat"><b>${bien}</b>Respuestas correctas</div>
          <div class="stat"><b>${mal}</b>Respuestas incorrectas</div>
          <div class="stat"><b>${nMis} de 5</b>Misiones completadas</div>
          <div class="stat"><b>${porc} %</b>Porcentaje de aciertos</div>
          <div class="stat"><b>${salasHechas()} de 7</b>Salas completadas</div>
        </div>
        <p class="mensaje-final">${msj.texto}</p>
        <p class="nota">Las respuestas correctas e incorrectas se cuentan solo en el primer intento de cada pregunta.</p>
      </section>

      <section class="tarjeta"><h2>🎟️ Lo que sabías al entrar</h2><ul>${respIni}</ul></section>
      ${refl ? `<section class="tarjeta"><h2>💭 Tus reflexiones</h2><ul>${refl}</ul></section>` : ''}

      <div class="fila-botones">
        <button class="btn" type="button" id="btnImprimir">🖨️ Imprimir o guardar como PDF</button>
        <a class="btn sec" href="#sala-7">🕵️ Volver a las misiones</a>
        <a class="btn sec" href="#inicio">🏛️ Inicio</a>
        <button class="btn sec" type="button" id="btnBorrar">🗑️ Empezar de nuevo</button>
      </div>`;
    $('#btnImprimir').addEventListener('click', () => window.print());
    $('#btnBorrar').addEventListener('click', () => {
      if (!confirm('¿Seguro? Se borrarán el nombre, los puntos, las pistas y las respuestas guardadas en esta computadora.')) return;
      estado = estadoNuevo();
      try { localStorage.removeItem(CLAVE); } catch (e) { }
      actualizarMarcador();
      location.hash = 'inicio';
      render();
    });
  }

  /* ---------- Enrutador: decide qué sala mostrar según la dirección (#sala-3, etc.) ---------- */
  function render() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    audios = []; montadas = {};
    const ruta = location.hash.replace('#', '') || 'inicio';
    const m = ruta.match(/^sala-([1-7])$/);
    const vistas = { 1: vistaInicio, 2: vistaSala2, 3: vistaSala3, 4: vistaSala4, 5: vistaSala5, 6: vistaSala6, 7: vistaSala7 };
    if (m) vistas[m[1]]();
    else if (ruta === 'resultados') vistaResultados();
    else if (ruta === 'fuentes') vistaFuentes();
    else vistaInicio();
    R.cargarFotos(main);
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    actualizarMarcador();
  }

  /* =========================== 5. ARRANQUE =========================== */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-audio]');
    if (a) { hablar(audios[+a.dataset.audio], a); return; }
    const r = e.target.closest('[data-repetir]');
    if (r && montadas[r.dataset.repetir]) {
      const cont = document.getElementById(r.dataset.repetir);
      montadas[r.dataset.repetir](cont);
      cont.scrollIntoView({ behavior: 'smooth', block: 'start' });
      avisar('↺ Actividad reiniciada. Recuerda: los puntos solo cuentan la primera vez.');
      return;
    }
    if (e.target.closest('[data-ayuda]')) { llenarAyuda(); abrir('dlgAyuda'); return; }
    const c = e.target.closest('[data-cerrar]');
    if (c) { c.closest('dialog').close(); return; }
    // Cerrar ventanas al tocar un enlace dentro de ellas
    const enlace = e.target.closest('dialog a[href^="#"]');
    if (enlace) enlace.closest('dialog').close();
  });
  // Guardado automático de reflexiones
  let tRef;
  document.addEventListener('input', (e) => {
    const t = e.target.closest('[data-reflex]');
    if (!t) return;
    estado.reflex[t.dataset.reflex] = t.value;
    clearTimeout(tRef);
    tRef = setTimeout(() => {
      guardar();
      const g = $('[data-guardado]', t.parentNode);
      if (g) g.textContent = '✔ Respuesta guardada';
    }, 500);
  });
  $('#btnAyuda').addEventListener('click', () => { llenarAyuda(); abrir('dlgAyuda'); });
  $('#btnSalas').addEventListener('click', () => { llenarSalas(); abrir('dlgSalas'); });
  $('#btnLibreta').addEventListener('click', () => { llenarLibreta(); abrir('dlgLibreta'); });
  if ('speechSynthesis' in window) window.speechSynthesis.getVoices(); // precarga de voces
  window.addEventListener('hashchange', render);
  render();

  // Uso sin internet: registra el service worker (solo funciona en internet o en el servidor local, no con doble clic)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* si falla, el museo sigue funcionando con internet */ });
  }
})();
