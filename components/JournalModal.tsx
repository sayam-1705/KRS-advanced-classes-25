"use client";

import { useState } from "react";

interface JournalModalProps {
  onClose: () => void;
  onJournalCreated: (journalData: {
    title: string;
    content: string;
    mood: string;
    date: string;
  }) => void;
  editingJournal?: {
    _id?: string;
    id?: string | number;
    title: string;
    content: string;
    mood: string;
    date: string;
  } | null;
  onJournalUpdated?: (
    journalId: string,
    journalData: {
      title: string;
      content: string;
      mood: string;
      date: string;
    }
  ) => void;
}

const moods = [
  { value: "happy", emoji: "😊", color: "#FEF3C7" },
  { value: "sad", emoji: "😢", color: "#DBEAFE" },
  { value: "awesome", emoji: "😎", color: "#D1FAE5" },
  { value: "angry", emoji: "😡", color: "#FEE2E2" },
  { value: "tired", emoji: "😴", color: "#EDE9FE" },
  { value: "scared", emoji: "😱", color: "#FED7AA" },
  { value: "confused", emoji: "😕", color: "#F3F4F6" },
  { value: "neutral", emoji: "😐", color: "#F9FAFB" },
];

export default function JournalModal({
  onClose,
  onJournalCreated,
  editingJournal,
  onJournalUpdated,
}: JournalModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: editingJournal?.title || "",
    content: editingJournal?.content || "",
    mood: editingJournal?.mood || "",
    date: editingJournal?.date || new Date().toISOString().split("T")[0],
  });
  const [error, setError] = useState("");

  const isEditMode = !!editingJournal;

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.content.trim() || !formData.mood) {
      setError("Please fill in all required fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      if (isEditMode && editingJournal && onJournalUpdated) {
        await onJournalUpdated(
          editingJournal._id || editingJournal.id!.toString(),
          formData
        );
      } else {
        await onJournalCreated(formData);
      }
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (!formData.title.trim() || !formData.mood || !formData.date) {
      setError("Please fill in all fields before continuing");
      return;
    }
    setError("");
    setCurrentStep(2);
  };

  const handlePrevious = () => {
    setCurrentStep(1);
    setError("");
  };
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="What do you want to write about?"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900 placeholder-gray-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How are you feeling?
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {moods.map((mood) => (
                    <button
                      key={mood.value}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, mood: mood.value })
                      }
                      className={`p-3 rounded-lg border-2 transition-all text-center ${
                        formData.mood === mood.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      style={{
                        backgroundColor:
                          formData.mood === mood.value ? undefined : mood.color,
                      }}
                    >
                      <div className="text-2xl mb-1">{mood.emoji}</div>
                      <div className="text-xs font-medium text-gray-700">
                        {mood.value}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900"
                />
              </div>

              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">
                  {error}
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 py-3 rounded-lg font-medium text-white bg-blue-500 hover:bg-blue-600 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Share your thoughts
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  placeholder="Write your thoughts here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900 placeholder-gray-500 h-40 resize-none"
                  required
                />
                <div className="text-xs text-gray-500 mt-1">
                  {formData.content.length} characters
                </div>
              </div>

              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">
                  {error}
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={loading}
                  className="flex-1 py-3 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 py-3 rounded-lg font-medium text-white bg-blue-500 hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading && (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  )}
                  {loading
                    ? isEditMode
                      ? "Updating..."
                      : "Creating..."
                    : isEditMode
                    ? "Update Entry"
                    : "Create Entry"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
