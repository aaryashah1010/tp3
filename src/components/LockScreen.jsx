import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { calculateTimeLeft, formatTimeUnit } from '../utils/countdown';

const LockScreen = ({ unlockDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(unlockDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(unlockDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [unlockDate]);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days, icon: '📅' },
    { label: 'Hours', value: timeLeft.hours, icon: '⏰' },
    { label: 'Minutes', value: timeLeft.minutes, icon: '⏱️' },
    { label: 'Seconds', value: timeLeft.seconds, icon: '⚡' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-20"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, -100, window.innerHeight + 100],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {['💝', '💕', '🎉', '🎂', '🎈', '✨', '🌟', '💖'][Math.floor(Math.random() * 8)]}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto px-6"
      >
        {/* Lock icon with pulse animation */}
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-center mb-8"
        >
          <div className="text-8xl mb-4">🔒</div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl font-dancing font-bold text-center mb-4 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          Something Special Awaits! ✨
        </motion.h1>

        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl text-center text-gray-700 font-poppins mb-12"
        >
          This surprise unlocks on <span className="font-bold text-pink-600">November 6th, 2025</span>
        </motion.p>

        {/* Countdown display */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.7, type: "spring" }}
          className="glass rounded-3xl p-8 md:p-12 mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-gray-700 text-center mb-8">
            Time Until Unlock 🎁
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {timeUnits.map((unit, index) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="bg-gradient-to-br from-pink-200 to-purple-200 rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="text-3xl mb-2">{unit.icon}</div>
                <motion.div
                  key={unit.value}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-5xl md:text-6xl font-bold text-pink-600 font-poppins mb-2"
                >
                  {formatTimeUnit(unit.value)}
                </motion.div>
                <div className="text-sm md:text-base text-gray-700 font-medium">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-center"
        >
          <p className="text-lg md:text-xl text-gray-600 font-poppins italic">
            "Patience makes the heart grow fonder..." 💝
          </p>
          <p className="text-md text-gray-500 mt-4">
            Something amazing is coming your way! ✨
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LockScreen;
