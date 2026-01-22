import { create } from 'zustand';
import { mockProjects } from '@/data/mockData';

export interface Project {
    id: string;
    name: string;
    description?: string;
    createdAt: string;
    members: Array<{ id: string; name: string; avatar?: string }>;
}

interface ProjectState {
    projects: Project[];
    currentProject: Project | null;
    isLoading: boolean;
    error: string | null;

    fetchProjects: () => Promise<void>;
    createProject: (data: CreateProjectData) => Promise<void>;
    updateProject: (id: string, data: Partial<CreateProjectData>) => Promise<void>;
    deleteProject: (id: string) => Promise<void>;
    setCurrentProject: (project: Project | null) => void;
    clearError: () => void;
}

interface CreateProjectData {
    name: string;
    description: string;
    memberEmails: string[];
}

export const useProjectStore = create<ProjectState>((set) => ({
    projects: [],
    currentProject: null,
    isLoading: false,
    error: null,

    fetchProjects: async () => {
        set({ isLoading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 500));

        try {
            set({ projects: [...mockProjects], isLoading: false });
        } catch (error: unknown) {
            set({
                error: error instanceof Error ? error.message : 'Failed to fetch projects',
                isLoading: false,
            });
        }
    },

    createProject: async (data: CreateProjectData) => {
        set({ isLoading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 600));

        try {
            const newProject: Project = {
                id: String(Date.now()),
                name: data.name,
                description: data.description,
                createdAt: new Date().toISOString(),
                members: [],
            };

            set((state) => ({
                projects: [...state.projects, newProject],
                isLoading: false,
            }));
        } catch (error: unknown) {
            set({
                error: error instanceof Error ? error.message : 'Failed to create project',
                isLoading: false,
            });
            throw error;
        }
    },

    updateProject: async (id: string, data: Partial<CreateProjectData>) => {
        set({ isLoading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 500));

        try {
            set((state) => ({
                projects: state.projects.map((p) =>
                    p.id === id ? { ...p, ...data } : p
                ),
                isLoading: false,
            }));
        } catch (error: unknown) {
            set({
                error: error instanceof Error ? error.message : 'Failed to update project',
                isLoading: false,
            });
            throw error;
        }
    },

    deleteProject: async (id: string) => {
        set({ isLoading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 400));

        try {
            set((state) => ({
                projects: state.projects.filter((p) => p.id !== id),
                isLoading: false,
            }));
        } catch (error: unknown) {
            set({
                error: error instanceof Error ? error.message : 'Failed to delete project',
                isLoading: false,
            });
            throw error;
        }
    },

    setCurrentProject: (project: Project | null) => {
        set({ currentProject: project });
    },

    clearError: () => set({ error: null }),
}));
