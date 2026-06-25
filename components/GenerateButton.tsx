"use client";

interface GenerateButtonProps {
  onClick: () => void;
  disabled: boolean;
  isProcessing: boolean;
}

export default function GenerateButton({
  onClick,
  disabled,
  isProcessing,
}: GenerateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative w-full rounded-xl px-6 py-4 font-semibold text-white sm:w-auto sm:px-8
        transition-all transform shadow-lg
        ${
          disabled
            ? "bg-gray-600 cursor-not-allowed"
            : "bg-gradient-to-r from-[#588157] to-[#7fa77d] hover:from-[#496f48] hover:to-[#6f976d] hover:sm:scale-105"
        }
      `}
    >
      <div className="flex items-center justify-center gap-3">
        {isProcessing ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Processing...</span>
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span>Generate Branded Video</span>
          </>
        )}
      </div>
    </button>
  );
}
