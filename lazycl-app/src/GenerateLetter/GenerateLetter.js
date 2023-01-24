import React from 'react';
import './GenerateLetter.css'
import loading from '../images/loading.gif'
import axios from 'axios';

const GenerateLetter = ({letters, formData}) => {

    // const firebaseConfig = {
    //     apiKey: "AIzaSyCmmMlxHlHbagocYN6w9VYF-gtDT6u5YL0",
    //     authDomain: "lazycl.firebaseapp.com",
    //     projectId: "lazycl",
    //     storageBucket: "lazycl.appspot.com",
    //     messagingSenderId: "1064002362545",
    //     appId: "1:1064002362545:web:6c2c837aba303a16805690",
    //     measurementId: "G-R1KTGX91T0"
    // };

    async function handleCheckout() {
        if(letters.length > 0){
            axios({
                method: 'get',
                url: 'https://us-central1-lazycl.cloudfunctions.net/stripe',
            })
              .then((response) => {
                console.log(response.data);
              })
              .catch((error) => {
                console.log(error);
              });
            // fetch('http://localhost:3001/create-checkout-session', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({
            //         letters: letters,
            //         formData: formData
            //     })
            // })
            // .then(response => response.json())
            // .then(data => window.location.href = data.url)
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