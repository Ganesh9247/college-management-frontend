import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddFee() {
  const [paid, setPaid] = useState('');
  const [due, setDue] = useState('');
  const [userId, setUserId] = useState('');
  const [message, setMessage] = useState('');

  // CRUD states
  const [fees, setFees] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editPaid, setEditPaid] = useState('');
  const [editDue, setEditDue] = useState('');
  const [editUserId, setEditUserId] = useState('');

  // Helper to get the token every time (in case it changes)
  const getToken = () => localStorage.getItem('token');

  // Fetch fees
  useEffect(() => {
    loadFees();
    // eslint-disable-next-line
  }, []);

  const loadFees = () => {
    const token = getToken();
    if (!token) {
      setMessage("You are not logged in! Please login.");
      return;
    }
    axios.get('http://localhost:3001/fees', {
      headers: { Authorization: token }
    })
      .then(res => setFees(res.data))
      .catch(err => setMessage('Error loading fees: ' + (err.response?.data?.error || err.message)));
  };

  // Add Fee
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = getToken();
    if (!token) {
      setMessage("You are not logged in! Please login.");
      return;
    }
    try {
      await axios.post(
        'http://localhost:3001/fees',
        { paid, due, userId },
        { headers: { Authorization: token } }
      );
      setMessage('Fee record added successfully!');
      setPaid('');
      setDue('');
      setUserId('');
      loadFees();
    } catch (error) {
      setMessage('Error adding fee record: ' + (error.response?.data?.error || error.message));
    }
  };

  // Delete Fee
  const deleteFee = id => {
    const token = getToken();
    if (!token) {
      setMessage("You are not logged in! Please login.");
      return;
    }
    axios.delete(`http://localhost:3001/fees/${id}`, {
      headers: { Authorization: token }
    }).then(loadFees)
      .catch(err => setMessage('Error deleting fee: ' + (err.response?.data?.error || err.message)));
  };

  // Edit Fee handlers
  const startEdit = fee => {
    setEditId(fee.id);
    setEditPaid(fee.paid);
    setEditDue(fee.due);
    setEditUserId(fee.userId);
  };
  const submitEdit = () => {
    const token = getToken();
    if (!token) {
      setMessage("You are not logged in! Please login.");
      return;
    }
    axios.put(
      `http://localhost:3001/fees/${editId}`,
      { paid: editPaid, due: editDue, userId: editUserId },
      { headers: { Authorization: token } }
    ).then(() => {
      setEditId(null);
      setEditPaid('');
      setEditDue('');
      setEditUserId('');
      loadFees();
    })
    .catch(err => setMessage('Error updating fee: ' + (err.response?.data?.error || err.message)));
  };
  const cancelEdit = () => {
    setEditId(null);
    setEditPaid('');
    setEditDue('');
    setEditUserId('');
  };

  return (
    <div className="container">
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

      <h2>All Fees</h2>
      <ul>
        {fees.map(fee =>
          <li key={fee.id}>
            {editId === fee.id ? (
              <>
                <input
                  type="number"
                  value={editPaid}
                  onChange={e => setEditPaid(e.target.value)}
                  placeholder="Paid"
                />
                <input
                  type="number"
                  value={editDue}
                  onChange={e => setEditDue(e.target.value)}
                  placeholder="Due"
                />
                <input
                  type="number"
                  value={editUserId}
                  onChange={e => setEditUserId(e.target.value)}
                  placeholder="User ID"
                />
                <button onClick={submitEdit}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                Paid: {fee.paid} | Due: {fee.due} | UserID: {fee.userId}
                <button onClick={() => startEdit(fee)}>Edit</button>
                <button onClick={() => deleteFee(fee.id)}>Delete</button>
              </>
            )}
          </li>
        )}
      </ul>
    </div>
  );
}

export default AddFee;
