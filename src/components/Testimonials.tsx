const testimonials = [
  {
    quote:
      'Automatiza360 nos ayudó a capturar leads en WhatsApp y convertirlos sin sumar tareas manuales. El seguimiento ya no se pierde y los cierres son más rápidos.',
    name: 'Lucía Hernández',
    role: 'Fundadora, agencia digital'
  },
  {
    quote:
      'La propuesta gratuita nos mostró oportunidades concretas en 48 horas. La implementación fue silenciosa y el equipo ganó claridad comercial.',
    name: 'Marcos Campos',
    role: 'Propietario, consultora B2B'
  }
];

const Testimonials = () => {
  return (
    <section className="section" id="testimonials">
      <div className="section-content section-content--narrow">
        <span className="eyebrow">Testimonios</span>
        <h2 className="section-title">Clientes que ya ganan tiempo y ventas.</h2>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div key={item.name} className="testimonial-card">
              <p>“{item.quote}”</p>
              <div className="testimonial-author">
                <div className="author-avatar">{item.name.split(' ').map((part) => part[0]).join('')}</div>
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
