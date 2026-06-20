import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex font-[family-name:var(--font-geist-sans)] bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm flex flex-col">
        <div className="p-6 border-b">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Ecole237
          </Link>
          <p className="text-xs text-gray-500 mt-1">Espace Administration</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="block px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium">
            Vue d&apos;ensemble
          </Link>
          <Link href="/dashboard/profile" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            Profil de l&apos;école
          </Link>
          <Link href="/dashboard/inscriptions" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors flex justify-between items-center">
            Préinscriptions
            <span className="bg-red-100 text-red-600 text-xs py-0.5 px-2 rounded-full font-bold">3</span>
          </Link>
          <Link href="/dashboard/subscription" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            Mon Forfait
          </Link>
        </nav>

        <div className="p-4 border-t">
          <button className="w-full px-4 py-2 text-left text-gray-600 hover:text-red-600 transition-colors flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white h-16 border-b flex items-center justify-between px-8 shadow-sm">
          <h1 className="text-xl font-semibold text-gray-800">Tableau de Bord</h1>
          <div className="flex items-center gap-4">
            <div className="text-sm text-right hidden sm:block">
              <p className="font-medium text-gray-900">Admin École</p>
              <p className="text-gray-500 text-xs">Complexe Scolaire Les Champions</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold border border-blue-200">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
