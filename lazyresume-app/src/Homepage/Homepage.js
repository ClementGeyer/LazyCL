import React from 'react';
import './HomePage.css'
import coverletter from '../images/coverlettertest.jpg'
import { Link } from 'react-router-dom';

function HomePage() {
  return (  
    <div class="homepage">
      <h1>Resume AI</h1>
      <p>
        We use artificial intelligence to write job resumes that stand out from the competition.
      </p>
      <Link to="/pricing" class="button">Get Started</Link>
  
        <div class="resume-pictures">
            <div class="resume-picture">
                <img src={coverletter}></img>
            </div>
            <div class="resume-picture">
                <img src={coverletter}></img>
            </div>
            <div class="resume-picture">
                <img src={coverletter}></img>
            </div>
            <div class="resume-picture">
                <img src={coverletter}></img>
            </div>
        </div>
    
        <div class="recommendations">
            <div class="recommendation">
            <h2>Jane Doe</h2>
            <p>
                I was very impressed with the resume that Resume AI wrote for me. It highlighted my skills and experiences in a way that I never could have done on my own.
            </p>
            </div>
        </div>
    </div>
  
  );
}

export default HomePage;
