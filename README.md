# Pizzería Paolo

Aplicación de portafolio desarrollada con React 18, React Router y Context API. Incluye un catálogo de seis pizzas, fichas de ingredientes, carrito persistente y pago de demostración.

## Ejecutar en tu computador

Necesitas Node.js y npm. Con el disco externo conectado, abre Terminal:

```bash
cd "/Volumes/Programacio/CarpetaProgramacion/Pizzeria Paolo/pizzeria-paolo"
npm ci
npm start
```

Abre http://localhost:3000. Para detener el servidor, presiona Control+C en Terminal. En las siguientes ejecuciones basta `npm start`; vuelve a ejecutar `npm ci` si cambian las dependencias.

## Probar la demostración

1. Agrega pizzas desde el menú o desde su página de detalle.
2. Abre “Mi pedido”, cambia las cantidades o elimina productos.
3. Recarga la página: el carrito se conserva en este navegador.
4. Elige “Continuar al pago”, escribe un nombre y pulsa “Simular pago”.
5. Verás la confirmación de demostración y podrás descargar un resumen de texto. El carrito queda vacío para otra prueba.

El pago es simulado: no se piden datos de tarjeta, no se cobra dinero y no se envían pedidos. La confirmación se mantiene durante la sesión de esa pantalla; al recargar, regresa al carrito vacío. Los precios son pesos chilenos (CLP).

## Verificación y compilación

```bash
npm run lint
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

La carpeta `build/` contiene la versión de producción. Para publicar en un alojamiento estático, configura todas las rutas para servir `index.html` (incluidas `/cart`, `/checkout` y `/pizza/P001`).

## Detalles

- El carrito guarda únicamente identificadores y cantidades en `localStorage`. Al restaurarlo utiliza los precios actuales del catálogo.
- Se admiten entre 1 y 99 unidades por pizza. Un almacenamiento inválido se descarta y el sitio sigue funcionando.
- Si el navegador bloquea el almacenamiento, aparece una advertencia y se puede seguir usando el carrito en memoria.
- La interfaz se adapta a móvil y escritorio, tiene controles con etiquetas accesibles y precios con formato chileno.
- Las fotos del catálogo son ilustrativas, de Unsplash, y se incluyen como archivos locales para evitar enlaces rotos. Los créditos y la licencia están en `public/image-credits.json`. La portada conserva el recurso local original. No se han definido teléfonos, direcciones ni perfiles sociales ficticios.
- Las pruebas excluyen los archivos auxiliares `._*` de macOS.
- `._*` queda ignorado por Git para evitar incluir metadatos de macOS creados por algunos discos externos.

El desarrollo utiliza sondeo de archivos (`WATCHPACK_POLLING=1000`) para evitar errores de vigilancia de archivos en discos externos y equipos con límites bajos de archivos abiertos.

El proyecto conserva Create React App para mantener su estructura original.
