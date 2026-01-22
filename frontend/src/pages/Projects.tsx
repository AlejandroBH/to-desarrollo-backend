import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { useProjectStore } from '@/stores/projectStore';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectForm } from '@/components/ProjectForm';

const Projects: React.FC = () => {
    const { projects, fetchProjects } = useProjectStore();
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Proyectos</h1>
                    <p className="text-gray-600">Gestiona tus proyectos y equipos</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                    <Plus size={20} />
                    <span>Nuevo Proyecto</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        onClick={() => {
                            console.log('Project clicked:', project.id);
                        }}
                    />
                ))}
            </div>

            {showForm && <ProjectForm onClose={() => setShowForm(false)} />}
        </div>
    );
};

export default Projects;
