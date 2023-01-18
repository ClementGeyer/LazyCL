import React from 'react';
import './GenerateLetter.css'
import loading from '../images/loading.gif'

const GenerateLetter = ({letters, formData}) => {

    async function handleCheckout() {
        if(letters.length > 0){
            fetch('http://localhost:3001/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    letters: letters,
                    formData: formData
                })
            })
            .then(response => response.json())
            .then(data => window.location.href = data.url)
        }
    }

    return(
        <div className="generateLetter">
            { letters.length === 0 && <img src={loading} /> }
            { letters.length > 0 && <button className="standard-button pay-button" onClick={handleCheckout}>
                    <i className="fa-solid fa-lock"></i>
                    <div className="separation-bar"></div>
                    $1.99
                </button>}
        </div>
    );
}

export default GenerateLetter;