import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { BarChart3, Users, Building, FileText, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Colleges', value: '1,250', change: '+12%', trend: 'up', icon: Building, color: 'blue' },
    { label: 'Total Students', value: '15,420', change: '+8%', trend: 'up', icon: Users, color: 'green' },
    { label: 'Applications', value: '3,245', change: '+15%', trend: 'up', icon: FileText, color: 'purple' },
    { label: 'Revenue', value: '₹2.5L', change: '+5%', trend: 'up', icon: DollarSign, color: 'yellow' }
  ];

  const recentActivities = [
    { type: 'New College Added', name: 'IIT Mumbai', time: '2 hours ago' },
    { type: 'Application Submitted', name: 'Rahul Sharma', time: '3 hours ago' },
    { type: 'College Updated', name: 'Delhi University', time: '5 hours ago' },
    { type: 'New Counselor Joined', name: 'Dr. Anjali Mehta', time: '1 day ago' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Overview of your platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = {
              blue: 'bg-blue-100 text-blue-600',
              green: 'bg-green-100 text-green-600',
              purple: 'bg-purple-100 text-purple-600',
              yellow: 'bg-yellow-100 text-yellow-600'
            };
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${colorClasses[stat.color]}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className={`flex items-center text-sm ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 mr-1" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/admin/colleges"
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
              >
                <Building className="h-8 w-8 text-blue-600 mb-2" />
                <h3 className="font-semibold text-gray-800">Manage Colleges</h3>
                <p className="text-sm text-gray-600">Add, edit, or remove colleges</p>
              </Link>
              <Link
                to="/admin/students"
                className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition"
              >
                <Users className="h-8 w-8 text-green-600 mb-2" />
                <h3 className="font-semibold text-gray-800">Manage Students</h3>
                <p className="text-sm text-gray-600">View and manage student accounts</p>
              </Link>
              <Link
                to="/admin/applications"
                className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition"
              >
                <FileText className="h-8 w-8 text-purple-600 mb-2" />
                <h3 className="font-semibold text-gray-800">Applications</h3>
                <p className="text-sm text-gray-600">Review and process applications</p>
              </Link>
              <Link
                to="/admin/analytics"
                className="p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition"
              >
                <BarChart3 className="h-8 w-8 text-yellow-600 mb-2" />
                <h3 className="font-semibold text-gray-800">Analytics</h3>
                <p className="text-sm text-gray-600">View detailed reports</p>
              </Link>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activities</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <p className="text-sm font-semibold text-gray-800">{activity.type}</p>
                  <p className="text-sm text-gray-600">{activity.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

