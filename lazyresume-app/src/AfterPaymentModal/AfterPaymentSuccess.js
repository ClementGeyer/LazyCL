import React, {useState} from "react";
import './AfterPaymentSuccess.css'
import jsPDF from "jspdf";
import JSZip from "jszip";
import JSZipUtils from "jszip-utils";
import { saveAs } from "file-saver";

const AfterPaymentSuccess = () => {

    const token = window.location.href.split('?id=').pop()

    const closeModal = () => {
        window.location.href = 'http://localhost:3000'
    };

    if(token){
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
        .then(data => createPDF(data.pdf))
    }

    function createPDF(data) {
        const formData = data.formData;
      
        for (var letter of data.letters){
            const doc = new jsPDF();
            doc.text(formData.userName, 10, 10);
            doc.text(formData.userAddress, 10, 20);
            doc.text(formData.companyName, 190, 40, {
                align: 'right'
            });
            doc.text(formData.companyAddress, 190, 50, {
                align: 'right'
            });
            let text = doc.splitTextToSize(letter.text, 190);
            doc.text(text, 10, 70)
            console.log('save')
            if (typeof doc !== 'undefined') {
                try {
                    JSZip.file('1-' + token + '.pdf', doc.output('blob'));
                }
                catch(err) {
                    console.log(err);
                }
            }
        }

        JSZip.generateAsync({type:'blob'}).then(function(content) {
            saveAs(content, '../letters/' + token + '.zip');
        });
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
                <a href={'../letters/' + token + '.zip'}>Click here to download pdfs</a>
            </div>
        </div>
    );
}

export default AfterPaymentSuccess;