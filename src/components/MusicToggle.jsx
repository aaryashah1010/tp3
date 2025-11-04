import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      {/* Note: Add your music file to /public folder and update src */}
      <audio ref={audioRef} loop>
        {/* <source src="/music/background.mp3" type="audio/mpeg" /> */}
      </audio>

      <motion.button
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        onClick={toggleMusic}
        className="fixed top-8 right-8 z-50 w-14 h-14 glass rounded-full flex items-center justify-center text-2xl hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.1, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
      >
        {isPlaying ? '🔊' : '🔇'}
      </motion.button>
    </>
  );
};

export default MusicToggle;
