(function () {
  const D = window.VELABOS;
  const $ = (id) => document.getElementById(id);
  const tonos = [
    ["#cdbfae", "#9c8570"], ["#b9a693", "#6f5a48"], ["#d8cbbb", "#ae9883"],
    ["#a99886", "#5d4c3f"], ["#c4b09a", "#8b6f57"], ["#ddd2c4", "#b4a28f"],
  ];
  let n = 0;

  // Crea una imagen, un vídeo o un hueco de muestra
  function media(src, etiqueta, opciones = {}) {
    if (src && /\.(mp4|webm|mov)$/i.test(src)) {
      const v = document.createElement("video");
      v.src = src; v.muted = true; v.loop = true; v.playsInline = true;
      if (opciones.poster) v.poster = opciones.poster;
      if (opciones.autoplay) v.autoplay = true;
      return v;
    }
    if (src) {
      const img = document.createElement("img");
      img.src = src; img.alt = etiqueta || ""; img.loading = opciones.eager ? "eager" : "lazy";
      return img;
    }
    const h = document.createElement("div");
    const t = tonos[n++ % tonos.length];
    h.className = "hueco";
    h.style.setProperty("--tono", t[0]);
    h.style.setProperty("--tono2", t[1]);
    h.textContent = etiqueta || "";
    return h;
  }

  const insta = "https://www.instagram.com/" + D.marca.instagram + "/";

  // Marca y portada
  document.title = D.marca.nombre + " · Moda de autor";
  $("nombreMarca").textContent = D.marca.nombre;
  $("pieMarca").textContent = D.marca.nombre;
  $("lema").textContent = D.marca.lema;
  $("instaHandle").textContent = "@" + D.marca.instagram;
  $("anio").textContent = new Date().getFullYear();
  if (D.marca.logo) $("logo").innerHTML = '<img src="' + D.marca.logo + '" alt="' + D.marca.nombre + '">';
  else $("logo").textContent = D.marca.nombre;
  $("portadaMedia").appendChild(
    media(D.marca.portadaVideo || D.marca.portadaImagen, D.marca.portadaVideo || D.marca.portadaImagen ? "" : " ", { autoplay: true, eager: true })
  );
  [$("enlaceInsta"), $("botonInsta")].forEach((a) => (a.href = insta));
  $("enlaceInsta").textContent = "@" + D.marca.instagram + " →";
  $("botonEmail").href = "mailto:" + D.marca.email;

  // La marca
  $("sobreTitulo").textContent = D.sobre.titulo;
  D.sobre.texto.forEach((p) => {
    const el = document.createElement("p");
    el.textContent = p;
    $("sobreTexto").appendChild(el);
  });
  $("sobreImagen").appendChild(media(D.sobre.imagen, "Foto de la diseñadora o del taller"));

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
    c.className = "visor-contenido" + (it.vertical ? " vertical" : "");
    const m = media(it.src, it.pie, { poster: it.poster, autoplay: true });
    if (m.tagName === "VIDEO") { m.controls = true; m.muted = false; }
    c.appendChild(m);
    $("visorPie").textContent = it.pie || "";
    const varias = lista.length > 1;
    $("visorAnterior").style.display = $("visorSiguiente").style.display = varias ? "" : "none";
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

  // Diseños: pestañas por colección
  function mostrarColeccion(i) {
    const col = D.colecciones[i], cont = $("coleccion");
    document.querySelectorAll(".pestana").forEach((b, j) => b.classList.toggle("activa", i === j));
    cont.innerHTML =
      '<div class="coleccion-info"><div><p class="temporada"></p><h3></h3></div><p class="desc"></p></div><div class="piezas"></div>';
    cont.querySelector(".temporada").textContent = col.temporada;
    cont.querySelector("h3").textContent = col.titulo;
    cont.querySelector(".desc").textContent = col.descripcion;
    const items = col.piezas.map((p) => ({ src: p.src, pie: col.titulo + " · " + p.nombre }));
    col.piezas.forEach((p, k) => {
      const f = document.createElement("figure");
      f.className = "pieza revela visible";
      f.style.margin = 0;
      const marco = document.createElement("div");
      marco.className = "marco";
      marco.appendChild(media(p.src, p.nombre));
      const cap = document.createElement("p");
      cap.textContent = p.nombre;
      f.append(marco, cap);
      f.onclick = () => abrir(items, k);
      cont.querySelector(".piezas").appendChild(f);
    });
  }
  D.colecciones.forEach((c, i) => {
    const b = document.createElement("button");
    b.className = "pestana";
    b.textContent = c.titulo;
    b.onclick = () => mostrarColeccion(i);
    $("pestanas").appendChild(b);
  });
  if (D.colecciones.length) mostrarColeccion(0);

  // Lookbook
  const looks = D.modelos.map((m) => ({ src: m.src, pie: [m.modelo, m.pie].filter(Boolean).join(" · ") }));
  D.modelos.forEach((m, i) => {
    const f = document.createElement("figure");
    f.className = "look revela " + (m.forma || "alta");
    f.style.margin = 0;
    f.appendChild(media(m.src, m.pie));
    const cap = document.createElement("figcaption");
    cap.innerHTML = "<strong></strong><span></span>";
    cap.querySelector("strong").textContent = m.modelo;
    cap.querySelector("span").textContent = m.pie;
    f.appendChild(cap);
    f.onclick = () => abrir(looks, i);
    $("lookbook").appendChild(f);
  });

  // Vídeos
  const vids = D.videos.map((v) => ({ src: v.src, poster: v.poster, pie: v.titulo, vertical: true }));
  D.videos.forEach((v, i) => {
    const el = document.createElement("div");
    el.className = "video revela";
    const marco = document.createElement("div");
    marco.className = "marco";
    const m = media(v.src || v.poster, v.titulo, { poster: v.poster });
    marco.appendChild(m);
    marco.insertAdjacentHTML("beforeend", '<span class="play"></span>');
    if (m.tagName === "VIDEO") {
      el.addEventListener("mouseenter", () => m.play().catch(() => {}));
      el.addEventListener("mouseleave", () => m.pause());
    }
    const cap = document.createElement("p");
    cap.textContent = v.titulo;
    el.append(marco, cap);
    el.onclick = () => (v.enlace && !v.src ? window.open(v.enlace, "_blank", "noopener") : abrir(vids, i));
    $("carrusel").appendChild(el);
  });

  // Cuadrícula de Instagram
  D.feed.forEach((p) => {
    const a = document.createElement("a");
    a.href = p.enlace || insta;
    a.target = "_blank";
    a.rel = "noopener";
    a.appendChild(media(p.src, ""));
    $("feed").appendChild(a);
  });

  // Menú en móvil
  const boton = $("menuBoton"), menu = $("menu");
  boton.onclick = () => {
    const abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto);
  };
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => { menu.classList.remove("abierto"); boton.setAttribute("aria-expanded", "false"); })
  );

  // Cabecera al hacer scroll
  const cab = $("cabecera");
  const alScroll = () => cab.classList.toggle("compacta", window.scrollY > window.innerHeight * 0.8);
  window.addEventListener("scroll", alScroll, { passive: true });
  alScroll();

  // Aparición suave al hacer scroll
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".revela").forEach((el) => obs.observe(el));
})();
