"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import JournalCard from "@/components/JournalCard";
import JournalModal from "@/components/JournalModal";
import ViewModal from "@/components/ViewModal";
import { IoAdd } from "react-icons/io5";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState<JournalEntry | null>(
    null
  );
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [editingJournal, setEditingJournal] = useState<JournalEntry | null>(
    null
  );

  const loadJournals = async () => {
    try {
      const token = localStorage.getItem("token");
      const storedUserString = localStorage.getItem("user");
      const user = storedUserString ? JSON.parse(storedUserString) : null;

      if (!user || !token) {
        setLoading(false);
        return;
      }

      const response = await fetch(`/api/getJournalByUserId/${user.id}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setJournals(data.journals || []);
      } else {
        console.error("Error loading journals:", data.error);
      }
    } catch (error) {
      console.error("Error loading journals:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJournals();
  }, []);

  const handleCreateJournal = async (journalData: {
    title: string;
    content: string;
    mood: string;
    date: string;
  }) => {
    try {
      const token = localStorage.getItem("token");
      const storedUserString = localStorage.getItem("user");
      const user = storedUserString ? JSON.parse(storedUserString) : null;

      if (!token || !user) {
        console.error("No token or user found");
        return;
      }

      const journalWithUserId = {
        ...journalData,
        userId: user.id,
      };

      const response = await fetch("/api/createJournal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(journalWithUserId),
      });

      if (response.ok) {
        setIsJournalModalOpen(false);
        loadJournals();
      } else {
        const data = await response.json();
        console.error("Error creating journal:", data.error);
      }
    } catch (error) {
      console.error("Error creating journal:", error);
    }
  };

  const handleUpdateJournal = async (
    journalId: string,
    journalData: {
      title: string;
      content: string;
      mood: string;
      date: string;
    }
  ) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        return;
      }

      const response = await fetch(`/api/updateJournal/${journalId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(journalData),
      });

      if (response.ok) {
        setEditingJournal(null);
        setIsJournalModalOpen(false);
        loadJournals();
      } else {
        const data = await response.json();
        console.error("Error updating journal:", data.error);
      }
    } catch (error) {
      console.error("Error updating journal:", error);
    }
  };

  const handleEditJournal = (journal: JournalEntry) => {
    setEditingJournal(journal);
    setIsJournalModalOpen(true);
  };

  const handleDeleteJournal = async (journalId: string | number) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        return;
      }

      const response = await fetch(`/api/deleteJournal/${journalId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        loadJournals();
      } else {
        const data = await response.json();
        console.error("Error deleting journal:", data.error);
      }
    } catch (error) {
      console.error("Error deleting journal:", error);
    }
  };

  const handleViewJournal = (journal: JournalEntry) => {
    setSelectedJournal(journal);
    setIsViewModalOpen(true);
  };

  const closeJournalModal = () => {
    setIsJournalModalOpen(false);
    setEditingJournal(null);
  };

  const closeViewModal = () => {
    setIsViewModalOpen(false);
    setSelectedJournal(null);
  };

  return (
    <div className="min-h-screen bg-[url('/assets/background.svg')] bg-cover bg-center bg-no-repeat bg-fixed">
      <div className="min-h-screen bg-white/10 backdrop-blur-[0.5px]">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          {loading ? (
            <div className="flex items-center justify-center min-h-[50vh]">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl max-w-sm sm:max-w-md">
                <div className="text-base sm:text-lg md:text-xl text-gray-600 flex items-center gap-2 sm:gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 sm:h-6 sm:w-6 border-b-2 border-blue-500"></div>
                  Loading your journals...
                </div>
              </div>
            </div>
          ) : journals.length === 0 ? (
            <div className="text-center py-8 sm:py-12 md:py-16">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl max-w-xs sm:max-w-sm md:max-w-md mx-auto">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">
                  No journals yet!
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                  Start your journaling journey by creating your first entry.
                </p>
                <button
                  onClick={() => setIsJournalModalOpen(true)}
                  className="w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 text-white rounded-lg font-medium transition-colors hover:opacity-90 text-sm sm:text-base bg-[#4A90E2]"
                >
                  Create Your First Journal
                </button>
              </div>
            </div>
          ) : (
            <div className="journal-card-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {journals.map((journal, idx) => (
                <JournalCard
                  key={idx}
                  journal={journal}
                  onView={() => handleViewJournal(journal)}
                  onEdit={() => handleEditJournal(journal)}
                  onDelete={() =>
                    handleDeleteJournal(journal._id || journal.id!)
                  }
                />
              ))}
            </div>
          )}

          {/* Floating Action Button */}
          <button
            onClick={() => setIsJournalModalOpen(true)}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full text-white text-lg sm:text-xl md:text-2xl shadow-lg hover:shadow-xl transition-all duration-200 z-40 bg-[#4A90E2]"
          >
            <IoAdd className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 mx-auto" />
          </button>
        </div>

        {/* Modals */}
        {isJournalModalOpen && (
          <JournalModal
            onClose={closeJournalModal}
            onJournalCreated={handleCreateJournal}
            editingJournal={editingJournal}
            onJournalUpdated={handleUpdateJournal}
          />
        )}

        {isViewModalOpen && selectedJournal && (
          <ViewModal
            journal={selectedJournal}
            onEdit={() => handleEditJournal(selectedJournal)}
            onClose={closeViewModal}
          />
        )}
      </div>
    </div>
  );
}
