import { Suspense, lazy } from 'react';
import Navbar from './components/ui/Navbar';
import Loader from './components/ui/Loader';
import { useTheme } from './hooks/useTheme';

const Home = lazy(() => import('./pages/Home'));

export default function App() {
  useTheme(); // initializes dark/light from localStorage

  return (
    <>
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Home />
      </Suspense>
    </>
  );
}