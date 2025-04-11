import "../styles/globals.css";
import Footer from "./components/Footer";
import Header from "./components/Header";

export const metadata = {
  title: "DApp Dashboard",
  description: "A Mini DApp Dashboard with Frontend + Backend Integration",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="container mx-auto p-4 flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
