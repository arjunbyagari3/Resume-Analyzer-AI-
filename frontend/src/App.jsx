import './App.css'

import { useEffect, useState } from 'react'
import { API } from './services/api'


function App() {
  
  const [file , setFile ] = useState(null)
  const [analysis, setAnalysis ] = useState(null)
  const [history, setHistory ] = useState([]);
  const [loading, setLoading ] = useState(false)
  const [error, setError ] = useState("")





  // useEffect(()=>{
  //   API.get("/").then(res => {
  //     console.log(res.data)
  //   })

  // },[])


  


  // let [count , setCount ] = useState(0)

  const handleUpload = async () =>{

    if (!file){
      setError("Please Select a File");
      return;
    }

    try{
      setLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("resume",file);
      
      const res = await API.post("/api/resume/upload", formData,{
        headers:{
          "Content-Type":"multipart/form-data"
        }
      });
      setAnalysis(res.data.analysis);

      fetchHistory();


    }
    catch(err){
      setError("Something went wrong")
      console.log(err);

    }finally{
      setLoading(false);
    };


    // const formData = new FormData();
    // formData.append("resume",file);


    // const res = await API.post("api/resume/upload",formData);
    // setAnalysis(res.data.analysis);

    // console.log(analysis)
    


  };


  
    const fetchHistory = async () =>{
      try{
        const res = await API.get("/api/resume/history");
        setHistory(res.data.resumes);

      }catch(err){
        console.error(err)

      }
    };



    useEffect(()=>{
      fetchHistory();

    },[])



  

  return (
    <>
      {/* <h1 className='border-l-sky-900 font-extrabold text-center mt-4  '> Hello Arjun</h1> */}
      {/* <h1>{count}</h1>
      <button onClick={ ()=>setCount(count+1) }> change</button> */}

      {/* <div className=" text-2xl font-extrabold p-5">
        Check console

      </div> */}

      {/* <div className="p-10 flex flex-col ">
        <h1 className="mb-4 text-2xl font-bold ">
          Upload Resume
        </h1>




        <input className='mt-5' type="file" onChange={(e)=>setFile(e.target.files[0])} name="" id="" />


        <button className=' bg-blue-500 text-white px-4 py-2 mt-5 rounded-xl block '>
          Upload

        </button>

        <p className='mt-4'> {result} </p>


      </div> */}


      <div className=" min-h-screen bg-gray-100 p-10">
        <div className=" max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
          <h1 className="text-2xl font-bold mb-4 text-center "> AI Resume Analyzer </h1>

          <input 
          type="file"
          accept='.pdf'
          className='mb-4'
          onChange={(e)=> setFile(e.target.files[0])}
          />

          <button
          onClick={handleUpload}
          className='bg-blue-500 text-white px-4 py-2 rounded w-full '
          
          >{loading? "Analyzing...": "Analyze Resume"}</button>


          {
            analysis && (
              <div className="mt-6">

                {/* Score  */}

                <div className=" text-center mb-4">
                  <h2 className="text-xl font-semibold ">Score</h2>
                  <p className=" text-4xl font-bold text-green-500 ">
                    {analysis.score}
                  </p>
                </div>


              {/* Strengths  */}

              <div className="mb-4">
                <h3 className="font-semibold text-green-600  ">Strengths</h3>
                <ul className=" list-disc ml-5">
                  {analysis.strengths.map((item,i)=>(
                    <li key={i} > {item}</li>
                  ))}

                </ul>
              </div>

              {/* Weaknesses  */}

              <div className="mb-4">
                <h3 className="font-semibold text-red-600 ">Weaknesses</h3>
                <ul className="list-disc ml-5">
                  {analysis.weaknesses.map((item,i)=>(
                    <li key={i} >{item}</li>
                  ))}
                </ul>

              </div>

              {/* Suggestions  */}

              <div className="mb-4">
                <h3 className="font-semibold text-blue-600 ">Suggestions</h3>
                <ul className="list-disc ml-5">
                  {analysis.suggestions.map((item,i)=>(
                    <li key={i} >{item}</li>
                  ))}
                </ul>

              </div>

              {/* History Section  */}

              <div className="mt-10">
                <h2 className="mb-3 text-xl font-bold "> Previous Analyses </h2>
                {history.map((item,index)=>(
                  <div key={index} className='border p-3 mb-3 rounded ' >

                    <p><strong>Score: </strong>{item.score}</p>

                    <p>
                      <strong>Date: </strong>{" "}
                      {new Date(item.createdAt).toLocaleString()}
                    </p>

                  </div>
                ))}
              </div>






              </div>
            )
          }

        </div>

      </div>




    </>
  )
}

export default App
