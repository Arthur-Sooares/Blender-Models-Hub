import React, { createContext, useContext, useState, useEffect } from 'react';

// Define the User structure (simulating a Database Table)
export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // In a real app, this would be hashed!
  role: 'admin' | 'user';
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  usersDB: User[]; // Exposing the "Database" for the Admin view
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  deleteUser: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [usersDB, setUsersDB] = useState<User[]>([]);

  // Load Database and Session on startup
  useEffect(() => {
    // 1. Load "Database"
    const storedUsers = localStorage.getItem('blender-hub-users-db');
    if (storedUsers) {
      setUsersDB(JSON.parse(storedUsers));
    } else {
      // Create a default admin if DB is empty
      const defaultAdmin: User = {
        id: '1',
        name: 'Administrador',
        email: 'admin@ifnmg.edu.br',
        password: 'admin', // Simple password for demo
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      setUsersDB([defaultAdmin]);
      localStorage.setItem('blender-hub-users-db', JSON.stringify([defaultAdmin]));
    }

    // 2. Load Active Session
    const storedSession = localStorage.getItem('blender-hub-session');
    if (storedSession) {
      setUser(JSON.parse(storedSession));
    }
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const foundUser = usersDB.find(u => u.email === email && u.password === pass);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('blender-hub-session', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, pass: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 500));

    if (usersDB.some(u => u.email === email)) {
      alert("Este email já está registrado!");
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      password: pass,
      role: 'user', // Default role
      createdAt: new Date().toISOString()
    };

    const updatedDB = [...usersDB, newUser];
    setUsersDB(updatedDB);
    localStorage.setItem('blender-hub-users-db', JSON.stringify(updatedDB));
    
    // Auto login after register
    setUser(newUser);
    localStorage.setItem('blender-hub-session', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('blender-hub-session');
  };

  const deleteUser = (id: string) => {
    const updatedDB = usersDB.filter(u => u.id !== id);
    setUsersDB(updatedDB);
    localStorage.setItem('blender-hub-users-db', JSON.stringify(updatedDB));
  }

  return (
    <AuthContext.Provider value={{ user, usersDB, login, register, logout, deleteUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
