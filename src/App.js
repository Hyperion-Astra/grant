import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <MissionSection />
    </div>
  );
}

export default App;
