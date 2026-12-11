// Componente de presentación: recibe UN testimonio por props (item) y lo muestra.
// No elige qué persona mostrar ni modifica el arreglo; eso le corresponde a App.
const FOTO_RESPALDO = '/fotos/sin-foto.svg';

export default function Testimonial({ item }) {
  const { nombre, cargo, texto, foto } = item;

  // Si la URL remota no carga (sin internet o proveedor caído), se muestra una silueta local.
  function usarRespaldo(evento) {
    if (!evento.currentTarget.src.endsWith(FOTO_RESPALDO)) {
      evento.currentTarget.src = FOTO_RESPALDO;
    }
  }

  return (
    <article className="testimonial-card">
      <img
        className="testimonial-photo"
        src={foto}
        alt={`Retrato ilustrativo de ${nombre}`}
        width="90"
        height="90"
        onError={usarRespaldo}
      />
      <h2>{nombre}</h2>
      <p className="testimonial-role">{cargo}</p>
      <blockquote>{texto}</blockquote>
    </article>
  );
}
