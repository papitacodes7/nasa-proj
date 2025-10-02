import { useState } from 'react';

const KnowledgeGap = () => {
  const [selectedTopic, setSelectedTopic] = useState('');
  const [customTopic, setCustomTopic] = useState('');
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);

  const researchTopics = [
    'Bone Density in Microgravity',
    'Plant Growth Systems',
    'Radiation Protection',
    'Psychological Health',
    'Muscle Atrophy Prevention',
    'Cardiovascular Changes',
    'Sleep Patterns in Space',
    'Nutrition and Metabolism',
    'Immune System Function',
    'Custom Topic'
  ];

  const mockInsights = {
    'Bone Density in Microgravity': {
      totalStudies: 45,
      recentStudies: 12,
      gaps: [
        'Limited research on genetic factors affecting bone loss susceptibility',
        'Insufficient data on optimal exercise countermeasures for different bone types',
        'Lack of studies on pharmaceutical interventions combined with exercise protocols'
      ],
      nextExperiment: 'A longitudinal study comparing personalized exercise protocols based on individual genetic markers for bone metabolism, focusing on weight-bearing vs. resistance exercise effectiveness across different skeletal sites.',
      impact: 'High - Critical for Mars missions where bone loss could be irreversible',
      timeline: '18-24 months',
      resources: 'International Space Station, ground-based analog facilities, genetic testing equipment'
    },
    'Plant Growth Systems': {
      totalStudies: 32,
      recentStudies: 8,
      gaps: [
        'Limited research on multi-generational plant growth in space environments',
        'Insufficient data on optimal lighting spectrums for different crop types',
        'Lack of studies on soil microbiome interactions in microgravity'
      ],
      nextExperiment: 'Multi-crop growth system testing different LED spectrum combinations while monitoring soil microbiome changes across multiple plant generations in microgravity.',
      impact: 'Critical - Essential for sustainable food production on Mars',
      timeline: '12-18 months',
      resources: 'Advanced Plant Habitat, LED lighting systems, microbiome analysis tools'
    }
  };

  const handleTopicSubmit = () => {
    setLoading(true);
    const topic = selectedTopic === 'Custom Topic' ? customTopic : selectedTopic;
    
    setTimeout(() => {
      if (mockInsights[topic]) {
        setInsights(mockInsights[topic]);
      } else {
        setInsights({
          totalStudies: Math.floor(Math.random() * 50) + 10,
          recentStudies: Math.floor(Math.random() * 10) + 3,
          gaps: [
            'Limited longitudinal studies on this topic',
            'Insufficient data on individual variation responses',
            'Lack of comprehensive control group studies'
          ],
          nextExperiment: `A comprehensive study investigating ${topic.toLowerCase()} with focus on individual variation, long-term effects, and optimal intervention strategies.`,
          impact: 'Medium to High - Important for future space missions',
          timeline: '12-24 months',
          resources: 'Space-based research facilities, advanced monitoring equipment'
        });
      }
      setLoading(false);
    }, 1500);
  };

  const clearResults = () => {
    setInsights(null);
    setSelectedTopic('');
    setCustomTopic('');
  };

  return (
    <div className="min-h-screen stars-bg">
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Enhanced Header */}
        <div className="page-header mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-white mb-6 flex items-center">
            <svg className="w-10 h-10 mr-4 text-nasa-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Knowledge Gap Analysis
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed">
            Using AI to identify critical gaps in space biology research and recommend high-impact experiments for future missions
          </p>
        </div>

        {/* Enhanced Input Section */}
        <div className="max-w-4xl mx-auto mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="glass-card p-8 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-nasa-blue opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-nasa-red opacity-10 rounded-full blur-3xl"></div>
            
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
              <span className="mr-3 bg-nasa-blue/20 w-10 h-10 rounded-full flex items-center justify-center text-nasa-blue">
                1
              </span>
              Select Research Topic
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {researchTopics.map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={`text-left p-4 rounded-lg border transition-all duration-300 ${
                    selectedTopic === topic
                      ? 'border-nasa-blue bg-gradient-to-br from-nasa-blue/20 to-transparent text-white shadow-glow-sm'
                      : 'border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white hover:bg-space-light'
                  }`}
                >
                  <div className="flex items-center">
                    {selectedTopic === topic && (
                      <svg className="w-4 h-4 mr-2 text-nasa-blue" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                    {topic}
                  </div>
                </button>
              ))}
            </div>

            {selectedTopic === 'Custom Topic' && (
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Enter your research topic..."
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-nasa-blue focus:outline-none"
                />
              </div>
            )}

            <div className="flex space-x-4">
              <button
                onClick={handleTopicSubmit}
                disabled={!selectedTopic || (selectedTopic === 'Custom Topic' && !customTopic) || loading}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing...
                  </div>
                ) : (
                  'Analyze Knowledge Gaps'
                )}
              </button>
              
              {insights && (
                <button
                  onClick={clearResults}
                  className="px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Clear Results
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Section */}
        {insights && (
          <div className="max-w-6xl mx-auto animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center">
              <span className="inline-block p-2 mr-4 bg-gradient-to-br from-nasa-blue to-nasa-red rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              AI Analysis Results
            </h2>
            
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              {/* Enhanced Research Overview */}
              <div className="glass-card p-6 relative overflow-hidden transform transition-all hover:scale-105 hover:shadow-glow-blue duration-300">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-nasa-blue opacity-10 rounded-full blur-3xl"></div>
                <h3 className="text-nasa-blue font-bold mb-6 flex items-center text-lg">
                  <div className="w-10 h-10 rounded-full bg-nasa-blue/20 flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-nasa-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H9a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  Research Overview
                </h3>
                <div className="space-y-6">
                  <div className="relative">
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold text-white mr-2">{insights.totalStudies}</span>
                      <span className="text-sm text-nasa-blue">studies</span>
                    </div>
                    <p className="text-gray-400 text-sm mt-1">Total research in database</p>
                    <div className="absolute top-0 right-0">
                      <svg className="w-12 h-12 text-white/5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-nasa-red rounded-full" 
                        style={{ width: `${(insights.recentStudies / insights.totalStudies) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="text-sm text-white font-medium">{insights.recentStudies} recent studies</span>
                      <span className="text-sm text-gray-400">Last 2 years</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Knowledge Gaps */}
              <div className="glass-card p-6 relative overflow-hidden transform transition-all hover:scale-105 hover:shadow-glow-red duration-300">
                <div className="absolute -top-20 -left-20 w-40 h-40 bg-nasa-red opacity-10 rounded-full blur-3xl"></div>
                <h3 className="text-nasa-red font-bold mb-6 flex items-center text-lg">
                  <div className="w-10 h-10 rounded-full bg-nasa-red/20 flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-nasa-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  Knowledge Gaps
                </h3>
                <ul className="space-y-3">
                  {insights.gaps.map((gap, index) => (
                    <li key={index} className="group text-gray-300 text-sm p-2 rounded-md hover:bg-space-light flex items-start transition-colors">
                      <span className="text-nasa-red font-bold mr-2 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform">●</span>
                      <span className="group-hover:text-white transition-colors">{gap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Enhanced Impact Assessment */}
              <div className="glass-card p-6 relative overflow-hidden transform transition-all hover:scale-105 hover:shadow-glow-green duration-300">
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-green-500 opacity-10 rounded-full blur-3xl"></div>
                <h3 className="text-green-400 font-bold mb-6 flex items-center text-lg">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  Impact Assessment
                </h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Research Priority</p>
                    <div className="flex items-center">
                      <div className={`
                        px-3 py-1 rounded-md font-medium text-sm
                        ${insights.impact.includes('High') ? 'bg-green-500/20 text-green-400' : 
                          insights.impact.includes('Medium') ? 'bg-yellow-500/20 text-yellow-400' : 
                          'bg-blue-500/20 text-blue-400'}
                      `}>
                        {insights.impact.split('-')[0].trim()}
                      </div>
                      <div className="ml-2 text-white">{insights.impact.includes('-') ? '- ' + insights.impact.split('-')[1].trim() : ''}</div>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Estimated Timeline</p>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-white font-medium">{insights.timeline}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Next Experiment Recommendation */}
            <div className="mt-12 glass-card p-0 overflow-hidden animate-slide-up" style={{ animationDelay: '0.7s' }}>
              <div className="bg-gradient-to-r from-nasa-blue/30 to-transparent py-4 px-6 border-b border-gray-700">
                <h3 className="text-white font-bold text-xl flex items-center">
                  <svg className="w-6 h-6 mr-3 text-nasa-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Recommended Next Experiment
                </h3>
              </div>
              
              <div className="p-8 relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-nasa-blue opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-nasa-red opacity-5 rounded-full blur-3xl"></div>
                
                <div className="bg-space-light/30 border-l-4 border-nasa-blue p-6 rounded-r-lg mb-8 transform transition-all hover:translate-x-2 hover:shadow-glow-blue duration-300">
                  <p className="text-white text-lg leading-relaxed font-light mb-4">
                    {insights.nextExperiment}
                  </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="bg-space-light/30 p-5 rounded-lg transform transition-all hover:translate-y-[-5px] duration-300 group">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 rounded-full bg-nasa-blue/20 flex items-center justify-center mr-3 group-hover:bg-nasa-blue/30 transition-colors">
                        <svg className="w-5 h-5 text-nasa-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <h4 className="text-nasa-blue font-semibold">Required Facilities</h4>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{insights.resources.split(',')[0]}</p>
                  </div>
                  
                  <div className="bg-space-light/30 p-5 rounded-lg transform transition-all hover:translate-y-[-5px] duration-300 group">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center mr-3 group-hover:bg-green-500/30 transition-colors">
                        <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                      </div>
                      <h4 className="text-green-400 font-semibold">Equipment Needed</h4>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{insights.resources.includes(',') ? insights.resources.split(',')[1] : 'Standard laboratory equipment'}</p>
                  </div>
                  
                  <div className="bg-space-light/30 p-5 rounded-lg transform transition-all hover:translate-y-[-5px] duration-300 group">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 rounded-full bg-nasa-red/20 flex items-center justify-center mr-3 group-hover:bg-nasa-red/30 transition-colors">
                        <svg className="w-5 h-5 text-nasa-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <h4 className="text-nasa-red font-semibold">Potential Collaborators</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-nasa-red/10 text-nasa-red text-xs rounded-full">NASA ISS Research</span>
                      <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full">ESA</span>
                      <span className="px-2 py-1 bg-purple-500/10 text-purple-400 text-xs rounded-full">JAXA</span>
                      <span className="px-2 py-1 bg-gray-500/20 text-gray-300 text-xs rounded-full">Universities</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row justify-center sm:space-x-4 space-y-3 sm:space-y-0 animate-fade-in" style={{ animationDelay: '0.9s' }}>
              <button className="btn-primary group relative overflow-hidden">
                <span className="absolute inset-0 w-3 bg-white bg-opacity-20 transform -skew-x-20 transition-all duration-500 ease-out group-hover:w-full group-hover:skew-x-0"></span>
                <span className="relative flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Generate Research Proposal
                </span>
              </button>
              
              <button className="btn-secondary group relative overflow-hidden">
                <span className="absolute inset-0 w-3 bg-white bg-opacity-10 transform -skew-x-20 transition-all duration-500 ease-out group-hover:w-full group-hover:skew-x-0"></span>
                <span className="relative flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Find Collaborators
                </span>
              </button>
              
              <button className="flex items-center justify-center px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors hover:text-white hover:border-gray-500 group">
                <svg className="w-5 h-5 mr-2 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export Report
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeGap;