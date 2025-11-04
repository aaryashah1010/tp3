import { motion } from 'framer-motion';
import { slideInLeft, slideInRight } from '../utils/animations';

const TimelineItem = ({ item, index }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className={`flex items-center w-full mb-16 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
      {/* Content */}
      <motion.div
        variants={isLeft ? slideInLeft : slideInRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-5/12"
      >
        <div className="glass rounded-3xl p-6 hover:shadow-2xl transition-all duration-300">
          <div className="text-pink-500 font-semibold mb-2">{item.date}</div>
          <h3 className="text-2xl font-dancing font-bold text-gray-800 mb-3">
            {item.title}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-4">{item.description}</p>
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-48 object-cover rounded-2xl"
          />
        </div>
      </motion.div>

      {/* Center dot */}
      <div className="w-2/12 flex justify-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full border-4 border-white shadow-lg z-10"
        />
      </div>

      {/* Empty space on other side */}
      <div className="w-5/12" />
    </div>
  );
};

export default TimelineItem;
