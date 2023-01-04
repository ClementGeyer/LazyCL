import React, { useEffect, useState } from 'react';
import { Page, Text, View, Document, StyleSheet, PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import './GenerateLetter.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import loading from '../images/loading.gif'

const GenerateLetter = ({letters}) => {
    
    const [hasPayed, setHasPayed] = useState(false);
    const [clientSecret, setClientSecret] = useState();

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
        }
    });

    // Create Document Component
    const CreatePDF = (letter) => (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.section} wrap="false">
                    <Text>{letter.letter.text}</Text>
                </View>
            </Page>
        </Document>
    );

    const handleOpenStripeWindow = async() => {
        // window.open("https://buy.stripe.com/6oE16k0ygbLvd3O144", '_blank');
        const response = await fetch('http://localhost:3001/secret');
        const secret = await response.json();
        setClientSecret(secret);
    };

    return(
        <div className="generateLetter">
            <h2>Your cover letter</h2>
            { letters.length === 0 && <img src={loading} /> }
            {  
                letters.length > 0
                ?   <div className="letters-content">
                        <div>
                            <PDFViewer showToolbar={false} >
                                <CreatePDF letter={letters[0]} />
                            </PDFViewer>
                            {/* <PDFDownloadLink document={<CreatePDF letter={letters[0]} />} fileName="coverletter1.pdf">
                                {({ loading }) => (loading ? 'Loading document...' : 'Download now!')}
                            </PDFDownloadLink> */}
                        </div>
                        <div>
                            { hasPayed && <><PDFViewer>
                                    <CreatePDF letter={letters[1]}/>
                                </PDFViewer>
                                <PDFDownloadLink document={<CreatePDF letter={letters[0]} />} fileName="coverletter1.pdf">
                                    {({ loading }) => (loading ? 'Loading document...' : 'Download now!')}
                                </PDFDownloadLink> </>}
                        </div>
                        <div>
                        { hasPayed && <><PDFViewer>
                                <CreatePDF letter={letters[2]} />
                            </PDFViewer>
                            <PDFDownloadLink document={<CreatePDF letter={letters[0]} />} fileName="coverletter1.pdf">
                                {({ loading }) => (loading ? 'Loading document...' : 'Download now!')}
                            </PDFDownloadLink> </>}
                        </div>
                    </div>
                :   <></>
            }
            <button className="standard-button pay-button" onClick={handleOpenStripeWindow}>
                <FontAwesomeIcon icon="lock" />
                <div className="separation-bar"></div>
                0.99$ to unlock
            </button>
        </div>
    );
}

export default GenerateLetter;