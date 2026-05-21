const steps = [
  {
    title: '1. Diagnóstico estratégico',
    description: 'Evaluamos tus procesos actuales para detectar cuellos de botella y oportunidades con IA.'
  },
  {
    title: '2. Propuesta de automatización',
    description: 'Definimos flujos conectados entre WhatsApp, CRM, formularios y agenda para mejorar resultados.'
  },
  {
    title: '3. Implementación rápida',
    description: 'Lanzamos soluciones que trabajan de inmediato para ventas, soporte y seguimiento comercial.'
  }
];

const Process = () => {
  return (
    <section className="section" id="how-it-works">
      <div className="section-content section-content--narrow">
        <span className="eyebrow">Cómo funciona</span>
        <h2 className="section-title">Un flujo simple para transformar tus resultados.</h2>
        <p className="section-subtitle">
          Nuestro método está pensado para entregar impacto rápido y minimizar cambios internos.
        </p>
        <div className="process-grid">
          {steps.map((step) => (
            <div key={step.title} className="usecase-card">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
