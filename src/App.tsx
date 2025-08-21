import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Projects from './pages/Projects';
import Branches from './pages/Branches';
import Standards from './pages/Standards';
import Contact from './pages/Contact';
import CuddaloreDirections from './pages/CuddaloreDirections';
import PanrutiDirections from './pages/PanrutiDirections';
import VirudhachalamBranch from './pages/VirudhachalamBranch';

function App() {
  return (
    <MantineProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/standards" element={<Standards />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cuddalore-directions" element={<CuddaloreDirections />} />
            <Route path="/panruti-directions" element={<PanrutiDirections />} />
            <Route path="/virudhachalam-directions" element={<VirudhachalamBranch />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </MantineProvider>
  );
}

export default App;
