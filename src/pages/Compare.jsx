import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import { colleges } from '../data/mockData';
import { X, Plus, Download } from 'lucide-react';

const Compare = () => {
  const [searchParams] = useSearchParams();
  const [selectedColleges, setSelectedColleges] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const collegeIds = searchParams.get('colleges');
    if (collegeIds) {
      const ids = collegeIds.split(',').map(id => parseInt(id));
      const found = colleges.filter(c => ids.includes(c.id));
      setSelectedColleges(found);
    }
  }, [searchParams]);

  const addCollege = (college) => {
    if (selectedColleges.length < 3 && !selectedColleges.find(c => c.id === college.id)) {
      setSelectedColleges([...selectedColleges, college]);
      setShowAddModal(false);
    }
  };

  const removeCollege = (id) => {
    setSelectedColleges(selectedColleges.filter(c => c.id !== id));
  };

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
        <Breadcrumbs items={[
          { label: 'Compare', path: '/compare' }
        ]} />

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-800">Compare Colleges</h1>
            {selectedColleges.length > 0 && (
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <Download className="h-5 w-5" />
                <span>Export Comparison</span>
              </button>
            )}
          </div>

          {selectedColleges.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No colleges selected for comparison</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Add Colleges to Compare
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left p-4 font-semibold text-gray-700">Criteria</th>
                    {selectedColleges.map((college) => (
                      <th key={college.id} className="text-center p-4 min-w-[250px]">
                        <div className="relative">
                          <button
                            onClick={() => removeCollege(college.id)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                          >
                            <X className="h-4 w-4" />
                          </button>
                          <img
                            src={college.image || 'https://picsum.photos/400/200?random=' + college.id}
                            alt={college.name}
                            className="w-full h-32 object-cover rounded-lg mb-2"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://via.placeholder.com/400x200/cccccc/666666?text=' + encodeURIComponent(college.name);
                            }}
                          />
                          <h3 className="font-semibold text-gray-800">{college.shortName}</h3>
                          <Link
                            to={`/college/${college.id}`}
                            className="text-sm text-blue-600 hover:underline"
                          >
                            View Details
                          </Link>
                        </div>
                      </th>
                    ))}
                    {selectedColleges.length < 3 && (
                      <th className="text-center p-4 min-w-[250px]">
                        <button
                          onClick={() => setShowAddModal(true)}
                          className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-blue-500 hover:bg-blue-50 transition"
                        >
                          <Plus className="h-8 w-8 text-gray-400 mb-2" />
                          <span className="text-gray-600">Add College</span>
                        </button>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold">Location</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">{college.location}, {college.state}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">Type</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">{college.type}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold">Ranking</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">#{college.ranking || 'N/A'}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">Rating</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">{college.rating} ⭐ ({college.reviews} reviews)</td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold">Fee Range</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">
                        {formatCurrency(college.fees.min)} - {formatCurrency(college.fees.max)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">Courses</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">
                        <div className="flex flex-wrap justify-center gap-1">
                          {college.courses.slice(0, 3).map((course, idx) => (
                            <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {course}
                            </span>
                          ))}
                          {college.courses.length > 3 && (
                            <span className="text-xs text-gray-500">+{college.courses.length - 3}</span>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold">Average Placement</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">
                        {formatCurrency(college.placement.average)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">Highest Placement</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">
                        {formatCurrency(college.placement.highest)}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-4 font-semibold">Accreditation</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center text-sm">{college.accreditation}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <td className="p-4 font-semibold">Scholarships</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">
                        {college.scholarships ? '✅ Available' : '❌ Not Available'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Actions</td>
                    {selectedColleges.map((college) => (
                      <td key={college.id} className="p-4 text-center">
                        <Link
                          to={`/college/${college.id}`}
                          className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                        >
                          View Details
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add College Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75" onClick={() => setShowAddModal(false)} />
            <div className="relative bg-white rounded-lg max-w-2xl w-full p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Select College to Compare</h2>
                <button onClick={() => setShowAddModal(false)}>
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {colleges
                  .filter(c => !selectedColleges.find(sc => sc.id === c.id))
                  .map((college) => (
                    <button
                      key={college.id}
                      onClick={() => addCollege(college)}
                      className="text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
                    >
                      <h3 className="font-semibold text-gray-800">{college.name}</h3>
                      <p className="text-sm text-gray-600">{college.location}</p>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Compare;

