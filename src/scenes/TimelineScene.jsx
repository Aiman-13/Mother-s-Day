import { motion } from 'framer-motion';

const events = [
  { year: '2006', title: 'My First Breath', text: 'You held me close — the world finally felt safe.' },
  { year: '2008', title: 'First Day of School', text: 'You wiped my tears and waved with the brightest smile.' },
  { year: '2019', title: 'Teenage Years', text: 'You stayed patient when I forgot how to be kind.' },
  { year: '2024', title: 'High School Graduation', text: 'Your eyes shone brighter than every spotlight.' },
  { year: 'Today', title: 'Forever Yours', text: 'I’m still your child — and always will be. ❤️' },
];

export default function TimelineScene() {
  return (
    <section className="py-24 px-4 max-w-4xl mx-auto">
      <h2 className="font-playfair text-4xl sm:text-5xl text-center shimmer-gold mb-16">
        Our Journey
      </h2>

      <div className="relative">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose via-lavender to-gold" />
        {events.map((ev, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`relative mb-12 sm:w-1/2 pl-12 sm:pl-0 ${
              i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:ml-auto sm:pl-12'
            }`}
          >
            <div className="absolute left-2 sm:left-auto sm:right-[-9px] top-3 w-4 h-4 rounded-full bg-gold ring-4 ring-rose/40 animate-pulse-soft"
              style={i % 2 !== 0 ? { left: '-9px', right: 'auto' } : {}}
            />
            <div className="glass rounded-2xl p-5">
              <span className="font-vibes text-2xl text-deepRose dark:text-gold">{ev.year}</span>
              <h3 className="font-playfair text-xl mt-1">{ev.title}</h3>
              <p className="mt-2 opacity-80">{ev.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}