import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import './Hero.css';

const floatingWords = [
  { text: 'Automatización', x: '5%', y: '12%', delay: '0s', duration: '7s', size: 'lg' },
  { text: 'Velocidad', x: '75%', y: '8%', delay: '1.2s', duration: '8s', size: 'md' },
  { text: 'Fluidez', x: '60%', y: '75%', delay: '0.5s', duration: '6s', size: 'sm' },
  { text: 'Futuro', x: '85%', y: '55%', delay: '2s', duration: '9s', size: 'lg' },
  { text: 'IA', x: '15%', y: '70%', delay: '0.8s', duration: '5s', size: 'md' },
  { text: 'Cloud', x: '42%', y: '5%', delay: '1.5s', duration: '7.5s', size: 'sm' },
  { text: 'API', x: '90%', y: '30%', delay: '0.3s', duration: '6.5s', size: 'sm' },
  { text: 'React', x: '25%', y: '88%', delay: '2.5s', duration: '8s', size: 'md' },
  { text: 'Innovación', x: '50%', y: '90%', delay: '1s', duration: '7s', size: 'lg' },
  { text: 'SaaS', x: '3%', y: '45%', delay: '1.8s', duration: '6s', size: 'sm' },
  { text: 'Node.js', x: '70%', y: '42%', delay: '0.7s', duration: '8.5s', size: 'sm' },
  { text: 'Escalable', x: '35%', y: '60%', delay: '2.2s', duration: '7s', size: 'md' },
  { text: '{ }', x: '82%', y: '82%', delay: '0.2s', duration: '5.5s', size: 'lg' },
  { text: '</>', x: '12%', y: '28%', delay: '1.6s', duration: '6s', size: 'md' },
  { text: 'Mobile', x: '55%', y: '22%', delay: '3s', duration: '7.5s', size: 'sm' },
];

const Hero = () => {
  const { user, buildWhatsAppUrl } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll('.main-card');
      const x = (window.innerWidth / 2 - e.pageX) / 50;
      const y = (window.innerHeight / 2 - e.pageY) / 50;

      cards.forEach(card => {
        if(window.innerWidth > 992) {
          card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
        }
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleCotizar = (e) => {
    if (!user) {
      e.preventDefault();
      setAuthOpen(true);
    }
  };

  const cotizarUrl = user ? buildWhatsAppUrl() : '#';

  return (
    <section className="hero">
      {/* Floating keyword squares */}
      <div className="floating-words-container">
        {floatingWords.map((word, i) => (
          <span
            key={i}
            className={`floating-word floating-word--${word.size}`}
            style={{
              left: word.x,
              top: word.y,
              animationDelay: word.delay,
              animationDuration: word.duration,
            }}
          >
            {word.text}
          </span>
        ))}
      </div>

      <div className="hero-content fade-in-up">
        <div className="badge">
          <span className="badge-dot"></span>
          Davant Studio — Available for Work
        </div>
        <h1 className="hero-title">
          Construimos el Futuro del<br/>
          <span className="text-gradient">Software a Medida</span>
        </h1>
        <p className="hero-subtitle">
          Especialistas en desarrollo web, automatizaciones y aplicaciones móviles.
          Usamos las últimas tecnologías para llevar tu negocio a la próxima dimensión.
        </p>
        <div className="hero-actions">
          <a
            href={cotizarUrl}
            target={user ? '_blank' : undefined}
            rel={user ? 'noreferrer' : undefined}
            className="btn btn-primary"
            onClick={handleCotizar}
          >
            Agendar Llamada
          </a>
          <a href="#projects" className="btn btn-outline">Ver Portafolio</a>
        </div>
      </div>

      <div className="hero-visual fade-in">
        <div className="hero-dashboard main-card">
          <div className="card-glow"></div>

          {/* Terminal / code snippet card */}
          <div className="dash-terminal">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <span className="terminal-title">davant-studio</span>
            </div>
            <div className="terminal-body">
              <code><span className="code-purple">const</span> proyecto <span className="code-pink">=</span> <span className="code-blue">await</span> <span className="code-yellow">davant</span>.<span className="code-green">build</span>({'{'}</code>
              <code>  stack: <span className="code-orange">"React + Node"</span>,</code>
              <code>  deploy: <span className="code-orange">"auto"</span>,</code>
              <code>  status: <span className="code-green">"production"</span> <span className="code-muted">// live</span></code>
              <code>{'}'});</code>
            </div>
          </div>

          {/* Stats row */}
          <div className="dash-stats">
            <div className="stat-card">
              <span className="stat-number">99.9<span className="stat-unit">%</span></span>
              <span className="stat-label">Uptime</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{'<'}0.3<span className="stat-unit">s</span></span>
              <span className="stat-label">Load Time</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">50<span className="stat-unit">+</span></span>
              <span className="stat-label">Proyectos</span>
            </div>
          </div>

          {/* Progress bars */}
          <div className="dash-progress">
            <div className="progress-row">
              <div className="progress-info">
                <span className="progress-label">Performance</span>
                <span className="progress-value">98%</span>
              </div>
              <div className="progress-bar"><div className="progress progress-purple" style={{width: '98%'}}></div></div>
            </div>
            <div className="progress-row">
              <div className="progress-info">
                <span className="progress-label">Escalabilidad</span>
                <span className="progress-value">100%</span>
              </div>
              <div className="progress-bar"><div className="progress progress-blue" style={{width: '100%'}}></div></div>
            </div>
            <div className="progress-row">
              <div className="progress-info">
                <span className="progress-label">Automatización IA</span>
                <span className="progress-value">95%</span>
              </div>
              <div className="progress-bar"><div className="progress progress-pink" style={{width: '95%'}}></div></div>
            </div>
          </div>

          {/* Activity dots */}
          <div className="dash-activity">
            <span className="activity-label">Actividad reciente</span>
            <div className="activity-grid">
              {Array.from({ length: 35 }).map((_, i) => (
                <span
                  key={i}
                  className="activity-dot"
                  style={{ opacity: Math.random() * 0.8 + 0.2, animationDelay: `${i * 0.05}s` }}
                ></span>
              ))}
            </div>
          </div>
        </div>

        {/* Floating small cards */}
        <div className="glass-card small-card float-anim-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
          <span>Ultra Rápido</span>
        </div>

        <div className="glass-card small-card float-anim-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          <span>100% Seguro</span>
        </div>
      </div>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </section>
  );
};

export default Hero;
