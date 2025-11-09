import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, User, Menu, X, Bell, BookOpen, GraduationCap, Award, FileText, TrendingUp, ChevronDown, Globe } from 'lucide-react';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(null);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}&location=${encodeURIComponent(location)}`);
    }
  };

  const menuItems = [
    {
      label: "Colleges",
      path: "/search",
      icon: GraduationCap,
      dropdown: [
        { label: "All Colleges", path: "/search" },
        { label: "Top Colleges", path: "/search?sort=ranking" },
        { label: "Engineering", path: "/search?category=Engineering" },
        { label: "Medical", path: "/search?category=Medical" },
        { label: "Management", path: "/search?category=Business" },
        { label: "Compare Colleges", path: "/compare" }
      ]
    },
    {
      label: "Exams",
      path: "/exams",
      icon: FileText,
      dropdown: [
        { label: "All Exams", path: "/exams" },
        { label: "Engineering Exams", path: "/exams?category=Engineering" },
        { label: "Medical Exams", path: "/exams?category=Medical" },
        { label: "Management Exams", path: "/exams?category=Management" },
        { label: "Law Exams", path: "/exams?category=Law" }
      ]
    },
    {
      label: "Rankings",
      path: "/rankings",
      icon: TrendingUp
    },
    {
      label: "Admissions",
      path: "/admissions",
      icon: Award,
      dropdown: [
        { label: "Admission Updates", path: "/admissions" },
        { label: "Application Process", path: "/admissions#process" },
        { label: "Important Dates", path: "/admissions#dates" }
      ]
    },
    {
      label: "Scholarships",
      path: "/scholarships",
      icon: Award
    },
    {
      label: "Blog",
      path: "/blog",
      icon: BookOpen
    },
    {
      label: "Study Abroad",
      path: "/study-abroad",
      icon: Globe
    }
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 w-full overflow-hidden">
      <div className="container mx-auto px-4 max-w-full">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-800 hidden sm:inline">EduConnect</span>
          </Link>

          {/* Navigation Menu - Desktop */}
          <nav className="hidden xl:flex items-center space-x-1 flex-shrink-0">
            {menuItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setShowDropdown(item.label)}
                onMouseLeave={() => setShowDropdown(null)}
              >
                <Link
                  to={item.path}
                  className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition whitespace-nowrap"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.dropdown && <ChevronDown className="h-3 w-3" />}
                </Link>
                {item.dropdown && showDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.label}
                        to={subItem.path}
                        className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
                        onClick={() => setShowDropdown(null)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search Bar - Desktop (Hidden on smaller screens, shown on xl) */}
          <form onSubmit={handleSearch} className="hidden xl:flex flex-1 max-w-md mx-4 min-w-0">
            <div className="flex-1 relative min-w-0">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colleges..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-32 pl-10 pr-4 py-2 border border-gray-300 border-l-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition text-sm whitespace-nowrap"
            >
              Search
            </button>
          </form>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            {isLoggedIn ? (
              <>
                <Link to="/notifications" className="relative">
                  <Bell className="h-6 w-6 text-gray-600 hover:text-blue-600" />
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
                </Link>
                <Link to="/dashboard" className="flex items-center space-x-2 text-gray-700 hover:text-blue-600">
                  <User className="h-6 w-6" />
                  <span className="hidden lg:block">Dashboard</span>
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="px-3 py-2 text-sm text-gray-700 hover:text-blue-600 whitespace-nowrap hidden sm:block">
                  Login
                </Link>
                <Link to="/signup" className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm whitespace-nowrap">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden pb-4 border-t border-gray-200 mt-2 pt-4">
            {/* Mobile Navigation */}
            <nav className="mb-4">
              {menuItems.map((item) => (
                <div key={item.label} className="mb-2">
                  <Link
                    to={item.path}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                  {item.dropdown && (
                    <div className="ml-6 mt-1 space-y-1">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.label}
                          to={subItem.path}
                          className="block px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 rounded-lg"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="space-y-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search colleges, courses..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

