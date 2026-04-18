"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useBooks } from "@/context/BookContext";

export default function BookDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getBook, deleteBook } = useBooks();

  // URL param is always a string — convert to number
  const id = Number(params.id);
  const book = getBook(id);

  // Handle "book not found" case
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

  // Handle delete action
  function handleDelete() {
    //built-in browser popup to confirm deletion
    const confirmed = confirm(`Delete "${book.title}"?`);
    if (!confirmed) return;

    deleteBook(id);
    router.push("/");
  }
  //else, render the book details
  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto">
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-200">
        ← Back
      </Link>

      <div className="mt-4 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold mb-1">{book.title}</h1>
          <p className="text-gray-400">{book.author}</p>
        </div>
        <span className="text-yellow-400 text-2xl">
          {"★".repeat(book.rating)}
        </span>
      </div>

      <div className="mt-6 border-t border-gray-700 pt-6">
        <h2 className="text-sm text-gray-400 uppercase tracking-wide mb-2">
          Notes
        </h2>
        <p className="text-gray-200 whitespace-pre-wrap">
          {book.notes || "No notes yet."}
        </p>
      </div>
      {/* Edit and Delete buttons */}
      <div className="mt-8 flex gap-3">
        
        <Link
          href={`/books/${id}/edit`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Edit
        </Link>

        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </main>
  );
}