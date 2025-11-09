import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, CheckCircle, IndianRupee, TrendingUp } from 'lucide-react';

const CollegeCard = ({ college }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Link to={`/college/${college.id}`} className="block">
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200">
        {/* Image */}
        <div className="relative h-48 bg-gray-200 overflow-hidden group">
          <img
            src={college.image || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop'}
            alt={college.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              // Use a reliable placeholder service as fallback
              e.target.onerror = null; // Prevent infinite loop
              e.target.src = 'https://via.placeholder.com/400x200/cccccc/666666?text=' + encodeURIComponent(college.name);
            }}
          />
          {college.verified && (
            <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full flex items-center space-x-1 text-xs">
              <CheckCircle className="h-3 w-3" />
              <span>Verified</span>
            </div>
          )}
          {college.ranking && (
            <div className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded-full flex items-center space-x-1 text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>Rank #{college.ranking}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
            {college.name}
          </h3>
          
          <div className="flex items-center text-gray-600 text-sm mb-2">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{college.location}, {college.state}</span>
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{college.rating}</span>
              <span className="text-xs text-gray-500">({college.reviews})</span>
            </div>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {college.type}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {college.courses.slice(0, 3).map((course, idx) => (
              <span
                key={idx}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
              >
                {course}
              </span>
            ))}
            {college.courses.length > 3 && (
              <span className="text-xs text-gray-500">+{college.courses.length - 3} more</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-200">
            <div className="flex items-center text-gray-700">
              <IndianRupee className="h-4 w-4" />
              <span className="text-sm font-semibold">
                {formatCurrency(college.fees.min)} - {formatCurrency(college.fees.max)}
              </span>
            </div>
            {college.scholarships && (
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                Scholarships
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CollegeCard;

