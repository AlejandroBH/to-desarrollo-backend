import React, { useState } from "react";
import { X, FolderPlus, Mail, UserPlus, Sparkles } from "lucide-react";
import { useProjectStore } from "@/stores/projectStore";

interface ProjectFormProps {
  onClose: () => void;
  initialData?: {
    name: string;
    description: string;
  };
  projectId?: string;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({
  onClose,
  initialData,
  projectId,
}) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    memberEmails: [] as string[],
  });

  const [currentEmail, setCurrentEmail] = useState("");
  const { createProject, updateProject, isLoading, error } = useProjectStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (projectId) {
        await updateProject(projectId, formData);
      } else {
        await createProject(formData);
      }
      onClose();
    } catch (error) {
    }
  };

  const addMember = () => {
    if (currentEmail && !formData.memberEmails.includes(currentEmail)) {
      setFormData((prev) => ({
        ...prev,
        memberEmails: [...prev.memberEmails, currentEmail],
      }));
      setCurrentEmail("");
    }
  };

  const removeMember = (email: string) => {
    setFormData((prev) => ({
      ...prev,
      memberEmails: prev.memberEmails.filter((e) => e !== email),
    }));
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-2xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                {projectId ? (
                  <FolderPlus className="text-white" size={24} />
                ) : (
                  <Sparkles className="text-white" size={24} />
                )}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {projectId ? "Editar Proyecto" : "Crear Nuevo Proyecto"}
                </h2>
                <p className="text-blue-100 text-sm">
                  {projectId ? "Actualizar detalles del proyecto" : "Comienza algo increíble"}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-lg transition-all"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre del Proyecto *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                placeholder="ej., Rediseño de Sitio Web"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                rows={3}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none"
                placeholder="Describe los objetivos y metas de tu proyecto..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <div className="flex items-center space-x-2">
                  <UserPlus size={16} />
                  <span>Miembros del Equipo</span>
                </div>
              </label>

              <div className="flex space-x-2 mb-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    value={currentEmail}
                    onChange={(e) => setCurrentEmail(e.target.value)}
                    onKeyPress={(e) =>
                      e.key === "Enter" && (e.preventDefault(), addMember())
                    }
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                    placeholder="miembro@ejemplo.com"
                  />
                </div>
                <button
                  type="button"
                  onClick={addMember}
                  className="px-5 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 font-medium shadow-md hover:shadow-lg transition-all"
                >
                  Agregar
                </button>
              </div>

              {formData.memberEmails.length > 0 && (
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {formData.memberEmails.map((email) => (
                    <div
                      key={email}
                      className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2.5 rounded-lg border border-blue-100"
                    >
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {email[0].toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{email}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeMember(email)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-lg transition-all"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                <p className="text-red-700 text-sm font-medium">{error}</p>
              </div>
            )}

            <div className="flex space-x-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 font-medium transition-all"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-lg hover:shadow-xl transition-all"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center space-x-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Guardando...</span>
                  </span>
                ) : (
                  projectId ? "Actualizar Proyecto" : "Crear Proyecto"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
