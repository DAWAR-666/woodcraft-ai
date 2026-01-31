"use client";
import { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";
const fileToBase64 = (file:File) => {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        if(typeof(reader.result)==='string')
        resolve(reader.result)};
    reader.onerror = (error) => reject(error);
  });
};
export function FileUploadDemo() {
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
    </div>
  );
}
