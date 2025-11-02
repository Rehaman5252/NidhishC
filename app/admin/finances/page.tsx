'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSessionFromStorage } from '@/lib/admin-auth';
import FinanceMetricsCard from '@/app/components/admin/finances/FinanceMetricsCard';
import RealTimeHealthCards from '@/app/components/admin/finances/RealTimeHealthCards';
import IntelligentAlerts from '@/app/components/admin/finances/IntelligentAlerts';
import FinanceHeatmap from '@/app/components/admin/finances/FinanceHeatmap';
import WinnersTable from '@/app/components/admin/finances/WinnersTable';
import AnalyticsCharts from '@/app/components/admin/finances/AnalyticsCharts';
import InsightsPanel from '@/app/components/admin/finances/InsightsPanel';
import {
  mockFinancialMetrics,
  mockAlerts,
  mockWinners,
  mockDailyRevenue,
  mockSlotPerformance,
  mockFinanceInsights,
} from '@/lib/finance-data';
import { Download, Filter } from 'lucide-react';

export default function FinancesPage() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminSession = getSessionFromStorage();
    if (!adminSession) {
      router.push('/admin/login');
      return;
    }
    setSession(adminSession);
    setLoading(false);
  }, [router]);

  if (loading || !session) return null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-white">💰 Finances & Payouts</h1>
          <p className="text-gray-400 mt-2">Real-time financial analytics and payout management</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-yellow-600 hover:bg-yellow-500 text-black font-bold rounded-lg transition">
            <Download className="h-5 w-5" />
            Export Report
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition">
            <Filter className="h-5 w-5" />
            Filters
          </button>
        </div>
      </div>

      {/* Finance Metrics Cards */}
      <FinanceMetricsCard metrics={mockFinancialMetrics} />

      {/* Real-Time Health Cards */}
      <RealTimeHealthCards />

      {/* Alerts Section */}
      <IntelligentAlerts alerts={mockAlerts} />

      {/* Heatmap Calendar */}
      <FinanceHeatmap data={mockDailyRevenue} />

      {/* Winners & Payouts Table */}
      <WinnersTable winners={mockWinners} />

      {/* Analytics Charts */}
      <AnalyticsCharts dailyRevenue={mockDailyRevenue} slotPerformance={mockSlotPerformance} />

      {/* Insights Panel */}
      <InsightsPanel insights={mockFinanceInsights} />

      {/* Footer */}
      <div className="text-center text-gray-500 text-xs py-4 border-t border-gray-800">
        <p>All payouts are processed through Razorpay | Last sync: Just now | Next payout: 9:00 PM ✅</p>
      </div>
    </div>
  );
}
