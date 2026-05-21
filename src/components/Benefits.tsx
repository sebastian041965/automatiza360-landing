const benefits = [
  {
    title: 'Menos tareas manuales',
    description: 'Acciones automáticas en CRM, email, WhatsApp y agenda para que tu equipo no pierda tiempo.'
  },
  {
    title: 'Mejor seguimiento comercial',
    description: 'Secuencias automáticas que mantienen a cada lead activo hasta que se cierra la venta.'
  },
  {
    title: 'Ventas más predecibles',
    description: 'Sistemas que captan leads, clasifican oportunidades y disparan acciones según prioridad.'
  },
];

const Benefits = () => {
  return (
    <section className="section" id="benefits">
      <div className="section-content section-content--narrow">
        <span className="eyebrow">Beneficios clave</span>
        <h2 className="section-title">Resultados claros para negocios que quieren vender con menos esfuerzo.</h2>
        <p className="section-subtitle">
          Diseñamos automatizaciones orientadas a la conversión, con foco en rapidez de respuesta y calidad de servicio.
        </p>
        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="info-card">
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
