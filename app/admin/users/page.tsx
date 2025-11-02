'use client';

import { useEffect, useState } from 'react';
import { getSessionFromStorage } from '@/lib/admin-auth';
import { useRouter } from 'next/navigation';

export default function UsersPage() {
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
      <h1 className="text-4xl font-black text-white">👥 User Management</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Total Users</p>
          <p className="text-4xl font-black text-white mt-2">1,240</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Active Today</p>
          <p className="text-4xl font-black text-white mt-2">342</p>
        </div>
        <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">New Users</p>
          <p className="text-4xl font-black text-white mt-2">45</p>
        </div>
      </div>
    </div>
  );
}
