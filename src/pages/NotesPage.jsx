import { motion } from 'framer-motion';
import NoteCard from '../components/NoteCard';
import notes from '../data/notes.json';
import { fadeInUp, staggerContainer } from '../utils/animations';

const NotesPage = () => {
  return (
    <section id="notes" className="min-h-screen px-4 py-20 relative">
      {/* Decorative hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 text-5xl opacity-10"
        >
          💕
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 text-5xl opacity-10"
        >
          💖
        </motion.div>
      </div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10"
      >
        <h2 className="text-5xl md:text-6xl font-dancing font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-4">
         Letters to You 💌
        </h2>
        <p className="text-xl text-gray-600 font-poppins max-w-2xl mx-auto">
          Words from my heart, written just for you - each one a testament to how much you mean to me
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10"
      >
        {notes.map((note, index) => (
          <NoteCard key={note.id} note={note} index={index} />
        ))}
      </motion.div>
    </section>
  );
};

export default NotesPage;
