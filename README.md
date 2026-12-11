# Testimonios · Práctica inicial de React

Ingeniería de Software · Unidad 3 · TecNM Celaya · AGO–DIC 2026

Aplicación que muestra testimonios de clientes de uno en uno. Se puede navegar con **Anterior**, **Siguiente** y **Aleatorio**, y tiene reproducción automática con **Reanudar/Pausar**. Los testimonios y las fotografías son **datos ficticios de demostración**.

**Etapa terminada:** básica (P01–P10) ✅ y ampliación con reproducción automática (A01–A07) ✅

## Integrantes

| Integrante | Roles durante la práctica |
|------------|---------------------------|
| Alexis Acosta Álvarez | Conductor / observador (se alternaron en cada avance) |
| `<nombre de tu pareja>` | Conductor / observador (se alternaron en cada avance) |

Revisión por otra pareja: `<nombres de la pareja revisora>`

## Versiones

| Herramienta | Versión |
|-------------|---------|
| Node.js (`node -v`) | v22.23.5 |
| npm (`npm -v`) | 10.9.9 |
| Vite | 8.4 |
| React | 19.3 |

## Instalación y ejecución

```bash
npm install        # instala las dependencias de package.json
npm run dev        # servidor de desarrollo; abre la dirección "Local" que muestra la terminal
npm run build      # genera la versión de producción en dist/
npm run preview    # revisa localmente la compilación (no publica el sitio)
```

## Estructura

```
testimonios/
├── index.html                 # contiene <div id="root"></div> y carga src/main.jsx
├── public/
│   └── fotos/sin-foto.svg     # silueta local por si una foto remota no carga
├── src/
│   ├── main.jsx               # crea la raíz de React en #root, monta App e importa styles.css
│   ├── App.jsx                # coordina: estado del índice, navegación y reproducción automática
│   ├── data.js                # arreglo de 8 testimonios ficticios (módulo JS, export default)
│   ├── styles.css             # estilos de toda la app (reemplaza App.css e index.css de Vite)
│   └── components/
│       ├── Testimonial.jsx    # presenta UN testimonio (foto, nombre, cargo y comentario)
│       └── Controls.jsx       # botones Anterior, Siguiente y Aleatorio (avisan al padre por callbacks)
├── docs/
│   ├── EXPLICACION.md         # respuestas a las preguntas de comprensión
│   └── capturas/              # capturas de las pruebas (320, 768 y 1280 px, teclado, 0 y 1 registro)
├── package.json
└── package-lock.json
```

Flujo: `index.html` → `main.jsx` → `App` → `Testimonial` + `Controls`.

## Decisiones principales

- **Responsabilidades separadas.** `data.js` solo tiene datos, `Testimonial` solo presenta, `Controls` solo avisa intenciones y `App` es el único que guarda estado (`index` y `reproduciendo`).
- **Datos.** Los tres primeros registros son los de `data_testimonios.docx` del docente; se agregaron cinco más con `id` único (8 en total). Uno tiene un texto largo para probar el ajuste de línea.
- **Navegación circular con `%`.** Siguiente usa `(actual + 1) % total` y Anterior `(actual - 1 + total) % total`. Aleatorio elige un salto entre 1 y `total − 1`, así que nunca repite el testimonio actual.
- **Actualización funcional** `setIndex(actual => ...)`, para calcular siempre a partir del estado más reciente (también dentro del intervalo).
- **Casos de datos.** Con 0 registros se muestra un mensaje sin controles. Con 1, los controles mantienen el registro y no aparece Reanudar.
- **Reproducción automática.** Empieza pausada para dar tiempo de leer. El intervalo vive en un `useEffect` con limpieza (`clearInterval`), y cualquier botón de navegación la pausa; solo Reanudar la vuelve a activar.
- **Foto de respaldo (agregado propio).** `Testimonial` tiene un `onError` que cambia la foto por `public/fotos/sin-foto.svg` si la URL de pravatar no carga (sin internet o proveedor caído). Así la tarjeta nunca queda con una imagen rota.
- **Accesibilidad.** Los botones tienen texto visible (nombre accesible), `type="button"`, mínimo 44 px de alto y `:focus-visible` con contorno de 3 px. Las imágenes tienen `alt` descriptivo. Al agregar el autoplay se retiró `aria-live` del contador, como indica la guía, para evitar anuncios cada 5 segundos.
- Se conservó `StrictMode`.

## Registro de pruebas · etapa básica

P01–P05 se hicieron con los 3 registros iniciales; P06 y P07 cambiando `data.js` temporalmente; P08 con los 8 registros.

| Prueba | Resultado esperado | Resultado obtenido | Estado |
|--------|--------------------|--------------------|--------|
| P01 Inicio | Ana y 1 de 3 | Ana Pérez · Testimonio 1 de 3 | ✅ Aprobado |
| P02 Siguiente | Desde Ana → Luis y 2 de 3 | Luis García · Testimonio 2 de 3 | ✅ Aprobado |
| P03 Límite superior | Desde María, Siguiente → Ana | María López → Ana Pérez (1 de 3) | ✅ Aprobado |
| P04 Límite inferior | Desde Ana, Anterior → María | Ana Pérez → María López (3 de 3) | ✅ Aprobado |
| P05 Aleatorio | Cambia a otro válido (10 veces) | 10 clics: Ana → María → Ana → Luis → María → Luis → María → Luis → Ana → Luis; nunca repitió el actual. En la lógica, el salto va de 1 a total − 1, así que no puede ser 0 | ✅ Aprobado |
| P06 Un registro | Los controles mantienen el registro, sin errores | Ana Pérez · 1 de 1 después de los 3 botones; sin botón Reanudar | ✅ Aprobado |
| P07 Sin registros | Mensaje y sin controles | "No hay testimonios disponibles." y 0 botones | ✅ Aprobado |
| P08 Ampliación de datos | Navegación completa y contador de 8 | Recorre Ana, Luis, María, Jorge, Sofía, Ricardo, Valeria y Daniel y regresa a Ana; "de 8" | ✅ Aprobado |
| P09 Presentación | 3 anchos, textos largos y teclado | Sin scroll horizontal a 320, 768 y 1280 px; el texto largo se ajusta; Tab recorre Anterior → Siguiente; Enter y Espacio activan; foco visible de 3 px | ✅ Aprobado |
| P10 Compilación | `npm run build` sin errores y consola limpia | Compila sin errores; en la versión compilada (`npm run preview`) no hay errores de aplicación en consola | ✅ Aprobado |

Capturas: `docs/capturas/P09_320_movil.png`, `P09_768_tableta.png`, `P09_1280_escritorio.png`, `P09_foco_teclado.png`, `P06_un_registro.png` y `P07_sin_registros.png`.

### Traza obligatoria con tres registros

| Acción | Índice antes | Índice después | Posición visible |
|--------|:-----------:|:--------------:|:----------------:|
| Inicio | — | 0 | 1 de 3 |
| Siguiente | 0 | 1 | 2 de 3 |
| Siguiente | 1 | 2 | 3 de 3 |
| Siguiente | 2 | 0 | 1 de 3 |
| Anterior | 0 | 2 | 3 de 3 |

### Errores encontrados y corrección

1. **Fotos que no cargaban.** En una red sin acceso a `i.pravatar.cc` la tarjeta mostraba una imagen rota.
   - **Corrección:** `onError` en `Testimonial` que cambia la foto por la silueta local `public/fotos/sin-foto.svg`.
   - **Comprobación:** sin acceso a pravatar, las capturas muestran la silueta en lugar de la imagen rota.
2. **Error en consola al cambiar `data.js` con la app abierta.** Apareció `Cannot destructure property 'nombre' of 'item' as it is undefined`.
   - **Causa:** el recargado en caliente de Vite conserva el estado `index` (por ejemplo, 2) mientras el arreglo pasa a tener 1 elemento, y `testimonios[2]` es `undefined`.
   - **Comprobación:** en la práctica el arreglo es estático y el error no aparece al recargar la página ni en la versión compilada (P10). Si los datos vinieran de una API habría que ajustar el índice cuando cambie la cantidad de registros (ver `docs/EXPLICACION.md`).
3. **Prueba A07 con un intervalo de más.** En modo desarrollo, el conteo de intervalos activos daba 1 aun con la reproducción pausada.
   - **Causa:** ese intervalo pertenece al cliente de Vite, no a la app.
   - **Comprobación:** se repitió la medición en la versión compilada: 0 intervalos al pausar y 1 al reproducir.

## Registro de pruebas · ampliación (reproducción automática)

| Prueba | Resultado esperado | Resultado obtenido | Estado |
|--------|--------------------|--------------------|--------|
| A01 Activación | Reanudar inicia avances cada ~5 s | Empieza pausada; después de Reanudar: a los 4.9 s sigue Ana, a los 5.1 s Luis y a los 10.1 s María | ✅ Aprobado |
| A02 Pausa | Pausar mantiene el testimonio más de 5 s | Pausado en María; 12 s después sigue María | ✅ Aprobado |
| A03 Acción manual | Anterior, Siguiente o Aleatorio cambian y dejan pausado | Con la reproducción activa, los tres botones cambian la tarjeta, el botón vuelve a "Reanudar" y no avanza en 11 s | ✅ Aprobado |
| A04 Reanudación | Sin aceleración al repetir | Tras alternar Reanudar/Pausar 6 veces: 2 → 3 → 4 de 8, un paso cada 5 s | ✅ Aprobado |
| A05 Límites | El último vuelve al primero | Desde Daniel (8 de 8), el autoplay pasa a Ana | ✅ Aprobado |
| A06 Pocos datos | Con 0 o 1 registro no se crea intervalo | Con 1 registro no aparece Reanudar y no avanza en 15 s; con 0 solo aparece el mensaje (el efecto sale con `total < 2`) | ✅ Aprobado |
| A07 Limpieza | No se acumulan intervalos | Intervalos activos al alternar Reanudar/Pausar 5 veces: 1, 0, 1, 0, 1, 0, 1, 0, 1, 0 | ✅ Aprobado |

Los tiempos se midieron con el reloj controlado de Playwright para que fueran exactos. También se pueden comprobar a mano con un cronómetro.

## Tablero y proceso (Scrum + XP)

Columnas: Pendiente → En proceso → En revisión → Terminado.

| Tarea | Puntos | Conductor | Observador | Estado |
|-------|:------:|-----------|------------|--------|
| Entorno (Node, Vite, VS Code) | 1 | `<…>` | `<…>` | Terminado |
| Datos (`data.js`, 8 registros) | 1 | `<…>` | `<…>` | Terminado |
| Tarjeta (`Testimonial.jsx`) | 2 | `<…>` | `<…>` | Terminado |
| Navegación (`Controls.jsx` + estado en `App.jsx`) | 3 | `<…>` | `<…>` | Terminado |
| Estilos y accesibilidad (`styles.css`) | 2 | `<…>` | `<…>` | Terminado |
| Verificación (P01–P10 y capturas) | 2 | `<…>` | `<…>` | Terminado |
| Ampliación: reproducción automática (A01–A07) | 3 | `<…>` | `<…>` | Terminado |

Los puntos son una estimación relativa del equipo, no horas.
