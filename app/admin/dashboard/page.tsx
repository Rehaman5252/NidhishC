'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSessionFromStorage } from '@/lib/admin-auth';
import KPICard from '@/app/components/admin/dashboard/KPICard';
import ActivityChart from '@/app/components/admin/dashboard/ActivityChart';
import ActivityFeedComponent from '@/app/components/admin/dashboard/ActivityFeed';
import AlertsPanel from '@/app/components/admin/dashboard/AlertsPanel';
import QuickActions from '@/app/components/admin/dashboard/QuickActions';
import AdminActivityTable from '@/app/components/admin/dashboard/AdminActivityTable';
import SystemPerformance from '@/app/components/admin/dashboard/SystemPerformance';
import { mockKPIMetrics, mockChartData, mockActivityFeed, mockAlerts, mockAdminActivity } from '@/lib/dashboard-data';
import { Clock } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const adminSession = getSessionFromStorage();
    if (!adminSession) {
      router.push('/admin/login');
      return;
    }
    setSession(adminSession);
    setLoading(false);

    // Update time
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString('en-IN', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [router]);

  if (loading || !session) return null;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 rounded-2xl p-8 shadow-2xl text-black">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black mb-2">Welcome back, {session.displayName}! 👋</h1>
            <p className="text-lg font-semibold opacity-90">
              You're logged in as <span className="uppercase font-black">{session.role.replace(/_/g, ' ')}</span>
            </p>
            <div className="flex items-center gap-2 mt-3 text-sm font-semibold">
              <Clock className="h-4 w-4" />
              {currentTime}
            </div>
          </div>
          <div className="text-6xl">🎯</div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div>
        <h2 className="text-2xl font-black text-white mb-6">📊 Real-Time Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {mockKPIMetrics.slice(0, 10).map((metric) => (
            <KPICard key={metric.id} metric={metric} />
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityChart data={mockChartData} />
        </div>
        <SystemPerformance />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityFeedComponent activities={mockActivityFeed} />
        </div>
        <AlertsPanel alerts={mockAlerts} />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Admin Activity Log */}
      <AdminActivityTable activities={mockAdminActivity} />

      {/* Footer */}
      <div className="text-center text-gray-500 text-xs py-4 border-t border-gray-800">
        <p>IndCric Super Admin Control Panel | Last sync: Just now | All systems operational ✅</p>
      </div>
    </div>
  );
}
