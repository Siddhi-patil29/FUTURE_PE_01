import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080B16] py-12 text-sm text-[#A5AEC3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8857FF] to-[#45B8FF] text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <span className="font-display font-bold text-white">COPYCRAFT AI</span>
            <p className="text-xs text-[#A5AEC3]">Your Business. Your Voice. Your Website.</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/generator" className="hover:text-white transition-colors">
            Generator
          </Link>
          <Link to="/prompts" className="hover:text-white transition-colors">
            Prompt Library
          </Link>
          <Link to="/how-it-works" className="hover:text-white transition-colors">
            How It Works
          </Link>
          <Link to="/about" className="hover:text-white transition-colors">
            About
          </Link>
        </nav>

        <p className="text-xs text-[#A5AEC3]/70">
          &copy; {new Date().getFullYear()} CopyCraft AI. Built with React &amp; Gemini AI.
        </p>
      </div>
    </footer>
  );
}
