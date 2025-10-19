import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import favicon from '../assets/display-icon.png'; 
import { authApi } from '../api/auth';

const Header: React.FC = () => {
  const [username, setUsername] = useState<string | null>(null);
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if user is authenticated on component mount
    const currentUsername = authApi.getUsername();
    setUsername(currentUsername);
  }, []);
  
  const handleLogout = async () => {
    try {
      await authApi.logout();
      setUsername(null);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };
  
  return (
    <header style={{ padding: '1rem', backgroundColor: '#709e7a', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <img 
            src={favicon} 
            alt="Goose logo" 
            style={{ height: '6rem', marginRight: '0.75rem', marginTop: '0.25rem' }}
          />
          <div>
            <h1 style={{ margin: 0 }}>
              <Link to="/" style={{ textDecoration: 'none', color: '#09244b' }}>
                goose*
              </Link>
            </h1>
            <div style={{ marginTop: '0.25rem', color: '#333333' }}>
              <em>pointers to knowledge</em>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          {username ? (
            <div style={{ marginBottom: '0.5rem', color: '#09244b' }}>
              Welcome, <strong>{username}</strong>!{' '}
              <button 
                onClick={handleLogout}
                style={{ 
                  background: 'none',
                  border: 'none',
                  textDecoration: 'underline',
                  color: '#b4311d',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <div style={{ marginBottom: '0.5rem' }}>
              <Link to="/login" style={{ textDecoration: 'none', color: '#09244b' }}>
                Login / Register
              </Link>
            </div>
          )}
          <nav>
            <ul style={{ display: 'flex', listStyle: 'none', gap: '1rem', margin: 0 }}>
              <li>
                <Link to="/" style={{ textDecoration: 'none', color: '#ffa725' }}>
                  List View
                </Link>
              </li>
              <li>
                <Link to="/graph" style={{ textDecoration: 'none', color: '#b4311d' }}>
                  Graph View
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;