import React, { useState, useEffect } from 'react';
import { Page, Text, View, Document, StyleSheet, PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import './GenerateLetter.css'
import loading from '../images/loading.gif'
import getStripe from '../lib/getStripe';

const GenerateLetter = ({letters, formData}) => {
    
    const [hasPayed, setHasPayed] = useState(false);
    const [clientSecret, setClientSecret] = useState();
    const [message, setMessage] = useState("");

    // useEffect(() => {
    //     if(letters.length > 0){
    //         fetch('http://localhost:3001/create-checkout-session', {
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             body: JSON.stringify({
    //                 letters: letters,
    //                 formData: formData
    //             })
    //          })
    //             .then(response => response.json())
    //             .then(data => console.log(data))
    //     }
    // }, [letters])

    async function handleCheckout() {
        // const stripe = await getStripe();
        // const { error } = await stripe.redirectToCheckout({
        //     lineItems: [
        //         {
        //             price: 'price_1MLv3iEod1kaz3ppfvP5xm0P',
        //             quantity: 1,
        //         },
        //     ],
        //         mode: 'payment',
        //         successUrl: `http://localhost:3000/success`,
        //         cancelUrl: `http://localhost:3000/cancel`,
        // });
        // console.warn(error.message);
        if(letters.length > 0){
            const res = fetch('http://localhost:3001/create-checkout-session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    letters: letters,
                    formData: formData
                })
            })
                .then(response => response.json())
                .then(data => window.location.href = data.url)
            const body = await res;
            // console.log(body)
            // window.location.href = body.url;
        }
    }

    return(
        <div className="generateLetter" style={{ height: hasPayed ? '70%' : '30%' }}>
            { hasPayed && <h2>Your cover letter</h2>}
            { letters.length === 0 && <img src={loading} /> }
            {  
                letters.length > 0 && hasPayed
                &&  <div className="letters-content">
                        <div className="letter-content">
                            {/* { hasPayed && <><PDFViewer showToolbar={false} >
                                <CreatePDF letter={letters[0]} />
                                </PDFViewer>
                                <PDFDownloadLink document={<CreatePDF letter={letters[0]} />} fileName="coverletterV1.pdf" className="dl-link">
                                    Download
                                </PDFDownloadLink></>} */}
                        </div>
                        <div>
                            {/* { hasPayed && <><PDFViewer showToolbar={false} >
                                <CreatePDF letter={letters[1]} />
                                </PDFViewer>
                                <PDFDownloadLink document={<CreatePDF letter={letters[1]} />} fileName="coverletterV2.pdf" className="dl-link">
                                    Download
                                </PDFDownloadLink></>} */}
                        </div>
                        <div>
                            {/* { hasPayed && <><PDFViewer showToolbar={false} >
                                <CreatePDF letter={letters[2]} />
                                </PDFViewer>
                                <PDFDownloadLink document={<CreatePDF letter={letters[2]} />} fileName="coverletterV3.pdf" className="dl-link">
                                    Download
                                </PDFDownloadLink></>} */}
                        </div>
                    </div>
            }
            { letters.length > 0 && <button className="standard-button pay-button" onClick={handleCheckout}>
                    <i className="fa-solid fa-lock"></i>
                    <div className="separation-bar"></div>
                    $0.99
                </button>}
            { !hasPayed && <h3>Pay $0.99 to unlock 3 variants of your cover letter</h3> }
        </div>
    );
}

export default GenerateLetter;