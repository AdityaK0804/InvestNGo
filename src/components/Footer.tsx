import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setCurrentPage } = useApp();

  const handleScrollTo = (id: string) => {
    setCurrentPage('landing');
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <footer className="footer-container">
      <div className="footer-grid">
        <div className="footer-brand-section">
          <div className="footer-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="var(--accent-yellow)" />
              <path d="M2 17L12 22L22 17" stroke="var(--accent-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="footer-brand-name">Invest<span className="yellow-text">&</span>Go</span>
          </div>
          <p className="brand-tagline">
            Empowering individual wealth through compound automation and low-collateral lending.
          </p>
        </div>

        <div className="footer-links-column">
          <h4>Platform</h4>
          <a href="#hero" onClick={() => handleScrollTo('hero')}>Home</a>
          <a href="#features" onClick={() => handleScrollTo('features')}>Features</a>
          <a href="#calculator" onClick={() => handleScrollTo('calculator')}>Simulator</a>
        </div>

        <div className="footer-links-column">
          <h4>Resources</h4>
          <a href="#" onClick={(e) => e.preventDefault()}>Security Protocol</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Asset Liquidity</a>
          <a href="#" onClick={(e) => e.preventDefault()}>FAQ Support</a>
        </div>

        <div className="footer-links-column">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="#" aria-label="Twitter" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
            <a href="#" aria-label="Github" className="social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-disclaimer">
        <p>
          Disclaimer: Invest&Go is a mock portfolio management application designed for visual presentation. 
          No real currency is used or traded. Simulated values fluctuate based on mock market data. 
          Past simulated performance does not guarantee future mock returns. 
          © {new Date().getFullYear()} Invest&Go Inc. All rights reserved.
        </p>
      </div>

      <style>{`
        .footer-container {
          background-color: #06070a;
          border-top: 1px solid var(--border-color);
          padding: 80px 20px 40px 20px;
          margin-top: 60px;
        }

        .footer-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        .footer-brand-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .footer-brand-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .brand-tagline {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
          max-width: 320px;
        }

        .footer-links-column {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links-column h4 {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-primary);
          margin-bottom: 8px;
          font-weight: 700;
        }

        .footer-links-column a {
          font-size: 0.9rem;
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }

        .footer-links-column a:hover {
          color: var(--accent-yellow);
        }

        .social-links {
          display: flex;
          gap: 12px;
        }

        .social-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }

        .social-icon:hover {
          color: #000000;
          background-color: var(--accent-yellow);
          border-color: var(--accent-yellow);
          transform: translateY(-2px);
        }

        .footer-disclaimer {
          max-width: 1200px;
          margin: 0 auto;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 30px;
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.6;
          text-align: center;
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          .footer-container {
            padding: 50px 20px 30px 20px;
          }
        }
      `}</style>
    </footer>
  );
};
