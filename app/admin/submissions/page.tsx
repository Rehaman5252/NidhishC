'use client';

import { useEffect, useState } from 'react';
import { getSessionFromStorage } from '@/lib/admin-auth';
import { useRouter } from 'next/navigation';

export default function SubmissionsPage() {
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
      <h1 className="text-4xl font-black text-white">📋 Submissions</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-rose-600 to-rose-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Total Submissions</p>
          <p className="text-4xl font-black text-white mt-2">542</p>
        </div>
        <div className="bg-gradient-to-br from-fuchsia-600 to-fuchsia-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Pending</p>
          <p className="text-4xl font-black text-white mt-2">67</p>
        </div>
        <div className="bg-gradient-to-br from-sky-600 to-sky-700 rounded-xl p-8 shadow-lg">
          <p className="text-white text-sm font-semibold opacity-90">Approved</p>
          <p className="text-4xl font-black text-white mt-2">445</p>
        </div>
      </div>
    </div>
  );
}
