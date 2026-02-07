import client from "../utils/gemini";
import { useRef, useState } from "react";
import { downloadBlueprint } from "../utils/pdfMaker";
import { prompt } from "../utils/const";
const GptSearchBar = ({base64Images}: {base64Images: string[]}) => {
  const [projectData, setProjectData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const searchText=useRef<HTMLInputElement| null >(null);
  const handleGptSearch = async () => {
    setLoading(true);
    console.log('clicked');
    const query = searchText.current?.value||"";
    
        if (searchText.current) searchText.current.value = query;
        try {
            // Change: Use generateContent instead of chat.completions.create
            let search;
            if(base64Images.length===0){
            search= [prompt +" " +query];}
        else{
          search= [prompt,{
        inlineData: {
         data: base64Images[0], 
        mimeType: "image/jpeg"
        }}]
            
        }
  
            const result = await client.generateContent(search);
            const response = result.response;
            const text = response.text();
            setProjectData(JSON.parse(text));
            
            console.log("Gemini Response:", text);
            
        } catch (error) {
            console.error("Gemini SDK Error:", error);
        } finally {
            setLoading(false);
        }
        
    };
     const handleDownload = () => {
  if (projectData) {
    downloadBlueprint(projectData);
  }
};
  return (
    <div>
        <form >
        <input 
            type={"text"} 
            className=" text-2xl mt-5 w-10/12 p-2 font-mono border border-amber-800 dark:border-amber-100 rounded-md focus:border-5 focus:outline-none transition-all bg-amber-50 dark:bg-amber-500 text-amber-950 dark:text-amber-50"
            placeholder="Describe your woodworking project idea..."
            ref={searchText}     
        />
        <button onClick={handleGptSearch} disabled={loading} 
          className="mt-5 p-2 text-2xl font-mono border w-2/12 border-amber-800 dark:border-amber-100 rounded-md cursor-pointer bg-amber-50 dark:bg-amber-500 text-amber-950"
        >{loading ? "Generating..." : "Craft"}</button>
        </form>
        <button onClick={handleDownload} className="bg-orange-600 text-white p-4 mt-4">
    Download Plan
  </button>
      </div>
  )
}

export default GptSearchBar