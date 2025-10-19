// src/App.tsx
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import GraceDetail from './pages/GraceDetail';
import GraphPage from './pages/GraphPage';
import Login from './pages/Login';
import AuthGuard from './components/AuthGuard';
import { authApi } from './api/auth';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Check if there's a stored token and validate it
    const validateSession = async () => {
      if (authApi.isAuthenticated()) {
        try {
          await authApi.validateToken();
        } catch (error) {
          console.error('Invalid session:', error);
          // Clear invalid session data
          localStorage.removeItem('authToken');
          localStorage.removeItem('username');
          localStorage.removeItem('playerId');
        }
      }
      setIsLoading(false);
    };
    
    validateSession();
  }, []);
  
  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <BrowserRouter>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <Header />
        <main>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            
            {/* Protected routes */}
            <Route element={<AuthGuard />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/grace/:id" element={<GraceDetail />} />
              <Route path="/graph" element={<GraphPage />} />
            </Route>
            
            {/* Redirect any unknown routes to home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;