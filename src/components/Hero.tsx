const Hero = () => {
  return (
    <section className="section" id="hero">
      <div className="section-content">
        <div className="hero-grid" style={{ display: 'grid', gap: '36px' }}>
          <div>
            <span className="eyebrow">Automatiza360</span>
            <h1 className="heading-1">Vende más y ahorra tiempo con automatizaciones reales.</h1>
            <p className="text-lead">
              Implementamos sistemas de IA, WhatsApp, email, CRM y calendarios conectados para que tu equipo venda sin
              tareas manuales y con mejor seguimiento.
            </p>
            <div className="hero-buttons">
              <a className="button button--primary" href="#contact">
                Reserva una llamada
              </a>
              <a className="button button--secondary" href="#how-it-works">
                Ver cómo funciona
              </a>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-chart">
              <div className="hero-chip">Automatización de ventas</div>
              <div className="hero-graph">
                <div className="hero-graph-bar">
                  <span>
                    Leads calificados <strong>+72%</strong>
                  </span>
                  <div className="hero-bar">
                    <div style={{ width: '72%' }} />
                  </div>
                </div>
                <div className="hero-graph-bar">
                  <span>
                    Respuesta más rápida <strong>+50%</strong>
                  </span>
                  <div className="hero-bar">
                    <div style={{ width: '50%' }} />
                  </div>
                </div>
                <div className="hero-summary">
                  <div className="hero-summary-item">
                    <strong>WhatsApp + email</strong>
                    <p>Campañas y seguimiento automático para clientes nuevos y recurrentes.</p>
                  </div>
                  <div className="hero-summary-item">
                    <strong>Agenda inteligente</strong>
                    <p>Reuniones programadas sin trabajo administrativo.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
