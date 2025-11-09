import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import { exams } from '../data/mockData';
import { Calendar, Clock, DollarSign, BookOpen, GraduationCap, Filter, Search } from 'lucide-react';

const Exams = () => {
  const [searchParams] = useSearchParams();
  const [filteredExams, setFilteredExams] = useState(exams);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  
  const categories = ['All', 'Engineering', 'Medical', 'Management', 'Law'];

  useEffect(() => {
    let results = [...exams];

    // Category filter
    if (selectedCategory !== 'All') {
      results = results.filter(exam => exam.category === selectedCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(exam =>
        exam.name.toLowerCase().includes(query) ||
        exam.fullName.toLowerCase().includes(query) ||
        exam.description.toLowerCase().includes(query)
      );
    }

    setFilteredExams(results);
  }, [selectedCategory, searchQuery]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getDaysRemaining = (dateString) => {
    const today = new Date();
    const targetDate = new Date(dateString);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const ExamCard = ({ exam }) => {
    const daysToExam = getDaysRemaining(exam.date);
    const daysToRegistration = getDaysRemaining(exam.registrationDeadline);
    const isRegistrationOpen = daysToRegistration > 0;
    const isUpcoming = daysToExam > 0;

    return (
      <Link to={`/exam/${exam.id}`} className="block">
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200">
          {/* Image */}
          <div className="relative h-48 overflow-hidden">
            <img
              src={exam.image}
              alt={exam.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-2xl font-bold text-white mb-1">{exam.name}</h3>
              <p className="text-blue-100 text-sm">{exam.fullName}</p>
            </div>
            {isUpcoming && (
              <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                {daysToExam} days to go
              </div>
            )}
            {!isRegistrationOpen && (
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Registration Closed
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{exam.description}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-start space-x-2">
                <Calendar className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="text-xs text-gray-500">Exam Date</div>
                  <div className="font-semibold text-gray-800">{formatDate(exam.date)}</div>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="text-xs text-gray-500">Registration</div>
                  <div className="font-semibold text-gray-800">{formatDate(exam.registrationDeadline)}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                {exam.category}
              </span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-semibold">
                {exam.examType}
              </span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                {exam.mode}
              </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <DollarSign className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-semibold text-gray-700">
                  ₹{exam.applicationFee.toLocaleString()}
                </span>
              </div>
              {isRegistrationOpen && (
                <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                  {daysToRegistration} days left to register
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[{ label: 'Exams', path: '/exams' }]} />

        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 mb-8">
          <h1 className="text-4xl font-bold mb-4">Entrance Exams</h1>
          <p className="text-blue-100 text-lg">
            Find all the information you need about entrance exams for colleges and universities
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search exams..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-600" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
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
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{filteredExams.length}</span> exam{filteredExams.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Exams Grid */}
        {filteredExams.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg mb-4">No exams found matching your criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="text-blue-600 hover:text-blue-800 font-semibold"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Quick Links */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Popular Exam Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.filter(c => c !== 'All').map((category) => (
              <Link
                key={category}
                to={`/exams?category=${category}`}
                className="flex items-center space-x-2 p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:border-blue-200 border-2 border-transparent transition"
              >
                <GraduationCap className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-gray-700">{category} Exams</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exams;

