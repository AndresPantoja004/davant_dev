import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'davant_user';

const AVATAR_COLORS = [
  '#7c3aed', '#3b82f6', '#ec4899', '#10b981', '#f59e0b',
  '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#14b8a6',
];

function getRandomColor() {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const register = (data) => {
    const newUser = {
      ...data,
      avatarColor: getRandomColor(),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
  };

  const updateUser = (data) => {
    const updated = { ...user, ...data };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setUser(updated);
  };

  const changeAvatarColor = () => {
    let newColor = getRandomColor();
    while (newColor === user?.avatarColor) {
      newColor = getRandomColor();
    }
    updateUser({ avatarColor: newColor });
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const getDisplayName = () => {
    if (!user) return '';
    return user.type === 'company' ? user.companyName : user.fullName;
  };

  const getInitial = () => {
    const name = getDisplayName();
    return name ? name.charAt(0).toUpperCase() : '?';
  };

  const buildWhatsAppUrl = (planName) => {
    if (!user) return null;
    const phone = import.meta.env.VITE_COMPANY_PHONE;
    const label = user.type === 'company' ? 'Empresa' : 'Persona';
    const idLabel = user.type === 'company' ? 'RUC' : 'Cédula';
    const name = getDisplayName();

    let msg = `Hola Davant, quiero cotizar un proyecto.%0A%0A`;
    msg += `*Tipo:* ${label}%0A`;
    msg += `*Nombre:* ${name}%0A`;
    msg += `*${idLabel}:* ${user.identification}%0A`;
    msg += `*Correo:* ${user.email}%0A`;
    msg += `*Teléfono:* ${user.phone}%0A`;
    if (planName) msg += `*Plan:* ${planName}%0A`;

    return `https://wa.me/${phone}?text=${msg}`;
  };

  return (
    <AuthContext.Provider value={{
      user,
      register,
      updateUser,
      changeAvatarColor,
      logout,
      getDisplayName,
      getInitial,
      buildWhatsAppUrl,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
