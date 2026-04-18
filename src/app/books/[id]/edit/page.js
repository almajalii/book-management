"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useBooks } from "@/context/BookContext";

export default function EditBookPage() {
  const params = useParams();
  const router = useRouter();
  const { getBook, updateBook } = useBooks();

  const id = Number(params.id);
  const book = getBook(id);

  // Initialize form state from the existing book
  // If book is undefined (bad URL), use safe defaults so hooks still work
  const [title, setTitle] = useState(book?.title || "");
  const [author, setAuthor] = useState(book?.author || "");
  const [rating, setRating] = useState(book?.rating || 5);
  const [notes, setNotes] = useState(book?.notes || "");

  // Not-found check (AFTER the hooks, not before!)
  if (!book) {
    return (
      <main className="min-h-screen p-8 max-w-2xl mx-auto">
        <Link href="/" className="text-sm text-gray-400 hover:text-gray-200">
          ← Back
        </Link>
        <p className="mt-8 text-gray-400">Book not found.</p>
      </main>
    );
  }

  function handleSubmit() {
    if (!title.trim()) return;

    updateBook(id, { title, author, rating, notes });
    router.push(`/books/${id}`);
  }

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto">
      <Link
        href={`/books/${id}`}
        className="text-sm text-gray-400 hover:text-gray-200"
      >
        ← Cancel
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-6">Edit Book</h1>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-gray-900 border border-gray-700 rounded p-2"
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full bg-gray-900 border border-gray-700 rounded p-2"
        />

        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-400">Rating:</label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="bg-gray-900 border border-gray-700 rounded p-2"
          >
            <option value={1}>1 ★</option>
            <option value={2}>2 ★★</option>
            <option value={3}>3 ★★★</option>
            <option value={4}>4 ★★★★</option>
            <option value={5}>5 ★★★★★</option>
          </select>
        </div>

        <textarea
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full bg-gray-900 border border-gray-700 rounded p-2"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Save Changes
        </button>
      </div>
    </main>
  );
}