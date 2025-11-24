import { Brain, Twitter, Github, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 relative border-t border-slate-800">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-slate-950"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 border border-blue-400/50 flex items-center justify-center">
              <Brain className="w-6 h-6 text-blue-400" />
            </div>
            <span className="text-lg font-bold tracking-wider">iNTELLIGENCE</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="Discord"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
          </div>

          <div className="text-gray-500 text-sm">
            © 2025. All rights reserved.
          </div>
        </div>

        <div className="mt-8 text-center text-gray-600 text-xs">
          <p>Built by Blockchain Dev3 Consulting</p>
        </div>
      </div>
    </footer>
  );
}
