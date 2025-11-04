import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/animations';

const NoteCard = ({ note, index }) => {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
    >
      <div className="flex items-start gap-4 mb-4">
        <span className="text-4xl">💌</span>
        <h3 className="text-2xl font-dancing font-bold text-pink-600 flex-1">
          {note.title}
        </h3>
      </div>
      <p className="text-gray-700 font-poppins leading-relaxed text-lg">
        {note.content}
      </p>
    </motion.div>
  );
};

export default NoteCard;
