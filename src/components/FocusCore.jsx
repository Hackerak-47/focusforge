import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Clock, BarChart2 } from 'lucide-react';

export default function FocusCore() {
  return (
    <div style={{ position: 'relative', width: '560px', height: '220px', margin: '0 auto' }}>
      
      {/* Background Glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '400px', height: '200px', background: 'radial-gradient(ellipse, rgba(138, 43, 226, 0.2) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(30px)', zIndex: 0
      }} />

      {/* Card 1: To-Do List */}
      <motion.div
        style={{
          position: 'absolute', top: '40px', left: '0',
          width: '200px', height: '140px',
          background: 'rgba(15, 15, 20, 0.6)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 0, 127, 0.3)',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 0 20px rgba(255, 0, 127, 0.05)',
          zIndex: 1,
          display: 'flex', flexDirection: 'column', gap: '12px'
        }}
        animate={{ y: [0, -10, 0], rotate: [-2, 1, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--neon-pink)' }}>
          <CheckSquare size={18} />
          <span style={{ fontWeight: 600, fontSize: '13px' }}>Task Focus</span>
        </div>
        <div style={{ width: '80%', height: '6px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px' }} />
        <div style={{ width: '60%', height: '6px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px' }} />
        <div style={{ width: '90%', height: '6px', background: 'rgba(255, 0, 127, 0.4)', borderRadius: '4px' }} />
      </motion.div>

      {/* Card 2: Pomodoro Timer (Center) */}
      <motion.div
        style={{
          position: 'absolute', top: '10px', left: '160px',
          width: '200px', height: '200px',
          background: 'rgba(15, 15, 20, 0.7)',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(0, 240, 255, 0.3)',
          borderRadius: '24px',
          padding: '20px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.6), inset 0 0 30px rgba(0, 240, 255, 0.05)',
          zIndex: 3,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
        }}
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Clock size={24} color="var(--neon-cyan)" style={{ marginBottom: '15px' }} />
        <div style={{ position: 'relative', width: '80px', height: '80px' }}>
          <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="6" />
            <motion.circle 
              cx="50" cy="50" r="45" fill="none" stroke="var(--neon-cyan)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray="283"
              animate={{ strokeDashoffset: [283, 70, 283] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 600, color: 'white' }}>
            25:00
          </div>
        </div>
      </motion.div>

      {/* Card 3: Dashboard Stats */}
      <motion.div
        style={{
          position: 'absolute', top: '40px', left: '330px',
          width: '230px', height: '140px',
          background: 'rgba(15, 15, 20, 0.5)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(138, 43, 226, 0.3)',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
          zIndex: 2,
          display: 'flex', flexDirection: 'column', gap: '15px'
        }}
        animate={{ y: [0, 10, 0], rotate: [2, 0, 2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--neon-purple)' }}>
          <BarChart2 size={18} />
          <span style={{ fontWeight: 600, fontSize: '13px' }}>Deep Work</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '40px' }}>
          <motion.div style={{ width: '22px', background: 'rgba(138, 43, 226, 0.4)', borderRadius: '4px' }} animate={{ height: ['40%', '60%', '40%'] }} transition={{ duration: 4, repeat: Infinity }} />
          <motion.div style={{ width: '22px', background: 'rgba(138, 43, 226, 0.6)', borderRadius: '4px' }} animate={{ height: ['70%', '40%', '70%'] }} transition={{ duration: 5, repeat: Infinity }} />
          <motion.div style={{ width: '22px', background: 'rgba(138, 43, 226, 0.8)', borderRadius: '4px' }} animate={{ height: ['50%', '90%', '50%'] }} transition={{ duration: 3.5, repeat: Infinity }} />
          <motion.div style={{ width: '22px', background: 'var(--neon-purple)', borderRadius: '4px', height: '100%' }} />
        </div>
      </motion.div>

    </div>
  );
}
