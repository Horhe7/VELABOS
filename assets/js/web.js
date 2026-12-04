{
  const D = window.VELABOS;
  const $ = (id) => document.getElementById(id);
  const esVideo = (s) => /\.(mp4|webm|mov)$/i.test(s || "");
  const lista = (x) => (Array.isArray(x) ? x : x ? [x] : []);

  // Crea una imagen, un vídeo o un hueco de muestra
  function media(src, etiqueta, op = {}) {
    if (esVideo(src)) {
      const v = document.createElement("video");
      v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata";
      if (op.poster) v.poster = op.poster;
      if (op.autoplay) v.autoplay = true;
      return v;
    }
    if (src) {
      const img = document.createElement("img");
      img.src = src; img.alt = etiqueta || ""; img.loading = op.eager ? "eager" : "lazy";
      img.draggable = false;
      return img;
    }
    const h = document.createElement("div");
    h.className = "hueco";
    h.textContent = etiqueta || "";
    return h;
  }

  /*
    Carrusel como los de Instagram: se desliza con el dedo, con el ratón
    (arrastrando), con las flechas o con el teclado. Tiene puntitos y contador.
    op.vista = cuántas fotos se ven a la vez.
  */
  function carrusel(fotos, op = {}) {
    const n = fotos.length, vista = op.vista || 1;
    const caja = document.createElement("div");
    caja.className = "carru" + (n > 1 ? " varias" : "");
    caja.style.setProperty("--vista", vista);
    const pista = document.createElement("div");
    pista.className = "carru-pista";
    const slides = fotos.map((src, i) => {
      const s = document.createElement("div");
      s.className = "carru-slide";
      const alt = "velabos" + (op.titulo ? " · " + op.titulo : "") + (n > 1 ? " – foto " + (i + 1) + " de " + n : "");
      s.appendChild(media(src, alt, { eager: op.eager && i === 0 }));
      pista.appendChild(s);
      return s;
    });
    caja.appendChild(pista);

    let actual = 0, contador, puntos = [], antes, despues;
    if (n > vista) {
      antes = boton("carru-flecha izq", "Anterior", "‹", () => ir(actual - 1));
      despues = boton("carru-flecha der", "Siguiente", "›", () => ir(actual + 1));
      caja.append(antes, despues);
      if (vista === 1) {
        contador = document.createElement("span");
        contador.className = "carru-contador";
        const fila = document.createElement("div");
        fila.className = "carru-puntos";
        puntos = fotos.map((_, i) => {
          const p = document.createElement("button");
          p.setAttribute("aria-label", "Foto " + (i + 1));
          p.onclick = (e) => { e.stopPropagation(); tocado(); ir(i); };
          fila.appendChild(p);
          return p;
        });
        caja.append(contador, fila);
      }
    }

    function boton(clase, texto, simbolo, fn) {
      const b = document.createElement("button");
      b.className = clase; b.setAttribute("aria-label", texto); b.textContent = simbolo;
      b.onclick = (e) => { e.stopPropagation(); tocado(); fn(); };
      return b;
    }
    const ancho = () => pista.clientWidth / vista;
    // Desplazamiento animado y lento (con suavizado), en lugar del salto del navegador
    let anim = 0;
    function ir(i, suave = true, duracion = 900) {
      i = Math.max(0, Math.min(n - vista, i));
      actual = i;
      cancelAnimationFrame(anim);
      const destino = i * ancho();
      if (!suave || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        caja.classList.remove("animando");
        pista.scrollLeft = destino;
        return;
      }
      const desde = pista.scrollLeft, t0 = performance.now();
      caja.classList.add("animando");
      const paso = (t) => {
        const k = Math.min(1, (t - t0) / duracion);
        const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        pista.scrollLeft = desde + (destino - desde) * e;
        if (k < 1) anim = requestAnimationFrame(paso);
        else caja.classList.remove("animando");
      };
      anim = requestAnimationFrame(paso);
    }
    function pintar() {
      const i = Math.round(pista.scrollLeft / Math.max(1, ancho()));
      actual = Math.max(0, Math.min(n - 1, i));
      slides.forEach((s, k) => s.classList.toggle("activa", k >= actual && k < actual + vista));
      puntos.forEach((p, k) => p.classList.toggle("activo", k === actual));
      if (contador) contador.textContent = actual + 1 + "/" + n;
      if (antes) antes.classList.toggle("oculta", actual <= 0);
      if (despues) despues.classList.toggle("oculta", actual >= n - vista);
      if (op.alCambiar) op.alCambiar(actual);
    }
    let pendiente = false;
    pista.addEventListener("scroll", () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => { pendiente = false; pintar(); });
    }, { passive: true });

    // Arrastrar con el ratón (en móvil ya se desliza con el dedo)
    let inicioX = 0, inicioScroll = 0, arrastrando = false, movido = false;
    pista.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || n <= vista) return;
      arrastrando = true; movido = false; tocado();
      cancelAnimationFrame(anim); caja.classList.remove("animando");
      inicioX = e.clientX; inicioScroll = pista.scrollLeft;
      caja.classList.add("arrastrando");
    });
    window.addEventListener("pointermove", (e) => {
      if (!arrastrando) return;
      const dx = e.clientX - inicioX;
      if (Math.abs(dx) > 5) movido = true;
      pista.scrollLeft = inicioScroll - dx;
    });
    window.addEventListener("pointerup", (e) => {
      if (!arrastrando) return;
      arrastrando = false;
      caja.classList.remove("arrastrando");
      const dx = e.clientX - inicioX, umbral = ancho() * 0.15;
      ir(dx < -umbral ? Math.ceil(pista.scrollLeft / ancho()) : dx > umbral ? Math.floor(pista.scrollLeft / ancho()) : Math.round(pista.scrollLeft / ancho()));
    });

    // Pulsar una foto: abre el visor (si no se estaba arrastrando)
    slides.forEach((s, i) => s.addEventListener("click", () => {
      if (movido) { movido = false; return; }
      if (op.alAbrir) op.alAbrir(i);
    }));

    caja.tabIndex = 0;
    caja.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); tocado(); ir(actual - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); tocado(); ir(actual + 1); }
      if (e.key === "Enter" && op.alAbrir) op.alAbrir(actual);
    });

    // Pase automático: una foto cada pocos segundos, despacio.
    // Se para con el ratón encima, al tocarlo o si no está a la vista.
    let encima = false, visible = false, pausaHasta = 0, reloj = 0;
    function tocado() { pausaHasta = Date.now() + 8000; }
    if (op.auto && n > vista) {
      caja.addEventListener("mouseenter", () => (encima = true));
      caja.addEventListener("mouseleave", () => (encima = false));
      pista.addEventListener("touchstart", tocado, { passive: true });
      new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(caja);
      const cada = op.cada || 4500;
      setTimeout(() => {
        reloj = setInterval(() => {
          if (caja.parado || !visible || encima || arrastrando || Date.now() < pausaHasta || document.hidden) return;
          ir(actual >= n - vista ? 0 : actual + 1, true, actual >= n - vista ? 1400 : 1100);
        }, cada);
      }, (op.retraso || 0));
    }

    caja.ir = ir;
    caja.mover = (d) => ir(actual + d);
    new ResizeObserver(() => ir(actual, false)).observe(pista);
    requestAnimationFrame(pintar);
    return caja;
  }

  let escalon = 0;
  const auto = () => ({ auto: true, retraso: (escalon++ % 4) * 1100 });

  const insta = (u) => "https://www.instagram.com/" + u + "/";

  // Marca y portada
  const M = D.marca;
  if (M.logo) {
    const img = document.createElement("img");
    img.src = M.logo; img.alt = "";
    $("logo").prepend(img);
  }
  $("lema").textContent = M.lema;
  $("anio").textContent = new Date().getFullYear();
  M.portada.forEach((src) => $("portadaFotos").appendChild(media(src, "Look de velabos", { eager: true })));

  // Visor a pantalla completa: fotos con carrusel, vídeos en grande
  const visor = $("visor"), cont = $("visorContenido");
  let visorCarru = null;
  function abrir(fotos, i, titulo) {
    cont.innerHTML = "";
    cont.className = "visor-contenido";
    visorCarru = carrusel(fotos, {
      titulo,
      alCambiar: (k) => { $("visorPie").textContent = titulo + (fotos.length > 1 ? "  ·  " + (k + 1) + "/" + fotos.length : ""); },
    });
    cont.appendChild(visorCarru);
    mostrar();
    requestAnimationFrame(() => { visorCarru.ir(i, false); visorCarru.focus(); });
  }
  const videosFilm = () => document.querySelectorAll(".film video");
  function abrirVideo(v) {
    visorCarru = null;
    videosFilm().forEach((x) => x.pause());
    cont.innerHTML = "";
    cont.className = "visor-contenido video";
    const m = media(v.src, v.titulo, { poster: v.poster, autoplay: true });
    m.controls = true;
    m.loop = false;
    m.currentTime = 0; // en grande, siempre desde el principio
    cont.appendChild(m);
    $("visorPie").textContent = v.titulo;
    mostrar();
    m.play().catch(() => {});
  }
  function mostrar() {
    visor.classList.add("abierto");
    visor.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function cerrar() {
    visor.classList.remove("abierto");
    visor.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    cont.innerHTML = "";
    videosFilm().forEach((x) => {
      const r = x.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) x.play().catch(() => {});
    });
  }
  $("visorCerrar").onclick = cerrar;
  visor.addEventListener("click", (e) => { if (e.target === visor || e.target === cont) cerrar(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && visor.classList.contains("abierto")) cerrar(); });

  // Próxima colección
  const P = D.proxima;
  $("proximaEtiqueta").textContent = P.etiqueta;
  $("proximaTitulo").textContent = P.titulo;
  P.verso.forEach((linea, i) => {
    if (i) $("proximaVerso").appendChild(document.createElement("br"));
    $("proximaVerso").appendChild(document.createTextNode(linea));
  });
  const gotFotos = lista(P.fotos);
  const g1 = document.createElement("figure");
  g1.className = "post revela";
  g1.appendChild(carrusel(gotFotos, { ...auto(), titulo: P.titulo, alAbrir: (i) => abrir(gotFotos, i, P.titulo) }));
  $("proximaFotos").appendChild(g1);
  if (P.moodboard) {
    const g2 = document.createElement("figure");
    g2.className = "post revela";
    g2.appendChild(carrusel([P.moodboard], { titulo: "Moodboard", alAbrir: () => abrir([P.moodboard], 0, "Moodboard · " + P.titulo) }));
    $("proximaFotos").appendChild(g2);
  }

  // Archivo de colecciones: cada una es una publicación con su carrusel
  D.colecciones.forEach((c) => {
    const fotos = lista(c.fotos || c.src);
    const f = document.createElement("figure");
    f.className = "obra revela " + (c.forma || "cuadrada");
    f.appendChild(carrusel(fotos, { ...auto(), titulo: c.titulo, alAbrir: (i) => abrir(fotos, i, c.titulo) }));
    const cap = document.createElement("figcaption");
    const h = document.createElement("h3");
    h.textContent = c.titulo;
    cap.appendChild(h);
    if (c.verso) {
      const p = document.createElement("p");
      p.textContent = c.verso;
      cap.appendChild(p);
    }
    f.appendChild(cap);
    $("archivo").appendChild(f);
  });

  // Cita, con su publicación al lado
  $("citaTexto").textContent = D.cita.texto;
  $("citaFondo").appendChild(media(D.cita.imagen, ""));
  const citaFotos = lista(D.cita.fotos);
  if (citaFotos.length) {
    const fig = document.createElement("figure");
    fig.className = "post cita-post revela";
    fig.appendChild(carrusel(citaFotos, { ...auto(), titulo: "", alAbrir: (i) => abrir(citaFotos, i, "") }));
    $("cita").appendChild(fig);
    $("cita").classList.add("con-post");
  }

  // Films: en horizontal; al pulsar se abren en grande
  D.videos.forEach((v) => {
    const el = document.createElement("article");
    el.className = "film revela";
    el.tabIndex = 0;
    const marco = document.createElement("div");
    marco.className = "marco";
    const m = media(v.src || v.poster, v.titulo, { poster: v.poster });
    marco.appendChild(m);
    marco.insertAdjacentHTML("beforeend", '<span class="play"></span>');
    const h = document.createElement("h3");
    h.textContent = v.titulo;
    const p = document.createElement("p");
    p.textContent = v.subtitulo;
    el.append(marco, h, p);
    if (m.tagName === "VIDEO") {
      // Se reproduce solo (en silencio y en bucle) mientras está a la vista
      m.autoplay = true;
      new IntersectionObserver((es) => {
        if (es[0].isIntersecting && !visor.classList.contains("abierto")) m.play().catch(() => {});
        else m.pause();
      }, { threshold: 0.3 }).observe(m);
      el.onclick = () => { m.pause(); abrirVideo(v); };
      el.onkeydown = (e) => { if (e.key === "Enter") { m.pause(); abrirVideo(v); } };
    }
    $("films-lista").appendChild(el);
  });

  // Street portrait: carrusel de varias fotos a la vez
  $("streetTexto").textContent = D.street.texto;
  const calle = lista(D.street.fotos);
  const vistaCalle = () => (innerWidth < 600 ? 1 : innerWidth < 1000 ? 2 : 3);
  let carruCalle;
  function pintarCalle() {
    $("streetFotos").innerHTML = "";
    carruCalle = carrusel(calle, { ...auto(), vista: vistaCalle(), titulo: D.street.titulo, alAbrir: (i) => abrir(calle, i, D.street.titulo) });
    carruCalle.dataset.vista = vistaCalle();
    carruCalle.parado = $("streetTodas").classList.contains("abierta");
    $("streetFotos").appendChild(carruCalle);
  }
  pintarCalle();
  addEventListener("resize", () => { if (+carruCalle.dataset.vista !== vistaCalle()) pintarCalle(); });

  // Botón para desplegar todas las fotos de street portrait
  calle.forEach((src, i) => {
    const fig = document.createElement("figure");
    fig.style.setProperty("--i", i);
    fig.appendChild(media(src, "velabos · Street portrait – foto " + (i + 1)));
    fig.onclick = () => abrir(calle, i, D.street.titulo);
    $("streetRejilla").appendChild(fig);
  });
  const sBoton = $("streetBoton"), sTodas = $("streetTodas");
  const textoBoton = (abierta) => {
    sBoton.innerHTML = "";
    sBoton.append(abierta ? "Ocultar fotos " : "Ver las " + calle.length + " fotos ");
    const flecha = document.createElement("span");
    flecha.textContent = "↓";
    sBoton.appendChild(flecha);
  };
  textoBoton(false);
  sBoton.onclick = () => {
    const abierta = sTodas.classList.toggle("abierta");
    carruCalle.parado = abierta; // con todas las fotos abiertas, el carrusel de arriba se queda quieto
    sBoton.setAttribute("aria-expanded", abierta);
    textoBoton(abierta);
    if (abierta) setTimeout(() => sTodas.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
    else $("street").scrollIntoView({ behavior: "smooth" });
  };

  // Contacto
  const enlaces = [
    ["Instagram @" + M.instagram, insta(M.instagram), true],
    ["Diseñadora @" + M.disenadora, M.disenadora && insta(M.disenadora)],
    ["Portfolio", M.portfolio],
    [M.email, M.email && "mailto:" + M.email],
  ];
  enlaces.forEach(([texto, url, lleno]) => {
    if (!url) return;
    const a = document.createElement("a");
    a.className = "boton" + (lleno ? " lleno" : "");
    a.href = url; a.textContent = texto;
    if (url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    $("contactoEnlaces").appendChild(a);
  });

  // Menú en móvil
  const boton = $("menuBoton"), menu = $("menu");
  boton.onclick = () => boton.setAttribute("aria-expanded", menu.classList.toggle("abierto"));
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => { menu.classList.remove("abierto"); boton.setAttribute("aria-expanded", "false"); })
  );

  // Cabecera al hacer scroll
  const cab = $("cabecera");
  const alScroll = () => cab.classList.toggle("compacta", window.scrollY > 80);
  window.addEventListener("scroll", alScroll, { passive: true });
  alScroll();

  // Aparición suave al hacer scroll
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); observador.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll(".revela").forEach((el) => observador.observe(el));
}
