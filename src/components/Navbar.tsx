import React from 'react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { currentPage, setCurrentPage } = useApp();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (currentPage !== 'landing') {
      setCurrentPage('landing');
      // Delay slightly to let the page render before scrolling
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="nav-container glass">
      <div className="nav-content">
        {/* Left Side: Logo */}
        <div className="logo-section" onClick={() => setCurrentPage('landing')} style={{ cursor: 'pointer' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="var(--accent-yellow)" />
            <path d="M2 17L12 22L22 17" stroke="var(--accent-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12L12 17L22 12" stroke="var(--accent-yellow)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="brand-name">Invest<span className="yellow-text">&</span>Go</span>
        </div>

        {/* Right Side: Links & CTA */}
        <div className="nav-links">
          {currentPage === 'landing' ? (
            <>
              <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="nav-item">Features</a>
              <a href="#calculator" onClick={(e) => handleNavClick(e, 'calculator')} className="nav-item">Simulator</a>
              <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="nav-item">How it Works</a>
            </>
          ) : (
            <>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('landing'); }} className="nav-item">Back to Home</a>
              <span className="nav-separator">|</span>
              <span className="nav-badge">Secure Portal</span>
            </>
          )}

          <button 
            onClick={() => setCurrentPage(currentPage === 'dashboard' ? 'landing' : 'dashboard')}
            className={`dashboard-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
            aria-label="Toggle Dashboard"
          >
            {currentPage === 'dashboard' ? 'Exit Console' : 'Dashboard'}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="btn-arrow">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .nav-container {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 1200px;
          z-index: 1000;
          border-radius: 9999px;
          padding: 12px 30px;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
        }

        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo-svg {
          filter: drop-shadow(0 0 8px rgba(255, 214, 10, 0.4));
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .logo-section:hover .logo-svg {
          transform: rotate(180deg) scale(1.1);
        }

        .brand-name {
          font-size: 1.3rem;
          font-weight: 700;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, #ffffff 60%, #a2a6b0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .yellow-text {
          background: linear-gradient(135deg, var(--accent-yellow) 0%, #ffaa00 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .nav-item {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition-smooth);
          position: relative;
          padding: 6px 0;
        }

        .nav-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1.5px;
          background-color: var(--accent-yellow);
          transition: var(--transition-smooth);
        }

        .nav-item:hover {
          color: var(--text-primary);
        }

        .nav-item:hover::after {
          width: 100%;
        }

        .nav-separator {
          color: rgba(255, 255, 255, 0.15);
          font-weight: 300;
        }

        .nav-badge {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          background: rgba(52, 199, 89, 0.1);
          color: var(--success);
          padding: 4px 10px;
          border-radius: 9999px;
          border: 1px solid rgba(52, 199, 89, 0.2);
        }

        .dashboard-btn {
          background: var(--accent-yellow);
          color: #000000;
          font-weight: 600;
          font-size: 0.9rem;
          padding: 10px 20px;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 14px rgba(255, 214, 10, 0.15);
          transition: var(--transition-spring);
          position: relative;
          overflow: hidden;
        }

        .dashboard-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%);
          opacity: 0;
          transition: var(--transition-smooth);
        }

        .dashboard-btn:hover {
          background: #ffffff;
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 6px 20px rgba(255, 255, 255, 0.25), 0 0 15px var(--accent-yellow);
        }

        .dashboard-btn:hover::before {
          opacity: 1;
        }

        .dashboard-btn:hover .btn-arrow {
          transform: translateX(4px);
        }

        .dashboard-btn:active {
          transform: translateY(0) scale(0.98);
        }

        .dashboard-btn.active {
          background: #ffffff;
          color: #000000;
          box-shadow: 0 4px 14px rgba(255, 255, 255, 0.15);
        }

        .dashboard-btn.active:hover {
          background: var(--accent-yellow);
          box-shadow: 0 6px 20px rgba(255, 214, 10, 0.25), 0 0 15px rgba(255, 255, 255, 0.3);
        }

        .btn-arrow {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @media (max-width: 768px) {
          .nav-container {
            width: 95%;
            padding: 8px 18px;
            top: 10px;
          }
          .nav-item {
            display: none;
          }
          .nav-separator {
            display: none;
          }
          .nav-badge {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};
