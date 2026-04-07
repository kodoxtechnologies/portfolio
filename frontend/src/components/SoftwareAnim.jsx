import { motion } from 'framer-motion';

const SoftwareAnim = ({ top = '10%', right = '5%', opacity = 0.25 }) => {
  return (
    <motion.div
      style={{
        position: 'absolute',
        top,
        right,
        opacity,
        zIndex: 0,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Code Window Outline Map */}
      <div style={{
        width: '320px',
        padding: '20px',
        background: 'rgba(10, 10, 15, 0.6)',
        border: '1px solid var(--border-card)',
        borderRadius: '12px',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 0 40px rgba(0, 229, 255, 0.1)',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Top Window Bar */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
        </div>

        {/* Code Content */}
        <div style={{ fontFamily: 'monospace', fontSize: '13px', lineHeight: '1.6', color: 'var(--text-primary)' }}>
          <div style={{ color: 'var(--purple)' }}>import <span style={{ color: 'var(--text-primary)' }}>{'{'} future {'}'}</span> from <span style={{ color: 'var(--cyan)' }}>'kodox'</span>;</div>
          <br/>
          <div style={{ color: 'var(--blue)' }}>const <span style={{ color: 'var(--text-primary)' }}>system</span> = new <span style={{ color: 'var(--cyan)' }}>App</span>();</div>
          <div style={{ paddingLeft: '16px' }}>
            <span style={{ color: 'var(--text-muted)' }}>// Initializing sequence</span>
          </div>
          <div>system.<span style={{ color: 'var(--purple)' }}>initialize</span>();</div>
          <br />
          <motion.div 
            style={{ color: 'var(--teal)' }}
            animate={{ opacity: [1, 0.4, 1] }} 
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {'>'} console.log(<span style={{ color: 'var(--cyan)' }}>'Building Reality...'</span>)
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Rotating Ring */}
      <motion.svg 
        width="160" 
        height="160" 
        viewBox="0 0 100 100" 
        style={{ position: 'absolute', top: '-40px', right: '-40px', opacity: 0.5 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="50" cy="50" r="45" fill="none" stroke="var(--cyan)" strokeWidth="0.5" strokeDasharray="4 6" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="var(--blue-light)" strokeWidth="1" strokeDasharray="10 5" />
      </motion.svg>
    </motion.div>
  );
};

export default SoftwareAnim;
