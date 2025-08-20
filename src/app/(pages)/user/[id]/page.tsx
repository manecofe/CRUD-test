import { getUser } from '@/services/api';
import type { User } from '@/types/user';
import Link from 'next/link';
import Image from 'next/image';

interface UserDetailPageProps {
  params: Promise<{ id: string }>;
}

function DetailItem({ label, value }: { label: string; value: string | number | undefined }) {
  return (
    <div className="py-2">
      <dt className="text-sm font-medium text-gray-400">{label}</dt>
      <dd className="mt-1 text-md text-white">{value || 'No disponible'}</dd>
    </div>
  );
}

const translateGender = (gender: string) => {
  switch (gender.toLowerCase()) {
    case 'male': return 'Masculino';
    case 'female': return 'Femenino';
    default: return gender;
  }
};

const countryTranslations: { [key: string]: string } = {
  "United States": "Estados Unidos",
  "Canada": "Canadá",
  "Mexico": "México",
  "United Kingdom": "Reino Unido",
  "Germany": "Alemania",
  "France": "Francia",
  "Spain": "España",
  "Italy": "Italia",
  "Australia": "Australia",
  "Brazil": "Brasil",
  "Argentina": "Argentina",
  "India": "India",
  "China": "China",
  "Japan": "Japón",
};

const translateCountry = (country: string) => {
  return countryTranslations[country] || country;
};

const eyeColorTranslations: { [key: string]: string } = {
  "Brown": "Marrón",
  "Blue": "Azul",
  "Green": "Verde",
  "Hazel": "Avellana",
  "Gray": "Gris",
  "Amber": "Ámbar",
  "Red": "Rojo",
};

const translateEyeColor = (color: string) => {
  return eyeColorTranslations[color] || color;
};


export default async function UserDetailPage({ params }: UserDetailPageProps) {
  const { id } = await params;
  const userId = parseInt(id, 10);
  const user: User = await getUser(userId);

  if (!user?.id) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-600">Usuario no encontrado</h1>
        <p className="text-gray-500 mt-2">No se pudo cargar la información del usuario.</p>
        <Link href="/" className="mt-6 inline-block px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
          &larr; Volver a la lista
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-8">
      <div className="mb-6">
        <Link href="/" className="text-blue-600 hover:underline flex items-center gap-2">
          &larr; Volver a la lista de usuarios
        </Link>
      </div>

      <div className="bg-slate-800 shadow-lg rounded-lg overflow-hidden">
        <div className="p-6 sm:p-8 bg-slate-700">
          <div className="flex flex-col sm:flex-row items-center">
            <Image 
              src={user.image} 
              alt={`${user.firstName} ${user.lastName}`}
              width={128} 
              height={128} 
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md"
            />
            <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left">
              <h1 className="text-3xl font-bold text-white">{`${user.firstName} ${user.lastName}`}</h1>
              <p className="text-lg text-gray-300">{user.company.title}</p>
              <p className="text-sm text-gray-400 mt-1">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 px-6 sm:px-8 py-6">
          <h3 className="text-xl font-semibold text-white mb-4">Información Personal</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
            <DetailItem label="Usuario" value={user.username} />
            <DetailItem label="Edad" value={user.age} />
            <DetailItem label="Género" value={translateGender(user.gender)} />
            <DetailItem label="Fecha de Nacimiento" value={user.birthDate} />
            <DetailItem label="Teléfono" value={user.phone} />
            <DetailItem label="Grupo Sanguíneo" value={user.bloodGroup} />
            <DetailItem label="Altura" value={`${user.height} cm`} />
            <DetailItem label="Peso" value={`${user.weight} kg`} />
            <DetailItem label="Color de Ojos" value={translateEyeColor(user.eyeColor)} />
          </dl>
        </div>

        <div className="border-t border-slate-700 px-6 sm:px-8 py-6 bg-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">Dirección</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            <DetailItem label="Dirección Completa" value={`${user.address.address}, ${user.address.city}, ${user.address.state}, ${user.address.postalCode}`} />
            <DetailItem label="País" value={translateCountry(user.address.country)} />
          </dl>
        </div>
        
        <div className="border-t border-slate-700 px-6 sm:px-8 py-6">
          <h3 className="text-xl font-semibold text-white mb-4">Información Laboral</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            <DetailItem label="Empresa" value={user.company.name} />
            <DetailItem label="Departamento" value={user.company.department} />
          </dl>
        </div>
      </div>
    </div>
  );
}