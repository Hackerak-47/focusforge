import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, CheckSquare, Clock, Edit3, Flame, Target } from 'lucide-react';

const mockChartData = [
  { name: 'Mon', focus: 0 },
  { name: 'Tue', focus: 0 },
  { name: 'Wed', focus: 0 },
  { name: 'Thu', focus: 0 },
  { name: 'Fri', focus: 0 },
  { name: 'Sat', focus: 0 },
  { name: 'Sun', focus: 0 },
];

export default function Dashboard() {
  const [stats, setStats] = useState({ streak: 0, totalFocusMinutes: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/user/me", {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") }
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error("Failed to load stats", err);
      }
    };
    fetchStats();
  }, []);


  const chartData = [...mockChartData];
  chartData[6] = { name: 'Today', focus: stats.totalFocusMinutes || 0 };

  const cards = [
    { title: 'Study Planner', icon: <Calendar size={32} color="var(--neon-cyan)" />, link: '/planner' },
    { title: 'To-Do List', icon: <CheckSquare size={32} color="var(--neon-purple)" />, link: '/todo' },
    { title: 'Pomodoro', icon: <Clock size={32} color="var(--neon-pink)" />, link: '/pomodoro' },
    { title: 'Daily Blog', icon: <Edit3 size={32} color="#fca311" />, link: '/blog' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      style={{ maxWidth: '1200px', width: '100%', margin: '40px auto', padding: '0 20px' }}
    >
      <div style={{ display: 'flex', gap: '24px', marginBottom: '40px' }}>
        <div className="glass-panel" style={{ flex: 1, padding: '20px 40px', display: 'flex', alignItems: 'center', gap: '20px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <div style={{ background: 'rgba(255, 0, 127, 0.05)', padding: '12px', borderRadius: '8px' }}>
            <Flame size={32} color="var(--neon-pink)" />
          </div>
          <div>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Current Streak</h3>
            <p style={{ fontSize: '32px', fontWeight: 700, color: 'var(--text-main)' }}>{stats.streak} <span style={{ fontSize: '16px', color: 'var(--text-muted)' }}>days</span></p>
          </div>
        </div>

        <div className="glass-panel" style={{ flex: 1, padding: '20px 40px', display: 'flex', alignItems: 'center', gap: '20px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <div style={{ background: 'rgba(0, 240, 255, 0.05)', padding: '12px', borderRadius: '8px' }}>
            <Target size={32} color="var(--neon-cyan)" />
          </div>
          <div>
            <h3 style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Focus</h3>
            <p style={{ fontSize: '32px', fontWeight: 700, color: 'var(--text-main)' }}>{stats.totalFocusMinutes} <span style={{ fontSize: '16px', color: 'var(--text-muted)' }}>mins</span></p>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '30px', marginBottom: '40px', height: '350px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '20px' }}>Focus Activity (This Week)</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>Time spent in minutes</p>
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--neon-cyan)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="var(--neon-cyan)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              formatter={(value) => [`${value} mins`, 'Focus Time']}
              contentStyle={{ background: 'rgba(5, 5, 5, 0.8)', border: '1px solid var(--border-glass)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--neon-cyan)' }}
            />
            <Area type="monotone" dataKey="focus" stroke="var(--neon-cyan)" strokeWidth={3} fillOpacity={1} fill="url(#colorFocus)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        {cards.map((card, idx) => (
          <div 
            key={idx} 
            className="glass-card" 
            onClick={() => navigate(card.link)}
            style={{ padding: '30px 20px', textAlign: 'center', cursor: 'pointer' }}
          >
            <div style={{ marginBottom: '15px' }}>{card.icon}</div>
            <h4 style={{ fontSize: '18px' }}>{card.title}</h4>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
