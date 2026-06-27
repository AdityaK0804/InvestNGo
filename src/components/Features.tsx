import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, badge }) => {
  return (
    <div className="feature-card glass">
      {badge && <span className="feature-badge">{badge}</span>}
      <div className="feature-icon-wrapper">
        {icon}
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </div>
  );
};

export const Features: React.FC = () => {
  return (
    <section id="features" className="features-container">
      <div className="section-header">
        <h2 className="section-title">Designed for Modern Wealth</h2>
        <p className="section-subtitle">
          Everything you need to grow, trade, and leverage your portfolio in one seamless, high-performance interface.
        </p>
      </div>

      <div className="features-grid">
        <FeatureCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <polyline points="6 10 12 4 18 10"></polyline>
            </svg>
          }
          title="Yield Investing"
          description="Allocate cash automatically to diversified funds or bonds. Set compound targets and watch your assets work for you 24/7."
          badge="High-yield"
        />

        <FeatureCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
              <line x1="2" y1="10" x2="22" y2="10"></line>
            </svg>
          }
          title="Instant Credit Lines"
          description="Borrow cash against your investment collateral instantly. No credit checks, low rates, and dynamic repayment slider interfaces."
          badge="No Checks"
        />

        <FeatureCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3v18h18"></path>
              <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
            </svg>
          }
          title="Zero-Commission Trading"
          description="Swap top tech stocks and crypto tokens at fair market values instantly. Execute trades and view ticker price changes in real time."
        />

        <FeatureCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
              <path d="M12 6v6l4 2"></path>
            </svg>
          }
          title="Asset Analytics"
          description="Track your performance with custom responsive graph plots, ledger activity logs, and real-time cash balance updates."
          badge="Live Tracker"
        />
      </div>

      <style>{`
        .features-container {
          padding: 100px 20px;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
        }

        .section-header {
          text-align: center;
          margin-bottom: 70px;
        }

        .section-title {
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -1px;
          margin-bottom: 16px;
          background: linear-gradient(135deg, #ffffff 50%, var(--text-secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .section-subtitle {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .feature-card {
          padding: 40px 30px;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          transition: var(--transition-spring);
        }

        .feature-card:hover {
          transform: translateY(-5px);
          border-color: var(--border-color-hover);
          box-shadow: 0 10px 30px rgba(255, 214, 10, 0.04);
        }

        .feature-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          background: rgba(255, 214, 10, 0.1);
          border: 1px solid rgba(255, 214, 10, 0.2);
          color: var(--accent-yellow);
          padding: 3px 8px;
          border-radius: 9999px;
        }

        .feature-icon-wrapper {
          background: rgba(255, 214, 10, 0.08);
          border: 1px solid rgba(255, 214, 10, 0.15);
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          box-shadow: 0 4px 12px rgba(255, 214, 10, 0.05);
        }

        .feature-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 12px;
          color: var(--text-primary);
        }

        .feature-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          font-weight: 400;
        }

        @media (max-width: 768px) {
          .features-container {
            padding: 60px 20px;
          }
          .section-header {
            margin-bottom: 40px;
          }
          .section-title {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </section>
  );
};
