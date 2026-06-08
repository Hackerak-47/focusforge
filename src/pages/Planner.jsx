import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Plus, Trash2, Edit2, Calendar, CheckCircle } from 'lucide-react';

export default function Planner() {
  const [plans, setPlans] = useState([]);
  const [subject, setSubject] = useState('');
  const [hours, setHours] = useState('');
  const [date, setDate] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    let userId = null;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      userId = payload.userId || payload.id;
    } catch (e) {}

    const storageKey = `studyPlans_${userId}`;
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    setPlans(saved);
  }, []);

  const savePlans = (newPlans) => {
    setPlans(newPlans);
    const token = localStorage.getItem("token");
    if (!token) return;
    let userId = null;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      userId = payload.userId || payload.id;
    } catch (e) {}
    localStorage.setItem(`studyPlans_${userId}`, JSON.stringify(newPlans));
  };

  const handleAdd = () => {
    if (!subject || !hours || !date) return;
    const newPlans = [...plans];
    if (editIndex !== null) {
      newPlans[editIndex] = { ...newPlans[editIndex], subject, hours, date };
      setEditIndex(null);
    } else {
      newPlans.push({ subject, hours, date, status: 'pending' });
    }
    savePlans(newPlans);
    setSubject('');
    setHours('');
    setDate('');
  };

  const handleDelete = (index) => {
    const newPlans = plans.filter((_, i) => i !== index);
    savePlans(newPlans);
  };

  const handleEdit = (index) => {
    setSubject(plans[index].subject);
    setHours(plans[index].hours);
    setDate(plans[index].date || '');
    setEditIndex(index);
  };

  const toggleStatus = (index) => {
    const newPlans = [...plans];
    newPlans[index].status = newPlans[index].status === 'completed' ? 'pending' : 'completed';
    savePlans(newPlans);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px' }}
    >
      <div className="glass-panel" style={{ padding: '40px' }}>
        <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '30px', fontSize: '28px' }}>Study Planner</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
          <div style={{ position: 'relative' }}>
            <BookOpen size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '15px', top: '15px' }} />
            <input 
              placeholder="Subject" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              style={{ paddingLeft: '45px' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Calendar size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '15px', top: '15px' }} />
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={{ paddingLeft: '45px', color: date ? 'var(--text-main)' : 'var(--text-muted)' }}
              />
            </div>
            <div style={{ flex: 1, position: 'relative' }}>
              <Clock size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '15px', top: '15px' }} />
              <input 
                type="number" 
                placeholder="Hours" 
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                style={{ paddingLeft: '45px' }}
              />
            </div>
            <button className="btn-primary" onClick={handleAdd} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '14px 20px' }}>
              <Plus size={20} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card"
              style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <button 
                  onClick={() => toggleStatus(i)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  <CheckCircle size={24} color={plan.status === 'completed' ? 'var(--neon-cyan)' : 'var(--text-muted)'} />
                </button>
                <span style={{ fontSize: '18px', fontWeight: 500, textDecoration: plan.status === 'completed' ? 'line-through' : 'none', color: plan.status === 'completed' ? 'var(--text-muted)' : 'var(--text-main)' }}>
                  {plan.subject}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <span style={{ color: 'var(--neon-purple)', fontSize: '14px', fontWeight: 500 }}>{plan.date}</span>
                <span style={{ color: 'var(--text-muted)' }}>{plan.hours} hrs</span>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button className="btn-outline" onClick={() => handleEdit(i)} style={{ padding: '8px' }}><Edit2 size={16} /></button>
                  <button className="btn-danger" onClick={() => handleDelete(i)} style={{ padding: '8px' }}><Trash2 size={16} /></button>
                </div>
              </div>
            </motion.div>
          ))}
          {plans.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '20px' }}>No plans yet. Start scheduling your focus sessions!</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
