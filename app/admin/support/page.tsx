'use client';

import { useEffect, useState } from 'react';
import { getSessionFromStorage } from '@/lib/admin-auth';
import { useRouter } from 'next/navigation';

export default function SupportPage() {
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
      <h1 className="text-4xl font-black text-white">🆘 Support Center</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Open Tickets</p>
          <p className="text-4xl font-black text-white mt-2">12</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">In Progress</p>
          <p className="text-4xl font-black text-white mt-2">5</p>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Resolved</p>
          <p className="text-4xl font-black text-white mt-2">89</p>
        </div>
      </div>
    </div>
  );
}
