# Invitación de quince años · Valeria Thais

Abre **index.html** con tu navegador para ver la invitación. No necesitas instalar dependencias ni compilar el proyecto. Mantén los dos HTML y la carpeta `assets` juntos al copiarlo o publicarlo.

## Cómo funciona

1. La caja gira durante la presentación.
2. Pulsa **Clic aquí** para abrir la caja.
3. Pulsa **Ver pergamino** para leer la invitación.
4. **Volver a la caja** regresa a la presentación; **Volver a ver** reinicia la animación.

El marco de corazones y flores aparece durante toda la presentación y apertura de la caja. Al entrar al pergamino, se oculta y se conserva el diseño original de la invitación. Al volver a la caja, el marco reaparece.

## Dónde está cada cosa

```text
index.html                         Pantalla de la caja y controles
pergamino.html                     Contenido de la invitación
assets/
  css/
    presentacion.css               Estilos de la caja, el fondo y el lector
    pergamino.css                  Diseño interior de la invitación
  js/
    invitacion.js                  Caja 3D, animación y navegación
  imagenes/
    fondo/                         Marco de corazones y flores
    caja/                          Tapa, letras MDF, lazo y rollos
    pergamino/                     34 imágenes del diseño de la invitación
    referencias/                   Pergamino original conservado como recurso
respaldos/
  proyecto-original.zip            Copia completa anterior a la reorganización
```

## Cambios habituales

- **Cambiar el fondo:** sustituye `assets/imagenes/fondo/marco-corazones-flores.png` o cambia su ruta en `presentacion.css`.
- **Cambiar colores, tamaños o botones:** edita `assets/css/presentacion.css`.
- **Cambiar los tiempos o la caja 3D:** edita las constantes y funciones de `assets/js/invitacion.js`.
- **Cambiar la distribución del pergamino:** edita `pergamino.html` y `assets/css/pergamino.css`.
- **Cambiar textos visibles del pergamino:** el diseño original muestra imágenes de los textos. Reemplaza la imagen correspondiente en `assets/imagenes/pergamino/`; los nombres indican su contenido. Actualiza también su atributo `alt` y su texto de respaldo en el HTML. Cambiar únicamente el texto de respaldo no cambia la imagen visible.

## Recursos

Hay **40 archivos PNG**: 1 fondo, 4 piezas de la caja, 34 elementos del pergamino y 1 referencia conservada. Las imágenes antes incrustadas en el HTML ahora son archivos independientes con nombres descriptivos. La copia de seguridad se conserva únicamente en la computadora y se excluye de Git mediante `.gitignore`.
