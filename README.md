# velabos · Web de moda

Web de la marca velabos (Instagram [@velabos_](https://www.instagram.com/velabos_/)): diseños, modelos, vídeos y contacto.

## Ver la web
Abre `index.html` en el navegador. No necesita instalar nada.

## Cambiar fotos, vídeos y textos
Todo se edita en **`assets/js/contenido.js`**:

1. Copia las fotos en `media/colecciones`, `media/street` o `media/marca`, y los vídeos (`.mp4`) en `media/videos`.
2. En `contenido.js`, pon la ruta del archivo en el campo `src`, por ejemplo `src: "media/modelos/look-01.jpg"`.
3. Para añadir más fotos, copia una línea `{ ... },` y cambia sus datos.

Las fotos y vídeos que hay ahora están sacados de una grabación de pantalla del Instagram, así que tienen poca calidad. Si guardas los originales con el mismo nombre de archivo, se cambian solos.

Mientras un `src` esté vacío se muestra un hueco de color como muestra.

## Cambiar los colores
Al principio de `assets/css/estilos.css` están los colores de la marca (`--fondo`, `--texto`, `--acento`...). Cámbialos para ajustarlos al estilo del Instagram.

## Publicarla gratis
Con GitHub Pages: en el repositorio, Settings → Pages → elegir la rama y la carpeta raíz.
