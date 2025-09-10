import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  role: 'visitor' | 'participant' | 'organizer' | 'admin';
  fullName: string;
  department?: string;
  enrollmentNo?: string;
  mobile?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (roles: string[]) => boolean;
}

interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  role: string;
  department?: string;
  enrollmentNo?: string;
  mobile?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@college.edu',
    role: 'admin',
    fullName: 'System Administrator',
    department: 'IT Administration'
  },
  {
    id: '2',
    email: 'organizer@college.edu',
    role: 'organizer',
    fullName: 'Dr. Sarah Johnson',
    department: 'Computer Science'
  },
  {
    id: '3',
    email: 'student@college.edu',
    role: 'participant',
    fullName: 'John Smith',
    department: 'Computer Science',
    enrollmentNo: 'CS2023001'
  }
];

const mockPasswords: Record<string, string> = {
  'admin@college.edu': 'admin123',
  'organizer@college.edu': 'organizer123',
  'student@college.edu': 'student123'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser && mockPasswords[email] === password) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      return false; // User already exists
    }

    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email,
      role: userData.role as User['role'],
      fullName: userData.fullName,
      department: userData.department,
      enrollmentNo: userData.enrollmentNo,
      mobile: userData.mobile
    };

    mockUsers.push(newUser);
    mockPasswords[userData.email] = userData.password;
    
    setUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const hasRole = (roles: string[]): boolean => {
    return user ? roles.includes(user.role) : false;
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user,
      hasRole
    }}>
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