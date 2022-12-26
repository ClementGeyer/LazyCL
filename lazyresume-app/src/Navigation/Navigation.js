import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';
import LogButtons from '../LogButtons/LogButtons';

function Navigation() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/pricing">Pricing</Link></li>
      </ul>
      <LogButtons />
    </nav>
  );
}

export default Navigation;
