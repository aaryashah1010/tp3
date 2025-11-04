import { motion } from 'framer-motion';
import { useState } from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';
import siteData from '../data/siteData.json';
import { fadeIn, fadeInUp, scaleIn } from '../utils/animations';

const FinalMessage = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const { width, height } = useWindowSize();

  const celebrateHandler = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 10000);
  };

  return (
    <section id="final" className="min-h-screen flex items-center justify-center px-4 py-20 relative">
      {showConfetti && (
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={500}
          gravity={0.3}
        />
      )}

      {/* Animated balloons */}
      <motion.div
        animate={{ y: [-20, -40, -20] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-10 left-10 text-7xl"
      >
        🎈
      </motion.div>
      <motion.div
        animate={{ y: [-30, -50, -30] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-10 right-10 text-7xl"
      >
        🎈
      </motion.div>

      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center z-10"
      >
        <motion.div
          variants={scaleIn}
          className="mb-12"
        >
          <span className="text-9xl animate-float">🎂</span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-6xl md:text-8xl font-dancing font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 mb-8 animate-glow"
        >
          {siteData.finalMessage.title}
        </motion.h1>

        <motion.div
          variants={fadeInUp}
          className="glass rounded-3xl p-10 md:p-16 mb-12"
        >
          <p className="text-xl md:text-2xl text-gray-700 font-poppins leading-relaxed mb-8">
            {siteData.finalMessage.message}
          </p>
          <p className="text-2xl md:text-3xl font-great-vibes text-pink-600 italic">
            {siteData.finalMessage.quote}
          </p>
        </motion.div>

        <motion.button
          variants={scaleIn}
          onClick={celebrateHandler}
          className="px-16 py-5 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 text-white font-poppins font-bold text-xl rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          🎉 Celebrate! 🎉
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-16"
        >
          <p className="text-3xl mb-4">🎁</p>
          <p className="text-gray-500 font-poppins">
            Wishing you the happiest birthday filled with love, laughter, and endless joy!
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FinalMessage;
