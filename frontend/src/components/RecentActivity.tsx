import React from 'react';
import { Clock } from 'lucide-react';
import { mockActivities } from '@/data/mockData';

interface Activity {
    id: string;
    user: string;
    action: string;
    project: string;
    task?: string;
    timestamp: string;
}

export const RecentActivity: React.FC = () => {
    const activities: Activity[] = mockActivities;

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Actividad Reciente
            </h2>

            <div className="space-y-4">
                {activities.map((activity) => (
                    <div
                        key={activity.id}
                        className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-0"
                    >
                        <div className="flex-shrink-0 mt-1">
                            <Clock size={16} className="text-gray-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm text-gray-900">
                                <span className="font-medium">{activity.user}</span>{' '}
                                {activity.action}{' '}
                                <span className="font-medium">{activity.project}</span>
                                {activity.task && (
                                    <>
                                        {': '}
                                        <span className="text-gray-600">{activity.task}</span>
                                    </>
                                )}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
