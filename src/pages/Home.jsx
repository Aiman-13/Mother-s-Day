import HeroScene from '../scenes/HeroScene';
import MemoryGarden from '../scenes/MemoryGarden';
import Scrapbook from '../components/Scrapbook';
import TimelineScene from '../scenes/TimelineScene';
import EmotionalMessage from '../scenes/EmotionalMessage';
import CelebrationScene from '../scenes/CelebrationScene';
import AILetter from '../components/AlLetter';
import FallingPetals from '../components/FallingPetals';

export default function Home() {
  return (
    <main className="relative">
      <FallingPetals />
      <HeroScene />
      <MemoryGarden />
      <Scrapbook />
      <TimelineScene />
      <EmotionalMessage />
      <AILetter />
      <CelebrationScene />
    </main>
  );
}