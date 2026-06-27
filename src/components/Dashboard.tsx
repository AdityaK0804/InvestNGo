import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const Dashboard: React.FC = () => {
  const {
    cash,
    loanBalance,
    investments,
    assets,
    transactions,
    netWorthHistory,
    investAsset,
    sellAsset,
    takeLoan,
    repayLoan,
    portfolioValue,
    netWorth
  } = useApp();

  // Active Dashboard Sub-Tab
  const [activePanel, setActivePanel] = useState<'invest' | 'borrow' | 'trade' | 'repay'>('invest');

  // Input Sliders State
  const [investAmount, setInvestAmount] = useState<number>(5000);
  const [selectedInvestAssetId, setSelectedInvestAssetId] = useState<string>('1');

  const [loanRequestAmount, setLoanRequestAmount] = useState<number>(10000);
  const [loanDurationMonths, setLoanDurationMonths] = useState<number>(24);

  const [tradeAmount, setTradeAmount] = useState<number>(2000);
  const [selectedTradeAssetId, setSelectedTradeAssetId] = useState<string>('1');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');

  const [repayAmount, setRepayAmount] = useState<number>(2000);

  // Status Alerts
  const [notice, setNotice] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const triggerNotice = (message: string, type: 'success' | 'error') => {
    setNotice({ message, type });
    setTimeout(() => setNotice(null), 4000);
  };

  // Handlers
  const handleInvestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = investAsset(selectedInvestAssetId, investAmount);
    const assetName = assets.find(a => a.id === selectedInvestAssetId)?.name;
    if (success) {
      triggerNotice(`Successfully invested $${investAmount.toLocaleString()} in ${assetName}`, 'success');
      setInvestAmount(0);
    } else {
      triggerNotice(`Insufficient cash to invest $${investAmount.toLocaleString()}`, 'error');
    }
  };

  const handleBorrowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = takeLoan(loanRequestAmount);
    if (success) {
      triggerNotice(`Loan of $${loanRequestAmount.toLocaleString()} approved and deposited.`, 'success');
      setLoanRequestAmount(0);
    } else {
      triggerNotice(`Loan request of $${loanRequestAmount.toLocaleString()} exceeds your collateral limit. Increase investments first!`, 'error');
    }
  };

  const handleTradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const asset = assets.find(a => a.id === selectedTradeAssetId);
    if (!asset) return;

    if (tradeType === 'buy') {
      const success = investAsset(selectedTradeAssetId, tradeAmount);
      if (success) {
        triggerNotice(`Bought $${tradeAmount.toLocaleString()} of ${asset.ticker}`, 'success');
        setTradeAmount(0);
      } else {
        triggerNotice(`Insufficient cash to purchase ${asset.ticker}`, 'error');
      }
    } else {
      const success = sellAsset(selectedTradeAssetId, tradeAmount);
      if (success) {
        triggerNotice(`Sold $${tradeAmount.toLocaleString()} of ${asset.ticker}`, 'success');
        setTradeAmount(0);
      } else {
        triggerNotice(`Insufficient asset holdings or value to sell $${tradeAmount.toLocaleString()}`, 'error');
      }
    }
  };

  const handleRepaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const actualRepay = Math.min(repayAmount, loanBalance);
    const success = repayLoan(actualRepay);
    if (success) {
      triggerNotice(`Repaid $${actualRepay.toLocaleString()} of your loan balance.`, 'success');
      setRepayAmount(0);
    } else {
      triggerNotice(`Repayment failed. Check your available cash.`, 'error');
    }
  };

  // Helper: Get active asset details for investment slider bounds
  const activeTradeAsset = assets.find(a => a.id === selectedTradeAssetId);
  const currentAssetInvestment = investments.find(inv => inv.assetId === selectedTradeAssetId);
  const currentAssetValue = currentAssetInvestment ? (currentAssetInvestment.shares * (activeTradeAsset?.price || 0)) : 0;

  // Compute maximum borrow capability
  const maxBorrowPower = (portfolioValue * 0.7) + (cash * 0.5);
  const creditAvailable = Math.max(10000, maxBorrowPower);
  const remainingBorrowPower = Math.max(0, creditAvailable - loanBalance);

  // SVG Chart points computation
  const generateChartPath = () => {
    if (netWorthHistory.length < 2) return { path: '', area: '', points: [] };
    const width = 600;
    const height = 180;
    const padding = 20;

    const minVal = Math.min(...netWorthHistory) * 0.99; // 1% bottom margin
    const maxVal = Math.max(...netWorthHistory) * 1.01; // 1% top margin
    const range = maxVal - minVal || 1;

    const points = netWorthHistory.map((val, idx) => {
      const x = padding + (idx * (width - 2 * padding)) / (netWorthHistory.length - 1);
      const y = height - padding - ((val - minVal) * (height - 2 * padding)) / range;
      return { x, y, val };
    });

    const pathD = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ');
    const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    return { path: pathD, area: areaD, points };
  };

  const { path: chartPath, area: chartArea, points: chartPoints } = generateChartPath();

  return (
    <div className="dashboard-container animate-fade-in">
      {/* Notice Banner */}
      {notice && (
        <div className={`notice-banner ${notice.type}`}>
          <span className="notice-icon">
            {notice.type === 'success' ? '✓' : '⚠'}
          </span>
          <span className="notice-text">{notice.message}</span>
        </div>
      )}

      {/* Hero Stats Panels */}
      <div className="stats-row">
        <div className="stat-card glass">
          <span className="stat-label">Net Worth</span>
          <h2 className="stat-value text-glow">${netWorth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
          <span className="stat-subtext">Total Balance minus Debt</span>
        </div>

        <div className="stat-card glass">
          <span className="stat-label">Available Cash</span>
          <h2 className="stat-value text-success">${cash.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
          <span className="stat-subtext">Available for Trades & Investing</span>
        </div>

        <div className="stat-card glass">
          <span className="stat-label">Invested Assets</span>
          <h2 className="stat-value text-blue">${portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
          <span className="stat-subtext">{investments.length} Active Positions</span>
        </div>

        <div className="stat-card glass">
          <span className="stat-label">Debt Balance</span>
          <h2 className={`stat-value ${loanBalance > 0 ? 'text-error' : ''}`}>
            ${loanBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
          <span className="stat-subtext">Collateralized Credit Line</span>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Left Column: Line Graph & Markets */}
        <div className="dashboard-left-col">
          {/* Custom Interactive SVG Graph */}
          <div className="graph-card glass">
            <div className="graph-header">
              <h3>Net Worth Trend</h3>
              <div className="pulse-indicator">
                <span className="pulse-dot"></span>
                Live Simulation
              </div>
            </div>
            <div className="graph-canvas-wrapper">
              {chartPoints.length > 0 ? (
                <svg width="100%" height="100%" viewBox="0 0 600 180" preserveAspectRatio="none" className="performance-chart">
                  {/* Gradients */}
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent-yellow)" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="var(--accent-yellow)" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal gridlines */}
                  <line x1="20" y1="20" x2="580" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="20" y1="65" x2="580" y2="65" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="20" y1="110" x2="580" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="20" y1="160" x2="580" y2="160" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />

                  {/* Area beneath chart path */}
                  <path d={chartArea} fill="url(#chartGlow)" />

                  {/* Main chart stroke */}
                  <path d={chartPath} fill="none" stroke="var(--accent-yellow)" strokeWidth="2.5" strokeLinecap="round" />

                  {/* Highlight dots on data points */}
                  {chartPoints.map((p, i) => (
                    <circle
                      key={i}
                      cx={p.x}
                      cy={p.y}
                      r={i === chartPoints.length - 1 ? 5 : 2.5}
                      fill={i === chartPoints.length - 1 ? 'var(--accent-yellow)' : '#ffffff'}
                      stroke="var(--bg-main)"
                      strokeWidth="1"
                      className="chart-dot"
                    />
                  ))}
                </svg>
              ) : (
                <div className="graph-placeholder">Calibrating portfolio metrics...</div>
              )}
            </div>
          </div>

          {/* Market Assets Tickers */}
          <div className="markets-card glass">
            <div className="markets-header">
              <h3>Available Financial Markets</h3>
              <span className="updating-tag">Ticks update every 4s</span>
            </div>
            <div className="markets-list">
              {assets.map(asset => {
                const isPositive = asset.change >= 0;
                const userHolds = investments.find(inv => inv.assetId === asset.id);
                return (
                  <div key={asset.id} className="market-row">
                    <div className="market-asset-info">
                      <span className="ticker-badge">{asset.ticker}</span>
                      <div className="asset-labels">
                        <span className="asset-name">{asset.name}</span>
                        {userHolds && (
                          <span className="user-holdings">
                            Holding: {userHolds.shares.toFixed(3)} shares (${(userHolds.shares * asset.price).toLocaleString(undefined, { maximumFractionDigits: 2 })})
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="market-pricing">
                      <span className="asset-price">${asset.price.toFixed(2)}</span>
                      <span className={`asset-change ${isPositive ? 'positive' : 'negative'}`}>
                        {isPositive ? '+' : ''}{asset.change.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Console Actions Panel */}
        <div className="dashboard-right-col">
          <div className="action-card glass">
            {/* Panel Tabs */}
            <div className="action-tabs">
              <button className={`action-tab-btn ${activePanel === 'invest' ? 'active' : ''}`} onClick={() => setActivePanel('invest')}>Invest</button>
              <button className={`action-tab-btn ${activePanel === 'borrow' ? 'active' : ''}`} onClick={() => setActivePanel('borrow')}>Borrow</button>
              <button className={`action-tab-btn ${activePanel === 'trade' ? 'active' : ''}`} onClick={() => setActivePanel('trade')}>Trade</button>
              {loanBalance > 0 && (
                <button className={`action-tab-btn ${activePanel === 'repay' ? 'active' : ''}`} onClick={() => setActivePanel('repay')}>Repay</button>
              )}
            </div>

            {/* Panel Body */}
            <div className="action-panel-body">
              {/* INVEST PANEL */}
              {activePanel === 'invest' && (
                <form onSubmit={handleInvestSubmit} className="action-form">
                  <h4 className="panel-title">Asset Investment Desk</h4>
                  <p className="panel-subtitle">Allocate your idle cash into yield-generating funds.</p>

                  <div className="form-group">
                    <label>Select Investment Asset</label>
                    <div className="asset-selector-grid">
                      {assets.map(a => (
                        <div
                          key={a.id}
                          className={`asset-select-card ${selectedInvestAssetId === a.id ? 'selected' : ''}`}
                          onClick={() => setSelectedInvestAssetId(a.id)}
                        >
                          <span className="select-ticker">{a.ticker}</span>
                          <span className="select-price">${a.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <div className="slider-label-row">
                      <label>Amount to Invest</label>
                      <span className="yellow-value">${investAmount.toLocaleString()}</span>
                    </div>
                    {/* Sliding Bar */}
                    <input
                      type="range"
                      min="100"
                      max={Math.max(100, Math.floor(cash))}
                      step="100"
                      value={investAmount}
                      onChange={(e) => setInvestAmount(Number(e.target.value))}
                    />
                    <div className="slider-hints">
                      <span>$100</span>
                      <span onClick={() => setInvestAmount(Math.floor(cash * 0.5))} style={{ cursor: 'pointer' }}>50% Max</span>
                      <span onClick={() => setInvestAmount(Math.floor(cash))} style={{ cursor: 'pointer' }}>Max Cash (${Math.floor(cash).toLocaleString()})</span>
                    </div>
                  </div>

                  <button type="submit" className="btn-yellow submit-btn" disabled={cash < investAmount || investAmount <= 0}>
                    Execute Investment
                  </button>
                </form>
              )}

              {/* BORROW PANEL */}
              {activePanel === 'borrow' && (
                <form onSubmit={handleBorrowSubmit} className="action-form">
                  <h4 className="panel-title">Instant Collateralized Credit</h4>
                  <p className="panel-subtitle">Access liquid cash borrowing, secured against your cash and investment portfolio value.</p>

                  <div className="risk-metric-box">
                    <div className="risk-metric">
                      <span className="risk-label">Available Credit Limit</span>
                      <span className="risk-value text-success">${remainingBorrowPower.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>
                    <div className="risk-metric">
                      <span className="risk-label">Total Credit Capacity</span>
                      <span className="risk-value">${creditAvailable.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className="slider-label-row">
                      <label>Borrow Principal Amount</label>
                      <span className="yellow-value">${loanRequestAmount.toLocaleString()}</span>
                    </div>
                    {/* Sliding Bar */}
                    <input
                      type="range"
                      min="500"
                      max={Math.max(500, Math.floor(remainingBorrowPower))}
                      step="500"
                      value={loanRequestAmount}
                      onChange={(e) => setLoanRequestAmount(Number(e.target.value))}
                    />
                    <div className="slider-hints">
                      <span>$500</span>
                      <span onClick={() => setLoanRequestAmount(Math.floor(remainingBorrowPower * 0.5))} style={{ cursor: 'pointer' }}>50% Limit</span>
                      <span onClick={() => setLoanRequestAmount(Math.floor(remainingBorrowPower))} style={{ cursor: 'pointer' }}>Max Borrow</span>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className="slider-label-row">
                      <label>Repayment Term</label>
                      <span>{loanDurationMonths} Months</span>
                    </div>
                    <input
                      type="range"
                      min="6"
                      max="60"
                      step="6"
                      value={loanDurationMonths}
                      onChange={(e) => setLoanDurationMonths(Number(e.target.value))}
                    />
                  </div>

                  <div className="loan-terms-summary glass">
                    <div className="term-row">
                      <span>Monthly Payment</span>
                      <span className="text-glow">${Math.round((loanRequestAmount * 1.0575) / loanDurationMonths)}/mo</span>
                    </div>
                    <div className="term-row">
                      <span>Fixed APR</span>
                      <span className="text-success">5.75%</span>
                    </div>
                  </div>

                  <button type="submit" className="btn-yellow submit-btn" disabled={loanRequestAmount <= 0 || loanRequestAmount > remainingBorrowPower}>
                    Deposit Credit Instantly
                  </button>
                </form>
              )}

              {/* TRADE PANEL */}
              {activePanel === 'trade' && (
                <form onSubmit={handleTradeSubmit} className="action-form">
                  <h4 className="panel-title">Asset Market Trades</h4>
                  <p className="panel-subtitle">Swap stocks or crypto assets instantaneously at active index valuations.</p>

                  <div className="trade-type-tabs">
                    <button
                      type="button"
                      className={`trade-type-btn buy ${tradeType === 'buy' ? 'active' : ''}`}
                      onClick={() => { setTradeType('buy'); setTradeAmount(100); }}
                    >
                      Buy
                    </button>
                    <button
                      type="button"
                      className={`trade-type-btn sell ${tradeType === 'sell' ? 'active' : ''}`}
                      onClick={() => { setTradeType('sell'); setTradeAmount(100); }}
                    >
                      Sell
                    </button>
                  </div>

                  <div className="form-group">
                    <label>Select Asset</label>
                    <select
                      className="asset-select-dropdown"
                      value={selectedTradeAssetId}
                      onChange={(e) => setSelectedTradeAssetId(e.target.value)}
                    >
                      {assets.map(a => (
                        <option key={a.id} value={a.id}>{a.ticker} - {a.name} (${a.price})</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <div className="slider-label-row">
                      <label>Trade Execution Value</label>
                      <span className="yellow-value">${tradeAmount.toLocaleString()}</span>
                    </div>
                    {/* Sliding Bar */}
                    <input
                      type="range"
                      min="50"
                      max={tradeType === 'buy' ? Math.max(50, Math.floor(cash)) : Math.max(50, Math.floor(currentAssetValue))}
                      step="50"
                      value={tradeAmount}
                      onChange={(e) => setTradeAmount(Number(e.target.value))}
                    />
                    <div className="slider-hints">
                      <span>$50</span>
                      {tradeType === 'buy' ? (
                        <>
                          <span onClick={() => setTradeAmount(Math.floor(cash * 0.5))} style={{ cursor: 'pointer' }}>50% Cash</span>
                          <span onClick={() => setTradeAmount(Math.floor(cash))} style={{ cursor: 'pointer' }}>Max Buy (${Math.floor(cash).toLocaleString()})</span>
                        </>
                      ) : (
                        <>
                          <span onClick={() => setTradeAmount(Math.floor(currentAssetValue * 0.5))} style={{ cursor: 'pointer' }}>50% Holdings</span>
                          <span onClick={() => setTradeAmount(Math.floor(currentAssetValue))} style={{ cursor: 'pointer' }}>Max Sell (${Math.floor(currentAssetValue).toLocaleString()})</span>
                        </>
                      )}
                    </div>
                  </div>

                  {tradeType === 'sell' && (
                    <div className="holding-info-bubble">
                      <span>You currently own: <strong>{currentAssetInvestment ? currentAssetInvestment.shares.toFixed(4) : 0} shares</strong> (~${currentAssetValue.toLocaleString(undefined, { maximumFractionDigits: 2 })})</span>
                    </div>
                  )}

                  <button type="submit" className="btn-yellow submit-btn" disabled={tradeAmount <= 0}>
                    Execute {tradeType === 'buy' ? 'Buy Order' : 'Sell Order'}
                  </button>
                </form>
              )}

              {/* REPAY PANEL */}
              {activePanel === 'repay' && (
                <form onSubmit={handleRepaySubmit} className="action-form">
                  <h4 className="panel-title">Repay Loan Line</h4>
                  <p className="panel-subtitle">Pay down your outstanding loan balance using your available cash wallet.</p>

                  <div className="risk-metric-box">
                    <div className="risk-metric">
                      <span className="risk-label">Active Debt Balance</span>
                      <span className="risk-value text-error">${loanBalance.toLocaleString()}</span>
                    </div>
                    <div className="risk-metric">
                      <span className="risk-label">Wallet Balance</span>
                      <span className="risk-value text-success">${cash.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className="slider-label-row">
                      <label>Repayment Amount</label>
                      <span className="yellow-value">${repayAmount.toLocaleString()}</span>
                    </div>
                    {/* Sliding Bar */}
                    <input
                      type="range"
                      min="100"
                      max={Math.min(Math.max(100, Math.floor(loanBalance)), Math.floor(cash))}
                      step="100"
                      value={repayAmount}
                      onChange={(e) => setRepayAmount(Number(e.target.value))}
                    />
                    <div className="slider-hints">
                      <span>$100</span>
                      <span onClick={() => setRepayAmount(Math.min(Math.floor(loanBalance), Math.floor(cash)))} style={{ cursor: 'pointer' }}>Pay Maximum</span>
                    </div>
                  </div>

                  <button type="submit" className="btn-yellow submit-btn" disabled={repayAmount <= 0 || cash < repayAmount}>
                    Process Repayment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Ledger Log */}
      <div className="ledger-card glass">
        <div className="ledger-header">
          <h3>Transaction History</h3>
          <span className="ledger-count">{transactions.length} Records</span>
        </div>
        <div className="ledger-table-wrapper">
          {transactions.length > 0 ? (
            <table className="ledger-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Action</th>
                  <th>Description</th>
                  <th>Execution Value</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(tx => (
                  <tr key={tx.id}>
                    <td>{tx.timestamp}</td>
                    <td>
                      <span className={`tx-type-badge ${tx.type}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td>
                      {tx.type === 'invest' && `Allocated to ${tx.assetName}`}
                      {tx.type === 'sell' && `Liquidated from ${tx.assetName}`}
                      {tx.type === 'borrow' && `Collateralized loan request approved`}
                      {tx.type === 'repay' && `Repayment credited to debt balance`}
                    </td>
                    <td className="tx-val-cell">
                      ${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="ledger-empty">No transaction history found on the active ledger. Try initiating an investment or taking a credit line.</div>
          )}
        </div>
      </div>

      <style>{`
        .dashboard-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 100px 20px 40px 20px;
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        /* Notice Banner */
        .notice-banner {
          position: fixed;
          bottom: 24px;
          right: 24px;
          padding: 16px 24px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 1100;
          box-shadow: 0 8px 30px rgba(0,0,0,0.5);
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.08);
        }

        .notice-banner.success {
          background: rgba(52, 199, 89, 0.15);
          border-color: rgba(52, 199, 89, 0.3);
          color: #d1f7d9;
        }

        .notice-banner.error {
          background: rgba(255, 59, 48, 0.15);
          border-color: rgba(255, 59, 48, 0.3);
          color: #ffd8d6;
        }

        .notice-icon {
          font-weight: 800;
          font-size: 1.1rem;
        }

        /* Stats Row */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }

        .stat-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .stat-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .stat-value {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.5px;
        }

        .stat-value.text-glow {
          text-shadow: 0 0 15px rgba(255, 255, 255, 0.15);
        }

        .stat-value.text-success {
          color: var(--success);
          text-shadow: 0 0 15px rgba(52, 199, 89, 0.15);
        }

        .stat-value.text-blue {
          color: #007AFF;
          text-shadow: 0 0 15px rgba(0, 122, 255, 0.15);
        }

        .stat-value.text-error {
          color: var(--error);
          text-shadow: 0 0 15px rgba(255, 59, 48, 0.15);
        }

        .stat-subtext {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Grid */
        .dashboard-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 30px;
        }

        .dashboard-left-col, .dashboard-right-col {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        /* Graph Card */
        .graph-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .graph-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .graph-header h3 {
          font-size: 1.15rem;
          font-weight: 700;
        }

        .pulse-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 10px;
          border-radius: 9999px;
        }

        .pulse-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--success);
          animation: pulseGlow 1.5s infinite;
        }

        .graph-canvas-wrapper {
          height: 180px;
          width: 100%;
          position: relative;
        }

        .performance-chart {
          overflow: visible;
        }

        .chart-dot {
          transition: r 0.2s ease-in-out;
        }

        .chart-dot:hover {
          r: 7px;
          cursor: pointer;
        }

        .graph-placeholder {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        /* Markets Card */
        .markets-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .markets-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .markets-header h3 {
          font-size: 1.15rem;
          font-weight: 700;
        }

        .updating-tag {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .markets-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .market-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border-color);
        }

        .market-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .market-asset-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ticker-badge {
          background: rgba(255,255,255,0.05);
          color: var(--text-primary);
          font-size: 0.8rem;
          font-weight: 700;
          padding: 6px 10px;
          border-radius: 8px;
          border: 1px solid var(--border-color);
        }

        .asset-labels {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .asset-name {
          font-size: 0.95rem;
          font-weight: 600;
        }

        .user-holdings {
          font-size: 0.75rem;
          color: var(--accent-yellow);
        }

        .market-pricing {
          text-align: right;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .asset-price {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .asset-change {
          font-size: 0.8rem;
          font-weight: 600;
        }

        .asset-change.positive { color: var(--success); }
        .asset-change.negative { color: var(--error); }

        /* Action Card */
        .action-card {
          padding: 30px;
          height: 100%;
        }

        .action-tabs {
          display: flex;
          gap: 8px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 12px;
          margin-bottom: 24px;
        }

        .action-tab-btn {
          padding: 6px 14px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          border-radius: 8px;
          transition: var(--transition-smooth);
        }

        .action-tab-btn:hover {
          color: var(--text-primary);
          background: rgba(255,255,255,0.03);
        }

        .action-tab-btn.active {
          color: var(--accent-yellow);
          background: var(--accent-yellow-light);
        }

        .action-form {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .panel-title {
          font-size: 1.15rem;
          font-weight: 700;
        }

        .panel-subtitle {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-top: -16px;
          line-height: 1.4;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .slider-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
        }

        .slider-label-row label {
          color: var(--text-secondary);
          font-weight: 600;
        }

        .slider-label-row .yellow-value {
          color: var(--accent-yellow);
          font-weight: 700;
          font-size: 0.95rem;
        }

        .slider-hints {
          display: flex;
          justify-content: space-between;
          font-size: 0.72rem;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .slider-hints span:hover {
          color: var(--text-secondary);
        }

        .asset-selector-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }

        .asset-select-card {
          padding: 12px;
          border-radius: 10px;
          border: 1px solid var(--border-color);
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: var(--transition-smooth);
        }

        .asset-select-card:hover {
          border-color: rgba(255,255,255,0.15);
        }

        .asset-select-card.selected {
          border-color: var(--accent-yellow);
          background: rgba(255, 214, 10, 0.05);
        }

        .select-ticker {
          font-size: 0.85rem;
          font-weight: 700;
        }

        .select-price {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .risk-metric-box {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
          padding: 16px;
          border-radius: 12px;
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--border-color);
        }

        .risk-metric {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .risk-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.5px;
          font-weight: 600;
        }

        .risk-value {
          font-size: 1.1rem;
          font-weight: 700;
        }

        .loan-terms-summary {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          border: 1px solid var(--border-color);
        }

        .term-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
        }

        .term-row span:first-child {
          color: var(--text-secondary);
        }

        .term-row span:last-child {
          font-weight: 700;
        }

        .trade-type-tabs {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          background: rgba(255,255,255,0.03);
          padding: 4px;
          border-radius: 8px;
        }

        .trade-type-btn {
          padding: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          border-radius: 6px;
          text-align: center;
          transition: var(--transition-smooth);
        }

        .trade-type-btn.buy.active {
          background: var(--success);
          color: #ffffff;
        }

        .trade-type-btn.sell.active {
          background: var(--error);
          color: #ffffff;
        }

        .trade-type-btn:not(.active) {
          color: var(--text-secondary);
        }

        .trade-type-btn:not(.active):hover {
          color: var(--text-primary);
          background: rgba(255,255,255,0.03);
        }

        .asset-select-dropdown {
          width: 100%;
          background: #14161c;
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 12px;
          border-radius: 10px;
          outline: none;
          font-family: var(--font-main);
          font-size: 0.9rem;
        }

        .holding-info-bubble {
          font-size: 0.75rem;
          color: var(--text-secondary);
          background: rgba(255, 214, 10, 0.05);
          padding: 10px 14px;
          border-radius: 8px;
          border: 1px solid rgba(255, 214, 10, 0.1);
        }

        .submit-btn {
          width: 100%;
          padding: 12px;
          font-size: 0.95rem;
        }

        .submit-btn:disabled {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-muted);
          box-shadow: none;
          cursor: not-allowed;
          transform: none;
        }

        /* Ledger Card */
        .ledger-card {
          padding: 30px;
        }

        .ledger-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .ledger-header h3 {
          font-size: 1.15rem;
          font-weight: 700;
        }

        .ledger-count {
          font-size: 0.75rem;
          color: var(--text-muted);
          background: rgba(255,255,255,0.05);
          padding: 4px 10px;
          border-radius: 9999px;
        }

        .ledger-table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        .ledger-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .ledger-table th, .ledger-table td {
          padding: 14px 16px;
          font-size: 0.88rem;
          border-bottom: 1px solid var(--border-color);
        }

        .ledger-table th {
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.5px;
        }

        .ledger-table tr:last-child td {
          border-bottom: none;
        }

        .tx-type-badge {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          padding: 4px 8px;
          border-radius: 6px;
        }

        .tx-type-badge.invest {
          background: rgba(0, 122, 255, 0.1);
          color: #007AFF;
        }

        .tx-type-badge.sell {
          background: rgba(255, 149, 0, 0.1);
          color: #FF9500;
        }

        .tx-type-badge.borrow {
          background: rgba(52, 199, 89, 0.1);
          color: var(--success);
        }

        .tx-type-badge.repay {
          background: rgba(175, 82, 222, 0.1);
          color: #AF52DE;
        }

        .tx-val-cell {
          font-weight: 700;
          text-align: right;
        }

        .ledger-empty {
          text-align: center;
          padding: 40px;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        /* Responsive Layouts */
        @media (max-width: 900px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
          .dashboard-container {
            padding-top: 80px;
          }
        }

        @media (max-width: 600px) {
          .stats-row {
            grid-template-columns: 1fr;
          }
          .stat-card {
            padding: 16px;
          }
          .graph-card, .markets-card, .action-card, .ledger-card {
            padding: 20px;
          }
          .asset-selector-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
