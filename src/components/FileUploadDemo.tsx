"use client";
import { FileUpload } from "@/components/ui/file-upload";

export function FileUploadDemo({ onFilesUpload }: { onFilesUpload: (files: File[]) => void }) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <FileUpload onChange={onFilesUpload} />
    </div>
  );
}