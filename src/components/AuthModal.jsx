import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose }) => {
  const { register } = useAuth();
  const [type, setType] = useState(null); // 'person' | 'company'
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    identification: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (type === 'person' && !form.fullName.trim()) errs.fullName = 'Nombre requerido';
    if (type === 'company' && !form.companyName.trim()) errs.companyName = 'Nombre de empresa requerido';
    if (!form.identification.trim()) errs.identification = type === 'company' ? 'RUC requerido' : 'Cédula requerida';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Correo válido requerido';
    if (!form.phone.trim()) errs.phone = 'Teléfono requerido';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    register({ ...form, type });
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setType(null);
    setForm({ fullName: '', companyName: '', identification: '', email: '', phone: '' });
    setErrors({});
  };

  const handleOverlayClick = () => {
    onClose();
    resetForm();
  };

  return (
    <div className="auth-overlay" onClick={handleOverlayClick}>
      <div className="auth-modal glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="auth-close" onClick={handleOverlayClick}>&times;</button>

        {!type ? (
          <>
            <div className="auth-header">
              <h3>Crear Cuenta</h3>
              <p>Selecciona el tipo de cuenta</p>
            </div>
            <div className="auth-type-options">
              <button className="auth-type-card" onClick={() => setType('person')}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <span>Persona</span>
              </button>
              <button className="auth-type-card" onClick={() => setType('company')}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                <span>Empresa</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="auth-header">
              <button className="auth-back" onClick={() => setType(null)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              </button>
              <div>
                <h3>{type === 'person' ? 'Registro Personal' : 'Registro Empresarial'}</h3>
                <p>Completa tus datos para continuar</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {type === 'person' ? (
                <div className="auth-field">
                  <label>Nombre completo</label>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                  />
                  {errors.fullName && <span className="auth-error">{errors.fullName}</span>}
                </div>
              ) : (
                <div className="auth-field">
                  <label>Nombre de la empresa</label>
                  <input
                    type="text"
                    placeholder="Nombre de tu empresa"
                    value={form.companyName}
                    onChange={(e) => handleChange('companyName', e.target.value)}
                  />
                  {errors.companyName && <span className="auth-error">{errors.companyName}</span>}
                </div>
              )}

              <div className="auth-field">
                <label>{type === 'company' ? 'RUC' : 'Cédula'}</label>
                <input
                  type="text"
                  placeholder={type === 'company' ? 'Número de RUC' : 'Número de cédula'}
                  value={form.identification}
                  onChange={(e) => handleChange('identification', e.target.value)}
                />
                {errors.identification && <span className="auth-error">{errors.identification}</span>}
              </div>

              <div className="auth-field">
                <label>Correo electrónico</label>
                <input
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
                {errors.email && <span className="auth-error">{errors.email}</span>}
              </div>

              <div className="auth-field">
                <label>Teléfono</label>
                <input
                  type="tel"
                  placeholder="+593 999 999 999"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
                {errors.phone && <span className="auth-error">{errors.phone}</span>}
              </div>

              <button type="submit" className="btn btn-primary auth-submit">
                Registrarse
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
