import React, { useState, useEffect } from 'react';
import { Page, Text, View, Document, StyleSheet, PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import './GenerateLetter.css'
import loading from '../images/loading.gif'
import getStripe from '../lib/getStripe';

const GenerateLetter = ({letters, formData}) => {
    
    const [hasPayed, setHasPayed] = useState(false);
    const [clientSecret, setClientSecret] = useState();
    const [message, setMessage] = useState("");

    // Create styles
    const styles = StyleSheet.create({
        page: {
            flexDirection: 'row',
            border: 'none',
        },
        section: {
            margin: 10,
            padding: 10,
            flexGrow: 1
        },
        title: {
            fontWeight: 'bold',
            fontSize: 35,
        },
        address: {
            fontSize: 20,
            marginBottom: 20,
        },
        companyTitle: {
            fontWeight: 'bold',
            fontSize: 35,
            textAlign: 'right',
        },
        companyAddress: {
            fontSize: 20,
            textAlign: 'right',
            marginBottom: 20,
        }
    });

    useEffect(() => {
        console.log(letters);
    }, [letters])

    // Create Document Component
    const CreatePDF = (letter) => (
        <Document>
            <Page size="A4" style={styles.page}>   
                <View style={styles.section} wrap="false">
                    <Text style={styles.title}>{formData.userName}</Text>
                    <Text style={styles.address}>{formData.userAddress}</Text>  
                    <Text style={styles.companyTitle}>{formData.companyName}</Text>
                    <Text style={styles.companyAddress}>{formData.companyAddress}</Text>  
                    <Text>{letter.letter.text}</Text>
                </View>
            </Page>
        </Document>
    );

    async function handleCheckout() {
        const stripe = await getStripe();
        const { error } = await stripe.redirectToCheckout({
            lineItems: [
                {
                    price: 'price_1MLv3iEod1kaz3ppfvP5xm0P',
                    quantity: 1,
                },
            ],
                mode: 'payment',
                successUrl: `http://localhost:3000/success`,
                cancelUrl: `http://localhost:3000/cancel`,
        });
        console.warn(error.message);
    }
 
    useEffect(() => {
        // Check to see if this is a redirect back from Checkout
        const query = new URLSearchParams(window.location.search);
        
        if (query.get("success")) {
            setMessage(" Yay! Order placed! 🛒 You will receive an email confirmation confirming your order.");
            setHasPayed(true);
        }
        
        if (query.get("canceled")) {
            setMessage(
                "Order canceled -- please try again."
            );
            setHasPayed(false);
        }
    }, []);

    return(
        <div className="generateLetter" style={{ height: hasPayed ? '70%' : '30%' }}>
            { hasPayed && <h2>Your cover letter</h2>}
            { letters.length === 0 && <img src={loading} /> }
            {  
                letters.length > 0 && hasPayed
                &&  <div className="letters-content">
                        <div className="letter-content">
                            { hasPayed && <><PDFViewer showToolbar={false} >
                                <CreatePDF letter={letters[0]} />
                                </PDFViewer>
                                <PDFDownloadLink document={<CreatePDF letter={letters[0]} />} fileName="coverletterV1.pdf" className="dl-link">
                                    Download
                                </PDFDownloadLink></>}
                        </div>
                        <div>
                            { hasPayed && <><PDFViewer showToolbar={false} >
                                <CreatePDF letter={letters[1]} />
                                </PDFViewer>
                                <PDFDownloadLink document={<CreatePDF letter={letters[1]} />} fileName="coverletterV2.pdf" className="dl-link">
                                    Download
                                </PDFDownloadLink></>}
                        </div>
                        <div>
                            { hasPayed && <><PDFViewer showToolbar={false} >
                                <CreatePDF letter={letters[2]} />
                                </PDFViewer>
                                <PDFDownloadLink document={<CreatePDF letter={letters[2]} />} fileName="coverletterV3.pdf" className="dl-link">
                                    Download
                                </PDFDownloadLink></>}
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