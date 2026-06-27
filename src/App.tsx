import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Calculator } from './components/Calculator';
import { Dashboard } from './components/Dashboard';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  return (
    <div className="app-layout">
      <Navbar />
      
      {currentPage === 'landing' ? (
        <main className="main-content">
          <Hero />
          <Features />
          <Calculator />
        </main>
      ) : (
        <main className="main-content">
          <Dashboard />
        </main>
      )}

      <Footer />

      <style>{`
        .app-layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .main-content {
          flex: 1;
        }
      `}</style>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
