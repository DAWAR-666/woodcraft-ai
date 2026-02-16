import { useState } from "react";
import { FileUploadDemo } from './FileUploadDemo';
import GptSearchBar from './GptSearchBar';
import Header from './Header';
import { Hammer, PencilRuler } from 'lucide-react';
import { fileToBase64 } from "@/utils/ImgTo64";
import PlanGrid from "./PlanGrid";
import { useData } from "@/utils/useData";

const Create = () => {
  const [base64Images, setBase64Images] = useState<string[]>([]);
  const prjData= useData((s) => s.projectData);

  const handleFiles = async (files: File[]) => {
    const conversionPromises = files.map((file) => fileToBase64(file));
    const base64Strings = await Promise.all(conversionPromises);
    setBase64Images(base64Strings);
  };
  

  return (
    <div className=" bg-amber-100 dark:bg-amber-900 min-h-screen w-full ">
      <Header />
      
      {prjData===null && <><div className=" flex flex-col items-center justify-center py-10">
        <h1 className="mt-30 flex justify-between text-2xl sm:text-4xl md:text-5xl font-bold font-mono text-amber-950 dark:text-amber-50">
          You think it <PencilRuler className="ml-2 dark:text-amber-300 size-10 md:size-15"  />
        </h1>
        <h1 className="flex text-2xl sm:text-4xl md:text-5xl font-bold font-mono text-amber-950 dark:text-amber-50">
          <Hammer className="mr-2 dark:text-amber-300 size-10 md:size-15"/> we help you build it
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-2 ">
        {/* The Search Bar now receives the images from this parent state */}
        <GptSearchBar base64Images={base64Images}  />
        
        <div >
          
          <FileUploadDemo onFilesUpload={handleFiles} />
        </div>
        
      </div></>}
      {prjData!==null && <PlanGrid/>}
    </div>
  );
};

export default Create;  