import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, FileText } from 'lucide-react';

export default function Blog() {
  const [content, setContent] = useState('');
  const [posts, setPosts] = useState([]);

  const handlePost = () => {
    if (!content.trim()) return;
    const newPost = {
      id: Date.now(),
      content,
      time: new Date().toLocaleString()
    };
    setPosts([newPost, ...posts]);
    setContent('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      style={{ maxWidth: '700px', margin: '40px auto', padding: '0 20px' }}
    >
      <div className="glass-panel" style={{ padding: '40px' }}>
        <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '10px', fontSize: '28px' }}>Daily Reflection</h2>
        <p style={{ textAlign: 'center', color: 'var(--neon-pink)', fontSize: '13px', marginBottom: '30px', background: 'rgba(255, 0, 127, 0.05)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255, 0, 127, 0.1)' }}>
          Note: Daily blogs are ephemeral. They are not saved to the server and will clear upon refresh.
        </p>

        <div style={{ position: 'relative', marginBottom: '20px' }}>
          <textarea 
            rows="5" 
            placeholder="Say it all, unfiltered. Let your thoughts flow..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ fontSize: '16px', lineHeight: '1.5' }}
          />
          <button 
            className="btn-primary" 
            onClick={handlePost}
            style={{ position: 'absolute', bottom: '15px', right: '15px', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}
          >
            <Send size={16} /> Post
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '40px' }}>
          <AnimatePresence>
            {posts.map(post => (
              <motion.div 
                key={post.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card"
                style={{ padding: '24px' }}
              >
                <div style={{ display: 'flex', gap: '15px' }}>
                  <FileText size={24} color="#fca311" style={{ flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '16px', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{post.content}</p>
                    <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '12px' }}>{post.time}</small>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {posts.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '20px' }}>Your mind is a blank canvas today.</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
