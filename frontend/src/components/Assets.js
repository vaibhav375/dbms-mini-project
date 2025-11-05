import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Assets = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/assets');
      setAssets(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching assets:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="card">Loading assets...</div>;
  }

  return (
    <div>
      <h1>Assets Management</h1>
      
      <div className="card">
        <h2>Available Assets ({assets.length})</h2>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Asset Name</th>
              <th>Type</th>
              <th>Sector</th>
              <th>Market Price</th>
              <th>Risk Rating</th>
              <th>Hold Status</th>
            </tr>
          </thead>
          <tbody>
            {assets.map(asset => (
              <tr key={asset.Asset_ID}>
                <td>{asset.Asset_ID}</td>
                <td>{asset.Asset_Name}</td>
                <td>{asset.Asset_Type}</td>
                <td>{asset.Sector}</td>
                <td>
                  {asset.Asset_Type === 'Crypto' ? '$' : '₹'}
                  {asset.Market_Price?.toLocaleString()}
                </td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backgroundColor: 
                      asset.Risk_Rating === 'High' ? '#e74c3c' :
                      asset.Risk_Rating === 'Medium' ? '#f39c12' : '#27ae60',
                    color: 'white'
                  }}>
                    {asset.Risk_Rating}
                  </span>
                </td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backgroundColor: '#3498db',
                    color: 'white'
                  }}>
                    {asset.Hold_Status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Assets;