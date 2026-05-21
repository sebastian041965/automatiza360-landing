const useCases = [
  {
    title: 'Captación automática de leads',
    description: 'Formularios, anuncios y chats que llegan directo a tu CRM sin intervención manual.'
  },
  {
    title: 'Seguimiento por email y WhatsApp',
    description: 'Mensajes personalizados que mantienen el contacto con cada prospecto de forma automática.'
  },
  {
    title: 'Agendado inteligente',
    description: 'Reuniones programadas sin clics extras, con recordatorios y confirmaciones automáticas.'
  },
  {
    title: 'IA para calificar leads',
    description: 'Clasificamos oportunidades para priorizar los clientes con mayor probabilidad de compra.'
  },
  {
    title: 'Atención automatizada',
    description: 'Respuestas rápidas a consultas frecuentes y escalado inmediato cuando requiere intervención humana.'
  },
  {
    title: 'Presupuestos y recordatorios',
    description: 'Envío de propuestas, seguimientos y avisos sin que tu equipo pierda tiempo.'
  }
];

const UseCases = () => {
  return (
    <section className="section" id="use-cases">
      <div className="section-content">
        <span className="eyebrow">Casos de uso</span>
        <h2 className="section-title">Automatizaciones para operaciones más eficientes.</h2>
        <p className="section-subtitle">
          Estas son las áreas donde ayudamos a empresas como la tuya a capturar más clientes y cerrar con mayor velocidad.
        </p>
        <div className="usecase-grid">
          {useCases.map((useCase) => (
            <div key={useCase.title} className="usecase-card">
              <h3>{useCase.title}</h3>
              <p>{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
