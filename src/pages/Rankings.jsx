import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import { colleges } from '../data/mockData';
import { TrendingUp, Award, MapPin, Star, IndianRupee } from 'lucide-react';

const Rankings = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Engineering', 'Medical', 'Management', 'Arts', 'Science'];

  const getRankedColleges = () => {
    let filtered = [...colleges];
    
    if (selectedCategory !== 'All') {
      // Filter by category based on courses
      filtered = filtered.filter(college => {
        if (selectedCategory === 'Engineering') {
          return college.courses.some(c => c.includes('Tech') || c.includes('Engineering'));
        }
        if (selectedCategory === 'Medical') {
          return college.courses.some(c => c.includes('Medical') || c.includes('MBBS'));
        }
        if (selectedCategory === 'Management') {
          return college.courses.some(c => c.includes('MBA') || c.includes('Management'));
        }
        return true;
      });
    }

    return filtered.sort((a, b) => (a.ranking || 999) - (b.ranking || 999));
  };

  const rankedColleges = getRankedColleges();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[{ label: 'Rankings', path: '/rankings' }]} />

        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="h-10 w-10" />
            <h1 className="text-4xl font-bold">College Rankings</h1>
          </div>
          <p className="text-blue-100 text-lg">
            Discover the top-ranked colleges across different categories based on placement, faculty, infrastructure, and student reviews.
          </p>
        </div>

        {/* Category Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Filter by Category</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Rankings Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    College Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Fees (Annual)
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {rankedColleges.map((college, index) => (
                  <tr key={college.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {index < 3 ? (
                          <div className="flex items-center space-x-2">
                            <Award className={`h-6 w-6 ${
                              index === 0 ? 'text-yellow-500' :
                              index === 1 ? 'text-gray-400' :
                              'text-orange-600'
                            }`} />
                            <span className="text-lg font-bold text-gray-800">#{college.ranking || index + 1}</span>
                          </div>
                        ) : (
                          <span className="text-lg font-bold text-gray-800">#{college.ranking || index + 1}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{college.name}</div>
                          <div className="text-sm text-gray-500">{college.shortName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        {college.location}, {college.state}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm font-semibold">{college.rating}</span>
                        <span className="text-xs text-gray-500 ml-1">({college.reviews})</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-600">
                        <IndianRupee className="h-4 w-4" />
                        {formatCurrency(college.fees.min)} - {formatCurrency(college.fees.max)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-semibold">
                        {college.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <Link
                        to={`/college/${college.id}`}
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {rankedColleges.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <TrendingUp className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No colleges found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rankings;

