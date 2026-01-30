'use client';

export default function ProjectCard({ title, description, link, icon }) {
    return (
        <a href={link} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="glass-panel" style={{
                padding: '2rem',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer'
            }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                }}
            >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{icon}</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                    {title}
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6', flexGrow: 1 }}>
                    {description}
                </p>
                <div style={{ marginTop: '1.5rem', fontSize: '0.9rem', fontWeight: '600', color: 'var(--color-secondary)' }}>
                    Launch Project →
                </div>
            </div>
        </a>
    );
}
