const About = () => {
  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "Project Lead & Space Biologist",
      expertise: "Microgravity effects on human physiology",
      image: "👩‍🚀"
    },
    {
      name: "Alex Rodriguez",
      role: "AI/ML Engineer",
      expertise: "Natural language processing & data analysis",
      image: "👨‍💻"
    },
    {
      name: "Dr. Maria Santos",
      role: "Data Scientist",
      expertise: "Research database design & visualization",
      image: "👩‍🔬"
    },
    {
      name: "James Thompson",
      role: "Frontend Developer",
      expertise: "User experience & interface design",
      image: "👨‍🎨"
    }
  ];

  const features = [
    {
      icon: "🔍",
      title: "Intelligent Search",
      description: "Natural language queries powered by advanced AI to find relevant research across 600+ studies."
    },
    {
      icon: "🗺️",
      title: "Knowledge Mapping",
      description: "Interactive visualization showing connections between research topics and identifying collaboration opportunities."
    },
    {
      icon: "💡",
      title: "Gap Analysis",
      description: "AI-powered identification of research gaps and recommendations for future experiments."
    },
    {
      icon: "📊",
      title: "Impact Assessment",
      description: "Automated analysis of research impact and significance for space exploration missions."
    }
  ];

  return (
    <div className="min-h-screen bg-space-dark">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="page-header text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold text-white mb-6">About the Project</h1>
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute -left-10 -top-10 text-nasa-red opacity-30 text-9xl font-bold">
              NASA
            </div>
            <p className="text-xl text-gray-300 leading-relaxed relative z-10">
              The NASA Space Biology Knowledge Engine is an AI-powered platform designed to accelerate 
              space biology research by making decades of scientific knowledge easily accessible and actionable.
            </p>
          </div>
        </div>

        {/* Problem Statement */}
        <div className="mb-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">The Challenge</h2>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-nasa-red w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white text-sm font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Information Overload</h3>
                      <p className="text-gray-300">
                        Over 600 space biology studies exist, but researchers struggle to find relevant work 
                        across different disciplines and time periods.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-nasa-blue w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white text-sm font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Research Gaps</h3>
                      <p className="text-gray-300">
                        Critical knowledge gaps remain unidentified, leading to duplicated efforts 
                        and missed opportunities for breakthrough discoveries.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-nasa-red w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white text-sm font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">Mission Planning</h3>
                      <p className="text-gray-300">
                        Mars mission planning requires synthesizing knowledge from multiple research areas, 
                        but no unified platform exists to facilitate this integration.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card">
                <h3 className="text-nasa-blue font-semibold mb-4">Mission Impact</h3>
                <div className="space-y-4">
                  <div className="bg-nasa-blue/10 border border-nasa-blue rounded-lg p-4">
                    <div className="text-2xl font-bold text-white mb-2">2030s</div>
                    <p className="text-gray-300 text-sm">
                      Planned Mars missions will require comprehensive understanding of long-term space biology effects
                    </p>
                  </div>
                  <div className="bg-nasa-red/10 border border-nasa-red rounded-lg p-4">
                    <div className="text-2xl font-bold text-white mb-2">3 Years</div>
                    <p className="text-gray-300 text-sm">
                      Typical Mars mission duration, requiring unprecedented biological research synthesis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Solution Features */}
        <div className="mb-24">
          <div className="section-title text-center">Our Solution</div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="card text-center relative overflow-hidden group animate-slide-up"
                style={{ animationDelay: `${0.15 * index}s` }}
              >
                {/* Background glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-nasa-blue/20 to-nasa-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                
                {/* Icon with special styling */}
                <div className="relative z-10 transform transition-transform duration-500 group-hover:scale-110 mb-6">
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-nasa-blue to-nasa-red text-white text-3xl">
                    {feature.icon}
                  </div>
                </div>
                
                <h3 className="text-white font-bold text-xl mb-4 relative z-10">{feature.title}</h3>
                
                <p className="text-gray-300 text-sm relative z-10">{feature.description}</p>
                
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-nasa-blue to-nasa-red group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Technology Stack</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="card text-center">
                <h3 className="text-nasa-blue font-semibold mb-4">Frontend</h3>
                <div className="space-y-2 text-gray-300">
                  <p>React + Vite</p>
                  <p>TailwindCSS</p>
                  <p>React Router</p>
                  <p>Interactive Visualizations</p>
                </div>
              </div>
              <div className="card text-center">
                <h3 className="text-nasa-blue font-semibold mb-4">AI/ML Pipeline</h3>
                <div className="space-y-2 text-gray-300">
                  <p>Natural Language Processing</p>
                  <p>Knowledge Graph Analysis</p>
                  <p>Research Gap Detection</p>
                  <p>Impact Prediction</p>
                </div>
              </div>
              <div className="card text-center">
                <h3 className="text-nasa-blue font-semibold mb-4">Data Sources</h3>
                <div className="space-y-2 text-gray-300">
                  <p>NASA Life Sciences Database</p>
                  <p>PubMed Integration</p>
                  <p>ISS Research Archive</p>
                  <p>Space Biology Publications</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <div className="section-title text-center">Meet the Team</div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="glass-card p-6 text-center transform transition-all duration-500 hover:-translate-y-2 hover:shadow-glow animate-slide-up"
                style={{ animationDelay: `${0.2 * index}s` }}
              >
                <div className="flex items-center justify-center mb-6">
                  <div className="text-8xl bg-gradient-to-br from-nasa-blue to-nasa-red rounded-full w-24 h-24 flex items-center justify-center">
                    <span className="transform hover:scale-125 transition-transform duration-300">{member.image}</span>
                  </div>
                </div>
                <h3 className="text-white font-bold text-xl mb-2">{member.name}</h3>
                <div className="badge badge-blue mb-3">{member.role}</div>
                <p className="text-gray-300 text-sm">"{member.expertise}"</p>
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-center space-x-3">
                  <button className="text-gray-400 hover:text-white">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </button>
                  <button className="text-gray-400 hover:text-white">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </button>
                  <button className="text-gray-400 hover:text-white">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Development Timeline</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-nasa-blue"></div>
              
              <div className="space-y-8">
                <div className="flex items-center">
                  <div className="bg-nasa-blue w-4 h-4 rounded-full mr-6"></div>
                  <div className="card flex-1">
                    <h3 className="text-white font-semibold mb-2">Phase 1: Data Integration (Complete)</h3>
                    <p className="text-gray-400 text-sm">Collected and structured 600+ research papers from NASA databases</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-nasa-red w-4 h-4 rounded-full mr-6"></div>
                  <div className="card flex-1">
                    <h3 className="text-white font-semibold mb-2">Phase 2: AI Development (In Progress)</h3>
                    <p className="text-gray-400 text-sm">Building NLP models for knowledge extraction and gap analysis</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-gray-600 w-4 h-4 rounded-full mr-6"></div>
                  <div className="card flex-1">
                    <h3 className="text-white font-semibold mb-2">Phase 3: Advanced Features (Planned)</h3>
                    <p className="text-gray-400 text-sm">Collaboration tools, automated literature reviews, and mission planning integration</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-nasa-blue to-nasa-red rounded-lg p-12 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Explore?</h2>
          <p className="text-xl text-gray-200 mb-8">
            Start discovering connections in space biology research that could shape the future of space exploration.
          </p>
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => window.location.href = '/explore'}
              className="bg-white text-nasa-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Exploring
            </button>
            <button 
              onClick={() => window.location.href = '/knowledge-gap'}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-nasa-blue transition-colors"
            >
              Find Research Gaps
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;