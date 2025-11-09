import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import Tabs from '../components/Tabs';
import LeadForm from '../components/LeadForm';
import { exams, colleges } from '../data/mockData';
import { Calendar, Clock, DollarSign, BookOpen, GraduationCap, ExternalLink, Download, CheckCircle, AlertCircle } from 'lucide-react';

const ExamDetail = () => {
  const { id } = useParams();
  const exam = exams.find(e => e.id === parseInt(id));
  const [activeTab, setActiveTab] = useState('overview');
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);

  if (!exam) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Exam not found</h1>
          <Link to="/exams" className="text-blue-600 hover:text-blue-800">Back to Exams</Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const getDaysRemaining = (dateString) => {
    const today = new Date();
    const targetDate = new Date(dateString);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysToExam = getDaysRemaining(exam.date);
  const daysToRegistration = getDaysRemaining(exam.registrationDeadline);
  const isRegistrationOpen = daysToRegistration > 0;
  const isUpcoming = daysToExam > 0;

  const relatedColleges = exam.colleges ? colleges.filter(c => exam.colleges.includes(c.id)) : [];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'syllabus', label: 'Syllabus' },
    { id: 'colleges', label: 'Colleges', count: relatedColleges.length }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[
          { label: 'Exams', path: '/exams' },
          { label: exam.name, path: `/exam/${exam.id}` }
        ]} />

        {/* Hero Section */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="relative h-64 bg-gradient-to-r from-blue-500 to-purple-600">
            <img
              src={exam.image}
              alt={exam.name}
              className="w-full h-full object-cover opacity-80"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-4xl font-bold text-white mb-2">{exam.name}</h1>
              <p className="text-blue-100 text-lg">{exam.fullName}</p>
            </div>
            {isUpcoming && (
              <div className="absolute top-6 right-6 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                {daysToExam} days to go
              </div>
            )}
          </div>

          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <p className="text-gray-700 mb-4">{exam.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {exam.category}
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {exam.examType}
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {exam.mode}
                  </span>
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                {isRegistrationOpen ? (
                  <button
                    onClick={() => setShowRegistrationModal(true)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                  >
                    Register Now
                  </button>
                ) : (
                  <div className="px-6 py-3 bg-gray-400 text-white rounded-lg font-semibold text-center">
                    Registration Closed
                  </div>
                )}
                <a
                  href={exam.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-semibold text-center flex items-center justify-center space-x-2"
                >
                  <span>Official Website</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Key Dates */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500">Exam Date</div>
                <div className="font-bold text-gray-800">{formatDate(exam.date)}</div>
              </div>
            </div>
            {isUpcoming && (
              <div className="text-sm text-green-600 font-semibold">
                {daysToExam} days remaining
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500">Registration Deadline</div>
                <div className="font-bold text-gray-800">{formatDate(exam.registrationDeadline)}</div>
              </div>
            </div>
            {isRegistrationOpen ? (
              <div className="text-sm text-green-600 font-semibold">
                {daysToRegistration} days left
              </div>
            ) : (
              <div className="text-sm text-red-600 font-semibold">
                Registration Closed
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500">Result Date</div>
                <div className="font-bold text-gray-800">{formatDate(exam.resultDate)}</div>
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
                  <h3 className="text-xl font-semibold mb-3">About {exam.name}</h3>
                  <p className="text-gray-700 leading-relaxed">{exam.description}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">Application Fee</h4>
                    </div>
                    <p className="text-gray-700">₹{exam.applicationFee.toLocaleString()}</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">Duration</h4>
                    </div>
                    <p className="text-gray-700">{exam.duration}</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <BookOpen className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">Total Marks</h4>
                    </div>
                    <p className="text-gray-700">{exam.totalMarks}</p>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <GraduationCap className="h-5 w-5 text-blue-600" />
                      <h4 className="font-semibold">Mode</h4>
                    </div>
                    <p className="text-gray-700">{exam.mode}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'eligibility' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Eligibility Criteria</h3>
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
                  <p className="text-gray-800 font-medium">{exam.eligibility}</p>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold mb-1">Age Limit</h4>
                      <p className="text-gray-600">As per the official notification</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold mb-1">Qualifying Exam</h4>
                      <p className="text-gray-600">Must have passed the qualifying examination</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'syllabus' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Syllabus</h3>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-800 font-medium mb-4">Subjects Covered:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exam.syllabus.split(', ').map((subject, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-gray-700">{subject}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-700">
                        For detailed syllabus and exam pattern, please refer to the official website.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'colleges' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Colleges Accepting {exam.name}</h3>
                {relatedColleges.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relatedColleges.map((college) => (
                      <Link
                        key={college.id}
                        to={`/college/${college.id}`}
                        className="block p-4 border border-gray-200 rounded-lg hover:shadow-md hover:border-blue-500 transition"
                      >
                        <h4 className="font-semibold text-gray-800 mb-2">{college.name}</h4>
                        <p className="text-sm text-gray-600">{college.location}, {college.state}</p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-600">
                    <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p>No colleges listed for this exam.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Lead Generation Form Section */}
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-md p-8 mb-6 border border-purple-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Need Help Preparing for {exam.name}?</h3>
              <p className="text-gray-600 mb-4">
                Get expert guidance on exam preparation, study materials, and personalized coaching recommendations.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Free counseling session</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Study plan recommendations</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Coaching center suggestions</span>
                </div>
              </div>
            </div>
            <div>
              <LeadForm 
                title="Get Exam Guidance"
                subtitle="Fill your details to get expert preparation tips"
                showCourse={false}
                showMessage={true}
                compact={true}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      {showRegistrationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-4">Register for {exam.name}</h2>
            <p className="text-gray-600 mb-6">
              You will be redirected to the official website to complete your registration.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowRegistrationModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <a
                href={exam.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center"
              >
                Continue to Website
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamDetail;

