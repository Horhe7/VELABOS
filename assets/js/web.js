{
  const D = window.VELABOS;
  const $ = (id) => document.getElementById(id);
  const esVideo = (s) => /\.(mp4|webm|mov)$/i.test(s || "");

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
      return img;
    }
    const h = document.createElement("div");
    h.className = "hueco";
    h.textContent = etiqueta || "";
    return h;
  }

  function figura(clase, src, etiqueta) {
    const f = document.createElement("figure");
    f.className = clase;
    f.appendChild(media(src, etiqueta));
    return f;
  }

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
  M.portada.forEach((src) => $("portadaFotos").appendChild(media(src, "", { eager: true })));

  // Visor de fotos y vídeos
  let lista = [], pos = 0;
  function abrir(items, i) {
    lista = items; pos = i; pintar();
    $("visor").classList.add("abierto");
    $("visor").setAttribute("aria-hidden", "false");
  }
  function pintar() {
    const it = lista[pos], c = $("visorContenido");
    c.innerHTML = "";
    const m = media(it.src, it.pie, { poster: it.poster, autoplay: true });
    if (m.tagName === "VIDEO") m.controls = true;
    c.appendChild(m);
    $("visorPie").textContent = it.pie || "";
    $("visorAnterior").style.display = $("visorSiguiente").style.display = lista.length > 1 ? "" : "none";
  }
  function cerrar() {
    $("visor").classList.remove("abierto");
    $("visor").setAttribute("aria-hidden", "true");
    $("visorContenido").innerHTML = "";
  }
  const mover = (d) => { pos = (pos + d + lista.length) % lista.length; pintar(); };
  $("visorCerrar").onclick = cerrar;
  $("visorAnterior").onclick = () => mover(-1);
  $("visorSiguiente").onclick = () => mover(1);
  $("visor").addEventListener("click", (e) => { if (e.target.id === "visor") cerrar(); });
  document.addEventListener("keydown", (e) => {
    if (!$("visor").classList.contains("abierto")) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowLeft") mover(-1);
    if (e.key === "ArrowRight") mover(1);
  });

  // Próxima colección
  const P = D.proxima;
  $("proximaEtiqueta").textContent = P.etiqueta;
  $("proximaTitulo").textContent = P.titulo;
  P.verso.forEach((linea, i) => {
    if (i) $("proximaVerso").appendChild(document.createElement("br"));
    $("proximaVerso").appendChild(document.createTextNode(linea));
  });
  P.imagenes.forEach((im, i) => {
    const f = figura("revela", im.src, im.pie);
    f.onclick = () => abrir(P.imagenes, i);
    $("proximaFotos").appendChild(f);
  });

  // Archivo de colecciones
  const obras = D.colecciones.map((c) => ({ src: c.src, pie: c.titulo }));
  D.colecciones.forEach((c, i) => {
    const f = figura("obra revela " + (c.forma || "cuadrada"), c.src, c.titulo);
    f.tabIndex = 0;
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
    f.onclick = () => abrir(obras, i);
    f.onkeydown = (e) => { if (e.key === "Enter") abrir(obras, i); };
    $("archivo").appendChild(f);
  });

  // Cita
  $("citaTexto").textContent = D.cita.texto;
  $("citaFondo").appendChild(media(D.cita.imagen, ""));

  // Films
  D.videos.forEach((v) => {
    const el = document.createElement("article");
    el.className = "film revela";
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
      el.onclick = () => {
        if (m.paused) { m.play().catch(() => {}); el.classList.add("sonando"); }
        else { m.pause(); el.classList.remove("sonando"); }
      };
    }
    $("films-lista").appendChild(el);
  });

  // Street portrait
  $("streetTexto").textContent = D.street.texto;
  const calle = D.street.fotos.map((f) => ({ src: f.src, pie: D.street.titulo }));
  D.street.fotos.forEach((f, i) => {
    const fig = figura("revela", f.src, D.street.titulo);
    fig.onclick = () => abrir(calle, i);
    $("streetFotos").appendChild(fig);
  });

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
