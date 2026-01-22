import React from 'react';
import type { Task } from '@/stores/taskStore';

interface TaskColumnProps {
    id: string;
    title: string;
    color: string;
    tasks: Task[];
    onDrop: (taskId: string, newStatus: string) => void;
}

export const TaskColumn: React.FC<TaskColumnProps> = ({
    id,
    title,
    color,
    tasks,
    onDrop,
}) => {
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData('taskId');
        if (taskId) {
            onDrop(taskId, id);
        }
    };

    const handleDragStart = (e: React.DragEvent, taskId: string) => {
        e.dataTransfer.setData('taskId', taskId);
    };

    return (
        <div
            className="flex-shrink-0 w-80"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            <div className={`${color} rounded-lg p-4 mb-4`}>
                <h3 className="font-semibold text-gray-900">
                    {title} ({tasks.length})
                </h3>
            </div>

            <div className="space-y-3">
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-move hover:shadow-md transition-shadow"
                    >
                        <h4 className="font-medium text-gray-900 mb-2">{task.title}</h4>
                        {task.description && (
                            <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                        )}
                        <div className="flex items-center justify-between">
                            <span
                                className={`text-xs px-2 py-1 rounded ${task.priority === 'high'
                                    ? 'bg-red-100 text-red-700'
                                    : task.priority === 'medium'
                                        ? 'bg-yellow-100 text-yellow-700'
                                        : 'bg-green-100 text-green-700'
                                    }`}
                            >
                                {task.priority}
                            </span>
                            {task.assignee && (
                                <img
                                    src={task.assignee.avatar || '/default-avatar.png'}
                                    alt={task.assignee.name}
                                    className="w-6 h-6 rounded-full"
                                />
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
