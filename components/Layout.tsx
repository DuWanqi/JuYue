import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Search, Menu, Flower, Github, Code, X } from 'lucide-react';

const Layout: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navClass = (path: string) => `text-sm font-medium transition-colors ${
    isActive(path) 
      ? 'text-ink font-bold border-b-2 border-primary pb-0.5' 
      : 'text-ink-light hover:text-primary'
  }`;

  return (
    <div className="min-h-screen flex flex-col bg-paper-texture">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-background-light/95 backdrop-blur-sm border-b border-primary/20 px-4 md:px-10 py-3 shadow-sm">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="size-8 flex items-center justify-center text-primary border border-primary/30 rounded-full p-1 group-hover:bg-primary group-hover:text-white transition-colors">
              <Flower size={20} />
            </div>
            <h2 className="text-ink text-2xl font-calligraphy leading-tight tracking-wide">掬月诗刊</h2>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-9">
            <Link to="/" className={navClass('/')}>首页</Link>
            <Link to="/library" className={navClass('/library')}>诗集库</Link>
            <Link to="/authors" className={navClass('/authors')}>作者</Link>
            <Link to="#" className="text-ink-light hover:text-primary text-sm font-medium transition-colors">关于我们</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-white/50 border border-primary/30 rounded-full px-3 py-1.5 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20 transition-all w-64">
              <Search size={16} className="text-ink-lighter" />
              <input 
                type="text" 
                placeholder="搜索诗词、作者..." 
                className="bg-transparent border-none outline-none text-sm ml-2 w-full text-ink placeholder:text-ink-lighter font-kaiti"
              />
            </div>
            
            <button className="hidden sm:flex items-center justify-center size-9 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors">
              <Code size={18} />
            </button>

            <button 
              className="lg:hidden flex items-center justify-center text-ink"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-background-light border-b border-primary/20 p-4 shadow-lg flex flex-col gap-4 animate-in slide-in-from-top-2">
            <Link to="/" className="block py-2 text-ink hover:text-primary font-medium" onClick={() => setIsMobileMenuOpen(false)}>首页</Link>
            <Link to="/library" className="block py-2 text-ink hover:text-primary font-medium" onClick={() => setIsMobileMenuOpen(false)}>诗集库</Link>
            <Link to="/authors" className="block py-2 text-ink hover:text-primary font-medium" onClick={() => setIsMobileMenuOpen(false)}>作者</Link>
             <div className="flex items-center bg-white border border-primary/30 rounded-full px-3 py-2">
              <Search size={16} className="text-ink-lighter" />
              <input 
                type="text" 
                placeholder="搜索..." 
                className="bg-transparent border-none outline-none text-sm ml-2 w-full font-kaiti"
              />
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-primary/20 bg-background-light py-12 mt-auto relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="max-w-[960px] mx-auto px-4 flex flex-col items-center text-center gap-8 relative z-10">
          <div className="flex flex-col items-center gap-4">
            <div className="size-12 flex items-center justify-center text-primary border-2 border-primary/30 rounded-full p-2">
              <Flower size={28} />
            </div>
            <h2 className="text-3xl font-calligraphy text-ink mt-2">掬月诗刊</h2>
            <p className="font-kaiti text-ink-light max-w-md text-lg italic">
               " 以诗会友，以文载道 "
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-ink-light font-serif">
            <Link to="#" className="hover:text-primary transition-colors">关于我们</Link>
            <Link to="#" className="hover:text-primary transition-colors">联系方式</Link>
            <Link to="#" className="hover:text-primary transition-colors">隐私政策</Link>
            <Link to="#" className="hover:text-primary transition-colors">版权声明</Link>
          </div>

          <div className="flex flex-col items-center gap-4 w-full">
            <div className="w-32 h-px bg-primary/30 my-2"></div>
            <a 
              href="https://github.com/yourusername/juyue-poetry" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2 rounded-full border border-ink/10 bg-white hover:bg-primary hover:text-white hover:border-primary transition-all text-ink text-sm font-bold shadow-sm group"
            >
              <Github size={18} />
              GitHub Repository
            </a>
            <p className="text-xs text-gray-400 font-kaiti mt-4">
              © 2024 Juyue Poetry Society. All rights reserved. <br/>
              Maintained by the community via GitHub.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;