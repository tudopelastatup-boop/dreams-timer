import React from 'react';
import { User } from '../../types';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';

interface MyAccountProps {
  user: User;
}

export const MyAccount: React.FC<MyAccountProps> = ({ user }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
          <Icon name="person" size={16} />
          <span>/</span>
          <span className="font-medium text-primary">Minha Conta</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Perfil do Usuário</h2>
        <p className="text-sm text-gray-500 mt-1">Gerencie suas informações pessoais e de acesso.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Avatar & Role */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden p-6 flex flex-col items-center text-center">
            <div className="relative h-24 w-24 mb-4">
               {user.avatar ? (
                 <img src={user.avatar} alt={user.name} className="h-full w-full rounded-full object-cover border-4 border-gray-50" />
               ) : (
                 <div className="h-full w-full rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold border-4 border-gray-50">
                    {user.name.charAt(0)}
                 </div>
               )}
               <button className="absolute bottom-0 right-0 rounded-full bg-white p-1.5 text-gray-600 shadow-md border border-gray-200 hover:text-primary transition-colors">
                  <Icon name="photo_camera" size={18} />
               </button>
            </div>
            <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{user.email}</p>
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-blue-700/10">
              {user.role}
            </span>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
              <h3 className="text-base font-semibold text-gray-900">Dados Pessoais</h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <Input label="Nome Completo" defaultValue={user.name} />
                </div>
                <div className="col-span-2">
                  {/* Clean styling for read-only/disabled inputs */}
                  <Input 
                    label="Email" 
                    defaultValue={user.email} 
                    readOnly 
                    className="bg-white text-gray-600 border-gray-300 focus:ring-0 cursor-default" 
                  />
                </div>
                <div>
                  <Input 
                    label="Empresa" 
                    defaultValue={user.companyName || 'N/A'} 
                    readOnly 
                    className="bg-white text-gray-600 border-gray-300 focus:ring-0 cursor-default" 
                  />
                </div>
                <div>
                  <Input label="Cargo" defaultValue="Administrador" />
                </div>
              </div>
              <div className="pt-2 flex justify-end">
                 <Button>Salvar Alterações</Button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
             <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
               <h3 className="text-base font-semibold text-gray-900">Segurança</h3>
             </div>
             <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                   <div className="flex gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                         <Icon name="lock" size={20} className="text-gray-600" />
                      </div>
                      <div>
                         <p className="text-sm font-medium text-gray-900">Senha</p>
                         <p className="text-xs text-gray-500">Última alteração há 3 meses</p>
                      </div>
                   </div>
                   <Button variant="secondary" size="sm">Alterar Senha</Button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};