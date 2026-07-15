import { useEffect, useState } from "react";

import Navbar from "../components/common/Navbar";
import NotebookCard from "../components/notebook/NotebookCard";
import NotebookModal from "../components/notebook/NotebookModal";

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
  const [selectedNotebook, setSelectedNotebook] =
    useState(null);

  useEffect(() => {
    fetchNotebooks();
  }, []);

  const fetchNotebooks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getNotebooks();

      setNotebooks(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch notebooks");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNotebook(id);

      setNotebooks((prev) =>
        prev.filter(
          (notebook) => notebook._id !== id
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = async (
    id,
    updatedNotebook
  ) => {
    try {
      await updateNotebook(
        id,
        updatedNotebook
      );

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
    <div className="min-h-screen bg-[#0F0F1A]">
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
              Organize your notes.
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
              from-purple-600
              to-pink-500
              text-white
              hover:opacity-90
              transition
            "
          >
            Create Notebook
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-white">
            Loading notebooks...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-red-400">
            {error}
          </p>
        )}

        {/* Empty State */}
        {!loading &&
          !error &&
          notebooks.length === 0 && (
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
                Create your first notebook to
                get started.
              </p>
            </div>
          )}

        {/* Notebook Grid */}
        {!loading &&
          !error &&
          notebooks.length > 0 && (
            <div
              className="
                grid
                md:grid-cols-2
                lg:grid-cols-3
                gap-6
              "
            >
              {notebooks.map((notebook) => (
                <NotebookCard
                  key={notebook._id}
                  notebook={notebook}
                  onDelete={handleDelete}
                  onEdit={(notebook) => {
                    setSelectedNotebook(
                      notebook
                    );
                    setShowModal(true);
                  }}
                />
              ))}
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