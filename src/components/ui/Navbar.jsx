import { motion } from 'framer-motion';
import MusicToggle from './MusicToggle';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-5 py-2 flex items-center gap-3 sm:gap-5"
    >
      <span className="font-vibes text-xl sm:text-2xl text-gold">
        Mom ❤️
      </span>
      <MusicToggle />
    </motion.nav>
  );
}