import { Configuration, OpenAIApi } from "openai";
import React, { useState, useRef, useEffect } from 'react';

function GenerateLetter() {

    const configuration = new Configuration({
        apiKey: import.meta.env.VITE_Open_AI_Key,
    });

    const openai = new OpenAIApi(configuration);

    const generateLetter = async () => {
        await openai.({
          prompt: prompt,
          n: 1,
          size: "512x512",
        });
      };

    return(
        <></>
    );
}

export default GenerateLetter;