"use client";
import { FileUpload } from "@/components/ui/file-upload";

export function FileUploadDemo({ onFilesUpload }: { onFilesUpload: (files: File[]) => void }) {
  return (
    <div className="w-full max-w-4xl mx-auto border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
      <FileUpload onChange={onFilesUpload} />
    </div>
  );
}