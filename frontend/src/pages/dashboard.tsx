import React from 'react';
import { DashboardStats } from '@/components/DashboardStats';
import { RecentActivity } from '@/components/RecentActivity';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Panel de Control</h1>
        <p className="text-gray-600">
          ¡Bienvenido de nuevo! Aquí está lo que está pasando con tus proyectos.
        </p>
      </div>

      <DashboardStats />
      <RecentActivity />
    </div>
  );
};

export default Dashboard;
