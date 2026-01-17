import React, { useState } from 'react';
import Calculator from './components/Calculator';
import MysteryGame from './components/MysteryGame';

function App() {
  const [mode, setMode] = useState('calculator'); // 'calculator' or 'game'

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🚀 Space Math Adventure</h1>
        <p>Explore the universe of numbers!</p>
      </header>

      <div className="nav-controls">
        <button
          className={`nav-btn ${mode === 'calculator' ? 'active' : ''}`}
          onClick={() => setMode('calculator')}
        >
          🧮 Calculator
        </button>
        <button
          className={`nav-btn ${mode === 'game' ? 'active' : ''}`}
          onClick={() => setMode('game')}
        >
          🎮 Galactic Match
        </button>
      </div>

      <main className="app-content">
        {mode === 'calculator' ? <Calculator /> : <MysteryGame />}
      </main>

      <style>{`
        .app-header {
          margin-bottom: 2rem;
          text-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }
        .app-header h1 {
          font-size: 3rem;
          margin: 0;
          background: linear-gradient(to right, #4CC9F0, #E94560);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nav-controls {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          background: rgba(255,255,255,0.1);
          padding: 0.5rem;
          border-radius: 16px;
          backdrop-filter: blur(10px);
        }
        .nav-btn {
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.6);
          font-size: 1.2rem;
          padding: 0.8rem 1.5rem;
          box-shadow: none;
        }
        .nav-btn.active {
          background: var(--bg-gradient);
          color: white;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }
        .nav-btn:hover {
          color: white;
          transform: translateY(-2px);
        }
        .app-content {
          width: 100%;
          display: flex;
          justify-content: center;
        }
      `}</style>
    </div>
  );
}

export default App;
