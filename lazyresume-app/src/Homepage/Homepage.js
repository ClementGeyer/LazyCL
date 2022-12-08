import './Homepage.css';
import coverletter from '../images/coverlettertest.jpg'
import { useNavigate } from "react-router-dom";
import React from 'react';


function Homepage() {

    let navigate = useNavigate(); 
    const routeChange = () =>{ 
        let path = `coverletter`; 
        navigate(path);
    }
  

    return (
        <div className="homepage">
            <div className='sitePresentation'>
                <h1>Tired of writing your cover letter ?</h1>
                <p>Guide an AI through some simples steps to have a generated cover letter</p>
                <button className='getStartedBtn' onClick={routeChange}>Get Started</button>
            </div>

            <div className='examples'>
                <h1>Want to see some examples ? Here's some of our AI generated cover letters</h1>
                <div className='exampleLMGrid'>
                    <div className="exampleLMImage"><img src={coverletter}></img></div>
                    <div className="exampleLMImage"><img src={coverletter}></img></div>
                    <div className="exampleLMImage"><img src={coverletter}></img></div>
                    <div className="exampleLMImage"><img src={coverletter}></img></div>
                    <div className="exampleLMImage"><img src={coverletter}></img></div>
                    <div className="exampleLMImage"><img src={coverletter}></img></div>
                </div>
            </div>

            { /* job resume */ }
            {/* <div className='templatePresentation'>
                <h3>Pick through 100+ templates to match your style</h3>
            </div> */}
        </div>
    );
}

export default Homepage;
