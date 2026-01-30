export default function Hero() {
    return (
        <section className="container" style={{ padding: "4rem 0", textAlign: "center" }}>
            <h1 style={{
                fontSize: "3rem",
                fontWeight: "800",
                marginBottom: "1rem",
                background: "linear-gradient(135deg, #fff 0%, #a1a1aa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
            }}>
                Rahul's Innovation Lab
            </h1>
            <p style={{
                color: "var(--color-text-secondary)",
                fontSize: "1.2rem",
                maxWidth: "600px",
                margin: "0 auto"
            }}>
                Building the future of intelligent web applications. Explore my latest experiments in AI, data, and connectivity.
            </p>
        </section >
    );
}
