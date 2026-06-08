import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function Pomodoro() {
  const [focusMins, setFocusMins] = useState(25);
  const [breakMins, setBreakMins] = useState(5);
  const [remaining, setRemaining] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isFocus, setIsFocus] = useState(true);
  const [startedAt, setStartedAt] = useState(null);

  const timerRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isActive, isFocus]);

  const handleComplete = async () => {
    setIsActive(false);
    if (isFocus && startedAt) {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      if (elapsed >= 60) {
        try {
          await fetch("http://localhost:5000/api/focus/complete", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + localStorage.getItem("token")
            },
            body: JSON.stringify({ durationMinutes: Math.floor(elapsed / 60) })
          });
        } catch (err) {}
      }
    }
    
    setIsFocus(!isFocus);
    setRemaining((!isFocus ? focusMins : breakMins) * 60);
    setStartedAt(null);
  };

  const toggleTimer = () => {
    if (!isActive && isFocus && !startedAt) {
      setStartedAt(Date.now());
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsFocus(true);
    setRemaining(focusMins * 60);
    setStartedAt(null);
  };

  useEffect(() => {
    if (!isActive) {
      setRemaining((isFocus ? focusMins : breakMins) * 60);
    }
  }, [focusMins, breakMins, isFocus]);

  const total = (isFocus ? focusMins : breakMins) * 60;
  const progress = ((total - remaining) / total) * 100;
  
  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  const timeString = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 80px)' }}
    >
      <div className="glass-panel" style={{ padding: '50px', textAlign: 'center', width: '450px' }}>
        <h2 style={{ textTransform: 'uppercase', letterSpacing: '2px', color: isFocus ? 'var(--neon-pink)' : 'var(--neon-cyan)', marginBottom: '30px' }}>
          {isFocus ? '🔥 Focus Session' : '☕ Break Time'}
        </h2>

        <div style={{ position: 'relative', width: '280px', height: '280px', margin: '0 auto 40px' }}>
          <svg width="280" height="280" style={{ transform: 'rotate(-90deg)' }}>
            <circle 
              cx="140" cy="140" r={radius} 
              stroke="var(--border-glass)" 
              strokeWidth="8" fill="transparent" 
            />
            <motion.circle 
              cx="140" cy="140" r={radius} 
              stroke={isFocus ? "var(--neon-pink)" : "var(--neon-cyan)"} 
              strokeWidth="8" fill="transparent" 
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "linear" }}
            />
          </svg>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '56px', fontWeight: 300 }}>
            {timeString}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <input 
            type="number" 
            value={focusMins} 
            onChange={(e) => setFocusMins(parseInt(e.target.value) || 1)}
            style={{ width: '100px', textAlign: 'center' }}
            disabled={isActive}
            title="Focus Minutes"
          />
          <input 
            type="number" 
            value={breakMins} 
            onChange={(e) => setBreakMins(parseInt(e.target.value) || 1)}
            style={{ width: '100px', textAlign: 'center' }}
            disabled={isActive}
            title="Break Minutes"
          />
        </div>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={toggleTimer} style={{ width: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
            {isActive ? <><Pause size={18}/> Pause</> : <><Play size={18}/> Start</>}
          </button>
          <button className="btn-outline" onClick={resetTimer} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
            <RotateCcw size={18}/> Reset
          </button>
        </div>
      </div>
    </motion.div>
  );
}
