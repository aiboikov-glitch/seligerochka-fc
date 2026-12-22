import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MatchCentre } from './components/MatchCentre';
import { SquadSection } from './components/SquadSection';
import { NewsAndTrophies } from './components/NewsAndTrophies';
import { AboutAndJoin } from './components/AboutAndJoin';

export function App() {
  return (
    <div className="min-h-screen bg-[#050C1B] text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <MatchCentre />
        <SquadSection />
        <NewsAndTrophies />
        <AboutAndJoin />
      </main>
    </div>
  );
}

export default App;
