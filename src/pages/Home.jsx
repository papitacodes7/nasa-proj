import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';

const Home = () => {
  const navigate = useNavigate();

  const handleSearch = (query) => {
    navigate('/explore', { state: { searchQuery: query } });
  };

  const navigationButtons = [
    {
      title: '🔍 Explore by Topic',
      description: 'Browse research papers by category and subject matter',
      path: '/explore'
    },
    {
      title: '📊 Knowledge Map',
      description: 'Visualize connections between research topics',
      path: '/knowledge-map'
    },
    {
      title: '📑 All Publications',
      description: 'Access the complete database of space biology studies',
      path: '/explore'
    }
  ];

  return (
    <div className="min-h-screen stars-bg" style={{ background: 'radial-gradient(ellipse at bottom, #1A1F35 0%, #0A0E27 100%)' }}>
      {/* Hero Section */}
      <div className="container mx-auto px-6 pt-10 pb-20">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-6 relative">
            <svg className="w-24 h-24 md:w-32 md:h-32 mx-auto text-nasa-red animate-float" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1L21.5 19H2.5L12 1z" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-2xl md:text-3xl font-bold">NASA</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="text-white">Space Biology</span>
            <span className="block bg-gradient-to-r from-nasa-blue to-nasa-red text-transparent bg-clip-text">
              Knowledge Engine
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Explore 600+ space bioscience studies with AI-powered insights
          </p>
        </div>

        {/* Search Section */}
        <div className="mb-20 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="max-w-4xl mx-auto glass-card p-3">
            <SearchBar onSearch={handleSearch} />
          </div>
          <p className="text-center text-gray-400 mt-4">
            Try: "microgravity effects on bone density" or "plant growth in space"
          </p>
        </div>

        {/* Navigation Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {navigationButtons.map((button, index) => (
            <div
              key={index}
              onClick={() => navigate(button.path)}
              className="card cursor-pointer hover:shadow-glow animate-slide-up"
              style={{ 
                animationDelay: `${0.4 + index * 0.2}s`,
                backgroundImage: 'linear-gradient(to bottom right, rgba(26, 31, 53, 0.8), rgba(10, 14, 39, 0.8))'
              }}
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <span className="mr-3 text-2xl">{button.title.split(' ')[0]}</span>
                <span>{button.title.split(' ').slice(1).join(' ')}</span>
              </h3>
              <p className="text-gray-300 mb-8">
                {button.description}
              </p>
              <div className="flex items-center font-medium text-nasa-blue transition-all duration-300 hover:text-nasa-red group">
                <span>Get Started</span>
                <svg className="ml-2 w-5 h-5 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-24 mb-8 animate-fade-in" style={{ animationDelay: '1s' }}>
          <div className="max-w-5xl mx-auto glass-card p-8">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div className="transform hover:scale-110 transition-transform duration-300">
                <div className="text-4xl font-bold mb-3 text-nasa-red">600+</div>
                <div className="text-gray-300">Research Papers</div>
              </div>
              <div className="transform hover:scale-110 transition-transform duration-300">
                <div className="text-4xl font-bold mb-3 text-nasa-blue">50+</div>
                <div className="text-gray-300">Research Topics</div>
              </div>
              <div className="transform hover:scale-110 transition-transform duration-300">
                <div className="text-4xl font-bold mb-3 text-nasa-red">25+</div>
                <div className="text-gray-300">Years of Data</div>
              </div>
              <div className="transform hover:scale-110 transition-transform duration-300">
                <div className="text-4xl font-bold mb-3 text-nasa-blue flex items-center justify-center">
                  <svg className="w-8 h-8 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                  </svg>
                  <span>AI</span>
                </div>
                <div className="text-gray-300">Powered Insights</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;