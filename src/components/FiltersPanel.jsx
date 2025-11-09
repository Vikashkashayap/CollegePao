import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

const FiltersPanel = ({ filters, onFilterChange, onClearFilters }) => {
  const [openSections, setOpenSections] = useState({
    location: true,
    course: true,
    fees: true,
    type: true,
    accreditation: true
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const locations = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'];
  const courses = ['B.Tech', 'M.Tech', 'MBA', 'B.A', 'B.Sc', 'B.Com', 'M.A', 'M.Sc', 'Ph.D'];
  const types = ['Government', 'Private', 'Semi-Government'];
  const accreditations = ['AICTE', 'UGC', 'NAAC', 'NBA'];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        {onClearFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
          >
            <X className="h-4 w-4" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        {/* Location Filter */}
        <div>
          <button
            onClick={() => toggleSection('location')}
            className="w-full flex items-center justify-between text-left font-medium text-gray-700 mb-2"
          >
            <span>Location</span>
            {openSections.location ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {openSections.location && (
            <div className="space-y-2">
              {locations.map((loc) => (
                <label key={loc} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.locations?.includes(loc) || false}
                    onChange={(e) => {
                      const newLocations = filters.locations || [];
                      if (e.target.checked) {
                        onFilterChange({ locations: [...newLocations, loc] });
                      } else {
                        onFilterChange({ locations: newLocations.filter(l => l !== loc) });
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600">{loc}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Course Filter */}
        <div>
          <button
            onClick={() => toggleSection('course')}
            className="w-full flex items-center justify-between text-left font-medium text-gray-700 mb-2"
          >
            <span>Course</span>
            {openSections.course ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {openSections.course && (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {courses.map((course) => (
                <label key={course} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.courses?.includes(course) || false}
                    onChange={(e) => {
                      const newCourses = filters.courses || [];
                      if (e.target.checked) {
                        onFilterChange({ courses: [...newCourses, course] });
                      } else {
                        onFilterChange({ courses: newCourses.filter(c => c !== course) });
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600">{course}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Fees Filter */}
        <div>
          <button
            onClick={() => toggleSection('fees')}
            className="w-full flex items-center justify-between text-left font-medium text-gray-700 mb-2"
          >
            <span>Fees Range</span>
            {openSections.fees ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {openSections.fees && (
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minFees || ''}
                  onChange={(e) => onFilterChange({ minFees: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <span className="text-gray-500">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxFees || ''}
                  onChange={(e) => onFilterChange({ maxFees: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
          )}
        </div>

        {/* Type Filter */}
        <div>
          <button
            onClick={() => toggleSection('type')}
            className="w-full flex items-center justify-between text-left font-medium text-gray-700 mb-2"
          >
            <span>College Type</span>
            {openSections.type ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {openSections.type && (
            <div className="space-y-2">
              {types.map((type) => (
                <label key={type} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.types?.includes(type) || false}
                    onChange={(e) => {
                      const newTypes = filters.types || [];
                      if (e.target.checked) {
                        onFilterChange({ types: [...newTypes, type] });
                      } else {
                        onFilterChange({ types: newTypes.filter(t => t !== type) });
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600">{type}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Accreditation Filter */}
        <div>
          <button
            onClick={() => toggleSection('accreditation')}
            className="w-full flex items-center justify-between text-left font-medium text-gray-700 mb-2"
          >
            <span>Accreditation</span>
            {openSections.accreditation ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {openSections.accreditation && (
            <div className="space-y-2">
              {accreditations.map((acc) => (
                <label key={acc} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.accreditations?.includes(acc) || false}
                    onChange={(e) => {
                      const newAccs = filters.accreditations || [];
                      if (e.target.checked) {
                        onFilterChange({ accreditations: [...newAccs, acc] });
                      } else {
                        onFilterChange({ accreditations: newAccs.filter(a => a !== acc) });
                      }
                    }}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-600">{acc}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FiltersPanel;

