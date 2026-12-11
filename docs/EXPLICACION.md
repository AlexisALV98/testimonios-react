# Explicación individual · Testimonios

## Comprobación previa (JavaScript)

- **Objeto vs. arreglo de objetos.** Un objeto (`{ id: 1, nombre: 'Ana' }`) describe un solo testimonio con propiedades. Un arreglo de objetos (`[ {...}, {...} ]`) es una lista ordenada de testimonios a la que accedo por posición: `testimonios[0]`.
- **`export` / `import`.** `data.js` exporta por defecto el arreglo `testimonios`. Al escribir `import testimonios from './data.js'`, App recibe ese mismo arreglo; el nombre local podría ser otro porque es una exportación por defecto.
- **Llaves en JSX.** `{nombre}` indica que es una expresión de JavaScript y que se debe mostrar su valor, no el texto literal "nombre".
- **Otro nombre al mismo componente.** `<Saludo nombre="Luis" />` mostraría "Hola, Luis": el componente es el mismo y solo cambia el dato que recibe.

## Montaje y primera tarjeta

- **¿Qué archivo contiene la tarjeta y cuál el objeto mostrado?** La tarjeta está en `src/components/Testimonial.jsx`; el objeto mostrado es `testimonios[index]` de `src/data.js`, que App le pasa.
- **¿Qué recibe `item` y por qué el hijo no importa `data.js`?** `item` recibe un solo objeto con `nombre`, `cargo`, `texto` y `foto`. El hijo no necesita el arreglo completo ni decidir a quién mostrar; App ya eligió y se lo pasa por props. Así `Testimonial` sirve con cualquier testimonio.
- **Diferencia entre `main.jsx` y `App.jsx`.** `main.jsx` es el punto de entrada: conecta React con `<div id="root">` (`createRoot`), monta App e importa los estilos una vez. `App.jsx` es el componente principal: decide qué se muestra y guarda el estado.
- **Sin `Testimonial`.** Tendría que copiar el mismo bloque `<article>` con `img`, `h2`, `p` y `blockquote` en cada lugar donde se muestre un testimonio, y cualquier cambio de diseño habría que repetirlo en cada copia.

## Evidencias de comprensión

**Qué información baja de App a cada hijo:**

```
App (estado: index, reproduciendo)
 ├─ Testimonial  ← item = testimonios[index]           (datos, solo lectura)
 ├─ Controls     ← onPrev, onNext, onRandom            (funciones/callbacks)
 ├─ botón Reanudar/Pausar (dentro de App)
 └─ contador     ← index + 1 y total
```

Los datos bajan por props; las acciones suben por callbacks.

**Recorrido clic → callback → setIndex → renderizado → DOM.**
1. El usuario hace clic en "Siguiente".
2. React ejecuta la función que `Controls` recibió como `onNext`; en App esa función es `() => navegar(next)`.
3. `navegar` pausa la reproducción y llama a `next()`, que ejecuta `setIndex(actual => (actual + 1) % total)`.
4. Como el estado cambió, React vuelve a ejecutar `App` con el nuevo `index`. App calcula `testimonios[index]` y lo pasa a `Testimonial`, que devuelve el JSX de la nueva tarjeta.
5. React compara el resultado con el anterior y confirma en el DOM solo lo que cambió: foto, nombre, cargo, texto y contador.

**¿Por qué no `testimonios[index + 1]` sin controlar el límite?** En el último testimonio, `index + 1` es igual a `total` y esa posición no existe: `testimonios[total]` es `undefined`. `Testimonial` intentaría desestructurar `undefined` y la app se rompería. Con `% total` el índice regresa a 0.

**Un error que encontré y cómo comprobé la solución.** Las fotos de pravatar no cargaban en una red sin acceso al proveedor y la tarjeta mostraba una imagen rota. Agregué `onError` en `Testimonial` para cambiarla por una silueta local (`public/fotos/sin-foto.svg`). Lo comprobé abriendo la app sin acceso a pravatar: la tarjeta muestra la silueta y las capturas de los tres anchos lo confirman.

## Reproducción automática

- **¿Por qué el temporizador va en un efecto y el clic en un evento?** El clic es una acción del usuario: ocurre una vez y se atiende en su manejador. El temporizador es un sistema externo que debe existir mientras se cumpla una condición (`reproduciendo` y `total ≥ 2`). `useEffect` sincroniza el componente con ese sistema: lo crea cuando la condición se cumple y lo elimina cuando deja de cumplirse.
- **¿Qué problema evita `clearInterval`?** Que se acumulen intervalos. Sin la limpieza, cada Reanudar crearía uno nuevo sin borrar el anterior, y la app avanzaría dos, tres o más veces cada 5 segundos (se "aceleraría"). En la prueba A07 comprobé que nunca hay más de un intervalo activo.
- **¿Por qué no existe un Hook llamado `render`?** Porque renderizar no es algo que el componente pida: React llama a la función del componente cada vez que necesita calcular la interfaz (al montar o al cambiar el estado o las props). `createRoot(...).render(<App />)` solo monta la app una vez y no es un Hook. Para provocar un nuevo renderizado se cambia el estado con `setIndex`.
- **¿Qué cambiaría si el arreglo llegara de una API?** Los testimonios pasarían a ser estado (`useState([])`) y se cargarían en un `useEffect` con `fetch`, con estados de "cargando" y "error". Como la cantidad podría cambiar, habría que ajustar el índice cuando el arreglo se haga más corto, por ejemplo con `Math.min(index, total - 1)`. Si no, podría quedar apuntando a una posición que ya no existe, que es justo el error que vi al cambiar `data.js` con la app abierta.

## Reutilización y productividad

**Experimento** (hazlo tú en una rama y escribe aquí lo que observaste):

```bash
git checkout -b experimento-reutilizacion
```

Dentro de `<main>` en `App.jsx` agrega:

```jsx
<section aria-label="Ejemplos de testimonios">
  <Testimonial item={testimonios[0]} />
  <Testimonial item={testimonios[1]} />
</section>
```

Cambia una sola regla de `.testimonial-card` (por ejemplo `border-radius: 0;`) y comprueba que las dos tarjetas reciben el cambio. Después regresa con `git checkout main`.

| Cambio solicitado | Lugar principal del cambio |
|-------------------|----------------------------|
| Agregar un testimonio | `data.js` |
| Modificar la tarjeta de todas las personas | `Testimonial.jsx` y sus estilos |
| Cambiar los textos de los controles | `Controls.jsx` |
| Cambiar el comportamiento de navegación | `App.jsx` |
| Modificar la apariencia sin cambiar la navegación | `styles.css` |

**Reflexión.**
- **Qué reutilicé:** el componente `Testimonial`. Muestra los 8 testimonios con un solo bloque de JSX; evité escribir la estructura de la tarjeta 8 veces y agregar el `onError` de la foto en cada copia.
- **Frente a actualizar el DOM a mano:** con JavaScript puro tendría que buscar la imagen, el nombre, el cargo, el texto y el contador con `querySelector` y cambiar cada uno en cada clic, cuidando no olvidar ninguno. Con React solo cambio `index` y describo cómo se ve la interfaz para ese valor; React calcula y aplica los cambios.
- **Qué depende de mi diseño y qué aporta React:** dividir en `data`, `Testimonial`, `Controls` y `App`, y decidir que App guarde el estado, fue decisión nuestra. React aporta el mecanismo: estado con `useState`, nuevo renderizado al cambiarlo, actualización eficiente del DOM y efectos con limpieza.
- **Costo de usar React en algo pequeño:** hay que instalar Node, Vite y dependencias, compilar y aprender JSX, Hooks y sus reglas. Para mostrar tres testimonios estáticos, HTML, CSS y un poco de JavaScript serían suficientes.
- **Algo que todavía no comprendo:** ¿por qué en desarrollo StrictMode ejecuta el efecto dos veces (montar, limpiar y volver a montar) y cómo sé qué otros errores detecta además de los intervalos sin limpiar?
