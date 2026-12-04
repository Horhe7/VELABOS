/*
  ============================================================
  CONTENIDO DE LA WEB DE VELABOS
  ============================================================
  Este es el ÚNICO archivo que hace falta tocar para cambiar
  fotos, vídeos y textos.

  Cómo cambiar una foto:
    1. Copia la imagen en la carpeta que toque, por ejemplo
       media/colecciones/odile.jpg
    2. Pon esa ruta en "src", por ejemplo
       src: "media/colecciones/odile.jpg"

  Las fotos que hay ahora están sacadas de una grabación de
  pantalla del Instagram: conviene cambiarlas por los archivos
  originales (mismo nombre = se cambian solas).

  Si "src" está vacío ("") se muestra un hueco de muestra.
  ============================================================
*/

window.VELABOS = {
  marca: {
    nombre: "velabos",
    instagram: "velabos_",
    disenadora: "jaraabos_", // Instagram de la diseñadora
    portfolio: "https://jaariitaa13a323.myportfolio.com",
    email: "", // pon aquí el correo si quieres que aparezca
    logo: "media/marca/perfil.jpg", // imagen redonda del logo
    lema: "Amor que arde, dulce agonía.",
    // Tres fotos verticales para la portada
    portada: [
      "media/colecciones/gotisch.jpg",
      "media/colecciones/la-campesina.jpg",
      "media/colecciones/saw.jpg",
    ],
  },

  // Próxima colección (sección destacada)
  proxima: {
    titulo: "Gotisch",
    etiqueta: "Próxima colección",
    verso: ["Amor que arde, dulce agonía,", "muerte que vela, eterna y sombría."],
    imagenes: [
      { src: "media/colecciones/gotisch.jpg", pie: "Gotisch" },
      { src: "media/colecciones/gotisch-moodboard.jpg", pie: "Moodboard · Gotisch" },
    ],
  },

  // Colecciones y proyectos (de más nuevo a más antiguo)
  colecciones: [
    {
      titulo: "Saw",
      verso: "«¿Cuánta sangre derramarías para salvar tu vida?» — Saw II (2005), John Kramer.",
      src: "media/colecciones/saw.jpg",
      forma: "alta",
    },
    {
      titulo: "La Misa",
      verso: "",
      src: "media/colecciones/la-misa.jpg",
      forma: "ancha",
    },
    {
      titulo: "La Campesina",
      verso: "",
      src: "media/colecciones/la-campesina.jpg",
      forma: "alta",
    },
    {
      titulo: "Nosferatu × Lencería",
      verso: "Figurines de la colección.",
      src: "media/colecciones/nosferatu-lenceria.jpg",
      forma: "ancha",
    },
    {
      titulo: "Odile",
      verso: "Bebe del vino, del veneno callado, su mirada promete un mundo encantado. Mas tras la belleza, se oculta el abismo: cisne de sombra, deseo y hechizo.",
      src: "media/colecciones/odile.jpg",
      forma: "ancha",
    },
    {
      titulo: "Жертва",
      verso: "Álbum.",
      src: "media/colecciones/zhertva.jpg",
      forma: "cuadrada",
    },
    {
      titulo: "Vinóvny",
      verso: "En un mundo que castiga la memoria, Vinóvny es la culpa de existir sin miedo. Vestir es desafiar la distopía, una resistencia tejida entre sombras, silencios y la sangre de los que se niegan a morir.",
      src: "media/colecciones/vinovny.jpg",
      forma: "cuadrada",
    },
  ],

  // Cita destacada con imagen de fondo
  cita: {
    texto: "Nuestra dicha consiste no en la naturaleza del exterior, lugar en que la suerte nos destina, sino en la voluntad.",
    imagen: "media/colecciones/paraiso.jpg",
  },

  // Vídeos (formato vertical). "src" = archivo mp4 en media/videos.
  videos: [
    { src: "media/videos/bound.mp4", poster: "media/videos/bound-story.jpg", titulo: "Bound", subtitulo: "Fashion film · Camera 01" },
    { src: "media/videos/condena.mp4", poster: "", titulo: "Condena", subtitulo: "Mi condena no es la soga que me aprieta el cuello, sino el peso de su vida en mis manos." },
  ],

  // Street portrait (fotos en blanco y negro)
  street: {
    titulo: "Street portrait",
    texto: "Un poquito de street portrait.",
    fotos: [
      { src: "media/street/street-01.jpg" },
      { src: "media/street/street-02.jpg" },
    ],
  },
};
