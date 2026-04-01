import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './ProfileMenu.css';

const ProfileMenu = () => {
  const { user, getInitial, getDisplayName, updateUser, changeAvatarColor, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
        setEditing(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  if (!user) return null;

  const startEditing = () => {
    setForm({
      fullName: user.fullName || '',
      companyName: user.companyName || '',
      email: user.email || '',
      phone: user.phone || '',
    });
    setEditing(true);
  };

  const saveEdit = () => {
    updateUser(form);
    setEditing(false);
  };

  return (
    <div className="profile-menu" ref={menuRef}>
      <button
        className="profile-avatar"
        style={{ background: user.avatarColor }}
        onClick={() => { setOpen(!open); setEditing(false); }}
      >
        {getInitial()}
      </button>

      {open && (
        <div className="profile-dropdown glass-card">
          {!editing ? (
            <>
              <div className="profile-dropdown-header">
                <div
                  className="profile-avatar-lg"
                  style={{ background: user.avatarColor }}
                  onClick={changeAvatarColor}
                  title="Cambiar color"
                >
                  {getInitial()}
                </div>
                <div>
                  <p className="profile-name">{getDisplayName()}</p>
                  <p className="profile-email">{user.email}</p>
                </div>
              </div>

              <div className="profile-info-rows">
                <div className="profile-info-row">
                  <span className="profile-info-label">{user.type === 'company' ? 'RUC' : 'Cédula'}</span>
                  <span className="profile-info-value">{user.identification}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label">Teléfono</span>
                  <span className="profile-info-value">{user.phone}</span>
                </div>
                <div className="profile-info-row">
                  <span className="profile-info-label">Tipo</span>
                  <span className="profile-info-value">{user.type === 'company' ? 'Empresa' : 'Persona'}</span>
                </div>
              </div>

              <div className="profile-actions">
                <button className="profile-action-btn" onClick={changeAvatarColor}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
                  Cambiar color
                </button>
                <button className="profile-action-btn" onClick={startEditing}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  Editar perfil
                </button>
                <button className="profile-action-btn profile-action-btn--danger" onClick={logout}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                  Cerrar sesión
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="profile-edit-title">Editar Perfil</p>
              <div className="profile-edit-form">
                {user.type === 'person' ? (
                  <div className="auth-field">
                    <label>Nombre</label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    />
                  </div>
                ) : (
                  <div className="auth-field">
                    <label>Empresa</label>
                    <input
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    />
                  </div>
                )}
                <div className="auth-field">
                  <label>Correo</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="auth-field">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="profile-edit-actions">
                  <button className="btn btn-outline profile-edit-btn" onClick={() => setEditing(false)}>
                    Cancelar
                  </button>
                  <button className="btn btn-primary profile-edit-btn" onClick={saveEdit}>
                    Guardar
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
