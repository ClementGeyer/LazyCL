import React from 'react';
import './GenerateLetter.css'
import loading from '../images/loading.gif'
import { initializeApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';

const GenerateLetter = ({letters, formData}) => {

    const app = initializeApp({
        apiKey: "AIzaSyCmmMlxHlHbagocYN6w9VYF-gtDT6u5YL0",
        authDomain: "lazycl.firebaseapp.com",
        projectId: "lazycl",
        storageBucket: "lazycl.appspot.com",
        messagingSenderId: "1064002362545",
        appId: "1:1064002362545:web:6c2c837aba303a16805690",
        measurementId: "G-R1KTGX91T0"
    });

    const functions = getFunctions(app);

    async function handleCheckout() {
        if(letters.length > 0){
            const createCheckoutSession = httpsCallable(functions, 'stripe')
            createCheckoutSession({
                body: JSON.stringify({
                    formData: formData,
                    letters: letters,
                })
            })
            .then(response => {
                console.log(response)
                // if(response.data) {
                //     window.location.href = response.data.url
                // }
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