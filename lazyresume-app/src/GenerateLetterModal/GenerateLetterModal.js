import React, {useState} from 'react';
import './GenerateLetterModal.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import GenerateLetter from '../GenerateLetter/GenerateLetter'

const GenerateLetterModal = () => { 
    const [modalVisible, setModalVisible] = useState(false);
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState({
        companyAddress: '',
        companyName: '',
        employerName: '',
        employerFirstName: '',
        jobTitle: '',
        jobDescription: '',
        userName: '',
        userFirstName: '',
    });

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
            employerFirstName: '',
            jobTitle: '',
            jobDescription: '',
            userName: '',
            userFirstName: '',
        })
        setStep(0);
    }

    const handleInputChange = (event) => {
        const {name, value} = event.target;
        setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: value,
        }));
    };

    const handleNext = () => {
        console.log('test')
        setStep(step + 1);
    };

    const handlePrev = () => {
        setStep(step - 1);
    };

    return (
        <div className="generateLetterModal">
        <button className="button" onClick={showModal}>
            Generate cover letter
        </button>
        {modalVisible && (
            <div className="generate-modal">
                <div className="generate-modal-content">
                    <div className="loading-bar" style={{ width: `${(step / 3) * 100}%` }} />
                    <button onClick={closeModal} className="button-close">&times;</button>
                    {step === 0 && (
                        <>
                            <h2>Company informations</h2>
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
                            <h2>Job informations</h2>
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
                            <h2>Your informations</h2>
                            <div className="form-fields">
                                <label htmlFor="jobTitle">Your name</label>
                                <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => handleInputChange(e)}
                            />
                                <label htmlFor="jobDescription">Your first name</label>
                                <input
                                type="text"
                                value={formData.firstname}
                                onChange={(e) => handleInputChange(e)}
                            />
                            </div>   
                        </>
                    )}
                    { 
                        step < 2 && <button onClick={handleNext} className="button-next">
                            <FontAwesomeIcon icon="arrow-right" />
                        </button> 
                    }
                    {
                        //onclick generateletter
                        (step === 2 || step === 3) && <GenerateLetter setStep={setStep} step={step}/>
                    }
                </div>
            </div>
        )}
        </div>
    )
}

export default GenerateLetterModal;