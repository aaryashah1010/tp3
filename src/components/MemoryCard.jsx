import { motion } from 'framer-motion';
import { useState } from 'react';

const MemoryCard = ({ memory, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative h-80 cursor-pointer group perspective"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of card */}
        <div
          className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-xl"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <img
            src={memory.image}
            alt={memory.caption}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
            <div className="text-white">
              <p className="text-sm font-medium opacity-90">{memory.date}</p>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div
          className="absolute w-full h-full backface-hidden rounded-2xl glass p-6 flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="text-center">
            <p className="text-gray-700 font-poppins text-lg leading-relaxed">
              {memory.caption}
            </p>
            <p className="text-pink-500 font-semibold mt-4 text-sm">
              {memory.date}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MemoryCard;
