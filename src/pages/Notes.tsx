import { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Spinner from "../components/Spinner";
import ErrorBanner from "../components/ErrorBanner";

interface Note {
  _id: string;
  title: string;
  body: string;
  createdAt?: string;
}

export default function Notes() {
  const { logout } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotes = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to load notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this note?")) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err: any) {
      setError(err.response?.data?.error || "Delete failed");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Notes</h1>
        <div className="flex gap-2">
          <Link
            to="/notes/new"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
          >
            New Note
          </Link>
          <button
            onClick={logout}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded transition"
          >
            Logout
          </button>
        </div>
      </header>

      <ErrorBanner message={error} />

      {loading ? (
        <Spinner />
      ) : notes.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="mb-4">No notes yet.</p>
          <Link to="/notes/new" className="text-blue-600 hover:underline">
            Create your first note
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {notes.map((note) => (
            <li
              key={note._id}
              className="border rounded-lg p-4 hover:shadow-sm transition bg-white"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="min-w-0">
                  <h2 className="font-semibold truncate">{note.title}</h2>
                  <p className="text-gray-600 text-sm mt-1 whitespace-pre-wrap wrap-break-word">
                    {note.body}
                  </p>
                  {note.createdAt && (
                    <p className="text-xs text-gray-400 mt-2">
                      {new Date(note.createdAt).toLocaleString()}
                    </p>
                  )}
                </div>
                <div className="flex gap-3 shrink-0">
                  <Link
                    to={`/notes/${note._id}/edit`}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="text-red-500 hover:underline text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
