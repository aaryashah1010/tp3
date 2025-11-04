import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { calculateTimeLeft, formatTimeUnit } from '../utils/countdown';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  const isBirthday = timeLeft.days === 0 && timeLeft.hours === 0 && 
                     timeLeft.minutes === 0 && timeLeft.seconds === 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center gap-8 my-12"
    >
      {isBirthday ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 1 }}
          className="text-center"
        >
          <h2 className="text-6xl font-dancing font-bold text-pink-600 animate-glow">
            🎉 It's Your Birthday! 🎉
          </h2>
        </motion.div>
      ) : (
        <>
          <h3 className="text-2xl md:text-3xl font-poppins font-semibold text-gray-700 text-center">
            Time Until Your Special Day ✨
          </h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {timeUnits.map((unit, index) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 md:p-8 min-w-[100px] md:min-w-[140px] text-center transform hover:scale-110 transition-transform duration-300"
              >
                <motion.div
                  key={unit.value}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-4xl md:text-6xl font-bold text-pink-600 font-poppins mb-2 animate-glow"
                >
                  {formatTimeUnit(unit.value)}
                </motion.div>
                <div className="text-sm md:text-lg text-gray-600 font-medium">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
};

export default CountdownTimer;
