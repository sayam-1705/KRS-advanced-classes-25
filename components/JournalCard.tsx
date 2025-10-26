"use client";

import { getMoodEmoji, getBackgroundColor, getTextColor } from "@/lib/colors";

interface JournalCardProps {
  journal: JournalEntry;
  onView: () => void;
  onDelete: () => void;
  onEdit: () => void;
}

export default function JournalCard({
  journal,
  onView,
  onDelete,
  onEdit,
}: JournalCardProps) {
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
    <div
      className="journal-card rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 relative min-w-0 w-full overflow-hidden backdrop-blur-sm border-2 hover:scale-[1.02]"
      style={{
        minWidth: "300px",
        backgroundColor: getBackgroundColor(getMoodColor(journal.mood)),
        borderColor: `${getTextColor(getMoodColor(journal.mood))}20`,
      }}
    >
      <div
        className="px-6 py-4"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.9)" }}
      >
        <div className="flex justify-between items-center">
          <div
            className="flex items-center text-xs"
            style={{ color: getTextColor(getMoodColor(journal.mood)) }}
          >
            <svg
              className="w-3 h-3 mr-1"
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
          <div
            className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border"
            style={{
              backgroundColor: getBackgroundColor(getMoodColor(journal.mood)),
              color: getTextColor(getMoodColor(journal.mood)),
              borderColor: `${getTextColor(getMoodColor(journal.mood))}40`,
            }}
          >
            <span className="text-base">{getMoodEmoji(journal.mood)}</span>
            <span>{journal.mood}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="text-gray-400 hover:text-blue-500 transition-colors p-1 rounded hover:bg-white/50"
              title="Edit journal"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded hover:bg-white/50"
              title="Delete journal"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 cursor-pointer" onClick={onView}>
        <div
          className="p-6 rounded-2xl transition-all duration-200 hover:bg-white/30"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.1)",
          }}
        >
          <h3
            className="text-xl font-bold mb-4 line-clamp-2 break-words"
            style={{ color: getTextColor(getMoodColor(journal.mood)) }}
          >
            {journal.title}
          </h3>
          <p
            className="text-sm leading-relaxed line-clamp-3 break-words overflow-hidden"
            style={{ color: `${getTextColor(getMoodColor(journal.mood))}CC` }}
          >
            {journal.content}
          </p>
        </div>
      </div>
    </div>
  );
}
