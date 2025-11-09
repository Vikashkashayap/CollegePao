import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Tabs from '../components/Tabs';
import Breadcrumbs from '../components/Breadcrumbs';
import { FileText, Clock, CheckCircle, XCircle, Calendar, MessageSquare, BookOpen, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('applications');

  const tabs = [
    { id: 'applications', label: 'My Applications', count: 3 },
    { id: 'appointments', label: 'Appointments', count: 2 },
    { id: 'saved', label: 'Saved Colleges', count: 5 },
    { id: 'messages', label: 'Messages', count: 1 }
  ];

  const applications = [
    {
      id: 1,
      college: 'IIT Delhi',
      course: 'B.Tech Computer Science',
      status: 'submitted',
      date: '2024-01-15',
      collegeId: 1
    },
    {
      id: 2,
      college: 'IIM Bangalore',
      course: 'MBA',
      status: 'shortlisted',
      date: '2024-01-10',
      collegeId: 3
    },
    {
      id: 3,
      college: 'NIT Trichy',
      course: 'B.Tech Mechanical',
      status: 'interview',
      date: '2024-01-05',
      collegeId: 5
    }
  ];

  const appointments = [
    {
      id: 1,
      counselor: 'Dr. Priya Sharma',
      date: '2024-01-20',
      time: '10:00 AM',
      status: 'confirmed'
    },
    {
      id: 2,
      counselor: 'Rajesh Kumar',
      date: '2024-01-25',
      time: '2:00 PM',
      status: 'pending'
    }
  ];

  const savedColleges = [
    { id: 1, name: 'IIT Delhi', location: 'New Delhi' },
    { id: 2, name: 'Delhi University', location: 'New Delhi' },
    { id: 3, name: 'IIM Bangalore', location: 'Bangalore' },
    { id: 4, name: 'St. Xavier\'s College', location: 'Mumbai' },
    { id: 5, name: 'NIT Trichy', location: 'Trichy' }
  ];

  const getStatusBadge = (status) => {
    const badges = {
      submitted: { bg: 'bg-blue-100', text: 'text-blue-800', icon: FileText, label: 'Submitted' },
      shortlisted: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Clock, label: 'Shortlisted' },
      interview: { bg: 'bg-purple-100', text: 'text-purple-800', icon: Calendar, label: 'Interview' },
      accepted: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle, label: 'Accepted' },
      rejected: { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle, label: 'Rejected' }
    };
    const badge = badges[status] || badges.submitted;
    const Icon = badge.icon;
    return (
      <span className={`${badge.bg} ${badge.text} px-3 py-1 rounded-full text-sm flex items-center space-x-1`}>
        <Icon className="h-4 w-4" />
        <span>{badge.label}</span>
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[
          { label: 'Dashboard', path: '/dashboard' }
        ]} />

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Dashboard</h1>
          <p className="text-gray-600">Manage your applications, appointments, and saved colleges</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Applications</p>
                <p className="text-2xl font-bold text-gray-800">{applications.length}</p>
              </div>
              <FileText className="h-10 w-10 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Appointments</p>
                <p className="text-2xl font-bold text-gray-800">{appointments.length}</p>
              </div>
              <Calendar className="h-10 w-10 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Saved Colleges</p>
                <p className="text-2xl font-bold text-gray-800">{savedColleges.length}</p>
              </div>
              <BookOpen className="h-10 w-10 text-purple-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Messages</p>
                <p className="text-2xl font-bold text-gray-800">3</p>
              </div>
              <MessageSquare className="h-10 w-10 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Tabs Content */}
        <div className="bg-white rounded-lg shadow-md">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
          
          <div className="p-6">
            {activeTab === 'applications' && (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-800">{app.college}</h3>
                          {getStatusBadge(app.status)}
                        </div>
                        <p className="text-gray-600 mb-2">{app.course}</p>
                        <p className="text-sm text-gray-500">Applied on: {new Date(app.date).toLocaleDateString()}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Link
                          to={`/college/${app.collegeId}`}
                          className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50"
                        >
                          View College
                        </Link>
                        <Link
                          to={`/application/${app.id}`}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          Track Status
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'appointments' && (
              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div key={apt.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-1">{apt.counselor}</h3>
                        <p className="text-gray-600 mb-2">
                          {new Date(apt.date).toLocaleDateString()} at {apt.time}
                        </p>
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          apt.status === 'confirmed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                          Reschedule
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedColleges.map((college) => (
                  <div key={college.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                    <h3 className="font-semibold text-gray-800 mb-1">{college.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{college.location}</p>
                    <div className="flex space-x-2">
                      <Link
                        to={`/college/${college.id}`}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center text-sm"
                      >
                        View Details
                      </Link>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">P</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-800">Dr. Priya Sharma</h3>
                        <span className="text-sm text-gray-500">2 hours ago</span>
                      </div>
                      <p className="text-gray-600 mb-2">
                        Hi! I've reviewed your profile and have some great college recommendations for you...
                      </p>
                      <Link
                        to="/chat/1"
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        View Conversation →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

