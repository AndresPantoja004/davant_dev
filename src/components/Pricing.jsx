import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import './Pricing.css';

const pricingPlans = [
  {
    name: 'Starter',
    oldPrice: '$499',
    price: '$275',
    priceNote: '+ IVA (Oferta por Tiempo Limitado)',
    desc: 'Perfecto para marcas nuevas y landing pages de alto impacto.',
    features: [
      'Landing Page (Single Page)',
      'Diseño Responsivo',
      'SEO Básico',
      'Formulario de Contacto',
      'Integración Redes Sociales'
    ],
    highlight: false,
    btnText: 'Elegir Starter'
  },
  {
    name: 'Business',
    oldPrice: '$1,200',
    priceNote: '+ IVA (Oferta por Tiempo Limitado)',
    price: '$999',
    desc: 'Sitio corporativo completo con panel de administración (CMS).',
    features: [
      'Múltiples Secciones & CMS',
      'Pagos con PayPhone / Tarjeta de Débito o Crédito',
      'SEO Avanzado & Google Analytics',
      'Blog o Portfolio Dinámico',
      'Optimización de Velocidad'
    ],
    highlight: true,
    btnText: 'Elegir Business'
  },
  {
    name: 'E-commerce',
    oldPrice: '$2,500',
    price: '$1,999',
    priceNote: '+ IVA (Oferta por Tiempo Limitado)',
    desc: 'Tienda en línea lista para vender 24/7 con pagos integrados.',
    features: [
      'Todo lo de Business',
      'Pasarela de Pagos (Stripe/PayPal)',
      'Gestión de Inventario',
      'Perfiles de Usuario',
      'Carrito de Compras',
      'Chatbot Personalizado para la Empresa'
    ],
    highlight: false,
    btnText: 'Elegir E-commerce'
  },
  {
    name: 'Software a Medida',
    price: 'A Medida',
    desc: 'SaaS, Apps Móviles, o automatizaciones complejas.',
    features: [
      'Chatbot Personalizado para la Empresa',
      'Desarrollo iOS & Android (React Native)',
      'Plataformas SaaS Escalables',
      'Integraciones API & IA',
      'Dashboard Especializados'
    ],
    highlight: false,
    btnText: 'Cotizar Proyecto'
  }
];

const Pricing = () => {
  const { user, buildWhatsAppUrl } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);

  const handlePlanClick = (e, planName) => {
    if (!user) {
      e.preventDefault();
      setAuthOpen(true);
    }
  };

  return (
    <section id="pricing" className="section bg-alt">
      <h2 className="section-title">Nuestros Planes</h2>
      <p className="section-subtitle">
        Diseñamos soluciones web y software ajustadas al tamaño y necesidad de tu empresa.
        Inversiones claras que aportan retorno de inversión.
      </p>

      <div className="pricing-grid">
        {pricingPlans.map((plan, index) => (
          <div key={index} className={`glass-card pricing-card ${plan.highlight ? 'highlight-card' : ''}`}>
            {plan.highlight && <div className="popular-badge">Más Popular</div>}

            <h3 className="plan-name">{plan.name}</h3>

            <div className="plan-price-box">
              {plan.oldPrice && <div className="plan-old-price">{plan.oldPrice}</div>}
              <div className="plan-price-main">
                <span className="plan-price">{plan.price}</span>
                {plan.price !== 'A Medida' && <span className="plan-period">/proyecto</span>}
              </div>
              {plan.priceNote && <div className="plan-price-note">{plan.priceNote}</div>}
            </div>

            <p className="plan-desc">{plan.desc}</p>

            <hr className="plan-divider" />

            <ul className="plan-features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href={user ? buildWhatsAppUrl(plan.name) : '#'}
              target={user ? '_blank' : undefined}
              rel={user ? 'noreferrer' : undefined}
              className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'} plan-btn`}
              onClick={(e) => handlePlanClick(e, plan.name)}
            >
              {plan.btnText}
            </a>
          </div>
        ))}
      </div>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </section>
  );
};

export default Pricing;
