import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, LogIn, UserPlus } from 'lucide-react';
import FocusCore from '../components/FocusCore';

export default function Login() {
  const [view, setView] = useState('landing');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Please enter both email and password.");
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        navigate('/dashboard');
      } else alert(data.message || "Login failed");
    } catch (err) { alert("Network error"); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return alert("All fields required");
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (res.ok) {
        alert("Registered successfully! Please login.");
        setView('login');
      } else alert(data.message || "Registration failed");
    } catch (err) { alert("Network error"); }
  };

  const isLanding = view === 'landing';

  return (
    <div style={{ 
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh', width: '100vw', margin: '0', padding: '0', position: 'relative', overflowX: 'hidden', overflowY: 'hidden'
    }}>
      <AnimatePresence mode="wait">
        
        {isLanding ? (
          <motion.div 
            key="landing-view"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100vh' }}
          >
            {/* 1. Animation (Slightly Larger) */}
            <div style={{ transform: 'scale(1.0)', transformOrigin: 'center', marginBottom: '10px', zIndex: 10 }}>
              <FocusCore />
            </div>

            {/* 2. Text (Slightly Larger) */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 10, marginBottom: '30px' }}>
              <h1 className="text-gradient" style={{ fontSize: '84px', lineHeight: '1.1', marginBottom: '10px', letterSpacing: '-2px' }}>
                FocusForge
              </h1>
              <p style={{ fontSize: '20px', color: 'var(--text-muted)', maxWidth: '550px', lineHeight: '1.4' }}>
                Enter your deep work zone. Plan, track, and execute your most important tasks with unparalleled focus.
              </p>
            </div>

            {/* 3. Small Buttons */}
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '15px', width: '380px', zIndex: 10 }}>
              <div 
                className="glass-card" onClick={() => setView('login')}
                style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', cursor: 'pointer', transition: 'all 0.3s', border: '1px solid rgba(0, 240, 255, 0.2)' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.6)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.2)'; }}
              >
                <LogIn size={22} color="var(--neon-cyan)" />
                <span style={{ fontSize: '15px', fontWeight: 600 }}>Login</span>
              </div>
              <div 
                className="glass-card" onClick={() => setView('register')}
                style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', cursor: 'pointer', transition: 'all 0.3s', border: '1px solid rgba(255, 0, 127, 0.2)' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(255, 0, 127, 0.6)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255, 0, 127, 0.2)'; }}
              >
                <UserPlus size={22} color="var(--neon-pink)" />
                <span style={{ fontSize: '15px', fontWeight: 600 }}>Sign Up</span>
              </div>
            </div>
          </motion.div>

        ) : (

          <motion.div 
            key="auth-view"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
            style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', width: '100%', height: '100vh' }}
          >
            {/* LEFT SIDE: Dialog Box for Detail */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
              <div className="glass-panel" style={{ width: '420px', padding: '40px', backdropFilter: 'blur(10px)', boxShadow: '0 15px 50px rgba(0,0,0,0.5)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                  <h2 style={{ fontSize: '24px' }}>{view === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
                  <button onClick={() => setView('landing')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }}>
                    <ArrowLeft size={14} /> Back
                  </button>
                </div>
                
                {view === 'login' ? (
                  <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '14px 18px', fontSize: '15px' }} />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: '14px 18px', fontSize: '15px' }} />
                    <button type="submit" className="btn-primary" style={{ marginTop: '10px', padding: '14px', fontSize: '16px', letterSpacing: '1px' }}>ENTER PORTAL</button>
                  </form>
                ) : (
                  <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: '14px 18px', fontSize: '15px' }} />
                    <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: '14px 18px', fontSize: '15px' }} />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: '14px 18px', fontSize: '15px' }} />
                    <button type="submit" className="btn-primary" style={{ marginTop: '10px', padding: '14px', fontSize: '16px', letterSpacing: '1px' }}>CREATE ACCOUNT</button>
                  </form>
                )}
              </div>
            </div>

            {/* RIGHT SIDE: Text and Animation */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', zIndex: 10 }}>
              <div style={{ transform: 'scale(0.85)', transformOrigin: 'center', marginBottom: '20px' }}>
                <FocusCore />
              </div>
              <h1 className="text-gradient" style={{ fontSize: '64px', lineHeight: '1.1', marginBottom: '15px', letterSpacing: '-2px' }}>
                FocusForge
              </h1>
              <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '450px', lineHeight: '1.5' }}>
                Enter your deep work zone. Plan, track, and execute your most important tasks with unparalleled focus.
              </p>
            </div>
          </motion.div>

        )}

      </AnimatePresence>
    </div>
  );
}
