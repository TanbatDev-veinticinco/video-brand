"use client";

import { useRef, useState } from "react";

interface VideoUploaderProps {
  onVideoUpload: (videoUrl: string) => void;
  onError?: (message: string) => void;
}

export default function VideoUploader({
  onVideoUpload,
  onError,
}: VideoUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    const validTypes = ["video/mp4", "video/quicktime", "video/webm"];
    const validExtensions = [".mp4", ".mov", ".webm"];
    const hasValidExtension = validExtensions.some((extension) =>
      file.name.toLowerCase().endsWith(extension)
    );

    if (!validTypes.includes(file.type) && !hasValidExtension) {
      onError?.("Please upload a valid video file: MP4, MOV, or WebM.");
      return;
    }

    const url = URL.createObjectURL(file);
    onVideoUpload(url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => fileInputRef.current?.click()}
      className={`
        relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer sm:p-10 lg:p-12
        transition-all duration-300 backdrop-blur-sm
        ${
          isDragging
            ? "border-[#588157] bg-[#588157]/10 sm:scale-[1.02]"
            : "border-gray-600 bg-gray-800/50 hover:border-[#8fb08d] hover:bg-gray-800/70"
        }
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="video/mp4,video/quicktime,video/webm"
        onChange={handleFileSelect}
        className="hidden"
      />

      <div className="flex flex-col items-center gap-4">
        {/* Upload Icon */}
        <div className="rounded-full bg-gradient-to-br from-[#588157]/25 to-gray-700/40 p-5 sm:p-6">
          <svg
            className="h-12 w-12 text-[#9fc69d] sm:h-16 sm:w-16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
        </div>

        {/* Text */}
        <div>
          <h3 className="mb-2 text-xl font-semibold text-white sm:text-2xl">
            {isDragging ? "Drop your video here" : "Upload Your Video"}
          </h3>
          <p className="mb-1 text-sm text-gray-400 sm:text-base">
            Drag and drop or click to browse
          </p>
          <p className="text-gray-500 text-sm">
            Supports MP4, MOV, and WebM
          </p>
        </div>

        {/* Decorative Element */}
        <div className="mt-3 flex flex-wrap justify-center gap-2 sm:mt-4">
          <span className="rounded-full bg-[#588157]/20 px-3 py-1 text-xs text-[#b7d5b5]">
            MP4
          </span>
          <span className="rounded-full bg-[#588157]/20 px-3 py-1 text-xs text-[#b7d5b5]">
            MOV
          </span>
          <span className="rounded-full bg-[#588157]/20 px-3 py-1 text-xs text-[#b7d5b5]">
            WebM
          </span>
        </div>
      </div>
    </div>
  );
}
