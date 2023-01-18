import React, {useState} from "react";
import './AfterPaymentSuccess.css'
import jsPDF from "jspdf";

const AfterPaymentSuccess = () => {

    const token = window.location.href.split('?id=').pop()
    const [hasDL, setHasDL] = useState(false);

    const closeModal = () => {
        window.location.href = 'http://localhost:3000'
    };

    async function sendLetters() {
        await fetch('http://localhost:3001/send-letters', {
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: JSON.stringify({
                'token' : token,
            })
        })
        .then(res => res.json())
        .then(data => createPDF(data.pdf))
    }

    function createPDF(data) {
        const formData = data.formData;
        let i = 1;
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
            let text = doc.splitTextToSize(letter, 190);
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