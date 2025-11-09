import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import FiltersPanel from '../components/FiltersPanel';
import CollegeCard from '../components/CollegeCard';
import Breadcrumbs from '../components/Breadcrumbs';
import LeadForm from '../components/LeadForm';
import { colleges } from '../data/mockData';
import { SlidersHorizontal, Grid, List } from 'lucide-react';

const Search = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    locations: [],
    courses: [],
    types: [],
    accreditations: [],
    minFees: '',
    maxFees: ''
  });
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(true);
  const [filteredColleges, setFilteredColleges] = useState(colleges);

  const query = searchParams.get('q') || '';
  const location = searchParams.get('location') || '';

  useEffect(() => {
    let results = [...colleges];

    // Text search
    if (query) {
      results = results.filter(college =>
        college.name.toLowerCase().includes(query.toLowerCase()) ||
        college.location.toLowerCase().includes(query.toLowerCase()) ||
        college.courses.some(course => course.toLowerCase().includes(query.toLowerCase()))
      );
    }

    // Location filter
    if (location) {
      results = results.filter(college =>
        college.location.toLowerCase().includes(location.toLowerCase()) ||
        college.state.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Apply filters
    if (filters.locations?.length > 0) {
      results = results.filter(college =>
        filters.locations.includes(college.location) || filters.locations.includes(college.state)
      );
    }

    if (filters.courses?.length > 0) {
      results = results.filter(college =>
        filters.courses.some(course => college.courses.includes(course))
      );
    }

    if (filters.types?.length > 0) {
      results = results.filter(college => filters.types.includes(college.type));
    }

    if (filters.minFees) {
      results = results.filter(college => college.fees.min >= parseInt(filters.minFees));
    }

    if (filters.maxFees) {
      results = results.filter(college => college.fees.max <= parseInt(filters.maxFees));
    }

    // Sort
    if (sortBy === 'ranking') {
      results.sort((a, b) => (a.ranking || 999) - (b.ranking || 999));
    } else if (sortBy === 'fees-low') {
      results.sort((a, b) => a.fees.min - b.fees.min);
    } else if (sortBy === 'fees-high') {
      results.sort((a, b) => b.fees.max - a.fees.max);
    } else if (sortBy === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    }

    setFilteredColleges(results);
  }, [query, location, filters, sortBy]);

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({
      locations: [],
      courses: [],
      types: [],
      accreditations: [],
      minFees: '',
      maxFees: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[
          { label: 'Search', path: '/search' }
        ]} />

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden'}`}>
            <FiltersPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearFilters}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Header */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-2">
                    {query ? `Search Results for "${query}"` : 'All Colleges'}
                  </h1>
                  <p className="text-gray-600">
                    {filteredColleges.length} {filteredColleges.length === 1 ? 'college found' : 'colleges found'}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <SlidersHorizontal className="h-5 w-5" />
                    <span>Filters</span>
                  </button>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="relevance">Sort by Relevance</option>
                    <option value="ranking">Sort by Ranking</option>
                    <option value="rating">Sort by Rating</option>
                    <option value="fees-low">Fees: Low to High</option>
                    <option value="fees-high">Fees: High to Low</option>
                  </select>
                  <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
                    >
                      <Grid className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
                    >
                      <List className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            {filteredColleges.length > 0 ? (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-4'
              }>
                {filteredColleges.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 text-lg mb-4">No colleges found matching your criteria.</p>
                <button
                  onClick={clearFilters}
                  className="text-blue-600 hover:text-blue-800"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Lead Form Section */}
            {filteredColleges.length > 0 && (
              <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-100">
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Need Help Finding the Right College?</h3>
                    <p className="text-gray-600">Get personalized recommendations from our expert counselors</p>
                  </div>
                  <LeadForm 
                    title="Get Expert Guidance"
                    subtitle="Fill in your details and we'll help you find the perfect college"
                    showCourse={true}
                    showMessage={false}
                    compact={true}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;

