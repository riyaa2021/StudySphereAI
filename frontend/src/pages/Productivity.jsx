import { useEffect, useState } from "react";
import Navbar from "../components/common/Navbar";

import { getNotebooks } from "../services/notebook.service";
import { getDashboardStats, getNotebookStatistics } from "../services/study.service";

function formatDuration(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  return `${hours}h ${minutes}m`;
}

export default function Productivity() {
  const [notebooks, setNotebooks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [todoItems, setTodoItems] = useState([
    { id: 1, text: "Review today's study notes", completed: false },
    { id: 2, text: "Finish one Pomodoro cycle", completed: false },
    { id: 3, text: "Summarize key concepts", completed: false },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const notebooksData = await getNotebooks();
      const dashboardStats = await getDashboardStats();

      const notebookTotals = await Promise.all(
        (notebooksData || []).map(async (notebook) => {
          const stats = await getNotebookStatistics(notebook._id);
          return {
            ...notebook,
            studyTimeMs: stats.totalMs || 0,
          };
        })
      );

      setNotebooks(notebookTotals);
      setStats(dashboardStats || {});
    } catch (err) {
      console.error(err);
      setError("Failed to load productivity data.");
    } finally {
      setLoading(false);
    }
  };

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodoItems((prev) => [
      ...prev,
      { id: Date.now(), text: newTodo.trim(), completed: false },
    ]);
    setNewTodo("");
  };

  const toggleTodo = (id) => {
    setTodoItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const removeTodo = (id) => {
    setTodoItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#071A2A]">
      <Navbar />

      <div className="p-8">
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl bg-[#0D2436] border border-[#1D4E72] p-8 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white">Productivity</h1>
                <p className="text-zinc-400 mt-2">Study time summary for all notebooks and your daily tasks.</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <div className="rounded-2xl bg-slate-950/70 p-4 text-white">
                  <div className="text-sm text-zinc-400">Total Study Time</div>
                  <div className="text-2xl font-semibold mt-1">{stats ? formatDuration(stats.totalMs) : "0h 0m"}</div>
                </div>
                <div className="rounded-2xl bg-slate-950/70 p-4 text-white">
                  <div className="text-sm text-zinc-400">Total Sessions</div>
                  <div className="text-2xl font-semibold mt-1">{stats?.sessions ?? 0}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
            <div className="rounded-3xl bg-[#0D2436] border border-[#1D4E72] p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-white">Notebook Study Totals</h2>
                  <p className="text-zinc-400 text-sm">Time spent per notebook.</p>
                </div>
              </div>

              {loading ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="h-16 rounded-2xl bg-[#14273f] animate-pulse" />
                  ))}
                </div>
              ) : notebooks.length === 0 ? (
                <p className="text-zinc-400">No notebooks found.</p>
              ) : (
                <div className="space-y-4">
                  {notebooks.map((notebook) => (
                    <div key={notebook._id} className="rounded-2xl bg-[#071827] p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <h3 className="text-white font-semibold">{notebook.title}</h3>
                          <p className="text-zinc-400 text-sm mt-1">{notebook.description || "No description"}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-zinc-400">Study Time</div>
                          <div className="text-lg text-white font-semibold">{formatDuration(notebook.studyTimeMs || 0)}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-[#0D2436] border border-[#1D4E72] p-6 shadow-lg min-h-[520px] flex flex-col">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-white">To-do List</h2>
                <p className="text-zinc-400 text-sm mt-1">Track what needs to be done next.</p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="Add a new task"
                    className="flex-1 rounded-2xl border border-[#2A2A40] bg-[#071827] px-4 py-3 text-white outline-none"
                  />
                  <button
                    onClick={addTodo}
                    className="rounded-2xl bg-sky-600 px-4 py-3 text-white hover:bg-sky-500 transition"
                  >
                    Add
                  </button>
                </div>

                <div className="flex-1 overflow-hidden">
                  <div className="space-y-3 max-h-[340px] overflow-y-auto pr-2">
                    {todoItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl bg-[#071827] p-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleTodo(item.id)}
                            className={`h-5 w-5 rounded-full border ${item.completed ? "border-sky-500 bg-sky-500" : "border-zinc-600 bg-transparent"}`}
                          />
                          <div className={`${item.completed ? "text-zinc-400 line-through" : "text-white"}`}>
                            {item.text}
                          </div>
                        </div>
                        <button
                          onClick={() => removeTodo(item.id)}
                          className="text-sm text-zinc-500 hover:text-white"
                        >
                          Remove
                        </button>
                      </div>
                    ))}

                    {todoItems.length === 0 && (
                      <p className="text-zinc-400">Your task list is empty.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
