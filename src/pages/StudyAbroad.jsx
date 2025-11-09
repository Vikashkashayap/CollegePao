import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import { studyAbroadCountries } from '../data/mockData';
import { Globe, GraduationCap, DollarSign, Award, BookOpen, Search, MapPin, Users } from 'lucide-react';

const StudyAbroad = () => {
  const { country } = useParams();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCountries = studyAbroadCountries.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (country) {
    const selectedCountry = studyAbroadCountries.find(
      c => c.name.toLowerCase().replace(/\s+/g, '-') === country
    );

    if (!selectedCountry) {
      return (
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="container mx-auto px-4 py-12 text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Country not found</h1>
            <Link to="/study-abroad" className="text-blue-600 hover:text-blue-800">Back to Study Abroad</Link>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-6">
          <Breadcrumbs items={[
            { label: 'Study Abroad', path: '/study-abroad' },
            { label: selectedCountry.name, path: `/study-abroad/${country}` }
          ]} />

          {/* Country Hero */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-6xl">{selectedCountry.flag}</span>
              <div>
                <h1 className="text-4xl font-bold mb-2">{selectedCountry.name}</h1>
                <p className="text-blue-100 text-lg">Study opportunities in {selectedCountry.name}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <GraduationCap className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-gray-800">{selectedCountry.colleges}</div>
              <div className="text-gray-600">Colleges</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-gray-800">{selectedCountry.exams}+</div>
              <div className="text-gray-600">Exams</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <Award className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-gray-800">{selectedCountry.scholarships}+</div>
              <div className="text-gray-600">Scholarships</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-lg font-bold text-gray-800">{selectedCountry.avgLivingCost}</div>
              <div className="text-gray-600">Avg. Living Cost</div>
            </div>
          </div>

          {/* Why Choose Section */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Choose {selectedCountry.name}?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">World-Class Education</h3>
                  <p className="text-gray-600">Top-ranked universities and colleges offering quality education.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Scholarship Opportunities</h3>
                  <p className="text-gray-600">Multiple scholarship options available for international students.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Diverse Culture</h3>
                  <p className="text-gray-600">Experience multicultural environment and global exposure.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <DollarSign className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Career Opportunities</h3>
                  <p className="text-gray-600">Excellent job prospects and career growth opportunities.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Courses Available */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Courses</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Engineering', 'Business', 'Medicine', 'Arts', 'Science', 'Law', 'Design', 'Technology'].map((course, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:bg-blue-50 transition">
                  <h3 className="font-semibold text-gray-800">{course}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[{ label: 'Study Abroad', path: '/study-abroad' }]} />

        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Globe className="h-10 w-10" />
            <h1 className="text-4xl font-bold">Study Abroad</h1>
          </div>
          <p className="text-blue-100 text-lg">
            Discover colleges across the globe and explore international education opportunities.
          </p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search countries..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCountries.map((country, index) => (
            <Link
              key={index}
              to={`/study-abroad/${country.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition"
            >
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-4xl">{country.flag}</span>
                <h3 className="text-lg font-bold text-gray-800">{country.name}</h3>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                <div>
                  <div className="text-gray-500">Colleges</div>
                  <div className="font-semibold text-gray-800">{country.colleges}</div>
                </div>
                <div>
                  <div className="text-gray-500">Exams</div>
                  <div className="font-semibold text-gray-800">{country.exams}+</div>
                </div>
                <div>
                  <div className="text-gray-500">Scholarships</div>
                  <div className="font-semibold text-gray-800">{country.scholarships}+</div>
                </div>
                <div>
                  <div className="text-gray-500">Courses</div>
                  <div className="font-semibold text-gray-800">{country.courses}+</div>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 mb-1">Avg. Living Cost</div>
                <div className="font-semibold text-gray-800">{country.avgLivingCost}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudyAbroad;

