import React, {useState} from 'react';
import './GenerateLetter.css';

const GenerateLetterModal = () => { 
    const [modalVisible, setModalVisible] = useState(false);
    const [step, setStep] = useState(1);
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

    const startGeneration = () => {
        document.body.classList.add('no-scroll');
        setModalVisible(true);
    };

    const closeModal = () => {
        document.body.classList.remove('no-scroll');
        setModalVisible(false);
    };

    const handleInputChange = (event) => {
        const {name, value} = event.target;
        setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: value,
        }));
    };

    const handleNext = () => {
        setStep(step + 1);
    };

    const handlePrev = () => {
        setStep(step - 1);
    };

    return (
        <div className="generateLetterModal">
        <button className="button" onClick={startGeneration}>
            Generate cover letter
        </button>
        {modalVisible && (
            <div className="generate-modal">
                <div className="generate-modal-content">
                    <div className="loading-bar" style={{ width: `${(step / 3) * 100}%` }} />
                    {step === 1 && (
                    <>
                        <input
                        type="text"
                        placeholder="Company address"
                        value={formData.companyAddress}
                        onChange={(e) => handleInputChange(e)}
                        />
                        <input
                        type="text"
                        placeholder="Company name"
                        value={formData.companyName}
                        onChange={(e) => handleInputChange(e)}
                        />
                        <input
                        type="text"
                        placeholder="Employer name"
                        value={formData.employerName}
                        onChange={(e) => handleInputChange(e)}
                        />
                    </>
                    )}
                    {/* {step === 2 && (
                        <form className="step2-form">
                            <label htmlFor="jobTitle">Job Title:</label>
                            <input type="text" id="jobTitle" value={jobTitle} onChange={handleChange} />
                            <label htmlFor="jobDescription">Job Description:</label>
                            <textarea id="jobDescription" value={jobDescription} onChange={handleChange} />
                            <button type="button" onClick={handleNext}>Next</button>
                        </form>
                    )}
                    {step === 3 && (
                        <form className="form" onSubmit={handleSubmit}>
                            <label className="form-label">Your name:</label>
                            <input
                            className="form-input"
                            type="text"
                            name="name"
                            value={name}
                            onChange={handleChange}
                            />
                            <label className="form-label">Your first name:</label>
                            <input
                            className="form-input"
                            type="text"
                            name="firstName"
                            value={firstName}
                            onChange={handleChange}
                            />
                            <div className="form-button-container">
                            <button className="form-button" type="submit">
                                Generate cover letter
                            </button>
                            </div>
                        </form>
                    )} */}
                    <button onClick={handleNext} className="next-button">
                        {/* <img src={rightArrow} alt="Next step" /> */}
                    </button>
                </div>
            </div>
        )}
        </div>
    )
}

export default GenerateLetterModal;