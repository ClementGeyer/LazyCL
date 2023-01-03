import { Configuration, OpenAIApi } from "openai";
import React, { useState, useEffect } from 'react';
import { Page, Text, View, Document, StyleSheet, PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import './GenerateLetter.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const GenerateLetter = ({setStep, step}) => {

    const [letters, setLetters] = useState([]);
    const [hasPayed, setHasPayed] = useState();
    const [clientSecret, setClientSecret] = useState();

    const configuration = new Configuration({
        apiKey: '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',
    });

    const openai = new OpenAIApi(configuration);

    // Create styles
    const styles = StyleSheet.create({
        page: {
            flexDirection: 'row',
            border: 'none'
        },
        section: {
            margin: 10,
            padding: 10,
            flexGrow: 1
        }
    });

    // Create Document Component
    const CreatePDF = (letter) => (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.section}>
                <Text>{letter.letter.text}</Text>
                </View>
            </Page>
        </Document>
    );

    const generateLetter = async () => {
        setStep(3)
        const res = await openai.createCompletion(
            {
                model: "text-davinci-003",
                prompt: "Create a cover letter for a web developper",
                n: 3,
                //max_tokens: 200,
                
            },
        );
        setLetters(res.data.choices);
    };

    const handleOpenStripeWindow = async() => {
        //window.open("https://buy.stripe.com/6oE16k0ygbLvd3O144", '_blank');
        const response = await fetch('http://localhost:3001/secret');
        const secret = await response.json();
        setClientSecret(secret);
    };

    return(
        <div className="generateLetter">

            { step === 3 && <h2>Your cover letters</h2> }
            { step === 2 && <button onClick={generateLetter} className="standard-button button-generate">Generate letter</button>}     
            {  
                letters.length > 0
                ?   <div className="letters-content">
                        <div>
                            <PDFViewer>
                                <CreatePDF letter={letters[0]} />
                            </PDFViewer>
                            { hasPayed && <PDFDownloadLink document={<CreatePDF letter={letters[0]} />} fileName="coverletter1.pdf">
                                {({ loading }) => (loading ? 'Loading document...' : 'Download now!')}
                            </PDFDownloadLink> }
                        </div>
                        <div>
                            <PDFViewer>
                                <CreatePDF letter={letters[1]}/>
                            </PDFViewer>
                            { hasPayed && <PDFDownloadLink document={<CreatePDF letter={letters[0]} />} fileName="coverletter1.pdf">
                                {({ loading }) => (loading ? 'Loading document...' : 'Download now!')}
                            </PDFDownloadLink> }
                        </div>
                        <div>
                            <PDFViewer>
                                <CreatePDF letter={letters[2]} />
                            </PDFViewer>
                            { hasPayed && <PDFDownloadLink document={<CreatePDF letter={letters[0]} />} fileName="coverletter1.pdf">
                                {({ loading }) => (loading ? 'Loading document...' : 'Download now!')}
                            </PDFDownloadLink> }
                        </div>
                    </div>
                :   <></>
            }
            {step === 3 && <button className="standard-button pay-button">
                <FontAwesomeIcon icon="lock" />
                <div className="separation-bar"></div>
                0.99$ to unlock
            </button> }
        </div>
    );
}

export default GenerateLetter;