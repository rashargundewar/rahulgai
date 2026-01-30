export default function AttractionCard({ attraction }) {
    return (
        <div className="glass-panel" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-primary)' }}>
                    {attraction.name}
                </h3>
                <span style={{
                    fontSize: '0.75rem',
                    padding: '0.25rem 0.5rem',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '99px',
                    whiteSpace: 'nowrap'
                }}>
                    {attraction.category.split('.').pop()}
                </span>
            </div>

            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', flexGrow: 1 }}>
                {attraction.address}
            </p>

            <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${attraction.name} ${attraction.address}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                    fontSize: '0.875rem',
                    color: 'var(--color-primary)',
                    textDecoration: 'none',
                    marginTop: '0.5rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                }}
            >
                View on Map →
            </a>
        </div>
    );
}
