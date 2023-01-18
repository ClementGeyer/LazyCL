import React from "react";
import './AfterPaymentSuccess.css'

const AfterPaymentSuccess = () => {

    const token = window.location.href.split('?id=').pop()

    const closeModal = () => {
        window.location.href = 'http://localhost:3000'
    };

    if(token){
        console.log('test')
        sendLetters(token);
    }

    async function sendLetters(token) {
        await fetch('http://localhost:3001/send-letters', {
            method: 'POST',
            body: {
                'token' : token,
            }
        })
        .then(res => res.json())
        .then(data => console.log(data))
    }

    return(
        <div className="afterPaymentSuccess">
            <div className="afterPaymentModalContent">
                <button onClick={closeModal} className="button-close">&times;</button>
                <h2>Your payment has been accepted</h2>
                <p>The letters will be sent to the e-mail address you specified in the payment page.</p>
                <div className="wrapperSuccess"> 
                    <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                        <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                        <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                    </svg>
                </div>
            </div>
        </div>
    );
}

export default AfterPaymentSuccess;