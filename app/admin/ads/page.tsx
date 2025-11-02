'use client';

import { useEffect, useState } from 'react';
import { getSessionFromStorage } from '@/lib/admin-auth';
import { useRouter } from 'next/navigation';

export default function AdsPage() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    const adminSession = getSessionFromStorage();
    if (!adminSession) {
      router.push('/admin/login');
      return;
    }
    setSession(adminSession);
  }, [router]);

  if (!session) return null;

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-black text-white">📢 Ads Management</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Active Ads</p>
          <p className="text-4xl font-black text-white mt-2">8</p>
        </div>
        <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Total Views</p>
          <p className="text-4xl font-black text-white mt-2">45.2K</p>
        </div>
        <div className="bg-gradient-to-br from-lime-600 to-lime-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Revenue from Ads</p>
          <p className="text-4xl font-black text-white mt-2">₹89,500</p>
        </div>
      </div>

      <button className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:shadow-lg transition">
        📤 Upload New Ad
      </button>
    </div>
  );
}
