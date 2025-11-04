import { motion } from 'framer-motion';
import TimelineItem from '../components/TimelineItem';
import timeline from '../data/timeline.json';
import { fadeInUp } from '../utils/animations';

const TimelinePage = () => {
  return (
    <section id="timeline" className="min-h-screen px-4 py-20">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-6xl font-dancing font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mb-4">
          Journey till now 🌟
        </h2>
        <p className="text-xl text-gray-600 font-poppins max-w-2xl mx-auto">
          Thode bakchodi dekh le kya kya hua hai and some more memories
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto relative">
        {/* Center line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-300 via-purple-300 to-pink-300 rounded-full" />

        {/* Timeline items */}
        {timeline.map((item, index) => (
          <TimelineItem key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
};

export default TimelinePage;
