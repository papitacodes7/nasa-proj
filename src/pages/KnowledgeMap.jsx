import { useState, useEffect } from 'react';

// Enhanced interactive network visualization
const NetworkVisualization = () => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [activeConnections, setActiveConnections] = useState([]);
  const [isAnimating, setIsAnimating] = useState(true);

  // Mock nodes with enhanced data
  const mockNodes = [
    { id: 1, label: "Bone Density", x: 100, y: 150, size: 20, color: "#FC3D21", papers: 45, connections: [2, 5] },
    { id: 2, label: "Muscle Atrophy", x: 200, y: 100, size: 18, color: "#0B3D91", papers: 38, connections: [1, 3, 5] },
    { id: 3, label: "Plant Growth", x: 300, y: 200, size: 22, color: "#6B46C1", papers: 52, connections: [2, 5, 6] },
    { id: 4, label: "Radiation Effects", x: 150, y: 300, size: 19, color: "#0B3D91", papers: 41, connections: [5] },
    { id: 5, label: "Microgravity", x: 250, y: 250, size: 25, color: "#FC3D21", papers: 67, connections: [1, 2, 3, 4] },
    { id: 6, label: "Psychological", x: 350, y: 120, size: 15, color: "#ED8936", papers: 28, connections: [3] }
  ];

  // Connection data
  const connections = [
    { source: 1, target: 2, strength: 1, papers: 12 },
    { source: 2, target: 3, strength: 1, papers: 8 },
    { source: 4, target: 5, strength: 1, papers: 14 },
    { source: 5, target: 3, strength: 1, papers: 19 },
    { source: 1, target: 5, strength: 2, papers: 27 },
    { source: 3, target: 6, strength: 1, papers: 6 }
  ];

  // Handle node selection and highlight related connections
  const handleNodeClick = (nodeId) => {
    if (selectedNode === nodeId) {
      setSelectedNode(null);
      setActiveConnections([]);
    } else {
      setSelectedNode(nodeId);
      // Find all connections for this node
      const nodeConnections = connections.filter(
        conn => conn.source === nodeId || conn.target === nodeId
      );
      setActiveConnections(nodeConnections);
    }
  };

  // Animation effect for nodes
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(prev => !prev);
    }, 4000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card p-6 h-[500px] relative overflow-hidden">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-white font-bold mb-2">Research Topic Network</h3>
        <p className="text-gray-300 text-sm">Click nodes to explore connections</p>
      </div>
      
      {/* Background grid pattern for visual effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" 
          style={{
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        ></div>
      </div>
      
      {/* SVG Network Visualization */}
      <svg className="w-full h-full" viewBox="0 0 400 350">
        {/* Connection lines */}
        <g>
          {connections.map((conn, idx) => {
            const sourceNode = mockNodes.find(n => n.id === conn.source);
            const targetNode = mockNodes.find(n => n.id === conn.target);
            const isActive = activeConnections.some(
              ac => (ac.source === conn.source && ac.target === conn.target) ||
                    (ac.source === conn.target && ac.target === conn.source)
            );
            
            return (
              <g key={`conn-${idx}`}>
                <line 
                  x1={sourceNode.x} 
                  y1={sourceNode.y} 
                  x2={targetNode.x} 
                  y2={targetNode.y} 
                  stroke={isActive ? "#fff" : "#666"} 
                  strokeWidth={isActive ? conn.strength + 1 : conn.strength}
                  opacity={isActive ? 0.8 : 0.2}
                  strokeDasharray={isActive ? "none" : "4,2"}
                />
                
                {isActive && (
                  <g>
                    <circle 
                      cx={(sourceNode.x + targetNode.x) / 2} 
                      cy={(sourceNode.y + targetNode.y) / 2}
                      r="10" 
                      fill="#FC3D21" 
                      opacity="0.8"
                    />
                    <text
                      x={(sourceNode.x + targetNode.x) / 2}
                      y={(sourceNode.y + targetNode.y) / 2 + 4}
                      textAnchor="middle" 
                      className="fill-white text-xs font-bold"
                    >
                      {conn.papers}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
        
        {/* Nodes */}
        {mockNodes.map(node => {
          const isSelected = selectedNode === node.id;
          const isConnected = selectedNode && mockNodes.find(n => n.id === selectedNode)?.connections.includes(node.id);
          
          return (
            <g key={node.id} className={isAnimating ? 'animate-pulse-slow' : ''}>
              {/* Glow effect for selected node */}
              {isSelected && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.size + 8}
                  fill="none"
                  stroke={node.color}
                  strokeWidth="2"
                  opacity="0.5"
                >
                  <animate 
                    attributeName="r" 
                    values={`${node.size + 8};${node.size + 12};${node.size + 8}`} 
                    dur="2s" 
                    repeatCount="indefinite" 
                  />
                </circle>
              )}
              
              <circle
                cx={node.x}
                cy={node.y}
                r={isSelected || isConnected ? node.size + 2 : node.size}
                fill={node.color}
                opacity={isSelected || isConnected ? 1 : 0.7}
                className="cursor-pointer transition-all duration-300"
                onClick={() => handleNodeClick(node.id)}
              />
              
              <text
                x={node.x}
                y={node.y}
                textAnchor="middle" 
                dominantBaseline="middle"
                className="fill-white text-xs font-bold"
              >
                {node.papers}
              </text>
              
              <text
                x={node.x}
                y={node.y + node.size + 15}
                textAnchor="middle"
                className="fill-white text-xs font-medium"
              >
                {node.label}
              </text>
            </g>
          );
        })}
        
        {/* Animated particles along connections */}
        {activeConnections.map((conn, idx) => {
          const sourceNode = mockNodes.find(n => n.id === conn.source);
          const targetNode = mockNodes.find(n => n.id === conn.target);
          
          return (
            <circle key={`particle-${idx}`} r="2" fill="#fff">
              <animateMotion
                dur="3s"
                repeatCount="indefinite"
                path={`M${sourceNode.x},${sourceNode.y} L${targetNode.x},${targetNode.y}`}
              />
            </circle>
          );
        })}
      </svg>

      {/* Node Info Panel */}
      {selectedNode && (
        <div className="absolute top-4 right-4 glass-card p-4 max-w-xs animate-fade-in">
          <div className="flex items-center mb-3">
            <div 
              className="w-4 h-4 rounded-full mr-3" 
              style={{ backgroundColor: mockNodes.find(n => n.id === selectedNode)?.color }}
            ></div>
            <h4 className="text-white font-bold">
              {mockNodes.find(n => n.id === selectedNode)?.label}
            </h4>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-gray-600 pb-2">
              <span className="text-gray-300 text-sm">Research papers:</span>
              <span className="text-white font-bold">{mockNodes.find(n => n.id === selectedNode)?.papers}</span>
            </div>
            
            <div className="flex justify-between items-center border-b border-gray-600 pb-2">
              <span className="text-gray-300 text-sm">Connected topics:</span>
              <span className="text-white font-bold">{mockNodes.find(n => n.id === selectedNode)?.connections.length}</span>
            </div>
            
            <div className="pt-2">
              <button className="text-sm text-nasa-blue hover:text-white hover:underline transition-colors">
                View related papers →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const KnowledgeMap = () => {
  const [viewMode, setViewMode] = useState('network');

  const topicClusters = [
    {
      name: "Human Physiology",
      papers: 156,
      color: "bg-nasa-red",
      description: "Studies on bone density, muscle atrophy, cardiovascular changes"
    },
    {
      name: "Plant Sciences",
      papers: 98,
      color: "bg-nasa-blue",
      description: "Plant growth, agriculture, photosynthesis in space environments"
    },
    {
      name: "Radiation Biology",
      papers: 87,
      color: "bg-purple-600",
      description: "DNA damage, repair mechanisms, protection strategies"
    },
    {
      name: "Microbiology",
      papers: 142,
      color: "bg-green-600",
      description: "Bacterial behavior, antibiotic resistance, microbiome changes"
    },
    {
      name: "Psychology",
      papers: 73,
      color: "bg-yellow-600",
      description: "Mental health, cognition, team dynamics, isolation effects"
    }
  ];

  const [isLoading, setIsLoading] = useState(false);
  
  // Animated loading simulation for visualizations
  const handleExport = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert('Visualization exported successfully!');
    }, 1500);
  };
  
  return (
    <div className="min-h-screen stars-bg">
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="page-header mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-white mb-4">Knowledge Map</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Explore the interconnected landscape of space biology research across 
            <span className="text-nasa-red font-medium mx-1">600+</span> 
            scientific papers and 
            <span className="text-nasa-blue font-medium mx-1">50+</span> 
            research domains
          </p>
        </div>

        {/* View Mode Toggle with enhanced styling */}
        <div className="mb-12 flex justify-between items-center">
          <div className="p-1 bg-nasa-gray/50 rounded-lg inline-flex space-x-1 shadow-inner-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={() => setViewMode('network')}
              className={`px-5 py-3 rounded-md font-medium transition-all duration-300 ${
                viewMode === 'network' 
                  ? 'bg-gradient-to-r from-nasa-blue to-cosmic-purple text-white shadow-md' 
                  : 'text-gray-300 hover:text-white hover:bg-nasa-gray'
              }`}
            >
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Network View
              </div>
            </button>
            <button
              onClick={() => setViewMode('clusters')}
              className={`px-5 py-3 rounded-md font-medium transition-all duration-300 ${
                viewMode === 'clusters' 
                  ? 'bg-gradient-to-r from-nasa-blue to-cosmic-purple text-white shadow-md' 
                  : 'text-gray-300 hover:text-white hover:bg-nasa-gray'
              }`}
            >
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Topic Clusters
              </div>
            </button>
          </div>
          
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={handleExport}
              className="bg-nasa-gray/50 hover:bg-nasa-gray text-white px-4 py-2 rounded-md flex items-center transition-colors"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white rounded-full border-t-transparent animate-spin mr-2"></div>
                  Exporting...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Export Visualization
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Content */}
        {viewMode === 'network' ? (
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Enhanced Visualization */}
            <div className="lg:col-span-3">
              <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <NetworkVisualization />
              </div>
              
              {/* Controls */}
              <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                <div className="flex space-x-4">
                  <button className="btn-primary text-sm py-2 flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Reset View
                  </button>
                  <button className="text-sm py-2 flex items-center text-gray-300 hover:text-white">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    View Options
                  </button>
                </div>
                <div className="text-gray-400 text-sm bg-nasa-gray/30 py-1 px-3 rounded-full">
                  Node size = paper count • Color = domain • Lines = collaborations
                </div>
              </div>
            </div>

            {/* Enhanced Legend */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.5s' }}>
                <h3 className="text-white font-bold mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-nasa-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Network Legend
                </h3>
                <div className="space-y-4">
                  <div className="border-b border-gray-700 pb-3">
                    <h4 className="text-gray-300 text-sm font-medium mb-2">Research Domains</h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-nasa-red rounded-full mr-3"></div>
                        <span className="text-gray-300 text-sm">Human Physiology</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-nasa-blue rounded-full mr-3"></div>
                        <span className="text-gray-300 text-sm">Biological Systems</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-cosmic-purple rounded-full mr-3"></div>
                        <span className="text-gray-300 text-sm">Plant Sciences</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-meteor-orange rounded-full mr-3"></div>
                        <span className="text-gray-300 text-sm">Psychology</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-b border-gray-700 pb-3">
                    <h4 className="text-gray-300 text-sm font-medium mb-2">Connection Types</h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <div className="w-8 h-0.5 bg-white mr-3"></div>
                        <span className="text-gray-300 text-sm">Strong relationship (10+ papers)</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-8 h-0.5 bg-white mr-3 opacity-40 border-dashed"></div>
                        <span className="text-gray-300 text-sm">Emerging connection (&lt;10 papers)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-gray-300 text-sm font-medium mb-2">Interaction Tips</h4>
                    <ul className="text-gray-400 text-xs space-y-1">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        Click on nodes to see detailed connections
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        Nodes show paper count in center
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        Connection numbers show shared papers
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Enhanced Topic Clusters View */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            {topicClusters.map((cluster, index) => (
              <div 
                key={index} 
                className="glass-card p-6 hover:shadow-glow transition-all duration-300 cursor-pointer relative overflow-hidden"
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                {/* Color bar indicator */}
                <div className={`absolute top-0 left-0 w-1 h-full ${cluster.color}`}></div>
                
                <div className="flex items-center mb-6">
                  <div className={`w-10 h-10 ${cluster.color} rounded-full mr-4 flex items-center justify-center shadow-lg`}>
                    {index === 0 && <span className="text-white text-lg">👨‍🚀</span>}
                    {index === 1 && <span className="text-white text-lg">🌱</span>}
                    {index === 2 && <span className="text-white text-lg">☢️</span>}
                    {index === 3 && <span className="text-white text-lg">🦠</span>}
                    {index === 4 && <span className="text-white text-lg">🧠</span>}
                  </div>
                  <h3 className="text-white text-xl font-bold">{cluster.name}</h3>
                </div>
                
                <div className="pl-2 mb-5">
                  <div className="flex items-end mb-3">
                    <div className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 inline-block text-transparent bg-clip-text">
                      {cluster.papers}
                    </div>
                    <div className="text-gray-400 ml-2">papers</div>
                  </div>
                  <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${cluster.color}`} 
                      style={{ width: `${(cluster.papers / 200) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm mb-6 pl-2">
                  {cluster.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <span className="badge badge-blue">Research</span>
                    <span className="badge badge-red">Papers</span>
                  </div>
                  <button className="text-nasa-blue hover:text-white transition-colors duration-300 flex items-center text-sm font-medium">
                    <span>Explore</span>
                    <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Enhanced Research Gaps */}
        <div className="mt-16 mb-8">
          <div className="section-title flex items-center">
            <svg className="w-6 h-6 mr-2 text-nasa-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>Identified Research Gaps</span>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <div className="glass-card bg-gradient-to-br from-yellow-900/20 to-transparent p-6 border border-yellow-600/50">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center mr-4 text-xl">
                  ⚠️
                </div>
                <h3 className="text-yellow-300 font-bold">Underexplored Area</h3>
              </div>
              <p className="text-gray-300 mb-5">
                Long-term psychological effects of Mars mission duration (2+ years) have limited research coverage.
              </p>
              <div className="flex justify-between items-center">
                <span className="text-yellow-300 text-sm font-medium">Only 12 relevant studies found</span>
                <button className="text-xs bg-yellow-500/30 hover:bg-yellow-500/50 text-white rounded-md px-2 py-1 transition-colors">
                  Recommend Focus
                </button>
              </div>
            </div>
            
            <div className="glass-card bg-gradient-to-br from-orange-900/20 to-transparent p-6 border border-orange-600/50">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center mr-4 text-xl">
                  🔍
                </div>
                <h3 className="text-orange-300 font-bold">Research Opportunity</h3>
              </div>
              <p className="text-gray-300 mb-5">
                Intersection of nutrition and bone density in microgravity environments needs more investigation.
              </p>
              <div className="flex justify-between items-center">
                <span className="text-orange-300 text-sm font-medium">High impact potential</span>
                <button className="text-xs bg-orange-500/30 hover:bg-orange-500/50 text-white rounded-md px-2 py-1 transition-colors">
                  Explore Connection
                </button>
              </div>
            </div>
            
            <div className="glass-card bg-gradient-to-br from-cosmic-purple/20 to-transparent p-6 border border-cosmic-purple/50">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-cosmic-purple/20 flex items-center justify-center mr-4 text-xl">
                  🧪
                </div>
                <h3 className="text-purple-300 font-bold">Methodological Need</h3>
              </div>
              <p className="text-gray-300 mb-5">
                Standardized protocols for assessing radiation damage to plant growth in simulated Mars conditions.
              </p>
              <div className="flex justify-between items-center">
                <span className="text-purple-300 text-sm font-medium">Critical for Mars missions</span>
                <button className="text-xs bg-cosmic-purple/30 hover:bg-cosmic-purple/50 text-white rounded-md px-2 py-1 transition-colors">
                  Protocol Suggestion
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeMap;