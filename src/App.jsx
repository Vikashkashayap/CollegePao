import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import Search from './pages/Search';
import CollegeDetail from './pages/CollegeDetail';
import Compare from './pages/Compare';
import Dashboard from './pages/Dashboard';
import BookCounseling from './pages/BookCounseling';
import Chat from './pages/Chat';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Scholarships from './pages/Scholarships';
import Blog from './pages/Blog';
import Exams from './pages/Exams';
import ExamDetail from './pages/ExamDetail';
import Rankings from './pages/Rankings';
import Admissions from './pages/Admissions';
import StudyAbroad from './pages/StudyAbroad';
import AdminDashboard from './pages/AdminDashboard';
import AdminColleges from './pages/AdminColleges';
import AdminAnalytics from './pages/AdminAnalytics';

function App() {
  return (
    <Router>
      <Routes>
        {/* Student Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/college/:id" element={<CollegeDetail />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/book-counseling" element={<BookCounseling />} />
        <Route path="/chat/:id" element={<Chat />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/exam/:id" element={<ExamDetail />} />
        <Route path="/rankings" element={<Rankings />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/study-abroad" element={<StudyAbroad />} />
        <Route path="/study-abroad/:country" element={<StudyAbroad />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/colleges" element={<AdminColleges />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
      </Routes>
    </Router>
  );
}

export default App;
