import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import PaperCard from '../components/PaperCard';
import FiltersSidebar from '../components/FiltersSidebar';

// Dummy data for demonstration
const dummyPapers = [
  {
    id: 1,
    title: "Microgravity-Induced Changes in Bone Density and Muscle Mass in Long-Duration Spaceflight",
    authors: "Smith, J.A., Johnson, M.B., Williams, K.C.",
    year: 2023,
    journal: "Life Sciences in Space Research",
    citations: 45,
    aiSummary: "This comprehensive study examines the physiological changes experienced by astronauts during extended missions. The research demonstrates significant bone density loss and muscle atrophy occurring within the first 30 days of microgravity exposure, with implications for Mars mission planning.",
    keyFindings: [
      "15% bone density loss in weight-bearing bones within 6 months",
      "Muscle mass reduction of 20% in lower extremities",
      "Countermeasures including resistance exercise show partial effectiveness",
      "Recovery period on Earth requires 12-18 months for full restoration"
    ],
    impactStatement: "Critical for designing exercise protocols and medical countermeasures for future Mars missions where astronauts will experience extended microgravity exposure."
  },
  {
    id: 2,
    title: "Plant Growth and Development in Simulated Martian Atmospheric Conditions",
    authors: "Chen, L., Rodriguez, A.P., Kim, S.H., Davis, R.T.",
    year: 2022,
    journal: "Astrobiology",
    citations: 67,
    aiSummary: "Investigation into how Earth plants respond to Martian atmospheric composition and pressure conditions. The study reveals surprising adaptability in certain crop species, suggesting potential for sustainable food production during Mars colonization efforts.",
    keyFindings: [
      "Potatoes and soybeans show 60% normal growth rates in Martian conditions",
      "Root development enhanced by 25% under low atmospheric pressure",
      "Nitrogen fixation remains functional in simulated Martian soil",
      "UV protection requirements identified for surface cultivation"
    ],
    impactStatement: "Provides foundational knowledge for establishing sustainable food systems on Mars, reducing dependency on Earth-based supply missions."
  },
  {
    id: 3,
    title: "Radiation Exposure Effects on Human DNA Repair Mechanisms During Deep Space Travel",
    authors: "Thompson, E.M., Anderson, P.K., Liu, X.Y.",
    year: 2024,
    journal: "Nature Space Biology",
    citations: 23,
    aiSummary: "Groundbreaking research examining how cosmic radiation affects cellular DNA repair processes during simulated deep space conditions. The study identifies critical vulnerabilities and potential pharmaceutical interventions for astronaut health protection.",
    keyFindings: [
      "DNA repair efficiency decreased by 40% under cosmic radiation simulation",
      "Antioxidant supplements improved repair mechanisms by 30%",
      "Certain genetic markers predict individual radiation susceptibility",
      "Combination therapy shows promise for radiation protection"
    ],
    impactStatement: "Essential for developing personalized medicine approaches and radiation protection protocols for deep space exploration missions beyond the Van Allen belt."
  }
];

const Explore = () => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPapers, setFilteredPapers] = useState(dummyPapers);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    if (location.state?.searchQuery) {
      setSearchQuery(location.state.searchQuery);
    }
  }, [location.state]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    // In a real app, this would trigger an API call
    const filtered = dummyPapers.filter(paper =>
      paper.title.toLowerCase().includes(query.toLowerCase()) ||
      paper.aiSummary.toLowerCase().includes(query.toLowerCase()) ||
      paper.keyFindings.some(finding => finding.toLowerCase().includes(query.toLowerCase()))
    );
    setFilteredPapers(filtered);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // Apply filters to papers
    let filtered = [...dummyPapers];
    
    if (newFilters.yearRange) {
      filtered = filtered.filter(paper => 
        paper.year >= newFilters.yearRange[0] && paper.year <= newFilters.yearRange[1]
      );
    }
    
    if (newFilters.journal) {
      filtered = filtered.filter(paper => paper.journal === newFilters.journal);
    }
    
    // Apply search query if exists
    if (searchQuery) {
      filtered = filtered.filter(paper =>
        paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        paper.aiSummary.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredPapers(filtered);
  };

  const [isLoading, setIsLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Simulated loading effect
  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen stars-bg">
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="page-header mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-white mb-6">Explore Space Biology Research</h1>
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Results Info & Mobile Filters Toggle */}
        <div className="mb-6 flex flex-wrap justify-between items-center">
          <p className="text-gray-400 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {searchQuery && <span className="badge badge-blue mr-2">{searchQuery}</span>}
            <span>{filteredPapers.length} papers found</span>
          </p>
          
          <button 
            className="lg:hidden flex items-center text-gray-300 hover:text-white bg-nasa-gray/50 px-4 py-2 rounded-lg"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Filters {showMobileFilters ? '(Hide)' : '(Show)'}
          </button>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="sticky top-24">
              <FiltersSidebar onFiltersChange={handleFiltersChange} />
            </div>
          </div>
          
          {/* Mobile Filters - Collapsible */}
          {showMobileFilters && (
            <div className="lg:hidden mb-6 animate-fade-in">
              <FiltersSidebar onFiltersChange={handleFiltersChange} />
            </div>
          )}

          {/* Papers Grid */}
          <div className="flex-1">
            <div className="grid gap-6">
              {filteredPapers.map((paper, index) => (
                <div key={paper.id} className="animate-slide-up" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
                  <PaperCard paper={paper} />
                </div>
              ))}
            </div>
            
            {filteredPapers.length === 0 && !isLoading && (
              <div className="glass-card text-center py-16 animate-fade-in">
                <div className="text-nasa-red mb-4">
                  <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.26-5.29-3.09M15 13.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">No papers found</h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  We couldn't find any papers matching your search criteria. Try adjusting your search terms or filters.
                </p>
                <button 
                  className="btn-secondary"
                  onClick={() => {
                    setSearchQuery('');
                    setFilters({});
                    setFilteredPapers(dummyPapers);
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Loading Animation */}
            {isLoading && (
              <div className="text-center py-12 animate-fade-in">
                <div className="space-spinner mx-auto"></div>
                <p className="text-gray-400 mt-4">Loading research papers...</p>
              </div>
            )}

            {/* Load More Button */}
            {filteredPapers.length > 0 && !isLoading && (
              <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <button className="btn-primary flex items-center mx-auto" onClick={handleLoadMore}>
                  <span>Load More Papers</span>
                  <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;