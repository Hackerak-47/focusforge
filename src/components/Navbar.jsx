import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Activity } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!token) return null;

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 40px',
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 100,
      background: 'rgba(5, 5, 5, 0.6)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-glass)'
    }}>
      <Link to="/dashboard" style={{ textDecoration: 'none' }}>
        <h1 className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          FocusForge
        </h1>
      </Link>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/dashboard" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link>
        <button className="btn-outline" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
}
