import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Web3Provider } from './contexts/Web3Context';
import Home from './pages/Home';
import NFTCollection from './pages/NFTCollection';
import Mint from './pages/Mint';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';

function App() {
  return (
    <AuthProvider>
      <Web3Provider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nft-collection" element={<NFTCollection />} />
            <Route path="/mint" element={<Mint />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/marketplace" element={<Marketplace />} />
          </Routes>
        </Router>
      </Web3Provider>
    </AuthProvider>
  );
}

export default App;
