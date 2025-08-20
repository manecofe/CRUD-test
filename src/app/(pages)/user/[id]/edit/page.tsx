'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getUser, updateUser } from '@/services/api';
import type { User } from '@/types/user';
import UserForm from '@/components/user/UserForm';
import Link from 'next/link';
import Image from 'next/image';

export default function EditUserPage() {
  const router = useRouter();
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const userId = parseInt(id, 10);
      if (!isNaN(userId)) {
        getUser(userId)
          .then(data => {
            setUser(data);
            setIsLoading(false);
          })
          .catch(error => {
            console.error("Failed to fetch user:", error);
            setIsLoading(false);
          });
      }
    }
  }, [id]);

  const handleSubmit = async (userData: Partial<Omit<User, 'id'>>) => {
    if (id) {
      try {
        const userId = parseInt(id, 10);
        await updateUser(userId, userData);
        router.push(`/`);
      } catch (error) {
        console.error('Failed to update user:', error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Image src="/bouncing-circles.svg" alt="Cargando..." width={50} height={50} />
        <p className="mt-2 font-medium text-gray-500">Cargando datos del usuario...</p>
      </div>
    );
  }

  if (!user) {
    return <div className="text-center py-20 font-medium text-red-500">No se pudo encontrar al usuario.</div>;
  }

  return (
    <div className="container mx-auto p-4 sm:p-8">
      <div className="mb-6">
        <Link href={`/`} className="text-blue-600 hover:underline flex items-center gap-2">
          &larr; Volver a la lista de usuarios
        </Link>
      </div>
      <h1 className="text-3xl font-bold text-center mb-8">Editar Usuario</h1>
      <UserForm onSubmit={handleSubmit} initialData={user} userId={user.id} />
    </div>
  );
}