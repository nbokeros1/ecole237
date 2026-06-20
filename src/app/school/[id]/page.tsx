"use client";

import Link from "next/link";
// import { useParams } from "next/navigation";

export default function SchoolPublicPage() {
  // const params = useParams();
  // const schoolId = params.id as string;

  // Mock data for the demonstration
  const schoolData = {
    name: "Complexe Scolaire Bilingue Les Champions",
    type: "MATERNELLE & PRIMAIRE",
    description: "Une école d'excellence dédiée à la réussite de vos enfants avec un encadrement bilingue (Anglais-Français) de qualité. Des infrastructures modernes, des enseignants qualifiés et une méthode pédagogique centrée sur l'épanouissement de l'enfant.",
    location: "Douala, Akwa - Rue Castelnau",
    contactInfo: "+237 6XX XX XX XX | contact@leschampions.cm",
    established: "2010",
    facilities: ["Bibliothèque", "Cantine scolaire", "Bus de ramassage", "Salle d'informatique", "Aire de jeux sécurisée"],
  };

  return (
    <div className="min-h-screen flex flex-col font-[family-name:var(--font-geist-sans)] bg-gray-50">
      {/* Header / Navbar */}
      <header className="bg-white border-b shadow-sm w-full py-4 px-6 md:px-12 flex justify-between items-center sticky top-0 z-10">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Ecole237
        </Link>
        <Link href="/" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">
          &larr; Retour à la recherche
        </Link>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full p-6 md:p-8">

        {/* Hero Section of the School */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="h-48 md:h-64 bg-blue-600 bg-gradient-to-r from-blue-600 to-indigo-700 w-full relative">
            {/* Placeholder for school cover image */}
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          <div className="px-8 pb-8 relative">
            <div className="absolute -top-16 left-8 bg-white p-2 rounded-xl shadow-md">
              <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 font-bold text-xl border border-gray-200">
                LOGO
              </div>
            </div>

            <div className="mt-14 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
              <div>
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold tracking-wider mb-3">
                  {schoolData.type}
                </span>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{schoolData.name}</h1>
                <p className="text-gray-500 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  {schoolData.location}
                </p>
              </div>

              <button
                className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-green-600/30 transition-all transform hover:-translate-y-1"
                onClick={() => alert(`Demande de préinscription envoyée pour ${schoolData.name} !`)}
              >
                Se Préinscrire
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Info Column */}
          <div className="md:col-span-2 space-y-8">
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">À propos</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {schoolData.description}
              </p>
            </section>

            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Installations & Services</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {schoolData.facilities.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Contact</h2>
              <div className="space-y-4 text-sm text-gray-600">
                <div>
                  <span className="block font-semibold text-gray-800">Téléphone / Email</span>
                  {schoolData.contactInfo}
                </div>
                <div>
                  <span className="block font-semibold text-gray-800">Date de création</span>
                  {schoolData.established}
                </div>
              </div>
            </section>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
              <p className="text-sm text-gray-500 mb-4">Vous gérez cette école ?</p>
              <Link href="/dashboard" className="text-blue-600 font-medium hover:underline">
                Revendiquez cette page
              </Link>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white py-8 border-t border-gray-200 mt-auto">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Ecole237. Plateforme de recherche d&apos;établissements.</p>
        </div>
      </footer>
    </div>
  );
}
