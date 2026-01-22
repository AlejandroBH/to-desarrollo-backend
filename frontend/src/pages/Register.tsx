import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthForm } from '@/components/AuthForm';
import { useAuthStore } from '@/stores/authStore';
import { Sparkles, ArrowLeft } from 'lucide-react';

const Register: React.FC = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();

    React.useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
            </div>

            <div className="max-w-md w-full space-y-8 relative z-10">
                <div className="text-center animate-fade-in">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-2xl">
                            <Sparkles className="text-white" size={32} />
                        </div>
                    </div>
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                        Únete a TaskFlow
                    </h2>
                    <p className="text-gray-600">Crea tu cuenta para comenzar</p>
                </div>

                <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 animate-scale-in">
                    <AuthForm mode="register" />

                    <div className="mt-6 text-center">
                        <Link
                            to="/login"
                            className="group inline-flex items-center space-x-2 text-sm font-medium text-purple-600 hover:text-pink-600 transition-colors"
                        >
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            <span>¿Ya tienes cuenta? Inicia sesión</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
