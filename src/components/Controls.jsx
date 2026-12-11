// Controles de navegación. No guardan estado: cada botón avisa al padre (App)
// mediante un callback. Se entrega la función (onClick={onNext}), no su resultado.
export default function Controls({ onPrev, onNext, onRandom }) {
  return (
    <div className="controls">
      <button type="button" onClick={onPrev}>Anterior</button>
      <button type="button" onClick={onNext}>Siguiente</button>
      <button type="button" onClick={onRandom}>Aleatorio</button>
    </div>
  );
}
