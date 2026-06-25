"use client";

import { useEffect, useRef, useState } from "react";
import VideoUploader from "@/components/VideoUploader";
import VideoPreview from "@/components/VideoPreview";
import GenerateButton from "@/components/GenerateButton";
import ProcessingProgress from "@/components/ProcessingProgress";
import { processVideo } from "@/lib/videoProcessor";

const revokeObjectUrl = (url: string | null) => {
  if (url?.startsWith("blob:")) {
    URL.revokeObjectURL(url);
  }
};

export default function Home() {
  const [originalVideo, setOriginalVideo] = useState<string | null>(null);
  const [processedVideo, setProcessedVideo] = useState<string | null>(null);
  const originalVideoRef = useRef<string | null>(null);
  const processedVideoRef = useRef<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const updateOriginalVideo = (videoUrl: string | null) => {
    revokeObjectUrl(originalVideoRef.current);
    originalVideoRef.current = videoUrl;
    setOriginalVideo(videoUrl);
  };

  const updateProcessedVideo = (videoUrl: string | null) => {
    revokeObjectUrl(processedVideoRef.current);
    processedVideoRef.current = videoUrl;
    setProcessedVideo(videoUrl);
  };

  const handleVideoUpload = (videoUrl: string) => {
    updateOriginalVideo(videoUrl);
    updateProcessedVideo(null);
    setError(null);
    setShowSuccess(false);
  };

  const handleGenerate = async () => {
    if (!originalVideo) return;

    setIsProcessing(true);
    setProgress(0);
    setError(null);
    setShowSuccess(false);

    try {
      const result = await processVideo(originalVideo, (p) => setProgress(p));
      updateProcessedVideo(result);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process video");
      console.error("Video processing error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!processedVideo) return;

    const a = document.createElement("a");
    a.href = processedVideo;
    a.download = `branded-video-${Date.now()}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleReset = () => {
    updateOriginalVideo(null);
    updateProcessedVideo(null);
    setError(null);
    setShowSuccess(false);
    setProgress(0);
  };

  useEffect(() => {
    return () => {
      revokeObjectUrl(originalVideoRef.current);
      revokeObjectUrl(processedVideoRef.current);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 px-4 py-6 sm:px-6 sm:py-10 lg:py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-3 bg-gradient-to-r from-[#9fc69d] via-white to-[#588157] bg-clip-text text-3xl font-bold text-transparent sm:text-5xl">
            Video Branding Tool
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-gray-400 sm:text-lg">
            Add your logo and branding to videos instantly
          </p>
        </div>

        {/* Success Notification */}
        {showSuccess && (
          <div className="fixed left-4 right-4 top-4 z-50 rounded-lg bg-[#588157] px-4 py-3 text-white shadow-lg animate-slide-in sm:left-auto sm:right-4 sm:px-6">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Video processed successfully!</span>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg border border-red-500 bg-red-500/10 px-4 py-3 text-sm text-red-300 sm:px-6 sm:py-4 sm:text-base">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Upload Section */}
        {!originalVideo && (
          <VideoUploader
            onVideoUpload={handleVideoUpload}
            onError={setError}
          />
        )}

        {/* Video Preview Section */}
        {originalVideo && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <VideoPreview
                videoUrl={originalVideo}
                label="Original Video"
                isOriginal={true}
              />
              {processedVideo && (
                <VideoPreview
                  videoUrl={processedVideo}
                  label="Branded Video"
                  isOriginal={false}
                />
              )}
            </div>

            {/* Processing Progress */}
            {isProcessing && <ProcessingProgress progress={progress} />}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 justify-center sm:flex-row sm:flex-wrap sm:gap-4">
              <GenerateButton
                onClick={handleGenerate}
                disabled={isProcessing}
                isProcessing={isProcessing}
              />
              {processedVideo && !isProcessing && (
                <button
                  onClick={handleDownload}
                  className="w-full rounded-xl bg-[#588157] px-6 py-4 font-semibold text-white shadow-lg transition-all hover:bg-[#496f48] sm:w-auto sm:px-8"
                >
                  Download Video
                </button>
              )}
              <button
                onClick={handleReset}
                disabled={isProcessing}
                className="w-full rounded-xl bg-gray-800 px-6 py-4 font-semibold text-white transition-all hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
              >
                Upload New
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
