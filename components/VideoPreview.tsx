"use client";

interface VideoPreviewProps {
  videoUrl: string;
  label: string;
  isOriginal: boolean;
}

export default function VideoPreview({
  videoUrl,
  label,
  isOriginal,
}: VideoPreviewProps) {
  return (
    <div className="rounded-2xl border border-gray-700 bg-gray-800/50 p-4 backdrop-blur-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-white sm:text-xl">{label}</h3>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
            isOriginal
              ? "bg-blue-500/20 text-blue-300"
              : "bg-[#588157]/20 text-[#b7d5b5]"
          }`}
        >
          {isOriginal ? "Original" : "Processed"}
        </span>
      </div>

      <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
        <video
          src={videoUrl}
          controls
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}
