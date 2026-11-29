import React from 'react';
import { GameProvider } from './context/GameContext';
import BrowserShell from './components/BrowserShell';

export default function App() {
  return (
    <GameProvider>
      <BrowserShell />
    </GameProvider>
  );
}
