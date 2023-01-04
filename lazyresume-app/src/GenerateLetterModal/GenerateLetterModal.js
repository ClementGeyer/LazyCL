import React, {useState} from 'react';
import './GenerateLetterModal.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import GenerateLetter from '../GenerateLetter/GenerateLetter'
import { Configuration, OpenAIApi } from "openai";

const GenerateLetterModal = () => { 
    const [modalVisible, setModalVisible] = useState(false);
    const [step, setStep] = useState(0);
    const [errorMessageVisible, setErrorMessageVisible] = useState(false);
    const [letters, setLetters] = useState([]);
    const [formData, setFormData] = useState({
        companyAddress: '',
        companyName: '',
        employerName: '',
        jobTitle: '',
        jobDescription: '',
        userName: '',
        userFirstName: '',
    });

    const configuration = new Configuration({
        apiKey: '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',
    });

    const openai = new OpenAIApi(configuration);

    const showModal = () => {
        document.body.classList.add('no-scroll');
        setModalVisible(true);
    };

    const closeModal = () => {
        document.body.classList.remove('no-scroll');
        setModalVisible(false);
        resetFormData();
    };

    const resetFormData = () => {
        setFormData({
            companyAddress: '',
            companyName: '',
            employerName: '',
            jobTitle: '',
            jobDescription: '',
            userName: '',
            userFirstName: '',
        })
        setStep(0);
        setErrorMessageVisible(false);
    }

    const handleInputChange = (event) => {
        const {id, value} = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [id]: value,
        }));
    };

    const handleNext = () => {
        switch (step) {
            case 0:
                if(formData.companyAddress && formData.companyName && formData.employerName){
                    setStep(step + 1);
                    setErrorMessageVisible(false);
                }
                else
                    setErrorMessageVisible(true);
                break;
            case 1:
                if(formData.companyAddress && formData.companyName && formData.employerName && formData.jobTitle && formData.jobDescription){
                    setStep(step + 1);
                    setErrorMessageVisible(false);
                }
                else
                    setErrorMessageVisible(true);
                break;
            case 2:
                if(formData.companyAddress && formData.companyName && formData.employerName && formData.jobTitle && formData.jobDescription && formData.userName && formData.userFirstName){
                    setStep(step + 1);
                    generateLetter();
                    setErrorMessageVisible(false);
                }
                else
                    setErrorMessageVisible(true);
                break;
            default:
                break;
        }
    };

    const generateLetter = async () => {
        let prompt = "Create a cover letter for a " + formData.jobTitle + " , the company is " + formData.companyName + " and the address is " + formData.companyAddress + ", my employer name is " + formData.employerName + ", my name is " + formData.userFirstName + " " + formData.userName + ", the description for the job is : " + formData.jobDescription;
        const res = await openai.createCompletion(
            {
                model: "text-davinci-003",
                prompt: prompt,
                n: 3,
                max_tokens: 2000,
            },
        );
        setLetters(res.data.choices);
    };

    return (
        <div className="generateLetterModal">
            <div className='generateLetterMainButton'>
                <button className="main-button" onClick={showModal}>
                    Try it out ! <span>🤖🛠️</span>
                </button>
            </div>
            {modalVisible && (
                <div className="generate-modal">
                    <div className="generate-modal-content">
                        <div className="loading-bar-bg">
                            <div className="loading-bar" style={{ width: `${(step / 3) * 100}%` }} />
                        </div>
                        <button onClick={closeModal} className="button-close">&times;</button>
                        { errorMessageVisible && <p className='errorMessage'>Please make sure you have filled in all the information requested !</p> }
                        { step === 0 && (
                            <>
                                <div className='generate-modal-titles'>
                                    <h2>Step 1/3</h2>
                                    <h2>Company informations</h2>
                                </div>
                                <div className="form-fields">
                                    <label htmlFor="companyAddress">Company address</label>
                                    <input
                                        type="text"
                                        id="companyAddress"
                                        value={formData.companyAddress}
                                        onChange={(e) => handleInputChange(e)}
                                    />
                                    <label htmlFor="companyName">Company name</label>
                                    <input
                                        type="text"
                                        id="companyName"
                                        value={formData.companyName}
                                        onChange={(e) => handleInputChange(e)}
                                    />
                                    <label htmlFor="employerName">Employer name</label>
                                    <input
                                        type="text"
                                        id="employerName"
                                        value={formData.employerName}
                                        onChange={(e) => handleInputChange(e)}
                                    />
                                </div>
                            </>
                        )}
                        {step === 1 && (
                            <>
                                <div className='generate-modal-titles'>
                                    <h2>Step 2/3</h2>
                                    <h2>Job informations</h2>
                                </div>
                                <div className="form-fields">
                                    <label htmlFor="jobTitle">Job title</label>
                                    <input
                                        type="text"
                                        id="jobTitle"
                                        value={formData.jobTitle}
                                        onChange={(e) => handleInputChange(e)}
                                    />
                                    <label htmlFor="jobDescription">Job description</label>
                                    <textarea
                                        id="jobDescription"
                                        value={formData.jobDescription}
                                        onChange={(e) => handleInputChange(e)}
                                    />
                                </div>        
                            </>              
                        )}
                        {step === 2 && (
                            <>
                                <div className='generate-modal-titles'>
                                    <h2>Step 3/3</h2>
                                    <h2>Your informations</h2>
                                </div>
                                <div className="form-fields">
                                    <label htmlFor="userName">Your name</label>
                                    <input
                                        type="text"
                                        id="userName"
                                        value={formData.userName}
                                        onChange={(e) => handleInputChange(e)}
                                    />
                                    <label htmlFor="userFirstName">Your first name</label>
                                    <input
                                        type="text"
                                        id="userFirstName"
                                        value={formData.userFirstName}
                                        onChange={(e) => handleInputChange(e)}
                                    />
                                </div>   
                            </>
                        )}
                        { 
                            step <= 2 && <button onClick={handleNext} className="standard-button button-next">
                                <FontAwesomeIcon icon="arrow-right" />
                            </button>
                        }
                        {
                            step === 3 && <GenerateLetter letters={letters}/>
                        }
                    </div>
                </div>
            )}
        </div>
    )
}

export default GenerateLetterModal;