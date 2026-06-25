"use client";

interface ProcessingProgressProps {
  progress: number;
}

export default function ProcessingProgress({
  progress,
}: ProcessingProgressProps) {
  return (
    <div className="rounded-2xl border border-gray-700 bg-gray-800/50 p-4 backdrop-blur-sm sm:p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-white sm:text-lg">
          Processing Video
        </h3>
        <span className="font-bold text-[#9fc69d]">{Math.round(progress)}%</span>
      </div>

      {/* Progress Bar */}
      <div className="relative w-full h-3 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-[#588157] to-[#a3c9a1] transition-all duration-300"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </div>
      </div>

      {/* Status Messages */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div
            className={`w-2 h-2 rounded-full ${
              progress > 0 ? "bg-green-500" : "bg-gray-500"
            }`}
          />
          <span>Loading FFmpeg</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div
            className={`w-2 h-2 rounded-full ${
              progress > 20 ? "bg-green-500" : "bg-gray-500"
            }`}
          />
          <span>Adding gradient overlay</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div
            className={`w-2 h-2 rounded-full ${
              progress > 50 ? "bg-green-500" : "bg-gray-500"
            }`}
          />
          <span>Adding logo</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div
            className={`w-2 h-2 rounded-full ${
              progress > 80 ? "bg-green-500" : "bg-gray-500"
            }`}
          />
          <span>Generating output</span>
        </div>
      </div>
    </div>
  );
}
