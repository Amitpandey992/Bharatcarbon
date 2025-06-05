/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
/* eslint-disable react/react-in-jsx-scope */
/* eslint-disable no-console */
import {jwtDecode} from 'jwt-decode';
import {createContext, ReactNode, useContext, useEffect, useState} from 'react';

import {AuthService} from '../services/auth.service';
import {LoginResponse} from '../shared/types';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  user: any;
  currentLoggedInData: any;
  setIsAuthenticated: (data: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({children}: {children: ReactNode}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [currentLoggedInData, setCurrentLoggedInData] =
    useState<LoginResponse | null>(null);

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    const storedLoggedInData = localStorage.getItem('currentLoggedInData');

    if (accessToken) {
      try {
        const decodeToken: any = jwtDecode(accessToken);
        console.log('decode token........', decodeToken);
        setUser(decodeToken);
        const isTokenValid = decodeToken.exp * 1000 > Date.now();
        setIsAuthenticated(isTokenValid);

        // Restore currentLoggedInData from localStorage
        if (storedLoggedInData && isTokenValid) {
          try {
            const parsedLoggedInData = JSON.parse(storedLoggedInData);
            setCurrentLoggedInData({
              institute: parsedLoggedInData,
              access_token: accessToken
            });
          } catch (parseError) {
            console.error('Error parsing stored logged in data:', parseError);
          }
        }
      } catch (error) {
        setIsAuthenticated(false);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('currentLoggedInData');
      }
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await AuthService.login(email, password);
      console.log('login response:', response);
      if (response.status === 'success') {
        localStorage.setItem(
          'currentLoggedInData',
          JSON.stringify(response.data.institute)
        );
        setCurrentLoggedInData(response.data);
        const decodeToken: any = jwtDecode(response.data.access_token);
        setUser(decodeToken);
        localStorage.setItem('accessToken', response.data.access_token);

        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error('login error:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('currentLoggedInData');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        user,
        currentLoggedInData,
        setIsAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
