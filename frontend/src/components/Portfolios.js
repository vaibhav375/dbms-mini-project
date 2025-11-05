import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Portfolios = () => {
  const [portfolios, setPortfolios] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [functionResults, setFunctionResults] = useState({});
  const [formData, setFormData] = useState({
    User_ID: '',
    Portfolio_Name: '',
    Portfolio_Type: 'Equity',
    Creation_Date: new Date().toISOString().split('T')[0],
    Risk_Level: 'Moderate',
    Strategy: '',
    Current_Value: 0
  });

  useEffect(() => {
    fetchPortfolios();
    fetchUsers();
  }, []);

  const fetchPortfolios = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/portfolios');
      setPortfolios(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching portfolios:', error);
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/portfolios', formData);
      fetchPortfolios();
      resetForm();
      alert('Portfolio created successfully!');
    } catch (error) {
      console.error('Error creating portfolio:', error);
      alert('Error creating portfolio: ' + error.response?.data?.error);
    }
  };

  const handleDelete = async (portfolioId) => {
    if (window.confirm('Are you sure you want to delete this portfolio?')) {
      try {
        await axios.delete(`http://localhost:5001/api/portfolios/${portfolioId}`);
        fetchPortfolios();
        alert('Portfolio deleted successfully!');
      } catch (error) {
        console.error('Error deleting portfolio:', error);
        alert('Error deleting portfolio: ' + error.response?.data?.error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      User_ID: '',
      Portfolio_Name: '',
      Portfolio_Type: 'Equity',
      Creation_Date: new Date().toISOString().split('T')[0],
      Risk_Level: 'Moderate',
      Strategy: '',
      Current_Value: 0
    });
    setShowForm(false);
  };

  // Test database functions
  const testTotalInvestment = async (portfolioId) => {
    try {
      const response = await axios.get(`http://localhost:5001/api/portfolios/${portfolioId}/total-investment`);
      setFunctionResults(prev => ({
        ...prev,
        [portfolioId]: { ...prev[portfolioId], totalInvestment: response.data.Total_Investment }
      }));
    } catch (error) {
      console.error('Error testing function:', error);
    }
  };

  const testROI = async (portfolioId) => {
    try {
      const response = await axios.get(`http://localhost:5001/api/portfolios/${portfolioId}/roi`);
      setFunctionResults(prev => ({
        ...prev,
        [portfolioId]: { ...prev[portfolioId], roi: response.data }
      }));
    } catch (error) {
      console.error('Error testing ROI:', error);
    }
  };

  const testRisk = async (portfolioId) => {
    try {
      const response = await axios.get(`http://localhost:5001/api/portfolios/${portfolioId}/risk`);
      setFunctionResults(prev => ({
        ...prev,
        [portfolioId]: { ...prev[portfolioId], risk: response.data.Risk_Appetite }
      }));
    } catch (error) {
      console.error('Error testing risk:', error);
    }
  };

  if (loading) {
    return <div className="card">Loading portfolios...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Portfolios Management</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowForm(true)}
        >
          Create Portfolio
        </button>
      </div>

      {showForm && (
        <div className="card">
          <h2>Create New Portfolio</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label>User *</label>
                <select
                  className="form-control"
                  value={formData.User_ID}
                  onChange={(e) => setFormData({...formData, User_ID: e.target.value})}
                  required
                >
                  <option value="">Select User</option>
                  {users.map(user => (
                    <option key={user.User_ID} value={user.User_ID}>
                      {user.Name} ({user.Email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Portfolio Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.Portfolio_Name}
                  onChange={(e) => setFormData({...formData, Portfolio_Name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Portfolio Type *</label>
                <select
                  className="form-control"
                  value={formData.Portfolio_Type}
                  onChange={(e) => setFormData({...formData, Portfolio_Type: e.target.value})}
                  required
                >
                  <option value="Equity">Equity</option>
                  <option value="Debt">Debt</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Crypto">Crypto</option>
                </select>
              </div>
              <div className="form-group">
                <label>Risk Level *</label>
                <select
                  className="form-control"
                  value={formData.Risk_Level}
                  onChange={(e) => setFormData({...formData, Risk_Level: e.target.value})}
                  required
                >
                  <option value="Low">Low</option>
                  <option value="Moderate">Moderate</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div className="form-group">
                <label>Creation Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={formData.Creation_Date}
                  onChange={(e) => setFormData({...formData, Creation_Date: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Current Value</label>
                <input
                  type="number"
                  className="form-control"
                  value={formData.Current_Value}
                  onChange={(e) => setFormData({...formData, Current_Value: e.target.value})}
                  step="0.01"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Strategy</label>
              <textarea
                className="form-control"
                value={formData.Strategy}
                onChange={(e) => setFormData({...formData, Strategy: e.target.value})}
                rows="3"
              />
            </div>
            <div style={{ marginTop: '15px' }}>
              <button type="submit" className="btn btn-success" style={{ marginRight: '10px' }}>
                Create Portfolio
              </button>
              <button type="button" className="btn btn-danger" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>All Portfolios ({portfolios.length})</h2>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Portfolio Name</th>
              <th>User</th>
              <th>Type</th>
              <th>Risk Level</th>
              <th>Current Value</th>
              <th>Database Functions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {portfolios.map(portfolio => (
              <tr key={portfolio.Portfolio_ID}>
                <td>{portfolio.Portfolio_ID}</td>
                <td>{portfolio.Portfolio_Name}</td>
                <td>{portfolio.User_Name}</td>
                <td>{portfolio.Portfolio_Type}</td>
                <td>
                  <span className={`risk-indicator ${
                    portfolio.Risk_Level === 'High' ? 'risk-high' :
                    portfolio.Risk_Level === 'Moderate' ? 'risk-moderate' : 'risk-low'
                  }`}>
                    {portfolio.Risk_Level}
                  </span>
                </td>
                <td>₹{portfolio.Current_Value?.toLocaleString()}</td>
                <td>
                  <div style={{ display: 'flex', gap: '5px', flexDirection: 'column' }}>
                    <button 
                      className="btn btn-primary"
                      style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                      onClick={() => testTotalInvestment(portfolio.Portfolio_ID)}
                    >
                      Total Investment
                    </button>
                    <button 
                      className="btn btn-success"
                      style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                      onClick={() => testROI(portfolio.Portfolio_ID)}
                    >
                      Calculate ROI
                    </button>
                    <button 
                      className="btn btn-warning"
                      style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                      onClick={() => testRisk(portfolio.Portfolio_ID)}
                    >
                      Get Risk
                    </button>
                  </div>
                  {functionResults[portfolio.Portfolio_ID] && (
                    <div style={{ marginTop: '5px', fontSize: '0.7rem' }}>
                      {functionResults[portfolio.Portfolio_ID].totalInvestment && (
                        <div>Investment: ₹{functionResults[portfolio.Portfolio_ID].totalInvestment}</div>
                      )}
                      {functionResults[portfolio.Portfolio_ID].roi && (
                        <div>ROI: {functionResults[portfolio.Portfolio_ID].roi.ROI}%</div>
                      )}
                      {functionResults[portfolio.Portfolio_ID].risk && (
                        <div>Risk: {functionResults[portfolio.Portfolio_ID].risk}</div>
                      )}
                    </div>
                  )}
                </td>
                <td>
                  <button 
                    className="btn btn-danger"
                    onClick={() => handleDelete(portfolio.Portfolio_ID)}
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

export default Portfolios;