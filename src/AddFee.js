import React, { useState } from 'react';
import axios from 'axios';

function AddFee() {
  const [paid, setPaid] = useState('');
  const [due, setDue] = useState('');
  const [userId, setUserId] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/fees', { paid, due, userId });
      setMessage('Fee record added successfully!');
      setPaid('');
      setDue('');
      setUserId('');
    } catch (error) {
      setMessage('Error adding fee record.');
    }
  };

  return (
    <div>
      <h2>Add Fee Details</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Paid Amount"
          value={paid}
          onChange={(e) => setPaid(e.target.value)}
          required
        />
        <br />
        <input
          type="number"
          placeholder="Due Amount"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          required
        />
        <br />
        <input
          type="number"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />
        <br />
        <button type="submit">Add Fee</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

export default AddFee;
