import React, { useState } from 'react';
import axios from 'axios';

function AddCourse() {
  const [name, setName] = useState('');
  const [particulars, setParticulars] = useState('');
  const [message, setMessage] = useState('');

  // Helper to always get freshest token
  const getToken = () => localStorage.getItem('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = getToken();
    if (!token) {
      setMessage("You are not logged in! Please login.");
      return;
    }
    try {
      await axios.post(
        'http://localhost:3001/courses',
        { name, particulars },
        { headers: { Authorization: token } }
      );
      setMessage('Course added successfully!');
      setName('');
      setParticulars('');
    } catch (error) {
      setMessage('Error adding course: ' + (error.response?.data?.error || error.message));
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Add a New Course</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Course Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />
        <input
          type="text"
          placeholder="Particulars"
          value={particulars}
          onChange={(e) => setParticulars(e.target.value)}
          required
        />
        <br />
        <button type="submit">Add Course</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default AddCourse;
