import './Services.css';

const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
    ),
    title: 'Desarrollo Web & SaaS',
    desc: 'Construimos aplicaciones web escalables, landing pages de alto impacto y plataformas SaaS utilizando React, Node y arquitecturas modernas.',
    num: '01'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
    ),
    title: 'Aplicaciones Móviles',
    desc: 'Llevamos tu idea a iOS y Android. Desarrollamos apps nativas e híbridas enfocadas en una experiencia de usuario (UX) inigualable.',
    num: '02'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
    ),
    title: 'E-Commerce Integrado',
    desc: 'Tiendas virtuales completas con integraciones de pasarelas de pago, APIs propias y gestión de inventarios para multiplicar tus ventas.',
    num: '03'
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
    ),
    title: 'Automatizaciones & Bots',
    desc: 'Optimizamos tus procesos. Creamos bots para WhatsApp, integraciones de IA (ChatGPT) y automatización de procesos empresariales.',
    num: '04'
  }
];

const Services = () => {
  return (
    <section id="services" className="section bg-alt">
      <h2 className="section-title">Nuestra Experiencia</h2>
      <p className="section-subtitle">
        Diseñamos soluciones tecnológicas a medida que resuelven problemas reales y aceleran el crecimiento corporativo.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="glass-card service-card">
            <div className="service-card-glow"></div>
            <span className="service-num">{service.num}</span>
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
            <div className="service-accent"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
