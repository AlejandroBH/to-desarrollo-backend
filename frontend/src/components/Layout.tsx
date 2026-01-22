import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { LogOut, LayoutDashboard, FolderKanban, Sparkles } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    const { user, isAuthenticated, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path: string) => location.pathname === path;

    if (!isAuthenticated) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <nav className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center space-x-8">
                            <Link
                                to="/"
                                className="flex items-center space-x-2 group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
                                    <Sparkles className="text-white" size={20} />
                                </div>
                                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    TaskFlow
                                </span>
                            </Link>

                            <div className="hidden md:flex space-x-2">
                                <Link
                                    to="/dashboard"
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${isActive('/dashboard')
                                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                                        : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    <LayoutDashboard size={18} />
                                    <span className="font-medium">Panel</span>
                                </Link>
                                <Link
                                    to="/projects"
                                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${isActive('/projects')
                                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md'
                                        : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                >
                                    <FolderKanban size={18} />
                                    <span className="font-medium">Proyectos</span>
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="hidden sm:flex items-center space-x-3">
                                {user?.avatar && (
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="w-8 h-8 rounded-full ring-2 ring-blue-500/20"
                                    />
                                )}
                                <div className="text-right">
                                    <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                                    <p className="text-xs text-gray-500">{user?.email}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all"
                            >
                                <LogOut size={18} />
                                <span className="hidden sm:inline font-medium">Salir</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
                {children}
            </main>

            <footer className="mt-auto py-6 text-center text-sm text-gray-500">
                <p>© 2026 TaskFlow. Hecho con ❤️ para gestión de proyectos.</p>
            </footer>
        </div>
    );
};
