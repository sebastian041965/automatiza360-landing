const metrics = [
  { value: '38%', label: 'Menos tiempo en tareas manuales' },
  { value: '4.8x', label: 'Mejor seguimiento comercial' },
  { value: '24/7', label: 'Atención y respuesta automática' },
];

const Metrics = () => {
  return (
    <section className="section section--compact" id="credibility">
      <div className="section-content section-content--narrow">
        <div className="section-title">Credibilidad que se siente en resultados.</div>
        <p className="section-subtitle">
          Proyectos reales para pymes, consultores y agencias que buscan menos trabajo operativo y más ingresos.
        </p>
        <div className="card-grid grid-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric-card">
              <span>{metric.value}</span>
              <p>{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
