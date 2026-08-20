import React from 'react';
import { DiwaliBackground } from './components/DiwaliBackground';
import { Header } from './components/Header';
import { SpinWheel } from './components/SpinWheel';
import { SpinCounter } from './components/SpinCounter';
import { SpinButton } from './components/SpinButton';
import { WinnerModal } from './components/WinnerModal';
import { ConfettiEffect } from './components/ConfettiEffect';
import { Footer } from './components/Footer';
import { useSpinGame } from './hooks/useSpinGame';

export function App() {
  const {
    rewards,
    spinsLeft,
    isSpinning,
    rotation,
    winner,
    celebrationKey,
    spin,
    dismissWinner
  } = useSpinGame();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-plum-950 font-sans">
      <DiwaliBackground />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14">
        <Header />

        <SpinWheel rewards={rewards} rotation={rotation} isSpinning={isSpinning} />

        <div className="flex w-full flex-col items-center gap-5">
          <SpinCounter spinsLeft={spinsLeft} />
          <SpinButton onSpin={spin} isSpinning={isSpinning} spinsLeft={spinsLeft} />
        </div>

        <Footer />
      </main>

      <ConfettiEffect fireKey={celebrationKey} />
      <WinnerModal winner={winner} spinsLeft={spinsLeft} onClose={dismissWinner} />
    </div>);

}