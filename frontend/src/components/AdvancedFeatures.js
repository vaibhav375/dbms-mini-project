import React, { useState } from 'react';
import axios from 'axios';

const AdvancedFeatures = () => {
  const [portfolioPerformance, setPortfolioPerformance] = useState([]);
  const [sectorSummary, setSectorSummary] = useState([]);
  const [highRiskUsers, setHighRiskUsers] = useState([]);
  const [transactionData, setTransactionData] = useState({
    portfolio_id: '',
    asset_id: '',
    transaction_type: 'BUY',
    quantity: '',
    price_per_unit: '',
    transaction_date: new Date().toISOString().split('T')[0]
  });

  const fetchPortfolioPerformance = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/advanced/portfolio-performance');
      setPortfolioPerformance(response.data);
    } catch (error) {
      console.error('Error fetching portfolio performance:', error);
    }
  };

  const fetchSectorSummary = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/advanced/sector-summary');
      setSectorSummary(response.data);
    } catch (error) {
      console.error('Error fetching sector summary:', error);
    }
  };

  const fetchHighRiskUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/advanced/high-risk-users');
      setHighRiskUsers(response.data);
    } catch (error) {
      console.error('Error fetching high risk users:', error);
    }
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/advanced/add-transaction', transactionData);
      alert('Transaction added successfully using stored procedure!');
      setTransactionData({
        portfolio_id: '',
        asset_id: '',
        transaction_type: 'BUY',
        quantity: '',
        price_per_unit: '',
        transaction_date: new Date().toISOString().split('T')[0]
      });
    } catch (error) {
      alert('Error adding transaction: ' + error.response?.data?.error);
    }
  };

  return (
    <div>
      <h1>Advanced Features</h1>

      <div className="card">
        <h2>Stored Procedure: Add Transaction</h2>
        <form onSubmit={handleAddTransaction}>
          <div className="grid grid-2">
            <div className="form-group">
              <label>Portfolio ID</label>
              <input
                type="number"
                className="form-control"
                value={transactionData.portfolio_id}
                onChange={(e) => setTransactionData({...transactionData, portfolio_id: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Asset ID</label>
              <input
                type="number"
                className="form-control"
                value={transactionData.asset_id}
                onChange={(e) => setTransactionData({...transactionData, asset_id: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Transaction Type</label>
              <select
                className="form-control"
                value={transactionData.transaction_type}
                onChange={(e) => setTransactionData({...transactionData, transaction_type: e.target.value})}
              >
                <option value="BUY">BUY</option>
                <option value="SELL">SELL</option>
              </select>
            </div>
            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                className="form-control"
                value={transactionData.quantity}
                onChange={(e) => setTransactionData({...transactionData, quantity: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Price per Unit</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                value={transactionData.price_per_unit}
                onChange={(e) => setTransactionData({...transactionData, price_per_unit: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Transaction Date</label>
              <input
                type="date"
                className="form-control"
                value={transactionData.transaction_date}
                onChange={(e) => setTransactionData({...transactionData, transaction_date: e.target.value})}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-success">Add Transaction (Stored Procedure)</button>
        </form>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>Portfolio Performance</h2>
          <button className="btn btn-primary" onClick={fetchPortfolioPerformance}>
            Load Performance Data
          </button>
          {portfolioPerformance.length > 0 && (
            <table className="table">
              <thead>
                <tr>
                  <th>Portfolio</th>
                  <th>User</th>
                  <th>ROI</th>
                  <th>Current Value</th>
                </tr>
              </thead>
              <tbody>
                {portfolioPerformance.map(portfolio => (
                  <tr key={portfolio.Portfolio_ID}>
                    <td>{portfolio.Portfolio_Name}</td>
                    <td>{portfolio.User_Name}</td>
                    <td>{portfolio.ROI}%</td>
                    <td>₹{portfolio.Current_Value?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="card">
          <h2>Sector-wise Summary</h2>
          <button className="btn btn-primary" onClick={fetchSectorSummary}>
            Load Sector Data
          </button>
          {sectorSummary.length > 0 && (
            <table className="table">
              <thead>
                <tr>
                  <th>Sector</th>
                  <th>Total Assets</th>
                  <th>Total Value</th>
                </tr>
              </thead>
              <tbody>
                {sectorSummary.map(sector => (
                  <tr key={sector.Sector}>
                    <td>{sector.Sector}</td>
                    <td>{sector.Total_Assets}</td>
                    <td>₹{sector.Total_Value?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="card">
        <h2>High Risk Users (Nested Query)</h2>
        <button className="btn btn-primary" onClick={fetchHighRiskUsers}>
          Load High Risk Users
        </button>
        {highRiskUsers.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>User Name</th>
                <th>Email</th>
                <th>Portfolio</th>
                <th>Risk Level</th>
                <th>Current Value</th>
              </tr>
            </thead>
            <tbody>
              {highRiskUsers.map(user => (
                <tr key={user.Email}>
                  <td>{user.Name}</td>
                  <td>{user.Email}</td>
                  <td>{user.Portfolio_Name}</td>
                  <td>{user.Risk_Level}</td>
                  <td>₹{user.Current_Value?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdvancedFeatures;