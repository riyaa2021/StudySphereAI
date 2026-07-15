import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import Navbar from "../components/common/Navbar";
import NotesSidebar from "../components/notes/NotesSidebar";
import NoteEditor from "../components/notes/NoteEditor";
import AIPanel from "../components/ai/AIPannel";
import ConfirmDialog from "../components/common/ConfirmDialog";

// Skeletons
import SidebarSkeleton from "../components/skeletons/SidebarSkeleton";
import EditorSkeleton from "../components/skeletons/EditorSkeleton";
import AIPanelSkeleton from "../components/skeletons/AIPannelSkeleton";

import { getNotebook } from "../services/notebook.service";
import {
  getNotesByNotebook,
  createNote,
  updateNote,
  deleteNote,
  pinNote,
  unpinNote,
} from "../services/note.service";

// Debounce delay for auto-save (milliseconds)
const AUTO_SAVE_DELAY = 1000;

export default function Notebook() {
  const { id: notebookId } = useParams();

  // State variables
  const [notebook, setNotebook] = useState(null);
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const [saveStatus, setSaveStatus] = useState("Saved");
  
  // Dialog State
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  
  // Ref for debounced auto-save timer
  const autoSaveTimer = useRef(null);

  // Fetch notebook info and its notes
  const fetchNotebookData = async () => {
    try {
      setLoading(true);
      setError("");

      const [notebookResponse, notesResponse] = await Promise.all([
        getNotebook(notebookId),
        getNotesByNotebook(notebookId),
      ]);

      // Set notebook metadata
      setNotebook(notebookResponse.data);

      // Set notes array (default to empty array)
      setNotes(notesResponse.data || []);

      // Select first note by default if available
      if (notesResponse.data && notesResponse.data.length > 0) {
        setSelectedNote(notesResponse.data[0]);
      } else {
        setSelectedNote(null);
      }
    } catch (err) {
      console.error("Failed to fetch notebook data:", err);
      setError("Failed to load notebook.");
      toast.error("Failed to load notebook");
    } finally {
      setLoading(false);
    }
  };

  // Create a new note and select it
  const handleCreateNote = async () => {
    try {
      const response = await createNote({
        title: "New Note",
        content: "",
        notebookId: notebookId,
        tags: [],
      });
      const newNote = response.data;

      // Add to notes list and select it
      setNotes((prevNotes) => [newNote, ...prevNotes]);
      setSelectedNote(newNote);
      toast.success("Note created successfully");
      setSaveStatus("Saved");
    } catch (err) {
      console.error("Failed to create note:", err);
      toast.error("Failed to create note");
    }
  };

  // Handle field changes (title, content, tags) from the editor
  const handleFieldChange = (field, value) => {
    if (!selectedNote) return;

    // Compute updated note object
    const updatedNote = {
      ...selectedNote,
      [field]:
        field === "tags"
          ? value
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
          : value,
    };

    // Optimistically update selectedNote and notes list
    setSelectedNote(updatedNote);
    setNotes((prev) =>
      prev.map((note) =>
        note._id === updatedNote._id ? updatedNote : note
      )
    );

    // Indicate saving status
    setSaveStatus("Saving...");

    // Clear any existing timer
    if (autoSaveTimer.current) {
      clearTimeout(autoSaveTimer.current);
    }

    // Debounce updateNote API call
    autoSaveTimer.current = setTimeout(async () => {
      try {
        const response = await updateNote(updatedNote._id, {
          title: updatedNote.title,
          content: updatedNote.content,
          tags: updatedNote.tags,
        });
        const savedNote = response.data;

        // Update state with response data
        setSelectedNote(savedNote);
        setNotes((prev) =>
          prev.map((note) =>
            note._id === savedNote._id ? savedNote : note
          )
        );
        setSaveStatus("Saved");
      } catch (err) {
        console.error("Failed to save note:", err);
        setSaveStatus("Failed to save");
        toast.error("Failed to save note");
      }
    }, AUTO_SAVE_DELAY);
  };

  // Delete the selected note
  const handleDeleteNote = async () => {
    // Cancel pending autosave to prevent race conditions during deletion
    if (autoSaveTimer.current) {
      clearTimeout(autoSaveTimer.current);
    }

    if (!selectedNote) return;
    const deletedId = selectedNote._id;
    
    setDeleteLoading(true);

    try {
      await deleteNote(deletedId);

      // FIX: Define idx before calculating the next index
      const idx = notes.findIndex((note) => note._id === deletedId);
      const updatedNotes = notes.filter((note) => note._id !== deletedId);

      setNotes(updatedNotes);

      if (updatedNotes.length === 0) {
        setSelectedNote(null);
      } else {
        // Fallback to ensuring nextIndex doesn't exceed array length
        const nextIndex = Math.min(Math.max(0, idx), updatedNotes.length - 1);
        setSelectedNote(updatedNotes[nextIndex]);
      }
      
      toast.success("Note deleted");
    } catch (err) {
      console.error("Failed to delete note:", err);
      toast.error("Failed to delete note");
    } finally {
      setDeleteLoading(false);
      setShowDeleteDialog(false);
    }
  };

  // Toggle pin/unpin the selected note
  const handleTogglePin = async () => {
    if (!selectedNote) return;
    const noteId = selectedNote._id;
    const willPin = !selectedNote.isPinned;

    // Optimistic update
    const updatedNote = { ...selectedNote, isPinned: willPin };
    setSelectedNote(updatedNote);
    setNotes((prev) =>
      prev.map((note) =>
        note._id === updatedNote._id ? updatedNote : note
      )
    );

    try {
      if (willPin) {
        const response = await pinNote(noteId);
        const saved = response.data;
        // Update with API response (id & isPinned)
        const newNote = { ...updatedNote, isPinned: saved.isPinned };
        setSelectedNote(newNote);
        setNotes((prev) =>
          prev.map((note) =>
            note._id === newNote._id ? newNote : note
          )
        );
      } else {
        const response = await unpinNote(noteId);
        const saved = response.data;
        const newNote = { ...updatedNote, isPinned: saved.isPinned };
        setSelectedNote(newNote);
        setNotes((prev) =>
          prev.map((note) =>
            note._id === newNote._id ? newNote : note
          )
        );
      }
    } catch (err) {
      console.error("Failed to toggle pin:", err);
      toast.error("Failed to update pin status");
      // Revert optimistic UI on failure
      setSelectedNote((prev) =>
        prev ? { ...prev, isPinned: selectedNote.isPinned } : prev
      );
      setNotes((prev) =>
        prev.map((note) =>
          note._id === noteId
            ? { ...note, isPinned: selectedNote.isPinned }
            : note
        )
      );
    }
  };

  // Effect: fetch notebook data on mount or when notebookId changes
  useEffect(() => {
    fetchNotebookData();
  }, [notebookId]);

  // Effect: cleanup on unmount (clear any pending autosave)
  useEffect(() => {
    return () => {
      if (autoSaveTimer.current) {
        clearTimeout(autoSaveTimer.current);
      }
    };
  }, []);

  // Filter notes based on search query
  const filteredNotes = notes.filter((note) => {
    const query = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  // Render loading or error state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F0F1A]">
        <Navbar />

        <div className="h-[calc(100vh-64px)] flex">
          <div className="w-80 border-r border-[#2A2A40] bg-[#181825]">
            <SidebarSkeleton />
          </div>

          <div className="flex-1">
            <EditorSkeleton />
          </div>

          <div className="w-96 border-l border-[#2A2A40] bg-[#181825]">
            <AIPanelSkeleton />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0F0F1A] flex items-center justify-center">
        <h1 className="text-red-400">{error}</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F1A]">
      <Navbar />

      <div className="h-[calc(100vh-64px)] flex">
        {/* Sidebar */}
        <div className="w-80 border-r border-[#2A2A40] bg-[#181825]">
          <NotesSidebar
            notebook={notebook}
            notes={filteredNotes}
            selectedNote={selectedNote}
            searchQuery={searchQuery}
            onSearchChange={(e) => setSearchQuery(e.target.value)}
            onSelectNote={setSelectedNote}
            onCreateNote={handleCreateNote}
          />
        </div>

        {/* Editor */}
        <div className="flex-1">
          <NoteEditor
            note={selectedNote}
            saveStatus={saveStatus}
            onFieldChange={handleFieldChange}
            onOpenDeleteDialog={() => setShowDeleteDialog(true)}
            onTogglePin={handleTogglePin}
          />
        </div>

        {/* AI Panel */}
        <div className="w-96 border-l border-[#2A2A40] bg-[#181825]">
          <AIPanel note={selectedNote} />
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Delete Note"
        message="This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        loading={deleteLoading}
        onConfirm={handleDeleteNote}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  );
}