import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import Users from './components/Users';
import Portfolios from './components/Portfolios';
import Assets from './components/Assets';
import Transactions from './components/Transactions';
import Navbar from './components/Navbar';
import AdvancedFeatures from './components/AdvancedFeatures';


function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/portfolios" element={<Portfolios />} />
            <Route path="/assets" element={<Assets />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/advanced" element={<AdvancedFeatures />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;