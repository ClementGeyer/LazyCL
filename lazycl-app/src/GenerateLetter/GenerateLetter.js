import React from 'react';
import './GenerateLetter.css'
import loading from '../images/loading.gif'
import { createCheckoutSession } from '../firestore/firestore'

const GenerateLetter = ({letters, formData}) => {

    async function handleCheckout() {
        if(letters.length > 0){
            createCheckoutSession({
                body: JSON.stringify({
                    formData: formData,
                    letters: letters,
                })
            })
            .then(response => {
                if(response.data) {
                    window.location.href = response.data
                }
            })
            .catch((error) => {
                console.log(error);
            });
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