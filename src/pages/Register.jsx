import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FocusCore from '../components/FocusCore';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("All fields required");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();

      if (res.ok) {
        alert("Registered successfully!");
        navigate('/login');
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (err) {
      alert("Network error");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{ display: 'flex', minHeight: '100vh', width: '100vw', margin: '0', padding: '0', position: 'absolute', top: 0, left: 0 }}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '10%', zIndex: 10 }}>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <FocusCore />
          <h1 className="text-gradient" style={{ fontSize: '72px', lineHeight: '1.1', marginBottom: '20px', letterSpacing: '-2px' }}>
            FocusForge
          </h1>
          <p style={{ fontSize: '24px', color: 'var(--text-muted)', maxWidth: '500px', lineHeight: '1.4', marginBottom: '40px' }}>
            Enter your deep work zone. Plan, track, and execute your most important tasks with unparalleled focus.
          </p>
        </motion.div>
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="glass-panel" 
          style={{ width: '420px', padding: '50px 40px', backdropFilter: 'blur(8px)', boxShadow: '0 15px 50px rgba(0,0,0,0.5)' }}
        >
          <h2 style={{ fontSize: '28px', marginBottom: '30px' }}>Create Account</h2>
          
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input 
              type="text" 
              placeholder="Full Name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ padding: '16px 20px', fontSize: '16px' }}
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: '16px 20px', fontSize: '16px' }}
            />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ padding: '16px 20px', fontSize: '16px' }}
            />
            <button type="submit" className="btn-primary" style={{ marginTop: '10px', padding: '16px', fontSize: '16px', letterSpacing: '1px' }}>
              CREATE ACCOUNT
            </button>
          </form>

          <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid var(--border-glass)', textAlign: 'center' }}>
            <Link to="/login" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '15px', transition: 'color 0.3s' }}>
              Already have an account? <span style={{ color: 'var(--neon-cyan)', fontWeight: 500 }}>Login</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
