import React, { useState } from 'react';

export const Calculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'invest' | 'loan'>('invest');

  // Investment State
  const [initialInvest, setInitialInvest] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [years, setYears] = useState<number>(10);
  const interestRate = 0.085; // 8.5% annual return

  // Loan State
  const [loanAmount, setLoanAmount] = useState<number>(15000);
  const [months, setMonths] = useState<number>(24);
  const loanInterestRate = 0.0575; // 5.75% fixed APR

  // Compute Investment returns
  const calculateInvestmentTotal = () => {
    let total = initialInvest;
    const monthlyRate = interestRate / 12;
    const totalMonths = years * 12;

    for (let i = 0; i < totalMonths; i++) {
      total = (total + monthlyContribution) * (1 + monthlyRate);
    }
    return Math.round(total);
  };

  const totalInvested = initialInvest + (monthlyContribution * 12 * years);
  const futureValue = calculateInvestmentTotal();
  const totalEarned = Math.max(0, futureValue - totalInvested);

  // Compute Loan monthly payments
  const calculateMonthlyPayment = () => {
    const monthlyRate = loanInterestRate / 12;
    const payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return isNaN(payment) ? 0 : Math.round(payment);
  };

  const monthlyPayment = calculateMonthlyPayment();
  const totalRepayment = monthlyPayment * months;
  const totalInterestPaid = Math.max(0, totalRepayment - loanAmount);

  return (
    <section id="calculator" className="calc-container">
      <div className="calc-header">
        <h2 className="calc-title">Interactive Simulator</h2>
        <p className="calc-subtitle">
          Test drive our rates. Estimate your investment compounding returns or model a secure borrowing line instantly.
        </p>
      </div>

      <div className="calc-box glass">
        {/* Selector Tabs */}
        <div className="calc-tabs">
          <button 
            className={`calc-tab-btn ${activeTab === 'invest' ? 'active' : ''}`}
            onClick={() => setActiveTab('invest')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tab-icon">
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <polyline points="6 10 12 4 18 10"></polyline>
            </svg>
            Future Wealth Growth
          </button>
          <button 
            className={`calc-tab-btn ${activeTab === 'loan' ? 'active' : ''}`}
            onClick={() => setActiveTab('loan')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="tab-icon">
              <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
              <line x1="2" y1="10" x2="22" y2="10"></line>
            </svg>
            Borrowing Line Estimate
          </button>
        </div>

        <div className="calc-split-content">
          {/* Left panel: Sliders */}
          <div className="calc-sliders-panel">
            {activeTab === 'invest' ? (
              <>
                <div className="slider-group">
                  <div className="slider-header">
                    <label>Initial Portfolio Value</label>
                    <span className="slider-value">${initialInvest.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" 
                    max="100000" 
                    step="1000" 
                    value={initialInvest}
                    onChange={(e) => setInitialInvest(Number(e.target.value))}
                  />
                  <div className="slider-bounds">
                    <span>$1k</span>
                    <span>$100k</span>
                  </div>
                </div>

                <div className="slider-group">
                  <div className="slider-header">
                    <label>Monthly Contribution</label>
                    <span className="slider-value">${monthlyContribution.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="2000" 
                    step="50" 
                    value={monthlyContribution}
                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                  />
                  <div className="slider-bounds">
                    <span>$0</span>
                    <span>$2k/mo</span>
                  </div>
                </div>

                <div className="slider-group">
                  <div className="slider-header">
                    <label>Investment Horizon</label>
                    <span className="slider-value">{years} Years</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="30" 
                    step="1" 
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                  />
                  <div className="slider-bounds">
                    <span>1 yr</span>
                    <span>30 yrs</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="slider-group">
                  <div className="slider-header">
                    <label>Borrow Amount</label>
                    <span className="slider-value">${loanAmount.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" 
                    max="100000" 
                    step="1000" 
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                  />
                  <div className="slider-bounds">
                    <span>$1k</span>
                    <span>$100k</span>
                  </div>
                </div>

                <div className="slider-group">
                  <div className="slider-header">
                    <label>Repayment Term</label>
                    <span className="slider-value">{months} Months</span>
                  </div>
                  <input 
                    type="range" 
                    min="6" 
                    max="72" 
                    step="6" 
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                  />
                  <div className="slider-bounds">
                    <span>6 mo</span>
                    <span>72 mo</span>
                  </div>
                </div>

                <div className="static-apr-card glass">
                  <span className="apr-label">Guaranteed Interest Rate</span>
                  <span className="apr-value">5.75% Fixed APR</span>
                  <p className="apr-desc">Backed by your portfolio equity assets. Interest rates adjust dynamically according to collateral health.</p>
                </div>
              </>
            )}
          </div>

          {/* Right panel: Results Output */}
          <div className="calc-results-panel">
            {activeTab === 'invest' ? (
              <div className="results-wrapper">
                <div className="result-main-metric">
                  <span className="metric-label">Projected Portfolio Balance</span>
                  <h3 className="metric-value-huge">${futureValue.toLocaleString()}</h3>
                </div>

                <div className="results-breakdown">
                  <div className="breakdown-item">
                    <span className="item-label">Total Principal Contributed</span>
                    <span className="item-value">${totalInvested.toLocaleString()}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="item-label">Estimated Compound Yield (8.5%)</span>
                    <span className="item-value yellow-highlight">+${totalEarned.toLocaleString()}</span>
                  </div>
                </div>

                <div className="results-visualization">
                  <svg width="100%" height="80" viewBox="0 0 200 80" className="mini-chart">
                    {/* Background Grid */}
                    <line x1="0" y1="70" x2="200" y2="70" stroke="rgba(255, 255, 255, 0.05)" />
                    <line x1="0" y1="35" x2="200" y2="35" stroke="rgba(255, 255, 255, 0.05)" />
                    
                    {/* Compound Curve path */}
                    <path 
                      d={`M 10 70 Q 100 65 190 20`} 
                      fill="none" 
                      stroke="var(--accent-yellow)" 
                      strokeWidth="2.5" 
                      strokeLinecap="round"
                    />
                    <path 
                      d={`M 10 70 Q 100 65 190 20 L 190 70 L 10 70 Z`} 
                      fill="url(#yellow-gradient)" 
                      opacity="0.1"
                    />
                    <defs>
                      <linearGradient id="yellow-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent-yellow)" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                    <circle cx="190" cy="20" r="4" fill="var(--accent-yellow)" />
                  </svg>
                </div>
              </div>
            ) : (
              <div className="results-wrapper">
                <div className="result-main-metric">
                  <span className="metric-label">Estimated Monthly Payment</span>
                  <h3 className="metric-value-huge">${monthlyPayment.toLocaleString()}/mo</h3>
                </div>

                <div className="results-breakdown">
                  <div className="breakdown-item">
                    <span className="item-label">Borrowed Capital</span>
                    <span className="item-value">${loanAmount.toLocaleString()}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="item-label">Cost of Interest</span>
                    <span className="item-value interest-highlight">${totalInterestPaid.toLocaleString()}</span>
                  </div>
                  <div className="breakdown-item border-top">
                    <span className="item-label">Total Debt Value</span>
                    <span className="item-value">${totalRepayment.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .calc-container {
          padding: 100px 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .calc-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .calc-title {
          font-size: 2.2rem;
          font-weight: 800;
          letter-spacing: -1px;
          margin-bottom: 16px;
          background: linear-gradient(135deg, #ffffff 50%, var(--text-secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .calc-subtitle {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .calc-box {
          padding: 40px;
          background: rgba(20, 22, 28, 0.45);
        }

        .calc-tabs {
          display: flex;
          gap: 16px;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 35px;
          padding-bottom: 12px;
        }

        .calc-tab-btn {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-secondary);
          padding: 8px 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: var(--transition-smooth);
        }

        .calc-tab-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.04);
        }

        .calc-tab-btn.active {
          color: var(--accent-yellow);
          background: var(--accent-yellow-light);
        }

        .tab-icon {
          stroke-width: 2.2px;
        }

        .calc-split-content {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 50px;
        }

        .calc-sliders-panel {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .slider-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .slider-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
        }

        .slider-header label {
          color: var(--text-secondary);
          font-weight: 500;
        }

        .slider-header .slider-value {
          color: var(--text-primary);
          font-weight: 700;
          font-size: 1.05rem;
        }

        .slider-bounds {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .static-apr-card {
          padding: 20px;
          background: rgba(255, 255, 255, 0.02);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .apr-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .apr-value {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--success);
        }

        .apr-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .calc-results-panel {
          background: rgba(0, 0, 0, 0.15);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .results-wrapper {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .result-main-metric {
          text-align: center;
        }

        .metric-label {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .metric-value-huge {
          font-size: 2.3rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-top: 8px;
          letter-spacing: -1px;
        }

        .results-breakdown {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .breakdown-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
        }

        .breakdown-item .item-label {
          color: var(--text-secondary);
        }

        .breakdown-item .item-value {
          color: var(--text-primary);
          font-weight: 600;
        }

        .breakdown-item .item-value.yellow-highlight {
          color: var(--accent-yellow);
        }

        .breakdown-item .item-value.interest-highlight {
          color: var(--error);
        }

        .breakdown-item.border-top {
          border-top: 1px solid var(--border-color);
          padding-top: 12px;
          margin-top: 4px;
        }

        .results-visualization {
          margin-top: 10px;
        }

        .mini-chart {
          overflow: visible;
        }

        @media (max-width: 900px) {
          .calc-split-content {
            grid-template-columns: 1fr;
            gap: 35px;
          }
          .calc-box {
            padding: 25px;
          }
        }

        @media (max-width: 600px) {
          .calc-tabs {
            flex-direction: column;
            gap: 8px;
          }
          .calc-tab-btn {
            width: 100%;
            justify-content: center;
          }
          .metric-value-huge {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </section>
  );
};
