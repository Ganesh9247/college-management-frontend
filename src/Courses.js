import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editParticulars, setEditParticulars] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  // Helper to get token freshly for every API call
  const getToken = () => localStorage.getItem('token');

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setMessage("You are not logged in! Please login.");
      navigate('/');
      return;
    }
    axios.get('http://localhost:3001/courses', {
      headers: { Authorization: token }
    }).then(res => {
      setCourses(res.data);
    }).catch(err => {
      setMessage('Failed to load courses: ' + (err.response?.data?.error || err.message));
      navigate('/');
    });
    // eslint-disable-next-line
  }, [navigate]);

  // Edit logic
  const startEdit = course => {
    setEditId(course.id);
    setEditName(course.name);
    setEditParticulars(course.particulars);
  };

  const submitEdit = () => {
    const token = getToken();
    if (!token) {
      setMessage("You are not logged in! Please login.");
      return;
    }
    axios.put(`http://localhost:3001/courses/${editId}`, {
      name: editName,
      particulars: editParticulars
    }, {
      headers: { Authorization: token }
    }).then(() => {
      setCourses(courses.map(c => c.id === editId ? { ...c, name: editName, particulars: editParticulars } : c));
      setEditId(null);
      setEditName('');
      setEditParticulars('');
    }).catch(err => setMessage('Failed to update course: ' + (err.response?.data?.error || err.message)));
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName('');
    setEditParticulars('');
  };

  // Delete logic
  const deleteCourse = id => {
    const token = getToken();
    if (!token) {
      setMessage("You are not logged in! Please login.");
      return;
    }
    axios.delete(`http://localhost:3001/courses/${id}`, {
      headers: { Authorization: token }
    }).then(() => {
      setCourses(courses.filter(course => course.id !== id));
    }).catch(err => setMessage('Failed to delete course: ' + (err.response?.data?.error || err.message)));
  };

  // You can add an AddCourse form logic if needed here.
  // If not needed in this file, leave as is.

  return (
    <div className="container">
      <h2>Courses</h2>
      <ul>
        {courses.map(course =>
          <li key={course.id}>
            {editId === course.id ? (
              <>
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  placeholder="Course Name"
                />
                <input
                  value={editParticulars}
                  onChange={e => setEditParticulars(e.target.value)}
                  placeholder="Particulars"
                />
                <button onClick={submitEdit}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <strong>{course.name}</strong>: {course.particulars}
                <button onClick={() => startEdit(course)}>Edit</button>
                <button onClick={() => deleteCourse(course.id)}>Delete</button>
              </>
            )}
          </li>
        )}
      </ul>
      <p>{message}</p>
      <button onClick={() => navigate('/fees')}>View Fees</button>
    </div>
  );
}

export default Courses;
