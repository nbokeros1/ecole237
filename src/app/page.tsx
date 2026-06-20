"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect or fetch data based on the query, implemented later
    console.log("Searching for:", searchQuery);
  };

  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)]">
      {/* Header / Navbar */}
      <header className="bg-white border-b shadow-sm w-full py-4 px-6 md:px-12 flex justify-between items-center z-10 sticky top-0">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Ecole237
        </Link>
        <nav className="flex gap-4 items-center">
          <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 transition-colors">
            Espace École
          </Link>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Se connecter
          </button>
        </nav>
      </header>

      {/* Main Content - Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-b from-blue-50 to-white">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Trouvez l&apos;école idéale <br />
          <span className="text-blue-600">près de chez vous</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-12 leading-relaxed">
          De la garderie à l&apos;enseignement supérieur, en passant par les auto-écoles et les centres de formation spécialisés. La plateforme N°1 au Cameroun.
        </p>

        {/* Search Bar */}
        <div className="w-full max-w-3xl bg-white p-2 rounded-full shadow-lg flex flex-col sm:flex-row border border-gray-100">
          <form onSubmit={handleSearch} className="flex flex-1 w-full relative">
            <input
              type="text"
              placeholder="Ex: Maternelle à Yaoundé, Auto-école Douala, etc..."
              className="flex-1 px-6 py-4 rounded-full text-gray-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-100 placeholder-gray-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all active:scale-95 shadow-md shadow-blue-600/20"
            >
              Rechercher
            </button>
          </form>
        </div>

        {/* Quick Links */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">Garderie</span>
          <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">Maternelle</span>
          <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">Primaire</span>
          <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">Secondaire</span>
          <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">Université</span>
          <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100 cursor-pointer hover:bg-blue-100 transition-colors">Auto-École</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-500">
          <p>© {new Date().getFullYear()} Ecole237. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
