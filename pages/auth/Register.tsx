import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Icon } from '../../components/Icon';

export const Register: React.FC = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    companyName: '',
    cnpj: '',
    sector: '',
    employees: '',
    adminName: '',
    adminEmail: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background-light flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="h-2 bg-gray-100 w-full">
            <div 
                className="h-full bg-primary transition-all duration-300"
                style={{ width: step === 1 ? '50%' : '100%' }}
            ></div>
        </div>
        
        <div className="p-8">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                    {step === 1 ? 'Dados da Empresa' : 'Dados do Administrador'}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    {step === 1 
                        ? 'Comece criando o perfil da sua organização.' 
                        : 'Agora, configure o usuário principal da conta.'}
                </p>
            </div>

            <form onSubmit={handleNext} className="space-y-4">
                {step === 1 ? (
                    <>
                        <Input 
                            key="companyName"
                            name="companyName"
                            label="Nome da Empresa" 
                            placeholder="Ex: Acme Corp" 
                            startIcon="apartment" 
                            required 
                            value={formData.companyName}
                            onChange={handleChange}
                        />
                        <Input 
                            key="cnpj"
                            name="cnpj"
                            label="CNPJ" 
                            placeholder="00.000.000/0000-00" 
                            startIcon="badge" 
                            required 
                            value={formData.cnpj}
                            onChange={handleChange}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input 
                                key="sector"
                                name="sector"
                                label="Setor" 
                                placeholder="Ex: Tecnologia" 
                                required 
                                value={formData.sector}
                                onChange={handleChange}
                            />
                            <Input 
                                key="employees"
                                name="employees"
                                label="Funcionários" 
                                placeholder="Ex: 10-50" 
                                required 
                                value={formData.employees}
                                onChange={handleChange}
                            />
                        </div>
                    </>
                ) : (
                    <>
                        <Input 
                            key="adminName"
                            name="adminName"
                            label="Nome Completo" 
                            placeholder="Seu nome" 
                            startIcon="person" 
                            required 
                            value={formData.adminName}
                            onChange={handleChange}
                        />
                        <Input 
                            key="adminEmail"
                            name="adminEmail"
                            label="Email Corporativo" 
                            type="email" 
                            placeholder="voce@empresa.com" 
                            startIcon="mail" 
                            required 
                            value={formData.adminEmail}
                            onChange={handleChange}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input 
                                key="password"
                                name="password"
                                label="Senha" 
                                type="password" 
                                placeholder="••••••••" 
                                startIcon="lock" 
                                required 
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <Input 
                                key="confirmPassword"
                                name="confirmPassword"
                                label="Confirmar Senha" 
                                type="password" 
                                placeholder="••••••••" 
                                startIcon="lock" 
                                required 
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                        </div>
                    </>
                )}

                <div className="pt-4 flex gap-3">
                    {step === 2 && (
                        <Button type="button" variant="secondary" onClick={() => setStep(1)} fullWidth>
                            Voltar
                        </Button>
                    )}
                    <Button type="submit" fullWidth>
                        {step === 1 ? 'Continuar' : 'Finalizar Cadastro'}
                    </Button>
                </div>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
                Já possui uma conta?{' '}
                <Link to="/login" className="font-semibold text-primary hover:text-primary-dark">
                    Fazer Login
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};