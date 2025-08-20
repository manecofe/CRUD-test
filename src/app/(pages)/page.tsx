'use client';

import { useState, useEffect } from 'react';
import { getUsers, deleteUser, searchUsers } from '@/services/api';
import type { User } from '@/types/user';
import { useDebounce } from '@/hooks/useDebounce';
import Image from 'next/image';

import Pagination from '@/components/Pagination';
import PageHeader from '@/components/user/PageHeader';
import ActionBar from '@/components/user/ActionBar';
import UserTable from '@/components/user/UserTable';
import ConfirmationModal from '@/components/common/ConfirmationModal';
import NotificationModal from '@/components/common/NotificationModal';

const ITEMS_PER_PAGE = 7;

export default function HomePage() {
  const [users, setUsers] = useState<User[]>([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [notificationTitle, setNotificationTitle] = useState('');
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationType, setNotificationType] = useState<'success' | 'error' | 'info'>('info');

  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      
      let response;
      if (debouncedSearchQuery) {
        response = await searchUsers(debouncedSearchQuery, currentPage, ITEMS_PER_PAGE);
      } else {
        response = await getUsers(currentPage, ITEMS_PER_PAGE);
      }

      setUsers(response.data);
      setTotalUsers(response.total);
      setIsLoading(false);
    };

    fetchUsers();
  }, [currentPage, debouncedSearchQuery]);

  useEffect(() => {
    if (debouncedSearchQuery) {
      setCurrentPage(1);
    }
  }, [debouncedSearchQuery]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleOpenConfirmationModal = (userId: number) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setUserToDelete(user);
      setIsConfirmationModalOpen(true);
    }
  };

  const handleCloseConfirmationModal = () => {
    setIsConfirmationModalOpen(false);
    setUserToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (userToDelete) {
      try {
        await deleteUser(userToDelete.id);
        setUsers(prevUsers => prevUsers.filter(u => u.id !== userToDelete.id));
        setTotalUsers(prevTotal => prevTotal - 1);
        handleCloseConfirmationModal();
        setNotificationTitle('Éxito');
        setNotificationMessage(`El usuario ${userToDelete.firstName} ${userToDelete.lastName} ha sido eliminado correctamente.`);
        setNotificationType('success');
        setIsNotificationModalOpen(true);
      } catch (error) {
        console.error("Error deleting user:", error);
        handleCloseConfirmationModal();
        setNotificationTitle('Error');
        setNotificationMessage('Hubo un error al intentar eliminar el usuario. Por favor, inténtalo de nuevo.');
        setNotificationType('error');
        setIsNotificationModalOpen(true);
      }
    }
  };

  const handleCloseNotificationModal = () => {
    setIsNotificationModalOpen(false);
    setNotificationTitle('');
    setNotificationMessage('');
    setNotificationType('info');
  };

  return (
    <>
      <div className="container mx-auto p-4 sm:p-8">
        <PageHeader 
          title="Gestión de Usuarios"
          subtitle="Interfaz para visualizar y gestionar usuarios desde DummyJSON."
        />
        
        <ActionBar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-10">
            <Image src="/bouncing-circles.svg" alt="Cargando..." width={50} height={50} />
            <p className="mt-2 font-medium text-gray-400">Cargando usuarios...</p>
          </div>
        ) : (
          <>
            <UserTable users={users} onDeleteUser={handleOpenConfirmationModal} />
            {users.length > 0 ? (
              <Pagination 
                currentPage={currentPage} 
                totalItems={totalUsers} 
                itemsPerPage={ITEMS_PER_PAGE} 
                onPageChange={handlePageChange} 
              />
            ) : (
              <div className="text-center py-10 font-medium text-gray-400">No se encontraron usuarios que coincidan con la búsqueda.</div>
            )}
          </>
        )}
      </div>

      <ConfirmationModal
        isOpen={isConfirmationModalOpen}
        onClose={handleCloseConfirmationModal}
        onConfirm={handleConfirmDelete}
        title="Confirmar Eliminación"
        message={`¿Estás seguro de que deseas eliminar a ${userToDelete?.firstName} ${userToDelete?.lastName}? Esta acción no se puede deshacer.`}
      />

      <NotificationModal
        isOpen={isNotificationModalOpen}
        onClose={handleCloseNotificationModal}
        title={notificationTitle}
        message={notificationMessage}
        type={notificationType}
      />
    </>
  );
}
