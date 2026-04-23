
import pdf from '@cedrugs/pdf-parse';

import { analyzeResume } from '../services/aiService.js'

import Resume from '../models/Resume.js';

export const uploadResume = async (req,res) =>{

    try{

        if(!req.file){
            return res.status(400).json({message:"No file uploaded..."})
        }

        // console.log("file received")

        const data = await pdf(req.file.buffer);

        console.log("PDF parsed")

        const text = data.text;

        // console.log("Text extracted")


        // const text = req.file.buffer.toString();
        
        // const analysis = "Basic analysis: Add more projects and skills ";

        // const analysisText = await analyzeResume(text);

        console.log("AI response received ")
        
        let analysisText;

        try{
            // analysis = JSON.parse(analysisText);
            analysisText = await analyzeResume(text);
        }
        catch(err){
            console.error(err)
            return res.status(500).json({
                error: "AI response parsing failed",
                details: err.message,

            });
        }


        // const cleanedText = 

        const analysis = JSON.parse(analysisText)


        await Resume.create({
            text,
            score:analysis.score,
            strengths:analysis.strengths,
            weaknesses:analysis.weaknesses,
            suggestions:analysis.suggestions

        })



        


        res.json({
            success:true,
            // analysis,
            // message: "Resume processed successfully",
            // preview: text.substring(0,300).
            analysis,
        });

    }catch(error){
        res.status(500).json({error: error.message});
    }


};


export const getResumes = async (req,res)=>{
            try {
                const resumes = await Resume.find().sort(({createdAt:-1}));

                res.json({
                    success:true,
                    resumes,
                });

            }catch(error){
                console.log(error)
            }
        }