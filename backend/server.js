import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import resumeRoutes from './routes/resumeRoutes.js'

import connectDB from "./config/db.js";
import mongoose from "mongoose";


connectDB();

// import connectDB from "./config/db.js";
// import resumeRoutes from "./routes/resumeRoutes.js";


dotenv.config();



// connectDB();


const app = express();


app.use(cors());                    // Enable CORS for all routes
app.use(express.json());



// app.use("/api/resume", resumeRoutes);

// app.use((req,res,next)=>{
//     console.log(`method is:${req.method} and url is ${req.url}`)
//     next() // Pass control to the next middleware function
// })


app.get("/", (req, res) => {
    res.send("API chel raha hai...Backend is running...");
});


// res.status 

// app.get('/upload',(req,res)=>{
//     res.status(200).send("OK")
// })


// app.get('/users',(req,res)=>{
//     const users = [
//         {
//             id:1,
//             name:"arjun"
//         },
//         {
//             id:2,
//             name:"Aj30"
//         }
//     ]

//     res.json(users)
// })



app.use('/api/resume',resumeRoutes);





const PORT = process.env.PORT || 5000;

console.log(mongoose.connection.readyState)


app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`);
});
