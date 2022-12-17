import React from 'react';
import './PricingPage.css';

function PricingPage() {
  return (
    <div className="pricing-page">
      <h1>Our pricing plans</h1>
      <div className="cards">
        <div className="card">
            <div>
                <h2>1 cover letter</h2>
                <p>
                    <strike style={{color: 'red', marginBottom: '2rem'}}>$1.99</strike> 
                    <br/>
                    <strong>Launch promotion: <span style={{color: 'green'}}>$0.99</span></strong>
                    <br/>
                    
                </p>
                <p>Includes advanced AI-powered writing</p>
            </div>
            <div>
                <button className='card-button'>Get Started</button>
            </div>
        </div>
        <div className="card">
            <div>
                <h2>5 cover letters</h2>
                <p>
                    <strike style={{color: 'red', marginBottom: '2rem'}}>$4.99</strike> 
                    <br/>
                    <strong>Launch promotion: <span style={{color: 'green'}}>$3.49</span></strong>
                    <br/>
                    
                </p>
                <p>Includes advanced AI-powered writing</p>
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
