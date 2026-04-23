


import Groq from 'groq-sdk';

import dotenv from 'dotenv';


dotenv.config();

const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
})



export const analyzeResume = async (text) =>{
    const response = await client.chat.completions.create({
        model:'llama-3.3-70b-versatile',
        temperature:0.8,
        messages:[
            {
                role:'user',
                content:`Analyze this following resume and return ONLY valid JSON.

                DO NOT include any explanation, text, or formatting outside JSON.
                
                Format:
                {
                "score": number (out of 100),
                "strengths":[string],
                "weaknesses":[string],
                "suggestions":[string]
                }

                Resume:
                ${text}
                `
            },
        ],
    });

    return response.choices[0].message.content
}


console.log(process.env.GROQ_API_KEY)