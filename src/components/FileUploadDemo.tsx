"use client";

import { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";
import { fileToBase64 } from "@/utils/ImgTo64";
import GptSearchBar from "./GptSearchBar";
export function FileUploadDemo() {

  const [_files, setFiles] = useState<File[]>([]);
  const [base64Images, setBase64Images] = useState<string[]>([]);

  const handleFileUpload = async (uploadedFiles: File[]) => {
    setFiles(uploadedFiles);

    // Convert all uploaded files to Base64 strings
    const conversionPromises = uploadedFiles.map((file) => fileToBase64(file));
    try {
      const base64Strings = await Promise.all(conversionPromises);
      setBase64Images(base64Strings);
      // Now you can send base64Strings to your API or Database
    } catch (error) {
      console.error("Error converting files:", error);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-lg">
      <GptSearchBar base64Images={base64Images} />
      <FileUpload onChange={handleFileUpload} />
    </div>
  );
}
