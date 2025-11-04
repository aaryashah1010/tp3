import { useState, useEffect } from 'react';
import LockScreen from './components/LockScreen';
import FloatingHearts from './components/FloatingHearts';
import MusicToggle from './components/MusicToggle';
import ScrollToTop from './components/ScrollToTop';
import LandingPage from './pages/LandingPage';
import MemoriesPage from './pages/MemoriesPage';
import NotesPage from './pages/NotesPage';
import TimelinePage from './pages/TimelinePage';
import FinalMessage from './pages/FinalMessage';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [testMode, setTestMode] = useState(false);
  
  // Set the unlock date to November 6, 2025 at 00:00:00
  // FOR TESTING: Change to a past date like '2025-11-01' or near future like new Date(Date.now() + 10000)
  const unlockDate = new Date('2025-11-06T00:00:00');

  useEffect(() => {
    // Check if current date is past the unlock date
    const checkUnlockStatus = () => {
      const now = new Date();
      setIsUnlocked(now >= unlockDate);
    };

    // Check immediately
    checkUnlockStatus();

    // Check every second
    const interval = setInterval(checkUnlockStatus, 1000);

    return () => clearInterval(interval);
  }, []);

  // Testing mode: Press Ctrl+Shift+U to toggle unlock for testing
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'U') {
        setTestMode(prev => !prev);
        console.log('Test mode:', !testMode ? 'UNLOCKED' : 'LOCKED');
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [testMode]);

  // Show lock screen if not unlocked yet (unless in test mode)
  if (!isUnlocked && !testMode) {
    return <LockScreen unlockDate={unlockDate} />;
  }

  // Show main content if unlocked
  return (
    <div className="relative">
      {/* Background decorations */}
      <FloatingHearts />
      
      {/* Music toggle button */}
      <MusicToggle />

      {/* Main content */}
      <main className="relative z-10">
        <LandingPage unlockDate={unlockDate} />
        <MemoriesPage />
        <NotesPage />
        <TimelinePage />
        <FinalMessage />
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-gradient-to-r from-pink-200 via-purple-200 to-pink-200 py-8 text-center">
        <p className="text-gray-700 font-poppins text-lg">
          Made with love 💝 for the most special person in my life
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Every line of code is written for you very dil se 💕
        </p>
      </footer>

      {/* Scroll to top button */}
      <ScrollToTop />
    </div>
  );
}

export default App;
