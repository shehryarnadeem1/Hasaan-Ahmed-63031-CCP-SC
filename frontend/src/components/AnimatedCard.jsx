import { motion } from 'framer-motion';
import { cardVariants } from '../animations/motionVariants';

const AnimatedCard = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      transition={{ delay }}
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;

