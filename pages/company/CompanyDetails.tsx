import React from 'react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Icon } from '../../components/Icon';

export const CompanyDetails: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
          <Icon name="business" size={16} />
          <span>/</span>
          <span>Minha Empresa</span>
          <span>/</span>
          <span className="font-medium text-primary">Dados Gerais</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Dados da Empresa</h2>
        <p className="text-sm text-gray-500 mt-1">Gerencie as informações principais da sua organização.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Basic Info */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
              <h3 className="text-base font-semibold text-gray-900">Informações Básicas</h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1 md:col-span-2">
                  <Input label="Nome da Empresa / Razão Social" value="Acme Corporation Ltd." readOnly />
                </div>
                <div>
                  <Input label="CNPJ / Tax ID" value="12.345.678/0001-90" readOnly />
                </div>
                <div>
                  <Input label="Data de Fundação" type="date" value="2018-05-15" readOnly />
                </div>
                <div className="col-span-1 md:col-span-2">
                   <label className="block text-sm font-medium text-gray-700 mb-1.5">Setor de Atuação</label>
                   <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
                      <option>Tecnologia da Informação</option>
                      <option>Varejo</option>
                      <option>Indústria</option>
                      <option>Serviços Financeiros</option>
                   </select>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
              <h3 className="text-base font-semibold text-gray-900">Contato e Endereço</h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <Input label="Email Corporativo" type="email" value="contato@acmecorp.com" readOnly />
                </div>
                <div>
                   <Input label="Telefone" type="tel" value="+55 (11) 98765-4321" readOnly />
                </div>
                <div className="col-span-1 md:col-span-2">
                   <Input label="Endereço Completo" value="Av. Paulista, 1000, Sala 402 - Bela Vista" readOnly />
                </div>
                <div>
                   <Input label="Cidade" value="São Paulo" readOnly />
                </div>
                <div>
                   <Input label="Estado" value="SP" readOnly />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="secondary">Cancelar</Button>
            <Button>Salvar Alterações</Button>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-6">
           {/* Visual Identity card removed as requested */}
           
           <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
              <div className="flex gap-3">
                 <Icon name="info" className="text-primary mt-0.5" size={20} />
                 <div>
                    <h4 className="text-sm font-semibold text-primary">Precisa de ajuda?</h4>
                    <p className="text-xs text-gray-600 mt-1">Entre em contato com o suporte para alterações sensíveis como CNPJ.</p>
                    <a href="#" className="text-xs font-semibold text-primary mt-2 inline-block hover:underline">Falar com Suporte →</a>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};