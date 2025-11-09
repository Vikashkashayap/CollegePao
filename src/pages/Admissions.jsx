import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import { admissionUpdates, exams } from '../data/mockData';
import { Calendar, AlertCircle, FileText, Clock, CheckCircle } from 'lucide-react';

const Admissions = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Engineering', 'Medical', 'Management', 'University', 'Law'];

  const filteredUpdates = selectedCategory === 'All'
    ? admissionUpdates
    : admissionUpdates.filter(update => update.category === selectedCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const admissionProcess = [
    {
      step: 1,
      title: "Research & Shortlist",
      description: "Research colleges and courses that match your interests and career goals.",
      icon: FileText
    },
    {
      step: 2,
      title: "Check Eligibility",
      description: "Verify eligibility criteria including academic requirements, entrance exams, and age limits.",
      icon: CheckCircle
    },
    {
      step: 3,
      title: "Register for Exams",
      description: "Register for required entrance exams (JEE, NEET, CAT, etc.) before the deadline.",
      icon: Calendar
    },
    {
      step: 4,
      title: "Fill Application Forms",
      description: "Complete application forms for your shortlisted colleges with all required documents.",
      icon: FileText
    },
    {
      step: 5,
      title: "Appear for Exams",
      description: "Take the entrance exams and wait for results to be announced.",
      icon: Clock
    },
    {
      step: 6,
      title: "Counselling & Admission",
      description: "Participate in counselling rounds and secure admission in your preferred college.",
      icon: CheckCircle
    }
  ];

  const importantDates = exams
    .filter(exam => {
      const examDate = new Date(exam.date);
      const today = new Date();
      return examDate >= today;
    })
    .slice(0, 6)
    .map(exam => ({
      title: exam.name,
      date: exam.date,
      deadline: exam.registrationDeadline,
      type: 'Exam'
    }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[{ label: 'Admissions', path: '/admissions' }]} />

        {/* Header Section */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg p-8 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <AlertCircle className="h-10 w-10" />
            <h1 className="text-4xl font-bold">Admission Updates & Information</h1>
          </div>
          <p className="text-green-100 text-lg">
            Stay updated with the latest admission news, important dates, and application processes.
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
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Admission Updates */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Latest Admission Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUpdates.map((update) => (
              <Link key={update.id} to={update.link} className="block">
                <div className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-green-500 hover:shadow-lg transition">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-semibold">
                      {update.category}
                    </span>
                    <span className="text-xs text-gray-500">{formatDate(update.date)}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                    {update.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">{update.description}</p>
                  <div className="mt-4 flex items-center text-green-600 text-sm font-semibold">
                    Read More
                    <AlertCircle className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Admission Process */}
        <div id="process" className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Admission Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {admissionProcess.map((step) => (
              <div key={step.step} className="relative">
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-6 border-2 border-green-100">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-green-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                      {step.step}
                    </div>
                    <step.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Important Dates */}
        <div id="dates" className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Important Dates</h2>
          <div className="space-y-4">
            {importantDates.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-600">
                      Exam: {formatDate(item.date)} | Registration: {formatDate(item.deadline)}
                    </p>
                  </div>
                </div>
                <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                  {item.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;

