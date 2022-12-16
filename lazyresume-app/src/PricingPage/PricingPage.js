import React from 'react';
import './PricingPage.css';

function PricingPage() {
  return (
    <div className="pricing-page">
      <h1>Our pricing plans</h1>
      <div className="cards">
        <div className="card">
            <div>
                <h2>Premium</h2>
                <p>$29.99 per resume</p>
                <p>Includes advanced AI-powered resume writing</p>
            </div>
            <div>
                <button className='card-button'>Get Started</button>
            </div>
        </div>
        <div className="card">
            <div>
                <h2>Premium</h2>
                <p>$29.99 per resume</p>
                <p>Includes advanced AI-powered resume writing</p>
            </div>
            <div>
                <button className='card-button'>Get Started</button>
            </div>
        </div>
      </div>
    </div>
  );
}

export default PricingPage;
