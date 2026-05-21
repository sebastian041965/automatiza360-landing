import Hero from './components/Hero';
import Metrics from './components/Metrics';
import Problems from './components/Problems';
import Benefits from './components/Benefits';
import Process from './components/Process';
import UseCases from './components/UseCases';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-shell">
      <Hero />
      <main>
        <Metrics />
        <Problems />
        <Benefits />
        <Process />
        <UseCases />
        <Testimonials />
        <FAQ />
        <section className="section section-cta-final">
          <div className="section-content section-content--narrow">
            <div className="panel panel--highlight">
              <span className="eyebrow">¿Listo para avanzar?</span>
              <h2>Reserva tu diagnóstico gratuito y acelera tu crecimiento.</h2>
              <p>
                En una llamada estratégica te mostraremos cómo reducir tareas manuales, mejorar el seguimiento
                comercial y automatizar ventas con IA.
              </p>
              <div className="button-group">
                <a className="button button--primary" href="#contact">
                  Reserva una llamada
                </a>
                <a className="button button--secondary" href="#how-it-works">
                  Ver cómo funciona
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
