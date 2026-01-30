import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', paddingBottom: '4rem' }}>
      <Hero />

      <section className="container" style={{ padding: '0 1rem' }}>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          marginBottom: '2rem',
          color: 'var(--color-text-secondary)',
          textAlign: 'center',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          fontSize: '0.875rem'
        }}>
          Explore AI Experiments
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <ProjectCard
            title="Smart Address Book"
            description="A secure, intelligent contact manager. Collect addresses, manage privacy controls, and search your network."
            link="/address-book"
            icon="📖"
          />
          <ProjectCard
            title="Tourist Sight AI"
            description="Planning a trip? Instantly discover the top-rated tourist attractions in any city using geospatial data."
            link="/attractions"
            icon="🌍"
          />
          <ProjectCard
            title="Sports Coordinator"
            description="Find your team. Real-time availability matching for sports players in your city."
            link="/sports"
            icon="🏅"
          />
          <ProjectCard
            title="NFL Win Predictor"
            description="Who will win? Predict match outcomes using real-time NFL stats and heuristic analysis."
            link="/nfl-predictor"
            icon="🏈"
          />
          <ProjectCard
            title="AI Fitness Planner"
            description="Your personal trainer. Generate custom workout schedules based on your body goals and fitness level."
            link="/fitness-planner"
            icon="🏋️‍♂️"
          />
          <ProjectCard
            title="Insurance ECRM"
            description="Agent View. Manage accounts, track sales opportunities, and handle service cases."
            link="/ecrm"
            icon="💼"
          />
          <ProjectCard
            title="Agreissive"
            description="Smart Farming. AI crop advisor and real-time field weather intelligence."
            link="/agreissive"
            icon="🚜"
          />
          <ProjectCard
            title="BillTech (Billing)"
            description="Enterprise Financials. Invoicing, payment plans, and delinquency tracking."
            link="/billing"
            icon="💳"
          />
        </div>
      </section>

      <footer style={{ marginTop: 'auto', paddingTop: '6rem', textAlign: 'center', color: '#555', fontSize: '0.8rem' }}>
        <p>&copy; {new Date().getFullYear()} Rahul's Innovation Lab. All rights reserved.</p>
      </footer>
    </main>
  );
}
