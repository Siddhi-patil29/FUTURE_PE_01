import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { useTheme } from './hooks/useTheme';
import Home from './pages/Home';
import Generator from './pages/Generator';
import PromptLibrary from './pages/PromptLibrary';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#080B16] text-[#F8FAFC] transition-colors">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/generator" element={<Generator />} />
            <Route path="/prompts" element={<PromptLibrary />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
