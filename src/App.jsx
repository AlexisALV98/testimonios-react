import { useEffect, useState } from 'react';
import testimonios from './data.js';
import Testimonial from './components/Testimonial.jsx';
import Controls from './components/Controls.jsx';

// App coordina: conserva el índice actual (estado) y decide qué testimonio
// se entrega a Testimonial y qué funciones se entregan a Controls.
export default function App() {
  const [index, setIndex] = useState(0);
  const total = testimonios.length;

  // Ampliación: reproducción automática (empieza pausada para permitir leer).
  const [reproduciendo, setReproduciendo] = useState(false);

  // Los Hooks van en el nivel superior, antes del retorno condicional.
  useEffect(() => {
    if (!reproduciendo || total < 2) return; // con 0 o 1 registro no se crea intervalo
    const intervalo = setInterval(() => {
      setIndex(actual => (actual + 1) % total);
    }, 5000);
    return () => clearInterval(intervalo); // limpieza: evita intervalos acumulados
  }, [reproduciendo, total]);

  function next() {
    setIndex(actual => (actual + 1) % total); // del último vuelve al primero
  }

  function prev() {
    setIndex(actual => (actual - 1 + total) % total); // se suma total para no quedar negativo
  }

  function random() {
    if (total < 2) return;
    const salto = 1 + Math.floor(Math.random() * (total - 1)); // salto entre 1 y total - 1
    setIndex(actual => (actual + salto) % total); // nunca repite el actual
  }

  // Una acción manual detiene la reproducción; solo Reanudar la vuelve a activar.
  function navegar(accion) {
    setReproduciendo(false);
    accion();
  }

  if (total === 0) {
    return (
      <main className="app">
        <h1>Experiencias de nuestros usuarios</h1>
        <p>No hay testimonios disponibles.</p>
      </main>
    );
  }

  return (
    <main className="app">
      <h1>Experiencias de nuestros usuarios</h1>
      <Testimonial item={testimonios[index]} />
      <Controls
        onPrev={() => navegar(prev)}
        onNext={() => navegar(next)}
        onRandom={() => navegar(random)}
      />
      {total > 1 && (
        <button
          type="button"
          className="autoplay"
          onClick={() => setReproduciendo(actual => !actual)}
        >
          {reproduciendo ? 'Pausar' : 'Reanudar'}
        </button>
      )}
      <p className="counter">
        Testimonio {index + 1} de {total}
      </p>
    </main>
  );
}
