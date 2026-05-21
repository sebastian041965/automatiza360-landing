const faqs = [
  {
    question: '¿Este diagnóstico realmente es gratis?',
    answer: 'Sí. El diagnóstico consiste en revisar tus procesos y detectar oportunidades de automatización sin costo inicial.'
  },
  {
    question: '¿Qué herramientas pueden integrarse?',
    answer: 'Trabajamos con WhatsApp, email, CRM, formularios, calendarios y bases de datos, adaptando cada solución a tu stack.'
  },
  {
    question: '¿Cuánto tiempo lleva ver resultados?',
    answer: 'Los primeros beneficios suelen verse en pocas semanas, especialmente en seguimiento comercial y respuesta a clientes.'
  }
];

const FAQ = () => {
  return (
    <section className="section" id="faq">
      <div className="section-content section-content--narrow">
        <span className="eyebrow">Preguntas frecuentes</span>
        <h2 className="section-title">Respuestas claras para decidir rápido.</h2>
        <div className="faq-grid">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
