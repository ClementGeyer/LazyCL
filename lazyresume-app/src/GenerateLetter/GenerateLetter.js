import { Configuration, OpenAIApi } from "openai";
import React, { useState, useRef, useEffect } from 'react';

function GenerateLetter() {

    const [letter, setLetter] = useState("");

    const configuration = new Configuration({
        apiKey: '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',
    });

    const openai = new OpenAIApi(configuration);

    const generateLetter = async () => {
        const res = await openai.createCompletion(
            {
                model: "text-davinci-003",
                prompt: "Create a cover letter for a web developper",
                size: '1000'
                // `maxContentLength` defines the max size of the http response content in bytes allowed in node.js
                //maxContentLength: 2000,
                
            },
        );
        console.log(res.data.choices[0].text)
        setLetter(res.data.choices[0].text)
    };

    return(
        <div>
            <button onClick={generateLetter}>Generate letter</button>
            {
                letter ? <p>{letter}</p> : <></>
            }
        </div>
    );
}

export default GenerateLetter;