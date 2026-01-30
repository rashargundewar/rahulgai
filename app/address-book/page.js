import AddressForm from '@/components/AddressForm';

export default function AddressBookPage() {
    return (
        <main style={{ minHeight: '100vh', padding: '2rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <a href="/" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
                    ← Back to Lab
                </a>

                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>Smart Address Book 📖</h1>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        A secure, cloud-connected address book. Add your details to stay in touch, or browse the directory to find friends.
                    </p>
                    <div style={{ marginTop: '1.5rem' }}>
                        <a href="/directory" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '600' }}>
                            View Directory →
                        </a>
                    </div>
                </div>

                <AddressForm />
            </div>
        </main>
    );
}
