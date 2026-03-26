import { useState } from 'react';
import LockedScreen from './components/LockedScreen';
import PortfolioDashboard from './components/PortfolioDashboard';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  return (
    <>
      {!isUnlocked ? (
        <LockedScreen onUnlock={handleUnlock} />
      ) : (
        <PortfolioDashboard />
      )}
    </>
  );
}

export default App;
