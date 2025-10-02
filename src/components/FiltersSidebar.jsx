import { useState } from 'react';

const FiltersSidebar = ({ onFiltersChange }) => {
  const [filters, setFilters] = useState({
    yearRange: [2000, 2024],
    journal: '',
    organism: '',
    researchType: ''
  });

  const journals = [
    'Nature',
    'Science',
    'Cell',
    'Astrobiology',
    'Life Sciences in Space Research',
    'Microgravity Science and Technology'
  ];

  const organisms = [
    'Mice',
    'Plants',
    'Bacteria',
    'Yeast',
    'Human Cells',
    'Fruit Flies'
  ];

  const researchTypes = [
    'Microgravity Effects',
    'Radiation Studies',
    'Plant Growth',
    'Bone Density',
    'Muscle Atrophy',
    'Psychological Studies'
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const defaultFilters = {
      yearRange: [2000, 2024],
      journal: '',
      organism: '',
      researchType: ''
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  return (
    <div className="w-80 bg-nasa-gray rounded-lg p-6 h-fit">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-nasa-red hover:text-red-400 text-sm"
        >
          Clear All
        </button>
      </div>

      {/* Year Range */}
      <div className="mb-6">
        <label className="block text-white text-sm font-medium mb-3">
          Year Range
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            min="1950"
            max="2024"
            value={filters.yearRange[0]}
            onChange={(e) => handleFilterChange('yearRange', [parseInt(e.target.value), filters.yearRange[1]])}
            className="w-20 px-2 py-1 bg-gray-700 text-white rounded text-sm"
          />
          <span className="text-gray-400">to</span>
          <input
            type="number"
            min="1950"
            max="2024"
            value={filters.yearRange[1]}
            onChange={(e) => handleFilterChange('yearRange', [filters.yearRange[0], parseInt(e.target.value)])}
            className="w-20 px-2 py-1 bg-gray-700 text-white rounded text-sm"
          />
        </div>
      </div>

      {/* Journal */}
      <div className="mb-6">
        <label className="block text-white text-sm font-medium mb-3">
          Journal
        </label>
        <select
          value={filters.journal}
          onChange={(e) => handleFilterChange('journal', e.target.value)}
          className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-nasa-blue focus:outline-none"
        >
          <option value="">All Journals</option>
          {journals.map((journal) => (
            <option key={journal} value={journal}>
              {journal}
            </option>
          ))}
        </select>
      </div>

      {/* Organism */}
      <div className="mb-6">
        <label className="block text-white text-sm font-medium mb-3">
          Organism/Subject
        </label>
        <select
          value={filters.organism}
          onChange={(e) => handleFilterChange('organism', e.target.value)}
          className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-nasa-blue focus:outline-none"
        >
          <option value="">All Organisms</option>
          {organisms.map((organism) => (
            <option key={organism} value={organism}>
              {organism}
            </option>
          ))}
        </select>
      </div>

      {/* Research Type */}
      <div className="mb-6">
        <label className="block text-white text-sm font-medium mb-3">
          Research Type
        </label>
        <select
          value={filters.researchType}
          onChange={(e) => handleFilterChange('researchType', e.target.value)}
          className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-nasa-blue focus:outline-none"
        >
          <option value="">All Types</option>
          {researchTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FiltersSidebar;