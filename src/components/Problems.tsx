const Problems = () => {
  const items = [
    'Procesos de captación que dependen de hojas de cálculo y mensajes manuales.',
    'Falta de seguimiento comercial y clientes que se enfrían antes de cerrar.',
    'Respuestas lentas en WhatsApp, email y formularios que frenan las ventas.',
    'Reuniones y presupuestos gestionados con trabajo manual y duplicación de datos.',
  ];

  return (
    <section className="section" id="problems">
      <div className="section-content section-content--narrow">
        <span className="eyebrow">Retos comunes</span>
        <h2 className="section-title">Los procesos manuales cuestan tiempo y oportunidades.</h2>
        <p className="section-subtitle">
          Si tu equipo repite tareas, no hay visibilidad comercial y la atención se demora, tu negocio está dejando
          dinero sobre la mesa.
        </p>
        <div className="card-grid grid-2">
          {items.map((item) => (
            <div key={item} className="info-card">
              <h3>{item}</h3>
              <p>Automatizamos el flujo y liberamos al equipo para que se enfoque en cerrar y escalar.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problems;
