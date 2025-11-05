import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalPortfolios: 0,
    totalAssets: 0,
    totalTransactions: 0,
    totalValue: 0,
    averageROI: 0
  });
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [portfolioPerformance, setPortfolioPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [beneficiaryData, setBeneficiaryData] = useState({
    user_id: '7',
    name: 'Test Beneficiary',
    relationship: 'Family',
    share_per: '30'
  });
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchDashboardData();
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch all data in parallel
      const [statsRes, transactionsRes, performanceRes] = await Promise.all([
        axios.get('http://localhost:5001/api/advanced/dashboard-stats'),
        axios.get('http://localhost:5001/api/transactions'),
        axios.get('http://localhost:5001/api/advanced/portfolio-performance')
      ]);

      console.log('Stats Response:', statsRes.data);
      console.log('Transactions Response:', transactionsRes.data);
      console.log('Performance Response:', performanceRes.data);

      // Safely set stats with fallback values
      setStats({
        totalUsers: parseInt(statsRes.data.totalUsers) || 0,
        totalPortfolios: parseInt(statsRes.data.totalPortfolios) || 0,
        totalAssets: parseInt(statsRes.data.totalAssets) || 0,
        totalTransactions: parseInt(statsRes.data.totalTransactions) || 0,
        totalValue: parseFloat(statsRes.data.totalValue) || 0,
        averageROI: parseFloat(statsRes.data.averageROI) || 0
      });

      // Set recent transactions (last 5)
      const transactions = transactionsRes.data || [];
      setRecentTransactions(transactions.slice(-5).reverse());

      // Set portfolio performance
      setPortfolioPerformance(performanceRes.data || []);
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  // Test beneficiary trigger
  const testBeneficiaryTrigger = async () => {
    try {
      await axios.post('http://localhost:5001/api/advanced/test-beneficiary-trigger', beneficiaryData);
      alert('✅ Beneficiary added successfully! Trigger executed.');
      
      // Reset form
      setBeneficiaryData({
        user_id: '7',
        name: 'Test Beneficiary',
        relationship: 'Family',
        share_per: '30'
      });
    } catch (error) {
      alert('❌ Trigger Error: ' + (error.response?.data?.error || error.message));
    }
  };

  // Generate dashboard for portfolio
  const generateDashboard = async (portfolioId) => {
    try {
      await axios.post(`http://localhost:5001/api/advanced/generate-dashboard/${portfolioId}`);
      alert('✅ Dashboard generated successfully!');
      fetchDashboardData(); // Refresh data
    } catch (error) {
      console.error('Error generating dashboard:', error);
      alert('❌ Error generating dashboard: ' + error.response?.data?.error);
    }
  };

  // Get user summary
  const getUserSummary = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:5001/api/advanced/user-summary/${userId}`);
      alert('✅ User summary loaded! Check console for details.');
      console.log('User Summary:', response.data);
    } catch (error) {
      console.error('Error getting user summary:', error);
      alert('❌ Error getting user summary: ' + error.response?.data?.error);
    }
  };

  // Safe number formatting
  const formatNumber = (num) => {
    const number = parseFloat(num) || 0;
    return number.toLocaleString();
  };

  const formatROI = (roi) => {
    const number = parseFloat(roi) || 0;
    return number.toFixed(1);
  };

  if (loading) {
    return (
      <div className="card">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <div className="loading"></div>
          <p style={{ marginTop: '15px', color: 'var(--gray-600)' }}>Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Investment Dashboard</h1>
        <button className="btn btn-primary" onClick={fetchDashboardData}>
          🔄 Refresh Data
        </button>
      </div>
      
      {/* Statistics Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-number">{formatNumber(stats.totalUsers)}</div>
          <div className="stat-label">Total Investors</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min(stats.totalUsers * 25, 100)}%` }}></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-number">{formatNumber(stats.totalPortfolios)}</div>
          <div className="stat-label">Active Portfolios</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min(stats.totalPortfolios * 25, 100)}%` }}></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-number">{formatNumber(stats.totalAssets)}</div>
          <div className="stat-label">Available Assets</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min(stats.totalAssets * 25, 100)}%` }}></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-number">₹{formatNumber(stats.totalValue)}</div>
          <div className="stat-label">Total Portfolio Value</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min((stats.totalValue / 1000000) * 100, 100)}%` }}></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-number">{formatROI(stats.averageROI)}%</div>
          <div className="stat-label">Average ROI</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min(Math.abs(stats.averageROI), 100)}%` }}></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🔄</div>
          <div className="stat-number">{formatNumber(stats.totalTransactions)}</div>
          <div className="stat-label">Total Transactions</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${Math.min(stats.totalTransactions * 25, 100)}%` }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        {/* Recent Transactions */}
        <div className="card">
          <h2>📋 Recent Transactions</h2>
          {recentTransactions.length > 0 ? (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Portfolio</th>
                    <th>Asset</th>
                    <th>Amount</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map(transaction => (
                    <tr key={transaction.Transaction_ID}>
                      <td>
                        <span className={`badge ${
                          transaction.Transaction_Type === 'BUY' ? 'badge-success' : 'badge-danger'
                        }`}>
                          {transaction.Transaction_Type}
                        </span>
                      </td>
                      <td>{transaction.Portfolio_Name || `Portfolio ${transaction.Portfolio_ID}`}</td>
                      <td>{transaction.Asset_Name || `Asset ${transaction.Asset_ID}`}</td>
                      <td>₹{formatNumber(transaction.Amount)}</td>
                      <td>{transaction.Transaction_Date ? new Date(transaction.Transaction_Date).toLocaleDateString() : 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-500)' }}>
              <p>No transactions found</p>
              <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>
                Add some transactions to see them here
              </p>
            </div>
          )}
        </div>
        
        {/* Database Features Demo */}
        <div className="card">
          <h2>🚀 Database Features Demo</h2>
          
          {/* Test Beneficiary Trigger */}
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ marginBottom: '15px', color: 'var(--gray-700)' }}>Test Beneficiary Trigger</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
              <div className="form-group">
                <label>User</label>
                <select
                  className="form-control"
                  value={beneficiaryData.user_id}
                  onChange={(e) => setBeneficiaryData({...beneficiaryData, user_id: e.target.value})}
                >
                  {users.map(user => (
                    <option key={user.User_ID} value={user.User_ID}>
                      {user.Name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={beneficiaryData.name}
                  onChange={(e) => setBeneficiaryData({...beneficiaryData, name: e.target.value})}
                  placeholder="Beneficiary Name"
                />
              </div>
              <div className="form-group">
                <label>Relationship</label>
                <input
                  type="text"
                  className="form-control"
                  value={beneficiaryData.relationship}
                  onChange={(e) => setBeneficiaryData({...beneficiaryData, relationship: e.target.value})}
                  placeholder="Relationship"
                />
              </div>
              <div className="form-group">
                <label>Share %</label>
                <input
                  type="number"
                  className="form-control"
                  value={beneficiaryData.share_per}
                  onChange={(e) => setBeneficiaryData({...beneficiaryData, share_per: e.target.value})}
                  placeholder="Share Percentage"
                  min="1"
                  max="100"
                />
              </div>
            </div>
            <button className="btn btn-warning" onClick={testBeneficiaryTrigger}>
              Test Beneficiary Trigger
            </button>
            <p style={{ fontSize: '0.8rem', color: 'var(--gray-600)', marginTop: '10px' }}>
              This tests the trigger that prevents beneficiary share from exceeding 100%
            </p>
          </div>

          {/* Portfolio Functions */}
          <div>
            <h3 style={{ marginBottom: '15px', color: 'var(--gray-700)' }}>Portfolio Functions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {portfolioPerformance.slice(0, 3).map(portfolio => (
                <div key={portfolio.Portfolio_ID} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '10px',
                  border: '1px solid var(--border-light)',
                  borderRadius: '5px'
                }}>
                  <div>
                    <strong>{portfolio.Portfolio_Name}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-600)' }}>
                      ROI: {formatROI(portfolio.ROI)}%
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button 
                      className="btn btn-primary"
                      style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                      onClick={() => generateDashboard(portfolio.Portfolio_ID)}
                    >
                      Generate Dashboard
                    </button>
                    <button 
                      className="btn btn-success"
                      style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                      onClick={() => getUserSummary(portfolio.User_ID)}
                    >
                      User Summary
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Performance Table */}
      <div className="card">
        <h2>📊 Portfolio Performance (Join + Aggregate Query)</h2>
        {portfolioPerformance.length > 0 ? (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Portfolio</th>
                  <th>User</th>
                  <th>Total Investment</th>
                  <th>Current Value</th>
                  <th>ROI</th>
                  <th>Beta</th>
                  <th>Alpha</th>
                </tr>
              </thead>
              <tbody>
                {portfolioPerformance.map(portfolio => (
                  <tr key={portfolio.Portfolio_ID}>
                    <td>
                      <strong>{portfolio.Portfolio_Name}</strong>
                    </td>
                    <td>{portfolio.User_Name}</td>
                    <td>₹{formatNumber(portfolio.Total_Investment)}</td>
                    <td>₹{formatNumber(portfolio.Current_Value)}</td>
                    <td>
                      <span className={`badge ${
                        portfolio.ROI > 15 ? 'badge-success' : 
                        portfolio.ROI > 5 ? 'badge-warning' : 'badge-danger'
                      }`}>
                        {formatROI(portfolio.ROI)}%
                      </span>
                    </td>
                    <td>{portfolio.Beta || '0.00'}</td>
                    <td>{portfolio.Alpha || '0.00'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--gray-500)' }}>
            <p>No portfolio performance data available</p>
            <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>
              Create portfolios and transactions to see performance data
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;