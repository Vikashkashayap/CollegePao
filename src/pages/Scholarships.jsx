import React from 'react';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import { scholarships } from '../data/mockData';
import { Calendar, IndianRupee, Award, ArrowRight } from 'lucide-react';

const Scholarships = () => {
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
          { label: 'Scholarships', path: '/scholarships' }
        ]} />

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Available Scholarships</h1>
          <p className="text-gray-600">Find and apply for scholarships to fund your education</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholarships.map((scholarship) => (
            <div key={scholarship.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                  Active
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{scholarship.name}</h3>
              <p className="text-gray-600 mb-4">{scholarship.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-700">
                  <IndianRupee className="h-5 w-5 mr-2 text-blue-600" />
                  <span className="font-semibold">{formatCurrency(scholarship.amount)}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                  <span>Deadline: {new Date(scholarship.deadline).toLocaleDateString()}</span>
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-semibold">Eligibility:</span> {scholarship.eligibility}
                </div>
              </div>

              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2">
                <span>Apply Now</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Scholarships;

