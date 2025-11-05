import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/transactions');
      setTransactions(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (transactionId) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await axios.delete(`http://localhost:5001/api/transactions/${transactionId}`);
        fetchTransactions();
        alert('Transaction deleted successfully!');
      } catch (error) {
        console.error('Error deleting transaction:', error);
        alert('Error deleting transaction: ' + error.response?.data?.error);
      }
    }
  };

  if (loading) {
    return <div className="card">Loading transactions...</div>;
  }

  return (
    <div>
      <h1>Transactions History</h1>
      
      <div className="card">
        <h2>All Transactions ({transactions.length})</h2>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Portfolio</th>
              <th>Asset</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Price/Unit</th>
              <th>Total Amount</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(transaction => (
              <tr key={transaction.Transaction_ID}>
                <td>{transaction.Transaction_ID}</td>
                <td>{transaction.Portfolio_Name}</td>
                <td>{transaction.Asset_Name}</td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backgroundColor: transaction.Transaction_Type === 'BUY' ? '#27ae60' : '#e74c3c',
                    color: 'white'
                  }}>
                    {transaction.Transaction_Type}
                  </span>
                </td>
                <td>{transaction.Quantity}</td>
                <td>₹{transaction.Price_Per_Unit?.toLocaleString()}</td>
                <td>₹{transaction.Amount?.toLocaleString()}</td>
                <td>{new Date(transaction.Transaction_Date).toLocaleDateString()}</td>
                <td>
                  <button 
                    className="btn btn-danger"
                    onClick={() => handleDelete(transaction.Transaction_ID)}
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

export default Transactions;