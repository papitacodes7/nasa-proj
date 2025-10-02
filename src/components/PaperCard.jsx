const PaperCard = ({ paper }) => {
  return (
    <div className="card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
      {/* Citation badge */}
      <div className="absolute top-0 right-0 bg-nasa-blue text-white px-3 py-1 rounded-bl-lg text-xs font-medium flex items-center">
        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
          <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
        </svg>
        {paper.citations} {paper.citations === 1 ? 'citation' : 'citations'}
      </div>
      
      <div className="mb-6">
        <div className="flex items-center mb-2">
          <div className="badge badge-blue mr-2">{paper.year}</div>
          <div className="badge badge-red">{paper.journal}</div>
        </div>
        <h3 className="text-xl font-bold text-white mb-3 leading-tight">
          {paper.title}
        </h3>
        <p className="text-gray-300 text-sm">
          <span className="text-gray-400">By</span> {paper.authors}
        </p>
      </div>
      
      <div className="mb-5 data-block">
        <div className="flex items-center mb-2">
          <svg className="w-4 h-4 text-nasa-blue mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h4 className="font-medium text-nasa-blue">AI Summary</h4>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed pl-6">
          {paper.aiSummary}
        </p>
      </div>
      
      <div className="mb-5">
        <div className="flex items-center mb-3">
          <svg className="w-4 h-4 text-nasa-red mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
          <h4 className="font-medium text-nasa-red">Key Findings</h4>
        </div>
        <ul className="text-gray-300 text-sm space-y-2 pl-6">
          {paper.keyFindings.map((finding, index) => (
            <li key={index} className="flex items-start">
              <span className="inline-flex items-center justify-center bg-nasa-red bg-opacity-20 text-white h-5 w-5 rounded-full text-xs mr-2 flex-shrink-0">
                {index + 1}
              </span>
              <span>{finding}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="glass-card p-4 mb-4">
        <div className="flex items-center mb-2">
          <svg className="w-4 h-4 text-nasa-blue mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <h4 className="font-medium text-white">Impact Statement</h4>
        </div>
        <p className="text-gray-300 text-sm italic pl-6">
          {paper.impactStatement}
        </p>
      </div>
      
      <div className="flex justify-end items-center">
        <button className="btn-primary text-sm py-2 flex items-center">
          <span>View Full Paper</span>
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PaperCard;