import { useState } from 'react';
import GlassCard from './ui/GlassCard';

const templates = [
  (name) => `Dearest ${name},\n\nIf I had a flower for every time you made me smile, I'd walk through your garden forever. Thank you for being my first home, my safe place, and the warmest light I've ever known.\n\nForever yours,\nYour Child ❤️`,
  (name) => `My beloved ${name},\n\nYou are the song my heart hums when life gets quiet. Every kindness in me is borrowed from you. Today and always — I am because you are.\n\nWith all my love 💐`,
  (name) => `Sweet ${name},\n\nThe stars must have whispered your name into the universe so I could be lucky enough to call you Mom. Thank you for loving me — even the messy parts.\n\nYours, eternally 🌷`,
];

export default function AILetter() {
  const [name, setName] = useState('Mom');
  const [letter, setLetter] = useState('');

  const generate = () => {
    const pick = templates[Math.floor(Math.random() * templates.length)];
    setLetter(pick(name || 'Mom'));
  };

  return (
    <section className="py-20 px-4 max-w-2xl mx-auto">
      <h2 className="font-playfair text-4xl sm:text-5xl text-center shimmer-gold mb-8">
        Write Mom a Letter 💌
      </h2>
      <GlassCard>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Mom's name"
          className="w-full px-4 py-3 rounded-full bg-white/40 dark:bg-white/10 outline-none focus:ring-2 ring-rose"
        />
        <button
          onClick={generate}
          className="mt-4 w-full py-3 rounded-full bg-gradient-to-r from-rose to-lavender text-white font-medium hover:opacity-90 transition"
        >
          ✨ Generate Letter
        </button>
        {letter && (
          <pre className="mt-6 whitespace-pre-wrap font-vibes text-xl leading-relaxed text-deepRose dark:text-cream">
            {letter}
          </pre>
        )}
      </GlassCard>
    </section>
  );
}