'use client';

import { useRouter } from 'next/navigation';
import { createUser } from '@/services/api';
import type { User } from '@/types/user';
import UserForm from '@/components/user/UserForm';
import Link from 'next/link';

export default function NewUserPage() {
  const router = useRouter();

  const handleSubmit = async (userData: Partial<Omit<User, 'id'>>) => {
    try {
      await createUser(userData);
      router.push('/');
    } catch (error) {
      console.error('Failed to create user:', error);
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-8">
      <div className="mb-6">
        <Link href="/" className="text-blue-600 hover:underline flex items-center gap-2">
          &larr; Volver a la lista de usuarios
        </Link>
      </div>
      <h1 className="text-3xl font-bold text-center mb-8">Crear Nuevo Usuario</h1>
      <UserForm onSubmit={handleSubmit} />
    </div>
  );
}
