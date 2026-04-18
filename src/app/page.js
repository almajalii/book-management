"use client";

import Link from "next/link";//for client side navigation
import { useBooks } from "@/context/BookContext";

export default function Home() {

  const { books } = useBooks();

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">My Books</h1>

        <Link
          href="/books/add"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          + Add Book
        </Link>

      </div>

      {books.length === 0 ?
        (
          <p className="text-gray-400">No books yet. Add your first one!</p>
        ) : (
          <div className="space-y-4">
            {books.map((book) => (
              <Link
                key={book.id}
                href={`/books/${book.id}`}
                className="block border border-gray-700 rounded-lg p-4 hover:border-gray-500 transition"
              >
                <div className="flex justify-between items-start">
                  <h2 className="text-xl font-semibold">{book.title}</h2>
                  <span className="text-yellow-400">{"★".repeat(book.rating)}</span>
                </div>
                <p className="text-gray-400 text-sm">{book.author}</p>
              </Link>
            ))}
          </div>
        )}
    </main>
  );
}