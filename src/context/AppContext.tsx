import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Asset {
  id: string;
  name: string;
  ticker: string;
  price: number;
  change: number; // percentage change in the last step
  history: number[];
  category: 'equity' | 'green' | 'crypto' | 'bond';
}

export interface Investment {
  assetId: string;
  shares: number;
  investedAmount: number; // Average purchase cost
}

export interface Transaction {
  id: string;
  type: 'invest' | 'sell' | 'borrow' | 'repay' | 'interest';
  amount: number;
  assetName?: string;
  timestamp: string;
}

interface AppContextType {
  cash: number;
  loanBalance: number;
  investments: Investment[];
  assets: Asset[];
  transactions: Transaction[];
  netWorthHistory: number[];
  currentPage: 'landing' | 'dashboard';
  setCurrentPage: (page: 'landing' | 'dashboard') => void;
  investAsset: (assetId: string, amount: number) => boolean;
  sellAsset: (assetId: string, amount: number) => boolean;
  takeLoan: (amount: number) => boolean;
  repayLoan: (amount: number) => boolean;
  portfolioValue: number;
  netWorth: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_ASSETS: Asset[] = [
  { id: '1', name: 'Alpha Tech ETF', ticker: 'TCH', price: 150.00, change: 0, history: [142, 145, 143, 147, 146, 150], category: 'equity' },
  { id: '2', name: 'EcoPower Global', ticker: 'ECO', price: 85.00, change: 0, history: [82, 83, 81, 84, 83, 85], category: 'green' },
  { id: '3', name: 'Digital Asset Basket', ticker: 'CRYP', price: 420.00, change: 0, history: [390, 435, 410, 440, 395, 420], category: 'crypto' },
  { id: '4', name: 'US Government Bonds', ticker: 'BOND', price: 100.00, change: 0, history: [99.5, 99.7, 99.8, 99.9, 100.0, 100.0], category: 'bond' }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<'landing' | 'dashboard'>('landing');
  const [cash, setCash] = useState<number>(50000); // Starting cash: $50,000
  const [loanBalance, setLoanBalance] = useState<number>(0);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [netWorthHistory, setNetWorthHistory] = useState<number[]>([
    50000, 50000, 50000, 50000, 50000, 50000, 50000, 50000, 50000, 50000
  ]);

  // Compute values
  const getAssetPrice = (assetId: string) => {
    const asset = assets.find(a => a.id === assetId);
    return asset ? asset.price : 0;
  };

  const portfolioValue = investments.reduce((sum, inv) => {
    return sum + (inv.shares * getAssetPrice(inv.assetId));
  }, 0);

  const netWorth = cash + portfolioValue - loanBalance;

  // Add initial net worth point if history is empty
  useEffect(() => {
    if (netWorthHistory.length === 0) {
      setNetWorthHistory([netWorth]);
    }
  }, []);

  // Update netWorth history periodically or when netWorth changes
  useEffect(() => {
    const lastValue = netWorthHistory[netWorthHistory.length - 1];
    // Avoid appending identical entries instantly, but track changes
    if (Math.abs(lastValue - netWorth) > 0.01) {
      setNetWorthHistory(prev => {
        const next = [...prev, netWorth];
        if (next.length > 25) {
          next.shift(); // keep graph length reasonable
        }
        return next;
      });
    }
  }, [netWorth]);

  // Simulate market price movements every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prevAssets =>
        prevAssets.map(asset => {
          let volatility = 0.015; // default 1.5%
          let drift = 0.002; // slight upward drift

          if (asset.category === 'crypto') {
            volatility = 0.05; // 5% vol
            drift = 0.004;
          } else if (asset.category === 'equity') {
            volatility = 0.02;
            drift = 0.003;
          } else if (asset.category === 'bond') {
            volatility = 0.001; // very low vol
            drift = 0.0005;
          }

          const changePercent = (Math.random() - 0.48) * volatility + drift; // biased slightly upwards
          const newPrice = Math.max(0.5, asset.price * (1 + changePercent));
          const nextHistory = [...asset.history, newPrice];
          if (nextHistory.length > 10) nextHistory.shift();

          return {
            ...asset,
            price: parseFloat(newPrice.toFixed(2)),
            change: parseFloat((changePercent * 100).toFixed(2)),
            history: nextHistory
          };
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const addTransaction = (type: Transaction['type'], amount: number, assetName?: string) => {
    const newTx: Transaction = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      amount,
      assetName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const investAsset = (assetId: string, amount: number): boolean => {
    if (amount <= 0 || cash < amount) return false;

    const asset = assets.find(a => a.id === assetId);
    if (!asset) return false;

    const sharesToBuy = amount / asset.price;

    setCash(prev => parseFloat((prev - amount).toFixed(2)));
    setInvestments(prev => {
      const existing = prev.find(inv => inv.assetId === assetId);
      if (existing) {
        return prev.map(inv =>
          inv.assetId === assetId
            ? {
                ...inv,
                shares: inv.shares + sharesToBuy,
                investedAmount: inv.investedAmount + amount
              }
            : inv
        );
      } else {
        return [...prev, { assetId, shares: sharesToBuy, investedAmount: amount }];
      }
    });

    addTransaction('invest', amount, asset.name);
    return true;
  };

  const sellAsset = (assetId: string, amount: number): boolean => {
    const investment = investments.find(inv => inv.assetId === assetId);
    const asset = assets.find(a => a.id === assetId);
    if (!investment || !asset || amount <= 0) return false;

    const currentValue = investment.shares * asset.price;
    if (amount > currentValue + 0.01) return false; // allow slight floating-point margin

    // Calculate shares to sell
    const sharesToSell = Math.min(investment.shares, amount / asset.price);
    const realizedCash = sharesToSell * asset.price;

    setCash(prev => parseFloat((prev + realizedCash).toFixed(2)));
    setInvestments(prev => {
      return prev
        .map(inv => {
          if (inv.assetId === assetId) {
            const nextShares = inv.shares - sharesToSell;
            const proportion = nextShares / inv.shares;
            return {
              ...inv,
              shares: nextShares,
              investedAmount: parseFloat((inv.investedAmount * proportion).toFixed(2))
            };
          }
          return inv;
        })
        .filter(inv => inv.shares > 0.0001); // filter out tiny remaining dust
    });

    addTransaction('sell', parseFloat(realizedCash.toFixed(2)), asset.name);
    return true;
  };

  const takeLoan = (amount: number): boolean => {
    if (amount <= 0) return false;
    
    // Quick risk check: max loan is 3x portfolio value + cash
    const maxBorrowPower = (portfolioValue * 0.7) + (cash * 0.5); 
    const creditAvailable = Math.max(10000, maxBorrowPower); // base minimum credit score $10k
    
    if (loanBalance + amount > creditAvailable) {
      return false; // exceeds borrowing power
    }

    setLoanBalance(prev => parseFloat((prev + amount).toFixed(2)));
    setCash(prev => parseFloat((prev + amount).toFixed(2)));
    addTransaction('borrow', amount);
    return true;
  };

  const repayLoan = (amount: number): boolean => {
    if (amount <= 0 || cash < amount || loanBalance === 0) return false;

    const actualRepay = Math.min(amount, loanBalance);
    setLoanBalance(prev => parseFloat((prev - actualRepay).toFixed(2)));
    setCash(prev => parseFloat((prev - actualRepay).toFixed(2)));
    addTransaction('repay', actualRepay);
    return true;
  };

  return (
    <AppContext.Provider value={{
      cash,
      loanBalance,
      investments,
      assets,
      transactions,
      netWorthHistory,
      currentPage,
      setCurrentPage,
      investAsset,
      sellAsset,
      takeLoan,
      repayLoan,
      portfolioValue,
      netWorth
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
