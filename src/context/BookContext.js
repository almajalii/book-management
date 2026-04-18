"use client";

import { createContext, useContext, useState, useEffect } from "react";

const BookContext = createContext(null);

const STORAGE_KEY = "book-tracker-books";

const defaultBooks = [
  { id: 1, title: "The Pragmatic Programmer", author: "Hunt & Thomas", rating: 5, notes: "Changed how I think about code." },
  { id: 2, title: "Clean Code", author: "Robert Martin", rating: 4, notes: "Some takes feel dated but overall solid." },
  { id: 3, title: "Atomic Habits", author: "James Clear", rating: 5, notes: "Simple framework, huge impact." },
];

export function BookProvider({ children }) {
  const [books, setBooks] = useState(defaultBooks);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount (browser-only)
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBooks(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse saved books:", err);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever books change (but only after initial load)
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books, isLoaded]);

  function addBook(book) {
    const newBook = { ...book, id: Date.now() };
    setBooks([...books, newBook]);
  }

  function updateBook(id, updates) {
    setBooks(books.map((b) => (b.id === id ? { ...b, ...updates } : b)));
  }

  function deleteBook(id) {
    setBooks(books.filter((b) => b.id !== id));
  }

  function getBook(id) {
    return books.find((b) => b.id === id);
  }

  const value = { books, addBook, updateBook, deleteBook, getBook };

  return (
    <BookContext.Provider value={value}>
      {children}
    </BookContext.Provider>
  );
}

export function useBooks() {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error("useBooks must be used inside a BookProvider");
  }
  return context;
}