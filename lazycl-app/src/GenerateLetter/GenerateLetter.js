import React, {useState, useEffect} from 'react';
import './GenerateLetter.css'
import loading from '../images/loading.gif'
import buttonloader from '../images/button-loader.gif'
import { createCheckoutSession } from '../firestore/firestore'

const GenerateLetter = ({letters, formData}) => {

    const [isLoading, setIsLoading] = useState(false);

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
        console.log('isLoading', isLoading);
    }, [isLoading])

    async function handleCheckout() {
        console.log('clicked')
        if(isLoading){
            setIsLoading(false);
        }
        else 
            setIsLoading(true);
        // await checkout();
    }

    return(
        <div className="generateLetter">
            { letters.length === 0 && <img src={loading} /> }
            { letters.length > 0 && <button className={isLoading ? "standard-button pay-button loading" : "standard-button pay-button"} onClick={handleCheckout}>
                { isLoading ? 
                    <>
                        <img src={buttonloader} className="button-loader-style"/>
                    </>
                    :
                    <>
                        <i className="fa-solid fa-lock"></i>
                        <div className="separation-bar"></div>
                        $1.99
                    </>
                }
                </button>
            }
        </div>
    );
}

export default GenerateLetter;