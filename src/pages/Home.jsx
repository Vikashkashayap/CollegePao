import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, Award, Users, BookOpen, ArrowRight, Calendar, Clock, FileText, Bell, AlertCircle, MapPin, ChevronLeft, ChevronRight, GraduationCap, Globe, Wrench, Briefcase, HeartPulse, Microscope, Scale, Pill, Laptop, Palette, Building, DollarSign, Smile, Cross, Wheat, Activity, Stethoscope } from 'lucide-react';
import Header from '../components/Header';
import CollegeCard from '../components/CollegeCard';
import LeadForm from '../components/LeadForm';
import { colleges, exams, admissionUpdates, topCities, streams, programs, studyAbroadCountries, topIIMs, topIITs } from '../data/mockData';

const Home = () => {
  const [cityIndex, setCityIndex] = useState(0);
  const [programType, setProgramType] = useState('All');
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  const fullText = 'College';
  const typingSpeed = 150;
  const deletingSpeed = 100;
  const pauseTime = 2000;

  useEffect(() => {
    let timeout;

    if (!isDeleting && displayedText === fullText) {
      // Pause at full text
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);
    } else if (isDeleting && displayedText === '') {
      // Pause at empty text
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 500);
    } else {
      // Typing or deleting
      timeout = setTimeout(() => {
        if (isDeleting) {
          setDisplayedText(prev => prev.slice(0, -1));
        } else {
          setDisplayedText(prev => fullText.slice(0, prev.length + 1));
        }
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, fullText]);
  const featuredColleges = colleges.slice(0, 6);
  const topRanked = colleges.filter(c => c.ranking <= 5).slice(0, 4);
  const upcomingExams = exams.filter(exam => {
    const examDate = new Date(exam.date);
    const today = new Date();
    return examDate >= today;
  }).slice(0, 4);
  const latestUpdates = admissionUpdates.slice(0, 3);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const getDaysRemaining = (dateString) => {
    const today = new Date();
    const targetDate = new Date(dateString);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const visibleCities = topCities.slice(cityIndex, cityIndex + 6);
  const filteredPrograms = programType === 'All' 
    ? programs 
    : programs.filter(p => p.type === programType || (programType === 'Diploma' && p.type === 'Diploma'));

  const nextCities = () => {
    setCityIndex((prev) => (prev + 6 >= topCities.length ? 0 : prev + 6));
  };

  const prevCities = () => {
    setCityIndex((prev) => (prev - 6 < 0 ? Math.max(0, topCities.length - 6) : prev - 6));
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section className="relative text-white py-20 min-h-[500px] flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774)'
          }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-blue-900/70"></div>
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-lg">
              Find Your Perfect{' '}
              <span className="inline-block">
                {displayedText}
                <span className="animate-blink ml-1">|</span>
              </span>
            </h1>
            <p className="text-xl mb-8 text-white/90 drop-shadow-md">
              Search, compare, and apply to top colleges across India. Get expert counseling and track your applications.
            </p>
            <div className="bg-white rounded-lg p-4 shadow-xl">
              <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search colleges, courses..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                  />
                </div>
                <Link
                  to="/search"
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center"
                >
                  Search
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">200+</div>
              <div className="text-gray-600 font-semibold">Exams</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">2,000+</div>
              <div className="text-gray-600 font-semibold">Colleges</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">100+</div>
              <div className="text-gray-600 font-semibold">Courses</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">600+</div>
              <div className="text-gray-600 font-semibold">Scholarships</div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Cities Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Top Cities to Study</h2>
          <div className="relative">
            <button
              onClick={prevCities}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600" />
            </button>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 px-10">
              {visibleCities.map((city, index) => (
                <Link
                  key={city.name}
                  to={`/search?location=${city.name}`}
                  className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition"
                >
                  <div className="relative h-32 bg-gradient-to-br from-gray-500 to-gray-700">
                    <img
                      src={city.image}
                      alt={city.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                      onLoad={(e) => {
                        e.target.style.display = 'block';
                      }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <h3 className="text-white font-bold text-sm">{city.name}</h3>
                      <p className="text-white/90 text-xs">{city.colleges} colleges</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <button
              onClick={nextCities}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition"
            >
              <ChevronRight className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>
      </section>

      {/* Exam Notifications Section */}
      <section className="py-12 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Bell className="h-8 w-8 text-purple-600" />
              <h2 className="text-3xl font-bold text-gray-800">Upcoming Exams</h2>
            </div>
            <Link to="/exams" className="text-blue-600 hover:text-blue-800 flex items-center">
              View All
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingExams.map((exam) => {
              const daysRemaining = getDaysRemaining(exam.date);
              return (
                <Link key={exam.id} to={`/exam/${exam.id}`} className="block group">
                  <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 transform hover:-translate-y-1">
                    <div className="relative h-32 overflow-hidden">
                      <img
                        src={exam.image}
                        alt={exam.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=200&fit=crop';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="text-lg font-bold text-white">{exam.name}</h3>
                      </div>
                      {daysRemaining > 0 && (
                        <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold animate-pulse">
                          {daysRemaining}d left
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center text-gray-600 text-sm mb-2">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{formatDate(exam.date)}</span>
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>Reg: {formatDate(exam.registrationDeadline)}</span>
                      </div>
                      <div className="mt-3">
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {exam.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Admission Updates Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <AlertCircle className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-800">Latest Admission Updates</h2>
            </div>
            <Link to="/admissions" className="text-blue-600 hover:text-blue-800 flex items-center">
              View All
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestUpdates.map((update) => (
              <Link key={update.id} to={update.link} className="block">
                <div className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-semibold">
                      {update.category}
                    </span>
                    <span className="text-xs text-gray-500">{formatDate(update.date)}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                    {update.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{update.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Streams & Degree Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Explore Streams & Degree</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {streams.map((stream, index) => {
              // Map icon names to components
              const iconMap = {
                Wrench: Wrench,
                Briefcase: Briefcase,
                HeartPulse: HeartPulse,
                Stethoscope: Stethoscope,
                Microscope: Microscope,
                Scale: Scale,
                Pill: Pill,
                Laptop: Laptop,
                Palette: Palette,
                BookOpen: BookOpen,
                Building: Building,
                DollarSign: DollarSign,
                Smile: Smile,
                Cross: Cross,
                Activity: Activity,
                Wheat: Wheat
              };
              const IconComponent = iconMap[stream.iconName] || BookOpen;
              
              return (
                <Link
                  key={index}
                  to={`/search?category=${stream.name}`}
                  className={`${stream.bgColor} ${stream.textColor} p-5 rounded-xl text-center hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 border border-transparent hover:border-gray-200 flex flex-col items-center justify-center`}
                >
                  <div className="flex justify-center mb-3">
                    <IconComponent className={`h-10 w-10 ${stream.iconColor}`} strokeWidth={1.5} />
                  </div>
                  <div className="font-bold mb-1 text-sm leading-tight">{stream.name}</div>
                  <div className={`text-xs ${stream.textColor} opacity-80 font-medium`}>{stream.count} Colleges</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Programs Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Explore Programs</h2>
            <div className="flex gap-2">
              {['All', 'Diploma', "Bachelor's", 'Masters'].map((type) => (
                <button
                  key={type}
                  onClick={() => setProgramType(type)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    programType === type
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPrograms.slice(0, 8).map((program, index) => (
              <Link
                key={index}
                to={`/search?course=${program.name}`}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition border border-gray-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-800">{program.name}</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{program.type}</span>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Award className="h-4 w-4 mr-2" />
                    <span>{program.fees}</span>
                  </div>
                  <div className="flex items-center">
                    <GraduationCap className="h-4 w-4 mr-2" />
                    <span>{program.colleges} Colleges</span>
                  </div>
                </div>
                <div className="mt-4 text-blue-600 font-semibold text-sm flex items-center">
                  Know more <ArrowRight className="h-4 w-4 ml-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Study Abroad Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Globe className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-800">Study Abroad</h2>
            </div>
            <Link to="/study-abroad" className="text-blue-600 hover:text-blue-800 flex items-center">
              View All
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {studyAbroadCountries.slice(0, 8).map((country, index) => (
              <Link
                key={index}
                to={`/study-abroad/${country.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-lg transition"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl">{country.flag}</span>
                  <h3 className="text-lg font-bold text-gray-800">{country.name}</h3>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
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
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="text-xs text-gray-500">Avg. Living Cost</div>
                  <div className="font-semibold text-gray-800">{country.avgLivingCost}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top IIMs and IITs Section */}
      <section className="py-12 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Top IIMs & IITs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Top IIMs */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Award className="h-6 w-6 text-green-600" />
                <h3 className="text-2xl font-bold text-gray-800">Top IIMs</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {topIIMs.slice(0, 10).map((iim, index) => (
                  <Link
                    key={index}
                    to={`/search?q=${iim}`}
                    className="text-sm text-gray-700 hover:text-blue-600 hover:underline p-2 rounded hover:bg-blue-50"
                  >
                    {iim}
                  </Link>
                ))}
              </div>
              <Link
                to="/search?category=Management"
                className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-semibold text-sm"
              >
                View all IIMs →
              </Link>
            </div>

            {/* Top IITs */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Award className="h-6 w-6 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-800">Top IITs</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {topIITs.map((iit, index) => (
                  <Link
                    key={index}
                    to={`/search?q=${iit}`}
                    className="text-sm text-gray-700 hover:text-blue-600 hover:underline p-2 rounded hover:bg-blue-50"
                  >
                    {iit}
                  </Link>
                ))}
              </div>
              <Link
                to="/search?category=Engineering"
                className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-semibold text-sm"
              >
                View all IITs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Featured Colleges</h2>
            <Link to="/search" className="text-blue-600 hover:text-blue-800 flex items-center">
              View All
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Ranked Colleges */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-800">Top Ranked Colleges</h2>
            </div>
            <Link to="/search?sort=ranking" className="text-blue-600 hover:text-blue-800 flex items-center">
              View All
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topRanked.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </div>
      </section>

      {/* Free Counseling CTA Section with Lead Form */}
      <section className="py-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Get Free Expert Counseling</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Fill out the form below and our expert counselors will help you find the perfect college and course for your career goals
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-600">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">Expert Counselors</h3>
                      <p className="text-gray-600">Get guidance from experienced counselors with 10+ years of expertise</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-600">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <Award className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">100% Free</h3>
                      <p className="text-gray-600">No hidden charges, completely free counseling session</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-purple-600">
                  <div className="flex items-start space-x-4">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <Clock className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2">Quick Response</h3>
                      <p className="text-gray-600">We'll get back to you within 24 hours with personalized recommendations</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <LeadForm 
                  title="Get Free Counseling"
                  subtitle="Fill in your details and our expert counselors will get back to you"
                  showCourse={true}
                  showMessage={true}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">EduConnect</h3>
              <p className="text-gray-400">
                Your trusted partner in finding the perfect college.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/search" className="hover:text-white">Search Colleges</Link></li>
                <li><Link to="/compare" className="hover:text-white">Compare</Link></li>
                <li><Link to="/scholarships" className="hover:text-white">Scholarships</Link></li>
                <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/help" className="hover:text-white">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
                <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 EduConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

