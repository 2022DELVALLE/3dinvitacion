# Invitación de quince años · Valeria Thais

Abre **index.html** con tu navegador para ver la invitación. No necesitas instalar dependencias ni compilar el proyecto. Mantén los dos HTML y la carpeta `assets` juntos al copiarlo o publicarlo.

## Cómo funciona

1. La caja gira durante la presentación.
2. Pulsa **Abrir caja**: comienza la música y se abre la caja.
3. A los **3 segundos del clic**, se muestra automáticamente la invitación.
4. En el celular, el pergamino ocupa toda la pantalla visible, sin desplazamiento. En PC se muestra centrado, con tamaño limitado y sin recortar su contenido.

El fondo rojo con corazones blancos aparece durante la presentación y apertura de la caja. La música comienza al pulsar **Abrir caja**, y la invitación aparece automáticamente a los 3 segundos del clic. La vista final muestra únicamente el pergamino: sin botones, encabezados ni frases añadidas. La música sigue sonando y se repite al terminar. Para empezar de nuevo, recarga la página.

El único botón es **Abrir caja**, pequeño, de texto blanco subrayado, sin relleno ni recuadro. Desaparece al comenzar la apertura.
El fondo rojo se muestra en celulares y en pantallas grandes; en horizontal, sus esquinas se adaptan por separado para conservar las proporciones de los adornos.

## Dónde está cada cosa

```text
index.html                         Pantalla de la caja y controles
pergamino.html                     Contenido de la invitación
assets/
  audio/
    musica-invitacion.mp4          Música que empieza al abrir la caja
  css/
    presentacion.css               Estilos de la caja, el fondo y el lector
    pergamino.css                  Diseño interior de la invitación
  js/
    invitacion.js                  Caja 3D, animación y navegación
  imagenes/
    fondo/                         Fondo rojo activo y marco anterior conservado
    caja/                          Tapa, letras MDF, lazo y rollos
    pergamino/                     34 imágenes del diseño de la invitación
    referencias/                   Pergamino original conservado como recurso
respaldos/
  proyecto-original.zip            Copia completa anterior a la reorganización
```

## Cambios habituales

- **Cambiar el fondo:** sustituye `assets/imagenes/fondo/fondo-rojo-corazones.png` o cambia su ruta en `presentacion.css` y la precarga de `index.html`.
- **Cambiar la música:** sustituye `assets/audio/musica-invitacion.mp4` o actualiza la ruta del elemento `audio` en `index.html`.
- **Cambiar colores, tamaños o botones:** edita `assets/css/presentacion.css`.
- **Cambiar los tiempos o la caja 3D:** edita las constantes y funciones de `assets/js/invitacion.js`.
- **Cambiar la distribución del pergamino:** edita `pergamino.html` y `assets/css/pergamino.css`.
- **Cambiar textos visibles del pergamino:** el diseño original muestra imágenes de los textos. Reemplaza la imagen correspondiente en `assets/imagenes/pergamino/`; los nombres indican su contenido. Actualiza también su atributo `alt` y su texto de respaldo en el HTML. Cambiar únicamente el texto de respaldo no cambia la imagen visible.

## Recursos

Hay **41 archivos PNG**: 2 fondos (el activo y el anterior), 4 piezas de la caja, 34 elementos del pergamino y 1 referencia conservada. Hay también **1 archivo de audio MP4**, de aproximadamente 79 segundos. Las imágenes antes incrustadas en el HTML ahora son archivos independientes con nombres descriptivos. La copia de seguridad se conserva únicamente en la computadora y se excluye de Git mediante `.gitignore`.
