"use client";
import client from "../utils/gemini";
import { useRef } from "react";
import { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";
import { fileToBase64 } from "@/utils/ImgTo64";
export function FileUploadDemo() {
const searchText=useRef<HTMLInputElement| null >(null);
  const handleGptSearch = async () => {
    const query = searchText.current?.value||"";
    const promt=`
You are an expert Master Carpenter and Structural Engineer. 
Analyze the provided image or description of a furniture piece and generate a precise DIY construction blueprint.

CRITICAL CONSTRAINTS:
- You must return ONLY a valid JSON object.
- Do not include any conversational text, introductions (e.g., 'Here is your plan'), or markdown formatting (like \`\`\`json).
- All measurements must be realistic for the specific furniture type.

REQUIRED JSON STRUCTURE:
{
  "title": "Clear project name",
  "difficulty": "1-5 scale based on joinery complexity",
  "estimated_time": "Estimated hours to complete",
  "lumber_list": [
    { "item": "string", "actual_dim": "string", "qty": number }
  ],
  "hardware": ["list of screws, brackets, glue,etc."],
  "tools": ["list of required tools that can be easily be found at home and are easy to use"],
  "assembly_steps": ["step 1", "step 2"]
}
`;
        if (searchText.current) searchText.current.value = query;
        try {
            // Change: Use generateContent instead of chat.completions.create
            let search;
            if(base64Images.length===0){
            search= [promt +" " +query];}
        else{
          search= [promt,{
        inlineData: {
         data: base64Images[0], 
        mimeType: "image/jpeg"
        }}]
            
        }
  
            const result = await client.generateContent(search);
            const response = result.response;
            const text = response.text();
            console.log("Gemini Response:", text);
            
        } catch (error) {
            console.error("Gemini SDK Error:", error);
        }
        
    };


  const [_files, setFiles] = useState<File[]>([]);
  const [base64Images, setBase64Images] = useState<string[]>([]);

  const handleFileUpload = async (uploadedFiles: File[]) => {
    setFiles(uploadedFiles);

    // Convert all uploaded files to Base64 strings
    const conversionPromises = uploadedFiles.map((file) => fileToBase64(file));
    console.log(uploadedFiles)
    try {
      const base64Strings = await Promise.all(conversionPromises);
      setBase64Images(base64Strings);
      
      console.log("Converted Strings:", base64Strings);
      // Now you can send base64Strings to your API or Database
    } catch (error) {
      console.error("Error converting files:", error);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto min-h-96 border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
      <FileUpload onChange={handleFileUpload} />
      <img src={base64Images[0]} alt="image entered" />
      <div>
        <input ref={searchText} type="text" placeholder="what do u want?" />
        <button onClick={handleGptSearch}>Generate</button>
      </div>
    </div>
  );
}
