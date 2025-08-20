'use client';

import Link from 'next/link';

interface UserActionsProps {
  userId: number;
  onDelete: (userId: number) => void;
}

export default function UserActions({ userId, onDelete }: UserActionsProps) {
  return (
    <div className="whitespace-nowrap">
      <Link href={`/user/${userId}`} className="font-medium text-blue-600 hover:underline mr-4">
        Ver
      </Link>
      <Link href={`/user/${userId}/edit`} className="font-medium text-green-600 hover:underline mr-4">
        Editar
      </Link>
      <button onClick={() => onDelete(userId)} className="font-medium text-red-600 hover:underline">Eliminar</button>
    </div>
  );
}
