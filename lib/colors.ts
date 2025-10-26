export const getMoodEmoji = (mood: string): string => {
  const moodEmojiMap: { [key: string]: string } = {
    Happy: "😊",
    Sad: "😢",
    Awesome: "😎",
    Angry: "😡",
    Tired: "😴",
    Scared: "😱",
    Confused: "😕",
    Neutral: "😐",
  };
  return moodEmojiMap[mood] || "😐";
};

export const getBackgroundColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    yellow: "#FEF3C7",
    blue: "#DBEAFE",
    green: "#D1FAE5",
    red: "#FEE2E2",
    purple: "#EDE9FE",
    orange: "#FED7AA",
    gray: "#F3F4F6",
    grey: "#F9FAFB",
  };
  return colorMap[color] || "#F9FAFB";
};

export const getTextColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    yellow: "#92400E",
    blue: "#1E40AF",
    green: "#065F46",
    red: "#991B1B",
    purple: "#5B21B6",
    orange: "#C2410C",
    gray: "#374151",
    grey: "#374151",
  };
  return colorMap[color] || "#374151";
};
