// src/components/AuthGuard.tsx
import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authApi } from '../api/auth';

interface AuthGuardProps {
  redirectTo?: string;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ redirectTo = '/login' }) => {
  const [isVerifying, setIsVerifying] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const verifyToken = async () => {
      try {
        if (authApi.isAuthenticated()) {
          await authApi.validateToken();
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Token validation failed:', error);
        // Clear invalid token
        localStorage.removeItem('authToken');
        localStorage.removeItem('username');
        localStorage.removeItem('playerId');
        setIsAuthenticated(false);
      } finally {
        setIsVerifying(false);
      }
    };

    verifyToken();
  }, []);

  if (isVerifying) {
    // You could show a loading spinner here
    return <div>Verifying authentication...</div>;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to={redirectTo} />;
};

export default AuthGuard;