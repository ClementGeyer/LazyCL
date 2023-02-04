import React, {useState, useEffect} from 'react';
import './GenerateLetter.css'
import loading from '../images/loading.gif'
import buttonloader from '../images/button-loader.gif'
import { createCheckoutSession } from '../firestore/firestore'

const GenerateLetter = ({letters, formData}) => {

    const [isLoading, setIsLoading] = useState(false);
    const [showLoader, setShowLoader] = useState(false)

    async function checkout() {
        if(letters.length > 0){
            createCheckoutSession({
                body: JSON.stringify({
                    formData: formData,
                    letters: letters,
                })
            })
            .then(response => {
                if(response.data) {
                    window.location.href = response.data
                }
            })
            .catch((error) => {
                console.log(error);
            });
        }
    }

    useEffect(() => {
        if(isLoading){
            setTimeout(() => {
                setShowLoader(true);
            }, 500)
        }
    }, [isLoading])

    async function handleCheckout() {
        if(isLoading){
            setIsLoading(false);
        }
        else {
            setIsLoading(true);
            setShowLoader(false);
        }
        await checkout();
    }

    return(
        <div className="generateLetter">
            { letters.length === 0 && <img src={loading} /> }
            { letters.length > 0 && <button className={isLoading ? "standard-button pay-button loading" : "standard-button pay-button"} onClick={handleCheckout}>
                { isLoading ? 
                    <>
                        { showLoader && <img src={buttonloader} className="button-loader-style"/> }
                    </>
                    :
                    <>
                        <i className="fa-solid fa-lock"></i>
                        <div className="separation-bar"></div>
                        Pay
                    </>
                }
                </button>
            }
        </div>
    );
}

export default GenerateLetter;