import { useState } from "react";
import { FileUploadDemo } from './FileUploadDemo';
import GptSearchBar from './GptSearchBar';
import Header from './Header';
import { Hammer, PencilRuler } from 'lucide-react';
import { fileToBase64 } from "@/utils/ImgTo64";
import { downloadBlueprint } from "@/utils/pdfMaker";

const Create = () => {
  const [base64Images, setBase64Images] = useState<string[]>([]);
  const [projectData, setProjectData] = useState<any>(null);
  const handlePrjData = (data: any) => {
    setProjectData(data);
  }

  const handleFiles = async (files: File[]) => {
    const conversionPromises = files.map((file) => fileToBase64(file));
    const base64Strings = await Promise.all(conversionPromises);
    setBase64Images(base64Strings);
  };
   const handleDownload = () => {
  if (projectData) {
    downloadBlueprint(projectData);
  }
};

  return (
    <div className=" bg-amber-100 dark:bg-amber-900 min-h-screen w-full ">
      <Header />
      
      <div className=" flex flex-col items-center justify-center py-10">
        <h1 className="mt-30 flex text-5xl font-bold font-mono text-amber-950 dark:text-amber-50">
          You think it <PencilRuler className="ml-2" size={50} />
        </h1>
        <h1 className="flex text-5xl font-bold font-mono text-amber-950 dark:text-amber-50">
          <Hammer className="mr-2" size={50} /> we help you build it
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* The Search Bar now receives the images from this parent state */}
        <GptSearchBar base64Images={base64Images} onProjectData={handlePrjData} />
        
        <div className="mt-10">
          <p className="text-center font-mono mb-4 text-amber-800 dark:text-amber-200">
            Optional: Upload a sketch or inspiration photo
          </p>
          <FileUploadDemo onFilesUpload={handleFiles} />
        </div>
        {projectData && (
  <button onClick={handleDownload} className="bg-orange-600 text-white p-4 mt-4 w-full rounded-lg font-bold">
    Download Woodworking Plan
  </button>
)}
      </div>
    </div>
  );
};

export default Create;  