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
  // Cada "fotos" es una publicación con varias fotos: se pasan deslizando, como en Instagram.
  proxima: {
    titulo: "Gotisch",
    etiqueta: "Próxima colección",
    verso: ["Amor que arde, dulce agonía,", "muerte que vela, eterna y sombría."],
    fotos: ["media/colecciones/gotisch/01.jpg", "media/colecciones/gotisch/02.jpg", "media/colecciones/gotisch/03.jpg", "media/colecciones/gotisch/04.jpg", "media/colecciones/gotisch/05.jpg"],
    moodboard: "media/colecciones/gotisch-moodboard.jpg",
  },

  // Colecciones y proyectos (de más nuevo a más antiguo).
  // "forma" puede ser "alta", "ancha", "cuadrada", "grande" o "completa".
  colecciones: [
    {
      titulo: "Saw",
      verso: "«¿Cuánta sangre derramarías para salvar tu vida?» — Saw II (2005), John Kramer.",
      fotos: ["media/colecciones/saw/01.jpg", "media/colecciones/saw/02.jpg", "media/colecciones/saw/03.jpg", "media/colecciones/saw/04.jpg", "media/colecciones/saw/05.jpg", "media/colecciones/saw/06.jpg"],
      forma: "alta",
    },
    {
      titulo: "La Misa",
      verso: "",
      fotos: ["media/colecciones/la-misa/01.jpg", "media/colecciones/la-misa/02.jpg", "media/colecciones/la-misa/03.jpg", "media/colecciones/la-misa/04.jpg", "media/colecciones/la-misa/05.jpg"],
      forma: "grande",
    },
    {
      titulo: "La Campesina",
      verso: "",
      fotos: ["media/colecciones/la-campesina/01.jpg", "media/colecciones/la-campesina/02.jpg", "media/colecciones/la-campesina/03.jpg", "media/colecciones/la-campesina/04.jpg"],
      forma: "alta",
    },
    {
      titulo: "Vinóvny",
      verso: "En un mundo que castiga la memoria, Vinóvny es la culpa de existir sin miedo. Vestir es desafiar la distopía, una resistencia tejida entre sombras, silencios y la sangre de los que se niegan a morir.",
      fotos: ["media/colecciones/vinovny/01.jpg", "media/colecciones/vinovny/02.jpg", "media/colecciones/vinovny/03.jpg", "media/colecciones/vinovny/04.jpg", "media/colecciones/vinovny/05.jpg", "media/colecciones/vinovny/06.jpg", "media/colecciones/vinovny/07.jpg"],
      forma: "cuadrada",
    },
    {
      titulo: "Nosferatu × Lencería",
      verso: "Figurines de la colección.",
      fotos: ["media/colecciones/nosferatu-lenceria.jpg"],
      forma: "ancha",
    },
    {
      titulo: "La Portadora",
      verso: "",
      fotos: ["media/colecciones/la-portadora/01.jpg", "media/colecciones/la-portadora/02.jpg", "media/colecciones/la-portadora/03.jpg"],
      forma: "cuadrada",
    },
    {
      titulo: "Odile",
      verso: "Bebe del vino, del veneno callado, su mirada promete un mundo encantado. Mas tras la belleza, se oculta el abismo: cisne de sombra, deseo y hechizo.",
      fotos: ["media/colecciones/odile/01.jpg", "media/colecciones/odile/02.jpg", "media/colecciones/odile/03.jpg", "media/colecciones/odile/04.jpg", "media/colecciones/odile/05.jpg", "media/colecciones/odile/06.jpg", "media/colecciones/odile/07.jpg"],
      forma: "completa",
    },
  ],

  // Cita destacada con imagen de fondo
  cita: {
    texto: "Nuestra dicha consiste no en la naturaleza del exterior, lugar en que la suerte nos destina, sino en la voluntad.",
    imagen: "media/colecciones/paraiso.jpg",
    fotos: ["media/colecciones/paraiso/01.jpg", "media/colecciones/paraiso/02.jpg", "media/colecciones/paraiso/03.jpg", "media/colecciones/paraiso/04.jpg"],
  },

  // Vídeos (en horizontal). "src" = archivo mp4 en media/videos, "poster" = imagen de portada.
  videos: [
    { src: "media/videos/bound.mp4", poster: "media/videos/bound.jpg", titulo: "Bound", subtitulo: "Fashion film · Camera 01" },
    { src: "media/videos/condena.mp4", poster: "media/videos/condena.jpg", titulo: "Condena", subtitulo: "Mi condena no es la soga que me aprieta el cuello, sino el peso de su vida en mis manos." },
  ],

  // Street portrait (fotos en blanco y negro)
  street: {
    titulo: "Street portrait",
    texto: "Un poquito de street portrait.",
    fotos: ["media/street/01.jpg", "media/street/02.jpg", "media/street/03.jpg", "media/street/04.jpg", "media/street/05.jpg", "media/street/06.jpg", "media/street/07.jpg", "media/street/08.jpg", "media/street/09.jpg", "media/street/10.jpg", "media/street/11.jpg"],
  },
};
