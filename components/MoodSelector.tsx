"use client";

interface MoodSelectorProps {
  selectedMood: string;
  onMoodSelect: (mood: string) => void;
}

export default function MoodSelector({
  selectedMood,
  onMoodSelect,
}: MoodSelectorProps) {
  const moods = [
    "😊 Happy",
    "😢 Sad",
    "😎 Awesome",
    "😡 Angry",
    "😴 Tired",
    "😱 Scared",
    "😕 Confused",
    "😐 Neutral",
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {moods.map((mood) => {
        const [emoji, label] = mood.split(" ");
        const isSelected = selectedMood === mood;

        return (
          <button
            key={mood}
            type="button"
            onClick={() => onMoodSelect(mood)}
            className={`p-3 rounded-lg border transition-all text-center hover:shadow-sm ${
              isSelected
                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <div className="text-2xl mb-1">{emoji}</div>
            <div
              className={`text-xs font-medium ${
                isSelected ? "text-blue-700" : "text-gray-600"
              }`}
            >
              {label}
            </div>
          </button>
        );
      })}
    </div>
  );
}
