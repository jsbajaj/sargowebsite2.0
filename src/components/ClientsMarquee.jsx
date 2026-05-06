const clients = ['Tenneco','Anand','Talbros','Gabriel','Hutchinson','Marelli','Prospira','Imperial','GB Rubber Products','Sabohema','ATOP','Kobex','Citizen','Bony','Mansons','Global'];

export default function ClientsMarquee() {
  const doubled = [...clients, ...clients];
  return (
    <div style={{
      background: '#fff',
      borderTop: '1px solid #eeece9',
      borderBottom: '1px solid #eeece9',
      padding: '24px 0',
      overflow: 'hidden',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <span style={{ fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase', color: '#8a877f', fontWeight: 500 }}>
          Trusted By Global Industry Leaders
        </span>
      </div>
      <div style={{ overflow: 'hidden', position: 'relative' }}>
        <div style={{
          display: 'flex',
          width: 'max-content',
          animation: 'marqueeScroll 40s linear infinite',
        }}>
          {doubled.map((client, i) => (
            <div key={i} style={{
              padding: '10px 42px',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: '#8a877f',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              borderRight: '1px solid #eeece9',
              transition: 'color 0.3s',
              cursor: 'default',
            }}
              onMouseEnter={e => e.target.style.color = '#B8963E'}
              onMouseLeave={e => e.target.style.color = '#8a877f'}
            >
              {client}
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes marqueeScroll { from{transform:translateX(0)} to{transform:translateX(-50%)} }`}</style>
    </div>
  );
}
