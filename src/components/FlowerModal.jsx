import { motion, AnimatePresence } from 'framer-motion';

export default function FlowerModal({ memory, onClose }) {
  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.85, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-3xl p-4 sm:p-6 lg:p-8 w-full max-w-[92vw] sm:max-w-xl lg:max-w-2xl max-h-[92vh] overflow-y-auto"
          >
            <div className="w-full mb-4 rounded-2xl bg-black/40 overflow-hidden h-[48vh] sm:h-[56vh] lg:h-[62vh]">
              {memory.video ? (
                <video
                  className="w-full h-full object-contain"
                  src={memory.video}
                  controls
                  playsInline
                  preload="metadata"
                />
              ) : memory.image ? (
                <img
                  src={memory.image}
                  alt={memory.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div
                  className="w-full h-full bg-gradient-to-br"
                  style={{ background: `linear-gradient(135deg, ${memory.color}, #fff)` }}
                />
              )}
            </div>
            <h3 className="font-playfair text-2xl text-deepRose dark:text-gold mb-2">
              {memory.title}
            </h3>
            <p className="font-vibes text-lg sm:text-xl mb-4 leading-relaxed">{memory.note}</p>
            {memory.audio && (
              <audio
                className="w-full mb-2"
                src={memory.audio}
                controls
                preload="none"
              />
            )}
            <button
              onClick={onClose}
              className="mt-4 w-full py-2 rounded-full bg-rose/70 text-white font-medium hover:bg-rose transition"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}