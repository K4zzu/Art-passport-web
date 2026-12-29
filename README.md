# Pasaporte para colorear

Un pasaporte de recuerdo en 3D con 26 láminas de fauna y flora de Colombia para colorear por números.
Hecho con React, Vite, JavaScript y three.js. Funciona en celular (Android e iOS) y computador, se puede
instalar y abre sin conexión.

## Comandos

| Comando           | Qué hace                                                     |
| ----------------- | ------------------------------------------------------------ |
| `npm install`     | Instala las dependencias                                     |
| `npm run dev`     | Servidor de desarrollo (también visible desde el celular)    |
| `npm run build`   | Genera el sitio en `docs/`                                   |
| `npm run preview` | Sirve lo que quedó en `docs/`                                |
| `npm test`        | Pruebas                                                      |
| `npm run lint`    | Revisa el código                                             |

## Publicar en GitHub Pages

1. `npm run build` y sube los cambios, **incluida la carpeta `docs/`**, a `main`.
2. En GitHub: Settings → Pages → Deploy from a branch → `main` y `/docs` → Save.

Las rutas son relativas, así que funciona igual con un dominio propio o si cambia el nombre del repositorio.

`docs/` se genera: no la edites a mano, porque cada `npm run build` la reemplaza completa.

La app guarda una copia para abrir sin conexión. Después de publicar una versión nueva, quien ya la tenía
abierta puede ver la anterior hasta que recargue o la vuelva a abrir.

## Requisitos

Node 22.12 o superior.

## Probar en el celular

Con el celular en la misma red Wi-Fi, corre `npm run dev` y abre la dirección «Network» que aparece en la
terminal. La instalación, el modo sin conexión, el sensor de inclinación y el menú de compartir de iOS necesitan HTTPS: pruébalos en el
sitio publicado.

Antes de publicar un cambio grande, revisa en un iPhone y en un Android: la música, pintar con un dedo, acercar
con dos, girar el celular, inclinarlo (la escena se mueve; iOS pide permiso y se puede apagar en el botón de sonido) y descargar una lámina.

## Cómo está organizado

```
src/
  componentes/  Interfaz en React
  juego/        Reglas: navegar el libro, colorear, gestos, descargas, compartir, arranque
  motor/        three.js y canvas: libro, bosque, láminas, audio. No conoce a React
  compartir/    Código del QR: el avance viaja en el enlace, sin servidor
  nucleo/       Estado de la interfaz (tienda), partida guardada y utilidades
  datos/        Textos de cada especie
  assets/       Láminas, grabados y música
```

La partida es un objeto mutable porque el motor la lee en cada fotograma. Los componentes se enteran de los
cambios con `useTienda(selector)`, que solo los vuelve a pintar si cambia el dato que usan.

Los datos personales se guardan en `localStorage`. En el enlace y el QR viajan los sellos, cada zona pintada, la
especie favorita y la fecha de expedición; también el nombre y la firma, que se pueden quitar en la ventana de
compartir. La foto, la fecha de nacimiento y el país de origen nunca van.

El formato del enlace tiene versión (`src/compartir/codigo.js`). Si lo cambias, sube `VERSION` y conserva la lectura
de las anteriores: hay enlaces y QR impresos por ahí. Tampoco cambies el orden de los colores ni de las zonas en
`laminas.json`; las láminas nuevas van al final, con su grabado en `assets/vinetas`, su ficha en
`datos/especies.js` y el nuevo total en `NUM_LAMINAS`, que debe ser par.

three.js está fijado en 0.158 porque el holograma y la brisa modifican sus shaders internos: si lo actualizas,
revisa los `onBeforeCompile`.

## Créditos

Las láminas parten de fotografías de uso libre de Wikimedia Commons, casi todas CC0 o de dominio público.

- Idea original: Andrea Catalina Arenas Quesada.
- Café: Brian Smith, American Bird Conservancy, vía U.S. Fish and Wildlife Service, CC BY 2.0, adaptada.
- Rana dardo dorada: Holger Krisp, CC BY 3.0, adaptada.
- Gallito de roca: Jerry Thompson, CC BY 2.0, adaptada.

Es un recuerdo para jugar. No es un documento oficial ni sirve para viajar.
