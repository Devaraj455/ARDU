import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
  autoNumber?: string;
  bio?: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  signup: (name: string, email: string, password: string, autoNumber: string, phone: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dummy user data
const dummyUsers = {
  'admin@autocommunity.com': {
    id: '1',
    name: 'Admin',
    email: 'admin@autocommunity.com',
    password: 'Admin@123',
    role: 'admin' as const,
    avatar: '/placeholder.svg'
  },
  'ramesh@autodriver.com': {
    id: '2',
    name: 'Ramesh Kumar',
    email: 'ramesh@autodriver.com',
    password: 'Ramesh@123',
    role: 'member' as const,
    autoNumber: 'KA-05-1234',
    bio: 'Auto driver, Bengaluru. Fighting for fair rides.',
    avatar: '/placeholder.svg'
  },
  'suresh@autodriver.com': {
    id: '3',
    name: 'Suresh Gowda',
    email: 'suresh@autodriver.com',
    password: 'Suresh@123',
    role: 'member' as const,
    autoNumber: 'KA-03-9876',
    bio: '15 years driving, part of drivers union.',
    avatar: '/placeholder.svg'
  },
  'lakshmi@autodriver.com': {
    id: '4',
    name: 'Lakshmi Devi',
    email: 'lakshmi@autodriver.com',
    password: 'Lakshmi@123',
    role: 'member' as const,
    autoNumber: 'KA-01-4455',
    bio: 'First woman auto driver in my area. Supporting the community.',
    avatar: '/placeholder.svg'
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string): boolean => {
    const userData = dummyUsers[email as keyof typeof dummyUsers];
    if (userData && userData.password === password) {
      const { password: _, ...userWithoutPassword } = userData;
      setUser(userWithoutPassword);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const signup = (name: string, email: string, password: string, autoNumber: string, phone: string): boolean => {
    // In a real app, this would make an API call
    // For now, just simulate success
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role: 'member',
      autoNumber,
      bio: 'New member of the auto drivers community',
      avatar: '/placeholder.svg'
    };
    setUser(newUser);
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup }}>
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