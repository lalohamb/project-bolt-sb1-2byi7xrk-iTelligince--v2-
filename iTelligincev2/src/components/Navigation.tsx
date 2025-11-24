import { Link } from 'react-router-dom';
import WalletConnect from './WalletConnect';

export default function Navigation() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-20 bg-black/30 backdrop-blur-sm border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img
            src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=799,fit=crop/6iW1n07qfRyFLXOC/intelligence-logo-xN2k7hu5fWh84zQM.png"
            alt="Intelligence Logo"
            className="w-10 h-10 object-contain"
          />
          <img
            src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/6iW1n07qfRyFLXOC/intelligence-text-yRjvHo2UhQ4aqS9e.png"
            alt="Intelligence Text"
            className="h-6 object-contain"
          />
        </Link>
        <div className="flex items-center gap-4">
          <WalletConnect />
          <Link
            to="/"
            className="border-2 border-blue-500 hover:bg-blue-500/20 px-6 py-2 font-semibold transition-all duration-300 text-sm"
          >
            BACK TO HOME
          </Link>
        </div>
      </div>
    </nav>
  );
}
