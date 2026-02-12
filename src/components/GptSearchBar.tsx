import client from "../utils/gemini";
import { useState } from "react";
import { prompt } from "../utils/const";
import { MultiStepLoaderDemo } from "./Loader";
import { useNavigate } from "react-router-dom";
const GptSearchBar = ({base64Images,onProjectData}: {base64Images: string[],onProjectData:(data:any)=>void}) => {
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const isInputValid = query.trim().length >= 3 || base64Images.length > 0;
  const isDisabled = loading || !isInputValid;
  const navigate = useNavigate();
  const handleGptSearch = async () => {
    setLoading(true);
    console.log('clicked');
        
        try {
            // Change: Use generateContent instead of chat.completions.create
            let search;
            if(base64Images.length===0){
            search= [prompt +" " +query];}
        else{
          search= [prompt+" "+query,{
        inlineData: {
         data: base64Images[0], 
        mimeType: "image/jpeg"
        }}]
            
        }
  
            const result = await client.generateContent(search);
            const response = result.response;
            const text = response.text();
            const cleanText = text.replace(/```json|```/g, "").trim();
            onProjectData(JSON.parse(cleanText));
            
            console.log("Gemini Response:", text);
            
        } catch (error) {
            console.error("Error during Gemini API call:", error);
        }finally {
            setLoading(false);
            navigate('/plan')
        }
        
    };
    
  return (
    <div>
        <input 
            type={"text"} 
            className=" text-2xl mt-5 w-10/12 p-2 font-mono border border-amber-800 dark:border-amber-100 rounded-md focus:border-5 focus:outline-none transition-all bg-amber-50 dark:bg-amber-500 text-amber-950 dark:text-amber-50"
            placeholder="Describe your idea OR just upload an image..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}     
        />
        <button onClick={handleGptSearch} disabled={isDisabled} 
          className="mt-5 p-2 text-2xl font-mono border w-2/12 border-amber-800 dark:border-amber-100 rounded-md enabled:cursor-pointer disabled:bg-gray-300 dark:disabled:bg-gray-700 bg-amber-50 dark:bg-amber-500 text-amber-950"
        >Craft</button>
        <MultiStepLoaderDemo loading={loading} />
      </div>
  )
}

export default GptSearchBar