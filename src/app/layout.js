import "./globals.css";
import { BookProvider } from "../context/BookContext";
// @/ means "starting from src/
export const metadata = {
  title: "Book Tracker",
  description: "Track the books I've read",
};
// parent component that wraps all the pages in the app, it provides the context to all the pages and components in the app
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <BookProvider>
          {children}
        </BookProvider>
      </body>
    </html>
  );
}