import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Icon } from '../../components/Icon';

interface LoginProps {
  onLogin: (email: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin(email);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="h-screen bg-background-light flex overflow-hidden">
      {/* Left Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-8 bg-white overflow-y-auto">
        <div className="w-full max-w-md space-y-6 py-4">
          <div className="flex flex-col items-center text-center">
            <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 text-primary">
               <Icon name="hourglass_top" size={32} />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">DREAMS TIMER</h2>
            <h3 className="text-lg font-medium text-gray-500 mt-1.5">Bem-vindo de volta</h3>
            <p className="text-sm text-gray-400 mt-1">Insira suas credenciais para acessar sua conta.</p>
          </div>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-4">
               <Input 
                  label="Email Corporativo" 
                  type="email" 
                  placeholder="seu@email.com" 
                  startIcon="mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                />
               
               <div className="space-y-1">
                  <div className="flex justify-between items-center">
                      <label className="block text-sm font-medium text-gray-700">Senha</label>
                      <a href="#" className="text-xs text-primary hover:text-primary-dark font-medium hover:underline transition-colors">Esqueceu a senha?</a>
                  </div>
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    startIcon="lock"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                  />
               </div>
            </div>

            <Button 
               type="submit" 
               fullWidth 
               size="lg" 
               disabled={loading}
               className="shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-all duration-300"
            >
               {loading ? 'Entrando...' : 'Acessar Plataforma'}
            </Button>
          </form>

          <div className="mt-5">
              <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-400">Novo por aqui?</span>
                  </div>
              </div>
              <div className="mt-4 text-center">
                  <Link to="/register" className="font-semibold text-primary hover:text-primary-dark transition-colors">
                      Cadastre sua empresa
                  </Link>
              </div>
          </div>

          <div className="mt-5 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Acesso Demo</p>
              <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200 hover:border-primary/30 transition-colors cursor-pointer" onClick={() => {setEmail('user@demo.com'); setPassword('123456');}}>
                      <div className="flex items-center gap-2">
                          <Icon name="person" size={18} className="text-gray-400" />
                          <span>Usuário Comum</span>
                      </div>
                      <span className="text-xs font-mono text-gray-400">user@demo.com</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200 hover:border-primary/30 transition-colors cursor-pointer" onClick={() => {setEmail('admin@master.com'); setPassword('123456');}}>
                      <div className="flex items-center gap-2">
                          <Icon name="admin_panel_settings" size={18} className="text-gray-400" />
                          <span>Super Admin</span>
                      </div>
                      <span className="text-xs font-mono text-gray-400">admin@master.com</span>
                  </div>
              </div>
          </div>
        </div>
      </div>

      {/* Right Side - Image Background */}
      <div className="hidden lg:block relative w-1/2 bg-gray-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2301&ixlib=rb-4.0.3')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/80 to-purple-900/80 mix-blend-multiply"></div>
        
        <div className="absolute inset-0 flex flex-col justify-between p-16 text-white z-10">
           <div>
               <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20 mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-medium tracking-wide">Plataforma Online</span>
               </div>
               <h1 className="text-5xl font-bold leading-tight mb-4">Gestão Empresarial Simplificada.</h1>
               <p className="text-lg text-blue-100 max-w-lg">Otimize processos, gerencie projetos e acompanhe o crescimento da sua empresa em tempo real com o Dreams Timer.</p>
           </div>
           
           <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
               <div>
                   <p className="text-3xl font-bold">12k+</p>
                   <p className="text-sm text-blue-200 mt-1">Empresas Ativas</p>
               </div>
               <div>
                   <p className="text-3xl font-bold">98%</p>
                   <p className="text-sm text-blue-200 mt-1">Satisfação</p>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
};