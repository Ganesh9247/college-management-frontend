import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './Login';
import Register from './Register';
import Courses from './Courses';
import Fees from './Fees';
import AddFee from './AddFee';
import AddCourse from './AddCourse';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      {/* App Title Only */}
      <header className="app-header">
        <h1 className="app-title">College Management System</h1>
      </header>
      <nav className="nav-buttons">
        <Link to="/" className="feature-btn">Login</Link>
        <Link to="/register" className="feature-btn">Register</Link>
        <Link to="/courses" className="feature-btn">Courses List</Link>
        <Link to="/fees" className="feature-btn">Fees List</Link>
        <Link to="/add-course" className="feature-btn">Add Course</Link>
        <Link to="/add-fee" className="feature-btn">Add Fee</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/add-course" element={<AddCourse />} />
        <Route path="/add-fee" element={<AddFee />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
