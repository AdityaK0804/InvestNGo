import React from 'react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { setCurrentPage } = useApp();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-container">
      {/* Decorative Blur Backgrounds */}
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>
      <div className="grid-overlay"></div>

      <div className="hero-content animate-fade-in">
        <div className="tagline-badge">
          <span>INVESTING & BORROWING REDEFINED</span>
        </div>

        {/* The single line bold white slogan with side padding */}
        <h1 className="slogan-text">
          Grow your assets, borrow instantly, and trade with absolute clarity.
        </h1>

        <p className="hero-description">
          A premium unified ecosystem for portfolio growth, credit lines, and zero-fee market trades. 
          Manage your balance and access capital with the speed of light.
        </p>

        <div className="hero-ctas">
          <button onClick={() => setCurrentPage('dashboard')} className="btn-yellow cta-btn">
            Open Dashboard
          </button>
          <button onClick={() => scrollToSection('calculator')} className="btn-outline cta-btn">
            Calculate Growth
          </button>
        </div>

        {/* Floating cards decoration */}
        <div className="hero-preview-cards">
          <div className="preview-card card-1 glass">
            <div className="card-header">
              <span className="dot dot-green"></span>
              <span className="ticker">TCH</span>
            </div>
            <div className="price-val">$150.00</div>
            <div className="change-pct positive">+1.85%</div>
          </div>

          <div className="preview-card card-2 glass">
            <div className="card-header">
              <span className="dot dot-yellow"></span>
              <span className="label-preview">Credit Limit</span>
            </div>
            <div className="price-val">$25,000</div>
            <div className="desc-preview">Collateralized Loan</div>
          </div>

          <div className="preview-card card-3 glass">
            <div className="card-header">
              <span className="dot dot-blue"></span>
              <span className="ticker">CRYP</span>
            </div>
            <div className="price-val">$420.00</div>
            <div className="change-pct negative">-0.42%</div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: 120px 20px 80px 20px;
          overflow: hidden;
          background: radial-gradient(circle at 50% 50%, #0c0e15 0%, var(--bg-main) 100%);
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
          background-size: 50px 50px;
          background-position: center;
          mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%);
          pointer-events: none;
        }

        .bg-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.15;
          pointer-events: none;
        }

        .bg-glow-1 {
          width: 400px;
          height: 400px;
          background: var(--accent-yellow);
          top: 15%;
          left: 10%;
        }

        .bg-glow-2 {
          width: 500px;
          height: 500px;
          background: #34C759;
          bottom: 10%;
          right: 10%;
        }

        .hero-content {
          max-width: 1200px;
          width: 100%;
          text-align: center;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .tagline-badge {
          background: rgba(255, 214, 10, 0.1);
          border: 1px solid rgba(255, 214, 10, 0.25);
          color: var(--accent-yellow);
          font-weight: 700;
          font-size: 0.75rem;
          letter-spacing: 2px;
          padding: 8px 16px;
          border-radius: 9999px;
          margin-bottom: 30px;
          text-shadow: 0 0 10px rgba(255, 214, 10, 0.2);
        }

        /* The Bold White Single Line Slogan requirement with side padding */
        .slogan-text {
          font-size: 2.85rem;
          font-weight: 800;
          color: #FFFFFF;
          line-height: 1.2;
          letter-spacing: -1.5px;
          white-space: nowrap;
          padding: 0 80px;
          margin-bottom: 24px;
          max-width: 100%;
          text-overflow: clip;
        }

        .hero-description {
          font-size: 1.15rem;
          color: var(--text-secondary);
          max-width: 680px;
          line-height: 1.6;
          margin-bottom: 40px;
          font-weight: 400;
        }

        .hero-ctas {
          display: flex;
          gap: 16px;
          margin-bottom: 60px;
        }

        .cta-btn {
          font-size: 1rem;
          padding: 12px 28px;
        }

        .hero-preview-cards {
          display: flex;
          gap: 30px;
          width: 100%;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 20px;
        }

        .preview-card {
          width: 200px;
          padding: 20px;
          text-align: left;
          background: rgba(20, 22, 28, 0.4);
          transform: translateY(0);
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color 0.3s;
        }

        .preview-card:hover {
          transform: translateY(-10px);
          border-color: rgba(255, 214, 10, 0.2);
        }

        .card-1 { animation: float 6s ease-in-out infinite; }
        .card-2 { animation: float 6s ease-in-out infinite 1.5s; }
        .card-3 { animation: float 6s ease-in-out infinite 3s; }

        .card-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .dot-green { background-color: var(--success); }
        .dot-yellow { background-color: var(--accent-yellow); }
        .dot-blue { background-color: #007AFF; }

        .ticker, .label-preview {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          letter-spacing: 0.5px;
        }

        .price-val {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .change-pct {
          font-size: 0.85rem;
          font-weight: 600;
        }

        .change-pct.positive { color: var(--success); }
        .change-pct.negative { color: var(--error); }

        .desc-preview {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        /* Responsive scaling to keep slogan on one line if possible, or adapt gracefully */
        @media (max-width: 1200px) {
          .slogan-text {
            font-size: 2.3rem;
            padding: 0 40px;
          }
        }

        @media (max-width: 900px) {
          .slogan-text {
            font-size: 1.8rem;
            padding: 0 20px;
            white-space: normal;
          }
          .hero-preview-cards {
            gap: 20px;
          }
        }

        @media (max-width: 600px) {
          .slogan-text {
            font-size: 1.45rem;
            padding: 0 10px;
          }
          .hero-ctas {
            flex-direction: column;
            width: 100%;
            padding: 0 20px;
          }
          .cta-btn {
            width: 100%;
          }
          .preview-card {
            width: 100%;
            max-width: 260px;
          }
        }
      `}</style>
    </section>
  );
};
