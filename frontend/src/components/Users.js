import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    Name: '',
    Email: '',
    Phone_No: '',
    Address: '',
    Age: '',
    Investment_Goals: '',
    Risk_Appetite: 'Moderate'
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/users');
      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await axios.put(`http://localhost:5001/api/users/${editingUser.User_ID}`, formData);
      } else {
        await axios.post('http://localhost:5001/api/users', formData);
      }
      fetchUsers();
      resetForm();
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Error saving user: ' + error.response?.data?.error);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      Name: user.Name,
      Email: user.Email,
      Phone_No: user.Phone_No,
      Address: user.Address,
      Age: user.Age,
      Investment_Goals: user.Investment_Goals,
      Risk_Appetite: user.Risk_Appetite
    });
    setShowForm(true);
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`http://localhost:5001/api/users/${userId}`);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user: ' + error.response?.data?.error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      Name: '',
      Email: '',
      Phone_No: '',
      Address: '',
      Age: '',
      Investment_Goals: '',
      Risk_Appetite: 'Moderate'
    });
    setEditingUser(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="card">Loading users...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Users Management</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowForm(true)}
        >
          Add New User
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>{editingUser ? 'Edit User' : 'Add New User'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.Name}
                  onChange={(e) => setFormData({...formData, Name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  className="form-control"
                  value={formData.Email}
                  onChange={(e) => setFormData({...formData, Email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.Phone_No}
                  onChange={(e) => setFormData({...formData, Phone_No: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  className="form-control"
                  value={formData.Age}
                  onChange={(e) => setFormData({...formData, Age: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                className="form-control"
                value={formData.Address}
                onChange={(e) => setFormData({...formData, Address: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Investment Goals</label>
              <input
                type="text"
                className="form-control"
                value={formData.Investment_Goals}
                onChange={(e) => setFormData({...formData, Investment_Goals: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Risk Appetite</label>
              
              <select
                className="form-control"
                value={formData.Risk_Appetite}
                onChange={(e) => setFormData({...formData, Risk_Appetite: e.target.value})}
              >
                <option value="Low">Low</option>
                <option value="Moderate">Moderate</option>
                <option value="High">High</option>
              </select>
            </div>
            <div style={{ marginTop: '15px' }}>
              <button type="submit" className="btn btn-success" style={{ marginRight: '10px' }}>
                {editingUser ? 'Update User' : 'Create User'}
              </button>
              <button type="button" className="btn btn-danger" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>All Users ({users.length})</h2>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Risk Appetite</th>

              <th>Investment Goals</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.User_ID}>
                <td>{user.User_ID}</td>
                <td>{user.Name}</td>
                <td>{user.Email}</td>
                <td>{user.Age}</td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backgroundColor: 
                      user.Risk_Appetite === 'High' ? '#e74c3c' :
                      user.Risk_Appetite === 'Moderate' ? '#f39c12' : '#27ae60',
                    color: 'white'
                  }}>
                    {user.Risk_Appetite}
                  </span>
                </td>
                <td>{user.Investment_Goals}</td>
                <td>
                  <button 
                    className="btn btn-primary" 
                    style={{ marginRight: '5px' }}
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>
                  <button 
                    className="btn btn-danger"
                    onClick={() => handleDelete(user.User_ID)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;