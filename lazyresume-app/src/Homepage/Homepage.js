import React from 'react';
import './HomePage.css'
import coverletter from '../images/coverlettertest.jpg'
import { Link } from 'react-router-dom';

function HomePage() {
  return (  
    <div class="homepage">
      <h1>Resume AI</h1>
      <div className="card">
        <p>
          Are you tired of spending hours writing and editing your cover letter, only to end up with something that's mediocre at best? We've got the solution for you!
        </p>
        <p>
          Our state-of-the-art AI technology allows you to generate a completely unique and professional cover letter in just minutes. That's right - no more tedious writing and editing, no more settling for something that's just "okay". With Resume AI, you'll get a cover letter that will truly make you stand out from the competition and increase your chances of getting hired. Plus, our AI is fast and efficient, so you can focus on other important aspects of your job search.
        </p>
        <p>
          So why wait? Take the first step towards your dream job and get started with Resume AI today!
        </p>
      </div>

      <div className='buttonDiv'>
        <Link to="/pricing" class="button">Get Started</Link>
      </div>

      <hr/>
  
      <div className="resume-pictures">
        <div className="resume-picture">
          <img src={coverletter} alt="Resume written by AI" />
          <div className="text">
            Written by AI
            <br />
            Impressive quality
          </div>
        </div>
        <div className="resume-picture">
          <img src={coverletter} alt="Resume written by AI" />
          <div className="text">
            Written by AI
            <br />
            Impressive quality
          </div>
        </div>
        <div className="resume-picture">
          <img src={coverletter} alt="Resume written by AI" />
          <div className="text">
            Written by AI
            <br />
            Impressive quality
          </div>
        </div>
      </div>

      <hr/>
    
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
