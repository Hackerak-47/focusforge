import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Circle, Plus, Trash2 } from 'lucide-react';

export default function Todo() {
  const [tasks, setTasks] = useState([]);
  const [content, setContent] = useState('');
  const token = localStorage.getItem("token");

  const loadTasks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/tasks", {
        headers: { Authorization: "Bearer " + token }
      });
      if (res.ok) {
        setTasks(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      const res = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({ content })
      });
      if (res.ok) {
        setContent('');
        loadTasks();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token }
      });
      loadTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px' }}
    >
      <div className="glass-panel" style={{ padding: '40px' }}>
        <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '30px', fontSize: '28px' }}>Action Items</h2>
        
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
          <input 
            placeholder="Add a new task..." 
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '14px 24px' }}>
            <Plus size={20} />
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.div 
                key={task._id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="glass-card"
                style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflow: 'hidden' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <Circle size={20} color="var(--neon-purple)" />
                  <span style={{ fontSize: '16px' }}>{task.content}</span>
                </div>
                <button className="btn-danger" onClick={() => handleDelete(task._id)} style={{ padding: '8px' }}>
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {tasks.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '20px' }}>All caught up!</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
