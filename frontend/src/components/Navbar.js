import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          PORTFOLIO
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
              Overview
            </Link>
          </li>
          <li>
            <Link to="/users" className={location.pathname === '/users' ? 'active' : ''}>
              Investors
            </Link>
          </li>
          <li>
            <Link to="/portfolios" className={location.pathname === '/portfolios' ? 'active' : ''}>
              Portfolios
            </Link>
          </li>
          <li>
            <Link to="/assets" className={location.pathname === '/assets' ? 'active' : ''}>
              Assets
            </Link>
          </li>
          <li>
            <Link to="/transactions" className={location.pathname === '/transactions' ? 'active' : ''}>
              Transactions
            </Link>
          </li>
          <li>
            <Link to="/advanced" className={location.pathname === '/advanced' ? 'active' : ''}>
              Analytics
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;