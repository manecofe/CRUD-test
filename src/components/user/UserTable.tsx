'use client';

import type { User } from '@/types/user';
import UserActions from './UserActions';
import Image from 'next/image';

interface UserTableProps {
  users: User[];
  onDeleteUser: (userId: number) => void;
}

const translateTitle = (gender: string) => {
  switch (gender.toLowerCase()) {
    case 'male': return 'Sr.';
    case 'female': return 'Sra.';
    default: return '';
  }
};

export default function UserTable({ users, onDeleteUser }: UserTableProps) {
  return (
    <div className="overflow-x-auto relative shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left text-gray-400">
        <thead className="text-xs text-gray-300 uppercase bg-slate-800">
          <tr>
            <th scope="col" className="py-3 px-6">Foto</th>
            <th scope="col" className="py-3 px-6">Nombre Completo</th>
            <th scope="col" className="py-3 px-6 hidden md:table-cell">Email</th>
            <th scope="col" className="py-3 px-6 hidden lg:table-cell">Teléfono</th>
            <th scope="col" className="py-3 px-6">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="bg-slate-900 border-b border-slate-700 hover:bg-slate-800">
              <td className="py-4 px-6">
                <Image 
                  src={user.image} 
                  alt={`${user.firstName} ${user.lastName}`} 
                  width={40} 
                  height={40} 
                  className="w-10 h-10 rounded-full object-cover"
                />
              </td>
              <td className="py-4 px-6 font-medium text-white">
                {`${translateTitle(user.gender)} ${user.firstName} ${user.lastName}`.trim()}
              </td>
              <td className="py-4 px-6 hidden md:table-cell">{user.email}</td>
              <td className="py-4 px-6 hidden lg:table-cell">{user.phone}</td>
              <td className="py-4 px-6">
                <UserActions userId={user.id} onDelete={onDeleteUser} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}