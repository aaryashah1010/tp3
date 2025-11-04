import { motion } from 'framer-motion';
import CountdownTimer from '../components/CountdownTimer';
import siteData from '../data/siteData.json';
import { fadeIn, fadeInUp } from '../utils/animations';

const LandingPage = ({ unlockDate }) => {
  const scrollToMemories = () => {
    document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
  };

  // Check if site has been unlocked (date is past the unlock date)
  const isUnlocked = new Date() >= unlockDate;

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative">
      {/* Decorative elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-20 left-10 text-6xl opacity-20"
      >
        🎈
      </motion.div>
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -180, -360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-20 right-10 text-6xl opacity-20"
      >
        🎀
      </motion.div>

      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="text-center max-w-4xl z-10"
      >
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="mb-8"
        >
          <span className="text-8xl md:text-9xl">🎂</span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-5xl md:text-7xl font-dancing font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 mb-6 animate-glow"
        >
          {siteData.landingPage.title}
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-xl md:text-2xl font-poppins text-gray-600 mb-12"
        >
          {siteData.landingPage.subtitle}
        </motion.p>

        {/* Only show countdown if site hasn't been unlocked yet */}
        {!isUnlocked && <CountdownTimer targetDate={siteData.birthdayDate} />}

        <motion.button
          variants={fadeInUp}
          onClick={scrollToMemories}
          className="mt-12 px-12 py-4 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 text-white font-poppins font-semibold text-lg rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {siteData.landingPage.buttonText} ✨
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 text-4xl opacity-50"
      >
        ⬇️
      </motion.div>
    </section>
  );
};

export default LandingPage;
