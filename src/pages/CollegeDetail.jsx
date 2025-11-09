import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import Tabs from '../components/Tabs';
import RatingStars from '../components/RatingStars';
import ReviewCard from '../components/ReviewCard';
import Modal from '../components/Modal';
import FileUploader from '../components/FileUploader';
import LeadForm from '../components/LeadForm';
import { colleges } from '../data/mockData';
import { MapPin, Star, CheckCircle, IndianRupee, TrendingUp, Calendar, Award, Users, Building, Phone, Mail, Share2, Heart, Download } from 'lucide-react';

const CollegeDetail = () => {
  const { id } = useParams();
  const college = colleges.find(c => c.id === parseInt(id));
  const [activeTab, setActiveTab] = useState('overview');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showEnquireModal, setShowEnquireModal] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });

  if (!college) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">College not found</h1>
          <Link to="/search" className="text-blue-600 hover:text-blue-800">Back to Search</Link>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'courses', label: 'Courses', count: college.courses.length },
    { id: 'placements', label: 'Placements' },
    { id: 'reviews', label: 'Reviews', count: college.reviews }
  ];

  const mockReviews = [
    {
      userName: 'Rahul Sharma',
      date: '2 days ago',
      rating: 5,
      comment: 'Excellent college with great infrastructure and faculty. Highly recommended!',
      likes: 12
    },
    {
      userName: 'Priya Patel',
      date: '1 week ago',
      rating: 4,
      comment: 'Good placement opportunities. The campus is beautiful and well-maintained.',
      likes: 8
    }
  ];

  const handleSubmit = (e, type) => {
    e.preventDefault();
    console.log(`${type} form submitted:`, formData);
    if (type === 'apply') {
      setShowApplyModal(false);
    } else {
      setShowEnquireModal(false);
    }
    // Reset form
    setFormData({ name: '', email: '', phone: '', course: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[
          { label: 'Search', path: '/search' },
          { label: college.name, path: `/college/${college.id}` }
        ]} />

        {/* Hero Section */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="relative h-64 bg-gray-200">
            <img
              src={college.image || 'https://picsum.photos/1200/400?random=' + college.id}
              alt={college.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/1200x400/cccccc/666666?text=' + encodeURIComponent(college.name);
              }}
            />
            <div className="absolute top-4 right-4 flex space-x-2">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`p-2 rounded-full ${isSaved ? 'bg-red-500 text-white' : 'bg-white text-gray-600'} hover:bg-opacity-90`}
              >
                <Heart className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
              <button className="p-2 bg-white rounded-full text-gray-600 hover:bg-gray-100">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h1 className="text-3xl font-bold text-gray-800">{college.name}</h1>
                  {college.verified && (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  )}
                </div>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-5 w-5 mr-1" />
                  <span>{college.location}, {college.state}</span>
                </div>
                <div className="flex items-center space-x-4 mb-4">
                  <RatingStars rating={college.rating} showNumber reviews={college.reviews} />
                  <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded">
                    {college.type}
                  </span>
                  {college.ranking && (
                    <span className="text-sm bg-purple-100 text-purple-800 px-3 py-1 rounded flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      Rank #{college.ranking}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col space-y-2 mt-4 md:mt-0">
                <button
                  onClick={() => setShowApplyModal(true)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Apply Now
                </button>
                <button
                  onClick={() => setShowEnquireModal(true)}
                  className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-semibold"
                >
                  Enquire
                </button>
                <Link
                  to={`/compare?colleges=${college.id}`}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold text-center"
                >
                  Compare
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
          
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-3">About</h3>
                  <p className="text-gray-700">{college.description}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <IndianRupee className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">Fee Structure</h4>
                    </div>
                    <p className="text-gray-700">
                      {formatCurrency(college.fees.min)} - {formatCurrency(college.fees.max)} per year
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">Intake</h4>
                    </div>
                    <p className="text-gray-700">{college.intake}</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Award className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">Accreditation</h4>
                    </div>
                    <p className="text-gray-700">{college.accreditation}</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">Placements</h4>
                    </div>
                    <p className="text-gray-700">
                      Average: {formatCurrency(college.placement.average)}<br />
                      Highest: {formatCurrency(college.placement.highest)}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Contact Information</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-5 w-5 text-gray-400" />
                      <span>+91-1234567890</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-5 w-5 text-gray-400" />
                      <span>info@{college.shortName.toLowerCase().replace(/\s+/g, '')}.edu.in</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building className="h-5 w-5 text-gray-400" />
                      <span>{college.location}, {college.state}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Available Courses</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {college.courses.map((course, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <h4 className="font-semibold text-gray-800 mb-2">{course}</h4>
                      <p className="text-sm text-gray-600">Duration: 4 years</p>
                      <p className="text-sm text-gray-600">Eligibility: 10+2 with relevant subjects</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'placements' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Placement Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-blue-50 p-6 rounded-lg text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {formatCurrency(college.placement.average)}
                    </div>
                    <div className="text-gray-600">Average Package</div>
                  </div>
                  <div className="bg-green-50 p-6 rounded-lg text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {formatCurrency(college.placement.highest)}
                    </div>
                    <div className="text-gray-600">Highest Package</div>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-lg text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">85%</div>
                    <div className="text-gray-600">Placement Rate</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Top Recruiters</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro'].map((company, idx) => (
                      <span key={idx} className="bg-gray-100 px-4 py-2 rounded-lg text-sm">
                        {company}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Student Reviews</h3>
                    <RatingStars rating={college.rating} showNumber reviews={college.reviews} size="lg" />
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Write a Review
                  </button>
                </div>
                <div>
                  {mockReviews.map((review, index) => (
                    <ReviewCard key={index} review={review} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Lead Generation Form Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-md p-8 mb-6 border border-blue-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Want to Know More About This College?</h3>
              <p className="text-gray-600 mb-4">
                Get detailed information, admission process, fee structure, and placement statistics directly from our expert counselors.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Free counseling session</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Personalized guidance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Application assistance</span>
                </div>
              </div>
            </div>
            <div>
              <LeadForm 
                title="Get College Details"
                subtitle="Fill your details to get complete information"
                showCourse={true}
                showMessage={false}
                compact={true}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        title="Apply to College"
        size="lg"
      >
        <form onSubmit={(e) => handleSubmit(e, 'apply')} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              placeholder="Enter your full name"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone <span className="text-red-500">*</span></label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                placeholder="+91 9876543210"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Course Interested In <span className="text-red-500">*</span></label>
            <select
              required
              value={formData.course}
              onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all appearance-none bg-white"
            >
              <option value="">Select a course</option>
              {college.courses.map((course, idx) => (
                <option key={idx} value={course}>{course}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Documents</label>
            <FileUploader maxFiles={5} maxSizeMB={10} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Message</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows="4"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none"
              placeholder="Tell us about your requirements..."
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowApplyModal(false)}
              className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 font-semibold transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 font-semibold shadow-lg transform hover:scale-105 transition-all"
            >
              Submit Application
            </button>
          </div>
        </form>
      </Modal>

      {/* Enquire Modal */}
      <Modal
        isOpen={showEnquireModal}
        onClose={() => setShowEnquireModal(false)}
        title="Enquire About College"
      >
        <form onSubmit={(e) => handleSubmit(e, 'enquire')} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Phone <span className="text-red-500">*</span></label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              placeholder="+91 9876543210"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Message <span className="text-red-500">*</span></label>
            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows="4"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none"
              placeholder="What would you like to know?"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowEnquireModal(false)}
              className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 font-semibold transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 font-semibold shadow-lg transform hover:scale-105 transition-all"
            >
              Send Enquiry
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CollegeDetail;

