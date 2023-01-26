import React, {useState, useEffect} from "react";
import './AfterPaymentSuccess.css'
import jsPDF from "jspdf";
import { initializeApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';

const AfterPaymentSuccess = () => {

    const token = window.location.href.split('?id=').pop()
    const [hasDL, setHasDL] = useState(false);
    const [lettersRawText, setLettersRawText] = useState();

    useEffect(() => {
        if(lettersRawText){
            createPDF(lettersRawText.data)
        }
    }, [lettersRawText])

    const closeModal = () => {
        window.location.href = 'http://localhost:3000'
    };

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

    async function sendLetters() {
        const getLettersText = httpsCallable(functions, 'getLettersText')
        getLettersText({
            body: JSON.stringify({
                id: token
            })
        }).then(response => setLettersRawText(response))
    }

    function createPDF(data) {
        const formData = data.formData;
        let i = 1;
        console.log(data)
        for (var letter of data.letters){
            const doc = new jsPDF();
            doc.setFontSize(26)
            doc.text(formData.userName, 10, 20);
            doc.setFontSize(18)
            doc.text(formData.userAddress, 10, 30);
            doc.setFontSize(26)
            doc.text(formData.companyName, 200, 50, {
                align: 'right'
            });
            doc.setFontSize(18)
            doc.text(formData.companyAddress, 200, 60, {
                align: 'right'
            });
            let text = doc.splitTextToSize(letter.text, 190);
            doc.text(text, 10, 70)
            doc.save(i + '-' + token + '.pdf');
            i++;
        }
        setHasDL(true);
    }

    return(
        <div className="afterPaymentSuccess">
            <div className="afterPaymentModalContent">
                {hasDL && <button onClick={closeModal} className="button-close">&times;</button>}
                <h2>Your payment has been accepted</h2>
                <div className="wrapperSuccess"> 
                    <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                        <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
                        <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                    </svg>
                </div>
                <button className="standard-button dl-button" onClick={() => sendLetters()}>Click here to download the cover letters</button>
            </div>
        </div>
    );
}

export default AfterPaymentSuccess;