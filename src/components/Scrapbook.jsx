import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const pages = [
  { title: 'Chapter One', text: 'The day you became my whole world…', emoji: '🌷' },
  { title: 'Chapter Two', text: 'You were my first teacher, my first hero.', emoji: '📚' },
  { title: 'Chapter Three', text: 'Through every storm, your love stayed.', emoji: '🌧️' },
  { title: 'Chapter Four', text: 'And here we are — still writing our story.', emoji: '✨' },
];

export default function Scrapbook() {
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);

  const turn = (n) => {
    setDir(n);
    setPage((p) => Math.max(0, Math.min(pages.length - 1, p + n)));
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <h2 className="font-playfair text-4xl sm:text-5xl text-center shimmer-gold mb-10">
        Our Scrapbook
      </h2>

      <div className="relative w-full max-w-2xl aspect-[4/3] perspective-[1500px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={page}
            custom={dir}
            initial={{ rotateY: dir > 0 ? 90 : -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: dir > 0 ? -90 : 90, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 glass rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center text-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span className="text-6xl mb-4">{pages[page].emoji}</span>
            <h3 className="font-playfair text-3xl text-deepRose dark:text-gold mb-4">
              {pages[page].title}
            </h3>
            <p className="font-vibes text-2xl sm:text-3xl max-w-md leading-snug">
              {pages[page].text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={() => turn(-1)}
          disabled={page === 0}
          className="glass px-5 py-2 rounded-full disabled:opacity-40"
        >← Prev</button>
        <span className="self-center font-poppins">{page + 1} / {pages.length}</span>
        <button
          onClick={() => turn(1)}
          disabled={page === pages.length - 1}
          className="glass px-5 py-2 rounded-full disabled:opacity-40"
        >Next →</button>
      </div>
    </section>
  );
}