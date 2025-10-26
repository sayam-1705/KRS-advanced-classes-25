"use client";

import { getMoodEmoji, getBackgroundColor, getTextColor } from "@/lib/colors";

interface ViewModalProps {
  onClose: () => void;
  journal: JournalEntry | null;
  onEdit?: () => void;
}

export default function ViewModal({
  onClose,
  journal,
  onEdit,
}: ViewModalProps) {
  if (!journal) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getMoodColor = (mood: string) => {
    const moodColorMap: { [key: string]: string } = {
      Happy: "yellow",
      Sad: "blue",
      Awesome: "green",
      Angry: "red",
      Tired: "purple",
      Scared: "orange",
      Confused: "gray",
      Neutral: "grey",
    };
    return moodColorMap[mood] || "grey";
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className="rounded-3xl shadow-2xl w-full max-w-3xl max-h-[80vh] overflow-hidden"
        style={{
          backgroundColor: getBackgroundColor(getMoodColor(journal.mood)),
        }}
      >
        {/* Header with date, mood badge, and close button */}
        <div className="flex justify-between items-center p-6 pb-4">
          {/* Date */}
          <div
            className="flex items-center text-xs font-medium"
            style={{ color: getTextColor(getMoodColor(journal.mood)) }}
          >
            <svg
              className="w-3 h-3 mr-1.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                clipRule="evenodd"
              />
            </svg>
            {formatDate(journal.date)}
          </div>

          {/* Center: Mood badge */}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm"
            style={{
              backgroundColor: getBackgroundColor(getMoodColor(journal.mood)),
              color: getTextColor(getMoodColor(journal.mood)),
              border: `1px solid ${getTextColor(getMoodColor(journal.mood))}20`,
            }}
          >
            <span className="text-base">{getMoodEmoji(journal.mood)}</span>
            <span>{journal.mood}</span>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="p-1.5 rounded-full transition-colors hover:bg-black hover:bg-opacity-10"
            style={{ color: getTextColor(getMoodColor(journal.mood)) }}
          >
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Title */}
        <div className="px-6 pb-4">
          <h1
            className="text-2xl font-bold"
            style={{ color: getTextColor(getMoodColor(journal.mood)) }}
          >
            {journal.title}
          </h1>
        </div>

        {/* Content */}
        <div className="bg-white px-6 py-6 max-h-[50vh] overflow-y-auto">
          <p className="text-sm leading-relaxed whitespace-pre-wrap text-gray-700">
            {journal.content}
          </p>
        </div>
      </div>
    </div>
  );
}
