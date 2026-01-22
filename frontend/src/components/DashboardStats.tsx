import React, { useEffect } from 'react';
import { FolderKanban, CheckCircle, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import { useProjectStore } from '@/stores/projectStore';
import { mockTasks } from '@/data/mockData';

export const DashboardStats: React.FC = () => {
    const { projects, fetchProjects } = useProjectStore();

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    const totalProjects = projects.length;
    const completedTasks = mockTasks.filter(task => task.status === 'done').length;
    const inProgressTasks = mockTasks.filter(task => task.status === 'in_progress').length;
    const pendingTasks = mockTasks.filter(task => task.status === 'todo').length;

    const stats = [
        {
            name: 'Total de Proyectos',
            value: totalProjects,
            icon: FolderKanban,
            gradient: 'from-blue-500 to-cyan-500',
            bgGradient: 'from-blue-50 to-cyan-50',
            change: '+12%',
        },
        {
            name: 'Tareas Completadas',
            value: completedTasks,
            icon: CheckCircle,
            gradient: 'from-green-500 to-emerald-500',
            bgGradient: 'from-green-50 to-emerald-50',
            change: '+23%',
        },
        {
            name: 'En Progreso',
            value: inProgressTasks,
            icon: Clock,
            gradient: 'from-amber-500 to-orange-500',
            bgGradient: 'from-amber-50 to-orange-50',
            change: '+8%',
        },
        {
            name: 'Pendientes',
            value: pendingTasks,
            icon: AlertCircle,
            gradient: 'from-red-500 to-pink-500',
            bgGradient: 'from-red-50 to-pink-50',
            change: '-5%',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                    <div
                        key={stat.name}
                        className="group relative bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 overflow-hidden animate-scale-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-50 group-hover:opacity-70 transition-opacity`} />

                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.name}</p>
                                    <p className="text-4xl font-bold text-gray-900 group-hover:scale-110 transition-transform inline-block">
                                        {stat.value}
                                    </p>
                                </div>
                                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                                    <Icon className="text-white" size={24} />
                                </div>
                            </div>

                            <div className="flex items-center space-x-1 text-sm">
                                <TrendingUp size={14} className={stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'} />
                                <span className={`font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                                    {stat.change}
                                </span>
                                <span className="text-gray-500">vs mes pasado</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
