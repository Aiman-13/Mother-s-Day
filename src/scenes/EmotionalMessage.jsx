import { motion } from 'framer-motion';

export default function EmotionalMessage() {
  return (
    <section className="relative py-32 px-4 flex items-center justify-center text-center overflow-hidden">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="relative z-10 max-w-3xl"
      >
        <div className="text-7xl mb-6 animate-pulse-soft">💗</div>
        <h2 className="font-playfair text-3xl sm:text-5xl shimmer-gold leading-snug">
          “A mother’s love is the heartbeat of the home.”
        </h2>
        <p className="mt-6 font-vibes text-2xl opacity-90">
          Thank you for every silent sacrifice, every hug, every prayer.
        </p>
      </motion.div>

      {/* glow ambient */}
      <div className="absolute inset-0 bg-gradient-radial from-rose/30 via-transparent to-transparent blur-3xl" />
    </section>
  );
}