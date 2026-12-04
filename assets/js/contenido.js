/*
  ============================================================
  CONTENIDO DE LA WEB DE VELABOS
  ============================================================
  Este es el ÚNICO archivo que hace falta tocar para cambiar
  fotos, vídeos y textos.

  Cómo añadir una foto:
    1. Copia la imagen en la carpeta que toque, por ejemplo
       media/modelos/look-01.jpg
    2. Pon esa ruta en "src", por ejemplo
       src: "media/modelos/look-01.jpg"

  Si "src" está vacío ("") se muestra un hueco de muestra.
  ============================================================
*/

window.VELABOS = {
  marca: {
    nombre: "VELABOS",
    lema: "Diseño de autor, hecho a mano",
    instagram: "velabos_",
    email: "hola@velabos.com", // cámbialo por el correo real
    // Imagen o vídeo de portada. Si pones un vídeo, se reproduce en bucle y sin sonido.
    portadaImagen: "",
    portadaVideo: "",
    logo: "", // por ejemplo "media/marca/logo.png". Vacío = se escribe el nombre
  },

  sobre: {
    titulo: "La marca",
    texto: [
      "VELABOS nace del deseo de crear prendas con alma: piezas pensadas, patronadas y cosidas con calma, para quien entiende la ropa como una forma de contar quién es.",
      "Cada colección parte de una idea, de un tejido o de una persona. Aquí encontrarás los diseños, las modelos que les dan vida y el proceso detrás de cada pieza.",
    ],
    imagen: "", // foto de la diseñadora o del taller
  },

  // Colecciones y diseños
  colecciones: [
    {
      titulo: "Colección I",
      temporada: "Otoño · Invierno",
      descripcion: "Volúmenes suaves, tonos tierra y tejidos naturales.",
      piezas: [
        { src: "", nombre: "Pieza 01" },
        { src: "", nombre: "Pieza 02" },
        { src: "", nombre: "Pieza 03" },
        { src: "", nombre: "Pieza 04" },
      ],
    },
    {
      titulo: "Colección II",
      temporada: "Primavera · Verano",
      descripcion: "Ligereza, transparencias y movimiento.",
      piezas: [
        { src: "", nombre: "Pieza 01" },
        { src: "", nombre: "Pieza 02" },
        { src: "", nombre: "Pieza 03" },
      ],
    },
  ],

  // Lookbook: fotos con modelos. "forma" puede ser "alta", "ancha" o "cuadrada".
  modelos: [
    { src: "", modelo: "Modelo", pie: "Look 01", forma: "alta" },
    { src: "", modelo: "Modelo", pie: "Look 02", forma: "cuadrada" },
    { src: "", modelo: "Modelo", pie: "Look 03", forma: "alta" },
    { src: "", modelo: "Modelo", pie: "Look 04", forma: "ancha" },
    { src: "", modelo: "Modelo", pie: "Look 05", forma: "alta" },
    { src: "", modelo: "Modelo", pie: "Look 06", forma: "cuadrada" },
    { src: "", modelo: "Modelo", pie: "Look 07", forma: "alta" },
    { src: "", modelo: "Modelo", pie: "Look 08", forma: "alta" },
  ],

  // Vídeos. "src" = archivo de vídeo (mp4) en media/videos.
  // También puedes poner el enlace de un reel en "enlace" y se abrirá en Instagram.
  videos: [
    { src: "", poster: "", titulo: "Backstage", enlace: "" },
    { src: "", poster: "", titulo: "Proceso de costura", enlace: "" },
    { src: "", poster: "", titulo: "Campaña", enlace: "" },
    { src: "", poster: "", titulo: "Detalles", enlace: "" },
  ],

  // Cuadrícula estilo Instagram al final de la página (las últimas publicaciones).
  // "enlace" = enlace a la publicación en Instagram.
  feed: [
    { src: "", enlace: "" },
    { src: "", enlace: "" },
    { src: "", enlace: "" },
    { src: "", enlace: "" },
    { src: "", enlace: "" },
    { src: "", enlace: "" },
  ],
};
