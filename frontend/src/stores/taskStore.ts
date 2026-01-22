import { create } from 'zustand';
import { mockTasks } from '@/data/mockData';

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    priority: 'low' | 'medium' | 'high';
    assignee?: {
        id: string;
        name: string;
        avatar?: string;
    };
    projectId: string;
    createdAt: string;
    updatedAt: string;
}

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;

    fetchTasks: (projectId: string) => Promise<void>;
    createTask: (data: CreateTaskData) => Promise<void>;
    updateTask: (id: string, data: Partial<CreateTaskData>) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
    moveTask: (taskId: string, newStatus: TaskStatus) => Promise<void>;
    clearError: () => void;
}

interface CreateTaskData {
    title: string;
    description?: string;
    status: TaskStatus;
    priority: 'low' | 'medium' | 'high';
    projectId: string;
    assigneeId?: string;
}

export const useTaskStore = create<TaskState>((set) => ({
    tasks: [],
    isLoading: false,
    error: null,

    fetchTasks: async (projectId: string) => {
        set({ isLoading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 400));

        try {
            const projectTasks = mockTasks.filter(task => task.projectId === projectId);
            set({ tasks: [...projectTasks], isLoading: false });
        } catch (error: unknown) {
            set({
                error: error instanceof Error ? error.message : 'Failed to fetch tasks',
                isLoading: false,
            });
        }
    },

    createTask: async (data: CreateTaskData) => {
        set({ isLoading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 500));

        try {
            const newTask: Task = {
                id: String(Date.now()),
                title: data.title,
                description: data.description,
                status: data.status,
                priority: data.priority,
                projectId: data.projectId,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            set((state) => ({
                tasks: [...state.tasks, newTask],
                isLoading: false,
            }));
        } catch (error: unknown) {
            set({
                error: error instanceof Error ? error.message : 'Failed to create task',
                isLoading: false,
            });
            throw error;
        }
    },

    updateTask: async (id: string, data: Partial<CreateTaskData>) => {
        set({ isLoading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 400));

        try {
            set((state) => ({
                tasks: state.tasks.map((t) =>
                    t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t
                ),
                isLoading: false,
            }));
        } catch (error: unknown) {
            set({
                error: error instanceof Error ? error.message : 'Failed to update task',
                isLoading: false,
            });
            throw error;
        }
    },

    deleteTask: async (id: string) => {
        set({ isLoading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 300));

        try {
            set((state) => ({
                tasks: state.tasks.filter((t) => t.id !== id),
                isLoading: false,
            }));
        } catch (error: unknown) {
            set({
                error: error instanceof Error ? error.message : 'Failed to delete task',
                isLoading: false,
            });
            throw error;
        }
    },

    moveTask: async (taskId: string, newStatus: TaskStatus) => {
        set((state) => ({
            tasks: state.tasks.map((t) =>
                t.id === taskId ? { ...t, status: newStatus, updatedAt: new Date().toISOString() } : t
            ),
        }));

        await new Promise((resolve) => setTimeout(resolve, 200));

        try {
        } catch (error: unknown) {
            set((state) => ({
                tasks: state.tasks,
                error: error instanceof Error ? error.message : 'Failed to move task',
            }));
        }
    },

    clearError: () => set({ error: null }),
}));
