import { useEffect, useState } from "react";

import Navbar from "../components/common/Navbar";
import NotebookCard from "../components/notebook/NotebookCard";
import NotebookModal from "../components/notebook/NotebookModal";
import NotebookCardSkeleton from "../components/skeletons/NotebookCardSkeleton";
import { getHistory } from "../services/study.service";

import {
  getNotebooks,
  deleteNotebook,
  updateNotebook,
} from "../services/notebook.service";

function Dashboard() {
  const [notebooks, setNotebooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedNotebook, setSelectedNotebook] = useState(null);
  const [monthSessions, setMonthSessions] = useState([]);

  useEffect(() => {
    fetchNotebooks();
    fetchMonthSessions();
  }, []);

  const fetchNotebooks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getNotebooks();
      setNotebooks(data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch notebooks");
    } finally {
      setLoading(false);
    }
  };

  const fetchMonthSessions = async () => {
    try {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
      const sessions = await getHistory({
        from: startOfMonth.toISOString(),
        to: endOfMonth.toISOString(),
        limit: 1000,
      });
      setMonthSessions(sessions || []);
    } catch (err) {
      console.error("Failed to load consistency data", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNotebook(id);

      setNotebooks((prev) =>
        prev.filter((notebook) => notebook._id !== id)
      );
    } catch (err) {
      console.error(err);
    }
  };

  const buildCalendarDays = () => {
    const result = [];
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const lastDay = new Date(year, month + 1, 0);
    const activeDays = new Set(
      monthSessions
        .filter((session) => session.startTime)
        .map((session) => new Date(session.startTime).toISOString().slice(0, 10))
    );

    for (let day = 1; day <= lastDay.getDate(); day += 1) {
      const date = new Date(year, month, day);
      const iso = date.toISOString().slice(0, 10);
      result.push({
        day,
        iso,
        active: activeDays.has(iso),
      });
    }

    return result;
  };

  const ConsistencyCalendar = ({ sessions }) => {
    const days = buildCalendarDays();
    const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

    return (
      <div className="space-y-3">
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-zinc-400">
          {dayNames.map((day) => (
            <div key={day} className="font-semibold">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => (
            <div
              key={day.iso}
              className={`h-10 rounded-xl border ${day.active ? "border-sky-500 bg-sky-600/25" : "border-zinc-700 bg-[#071827]"} flex items-center justify-center text-[12px] font-semibold`}
            >
              {day.day}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="inline-flex h-3 w-3 rounded-full bg-sky-600/70 ring-1 ring-sky-500/40" />
          <span>Study activity days</span>
        </div>
      </div>
    );
  };

  const handleEdit = async (id, updatedNotebook) => {
    try {
      await updateNotebook(id, updatedNotebook);

      setNotebooks((prev) =>
        prev.map((notebook) =>
          notebook._id === id
            ? {
                ...notebook,
                ...updatedNotebook,
              }
            : notebook
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#071A2A]">
      <Navbar />

      <div className="p-8">
        {/* Header */}
        <div
          className="
            flex
            justify-between
            items-center
            mb-8
          "
        >
          <div>
            <h1
              className="
                text-3xl
                font-bold
                text-white
              "
            >
              My Notebooks
            </h1>

            <p
              className="
                text-zinc-400
                mt-1
              "
            >
              Organize your notes and track your recent consistency.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedNotebook(null);
              setShowModal(true);
            }}
            className="
              px-5
              py-3
              rounded-xl
              bg-gradient-to-r
              from-sky-600
              to-cyan-500
              text-white
              hover:opacity-90
              transition
            "
          >
            Create Notebook
          </button>
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <NotebookCardSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-red-400">
            {error}
          </p>
        )}

        {/* Empty State */}
        {!loading && !error && notebooks.length === 0 && (
          <div
            className="
              text-center
              py-20
              text-zinc-400
            "
          >
            <h2 className="text-2xl mb-2">
              No notebooks found
            </h2>

            <p>
              Create your first notebook to get started.
            </p>
          </div>
        )}

        {/* Notebook Grid */}
        {!loading && !error && (
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr] mb-6">
            <div>
              {notebooks.length === 0 ? (
                <div
                  className="
                    text-center
                    py-20
                    text-zinc-400
                  "
                >
                  <h2 className="text-2xl mb-2">No notebooks found</h2>
                  <p>Create your first notebook to get started.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {notebooks.map((notebook) => (
                    <NotebookCard
                      key={notebook._id}
                      notebook={notebook}
                      onDelete={handleDelete}
                      onEdit={(notebook) => {
                        setSelectedNotebook(notebook);
                        setShowModal(true);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-[#0D2436] border border-[#1D4E72] p-5 shadow-lg">
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-white">Study Consistency</h2>
                <p className="text-zinc-400 text-sm">Crossed dates show days with study activity this month.</p>
              </div>

              <ConsistencyCalendar sessions={monthSessions} />
            </div>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      <NotebookModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedNotebook(null);
        }}
        notebook={selectedNotebook}
        onSuccess={fetchNotebooks}
      />
    </div>
  );
}

export default Dashboard;