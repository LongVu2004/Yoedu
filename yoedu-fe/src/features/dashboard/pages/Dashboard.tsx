import StatCard from '@/features/dashboard/components/stat-card';
import { useEffect, useState } from 'react';
import type { Dashboard } from '@/features/dashboard/types/dashboard-type';
import RecentActivity from '@/features/dashboard/components/recent-activity';
import TodayClasses from '@/features/dashboard/components/today-classes';
import { dashboardRoleAdminApi } from '../api/dashboard-api';

const mapColor = ['green', 'blue', 'purple', 'red'];

const DashboardPage = () => {
  const { getDashboard } = dashboardRoleAdminApi;
  const [data, setData] = useState<Dashboard | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getDashboard();
      setData(res.data);
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col gap-8">
      {/* Header Section */}
      <div className="bg-gradient-to-right from-blue-600 to-purple-600 text-white rounded-lg p-8 shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-blue-100 text-sm">Tổng quan hệ thống quản lý YOEDU</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data?.statData.map((item, index) => (
          <StatCard
            key={index}
            title={item.title}
            value={item.value}
            extra={item.extra}
            color={mapColor[index % mapColor.length]}
          />
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivity data={data?.recentActivityData || []} />
        </div>
        <div>
          <TodayClasses data={data?.todayClasses || []} />
        </div>
      </div>
    </div>
  );
}
export default DashboardPage;
