import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Knowledge Map', path: '/knowledge-map' },
    { name: 'Knowledge Gap', path: '/knowledge-gap' },
    { name: 'About', path: '/about' }
  ];

  return (
    <nav className="bg-nasa-gray bg-opacity-90 backdrop-blur-md border-b border-gray-600 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white flex items-center group">
          <span className="mr-3 text-nasa-red group-hover:animate-pulse-slow">🚀</span>
          <span className="bg-gradient-to-r from-white to-gray-300 inline-block text-transparent bg-clip-text">
            NASA Space Biology
          </span>
        </Link>
        
        <div className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                location.pathname === item.path
                  ? 'bg-nasa-blue text-white shadow-glow'
                  : 'text-gray-300 hover:text-white hover:bg-space-light'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
        
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button 
            className="text-gray-300 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 px-2 pt-2 pb-4 space-y-1 animate-fade-in bg-space-light rounded-lg">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`block px-4 py-3 rounded-md text-base font-medium ${
                location.pathname === item.path
                  ? 'bg-nasa-blue text-white'
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;