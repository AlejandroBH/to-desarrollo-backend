import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthForm } from '@/components/AuthForm';
import { useAuthStore } from '@/stores/authStore';
import { Sparkles, ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();

    React.useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
            </div>

            <div className="max-w-md w-full space-y-8 relative z-10">
                <div className="text-center animate-fade-in">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl">
                            <Sparkles className="text-white" size={32} />
                        </div>
                    </div>
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        Bienvenido de Nuevo
                    </h2>
                    <p className="text-gray-600">Inicia sesión para continuar en TaskFlow</p>
                </div>

                <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 animate-scale-in">
                    <AuthForm mode="login" />

                    <div className="mt-6 text-center">
                        <Link
                            to="/register"
                            className="group inline-flex items-center space-x-2 text-sm font-medium text-blue-600 hover:text-purple-600 transition-colors"
                        >
                            <span>¿No tienes cuenta? Regístrate</span>
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                <div className="text-center text-sm text-gray-600 bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-gray-200/50">
                    <p className="font-medium mb-1">🎯 Credenciales de Prueba</p>
                    <p className="text-xs">
                        <span className="font-mono bg-gray-100 px-2 py-1 rounded">admin@example.com</span>
                        {' / '}
                        <span className="font-mono bg-gray-100 px-2 py-1 rounded">admin123</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
