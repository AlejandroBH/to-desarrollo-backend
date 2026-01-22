import React from "react";
import { Calendar, Users, MoreVertical, ArrowRight } from "lucide-react";

interface Project {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  members: Array<{ id: string; name: string; avatar?: string }>;
}

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="group relative bg-white rounded-2xl shadow-md border border-gray-100 p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
              {project.name}
            </h3>
            <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full group-hover:w-20 transition-all duration-300" />
          </div>
          <button
            className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-all"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <MoreVertical size={20} />
          </button>
        </div>

        {project.description && (
          <p className="text-gray-600 mb-6 line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        )}

        <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Users size={16} className="text-blue-600" />
            </div>
            <span className="font-medium">{project.members.length} miembros</span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Calendar size={16} className="text-purple-600" />
            </div>
            <span>{new Date(project.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex -space-x-3">
            {project.members.slice(0, 4).map((member, index) => (
              <img
                key={member.id}
                src={member.avatar || "/default-avatar.png"}
                alt={member.name}
                className="w-10 h-10 rounded-full border-3 border-white ring-2 ring-gray-100 transition-transform hover:scale-110 hover:z-10"
                style={{ zIndex: project.members.length - index }}
                title={member.name}
              />
            ))}
            {project.members.length > 4 && (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-3 border-white ring-2 ring-gray-100 flex items-center justify-center text-xs font-bold text-white">
                +{project.members.length - 4}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2 text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-sm">Ver Detalles</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};
