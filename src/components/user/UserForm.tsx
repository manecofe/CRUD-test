'use client';

import { useState, useEffect } from 'react';
import type { User } from '@/types/user';
import { useRouter } from 'next/navigation';

interface UserFormProps {
  onSubmit: (userData: Partial<Omit<User, 'id'>>) => Promise<void>;
  initialData?: Partial<User> | null;
  userId?: number; 
}

const emptyUser: User = {
  id: 0,
  firstName: '',
  lastName: '',
  maidenName: '',
  age: 0,
  gender: 'male',
  email: '',
  phone: '',
  username: '',
  birthDate: '',
  image: '',
  bloodGroup: '',
  height: 0,
  weight: 0,
  eyeColor: '',
  hair: { color: '', type: '' },
  address: { 
    address: '', 
    city: '', 
    state: '', 
    stateCode: '', 
    postalCode: '', 
    coordinates: { lat: 0, lng: 0 }, 
    country: '' 
  },
  company: { 
    department: '', 
    name: '', 
    title: '',
    address: { 
      address: '', 
      city: '', 
      state: '', 
      stateCode: '', 
      postalCode: '', 
      coordinates: { lat: 0, lng: 0 }, 
      country: '' 
    }
  },
  university: '',
  ip: '',
  macAddress: '',
  bank: { cardExpire: '', cardNumber: '', cardType: '', currency: '', iban: '' },
  ein: '',
  ssn: '',
  userAgent: '',
  role: '',
};

const labelClasses = "block mb-1 text-sm font-medium text-gray-300";
const inputClasses = "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-700 border-slate-600 text-white";

export default function UserForm({ onSubmit, initialData = null, userId }: UserFormProps) {
  const [formData, setFormData] = useState<User>(emptyUser); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...emptyUser,
        ...initialData,
        hair: { ...emptyUser.hair, ...(initialData.hair || {}) }, 
        address: { ...emptyUser.address, ...(initialData.address || {}) }, 
        company: { 
          ...emptyUser.company, 
          ...(initialData.company || {}),
          address: { ...emptyUser.company.address, ...(initialData.company?.address || {}) } 
        },
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const [field, subfield] = name.split('.');

    if (subfield) {
      setFormData(prev => {
        const prevField = prev[field as keyof User];
        const updatedField = typeof prevField === 'object' && prevField !== null
          ? { ...prevField, [subfield]: value }
          : { [subfield]: value }; 

        return {
          ...prev,
          [field]: updatedField,
        };
      });
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const { ...rest } = formData; 
    const dataToSend: Partial<Omit<User, 'id'>> = rest; 
    await onSubmit(dataToSend);
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-slate-800 p-8 shadow-md rounded-lg max-w-4xl mx-auto">
      
      <fieldset className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <legend className="text-xl font-semibold mb-4 w-full col-span-full text-white">Información Personal</legend>
        
        {userId && (
          <div>
            <label htmlFor="id" className={labelClasses}>ID de Usuario</label>
            <input type="text" name="id" value={userId} readOnly className={`${inputClasses} bg-slate-700 cursor-not-allowed`} />
          </div>
        )}

        <div>
          <label htmlFor="firstName" className={labelClasses}>Nombre</label>
          <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required className={inputClasses} />
        </div>
        <div>
          <label htmlFor="lastName" className={labelClasses}>Apellido</label>
          <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required className={inputClasses} />
        </div>
        {formData.gender === 'female' && (
          <div>
            <label htmlFor="maidenName" className={labelClasses}>Apellido de soltera</label>
            <input type="text" name="maidenName" value={formData.maidenName} onChange={handleChange} className={inputClasses} />
          </div>
        )}
        <div>
          <label htmlFor="age" className={labelClasses}>Edad</label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="gender" className={labelClasses}>Género</label>
          <select name="gender" value={formData.gender} onChange={handleChange} className={inputClasses}>
            <option value="male">Masculino</option>
            <option value="female">Femenino</option>
          </select>
        </div>
        <div>
          <label htmlFor="birthDate" className={labelClasses}>Fecha de Nacimiento</label>
          <input type="date" name="birthDate" value={formData.birthDate} onChange={handleChange} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="username" className={labelClasses}>Nombre de usuario</label>
          <input type="text" name="username" value={formData.username} onChange={handleChange} required className={inputClasses} />
        </div>
        <div>
          <label htmlFor="image" className={labelClasses}>URL de la Imagen</label>
          <input type="text" name="image" value={formData.image} onChange={handleChange} className={inputClasses} />
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <legend className="text-xl font-semibold mb-4 w-full col-span-full text-white">Información de Contacto</legend>
        <div>
          <label htmlFor="email" className={labelClasses}>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClasses} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClasses}>Teléfono</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClasses} />
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <legend className="text-xl font-semibold mb-4 w-full col-span-full text-white">Dirección</legend>
        <div className="col-span-2">
          <label htmlFor="address.address" className={labelClasses}>Calle y número</label>
          <input type="text" name="address.address" value={formData.address?.address} onChange={handleChange} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="address.city" className={labelClasses}>Ciudad</label>
          <input type="text" name="address.city" value={formData.address?.city} onChange={handleChange} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="address.state" className={labelClasses}>Estado/Provincia</label>
          <input type="text" name="address.state" value={formData.address?.state} onChange={handleChange} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="address.postalCode" className={labelClasses}>Código Postal</label>
          <input type="text" name="address.postalCode" value={formData.address?.postalCode} onChange={handleChange} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="address.country" className={labelClasses}>País</label>
          <input type="text" name="address.country" value={formData.address?.country} onChange={handleChange} className={inputClasses} />
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <legend className="text-xl font-semibold mb-4 w-full col-span-full text-white">Información Laboral</legend>
        <div>
          <label htmlFor="company.name" className={labelClasses}>Empresa</label>
          <input type="text" name="company.name" value={formData.company?.name} onChange={handleChange} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="company.department" className={labelClasses}>Departamento</label>
          <input type="text" name="company.department" value={formData.company?.department} onChange={handleChange} className={inputClasses} />
        </div>
        <div className="col-span-2">
          <label htmlFor="company.title" className={labelClasses}>Cargo</label>
          <input type="text" name="company.title" value={formData.company?.title} onChange={handleChange} className={inputClasses} />
        </div>
        <div className="col-span-2">
          <label htmlFor="university" className={labelClasses}>Universidad</label>
          <input type="text" name="university" value={formData.university} onChange={handleChange} className={inputClasses} />
        </div>
      </fieldset>

      <div className="flex justify-end gap-4 pt-4 border-t border-slate-700 mt-8">
        <button type="button" onClick={() => router.push('/')} className="px-6 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors">Cancelar</button>
        <button type="submit" disabled={isSubmitting} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors">Guardar</button>
      </div>
    </form>
  );
}