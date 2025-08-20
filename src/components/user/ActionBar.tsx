'use client';

import Link from 'next/link';

interface ActionBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function ActionBar({ searchQuery, onSearchChange }: ActionBarProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
      <input
        type="text"
        placeholder="Buscar por nombre, apellido, email..."
        className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Link 
        href="/user/new"
        className="w-full sm:w-auto bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-center font-medium"
      >
        Crear Usuario
      </Link>
    </div>
  );
}