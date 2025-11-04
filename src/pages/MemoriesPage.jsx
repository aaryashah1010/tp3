import { motion } from 'framer-motion';
import MemoryCard from '../components/MemoryCard';
import memories from '../data/memories.json';
import { fadeInUp, staggerContainer } from '../utils/animations';

const MemoriesPage = () => {
  return (
    <section id="memories" className="min-h-screen px-4 py-20">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-dancing font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-4">
          Our Beautiful Memories 📸
        </h2>
        <p className="text-xl text-gray-600 font-poppins max-w-2xl mx-auto">
          Every moment captured, every smile shared - these are the treasures of our journey together
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {memories.map((memory, index) => (
          <MemoryCard key={memory.id} memory={memory} index={index} />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-16"
      >
        <p className="text-gray-500 font-poppins italic">
          💡 Tip: Click on any photo to see the memory behind it!
        </p>
      </motion.div>
    </section>
  );
};

export default MemoriesPage;
