'use client';

import { useEffect, useState } from 'react';
import { getSessionFromStorage } from '@/lib/admin-auth';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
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
      <h1 className="text-4xl font-black text-white">⚙️ System Settings</h1>
      
      <div className="bg-gray-900 border border-yellow-600 border-opacity-20 rounded-xl p-8 shadow-lg space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">🔧 General Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-yellow-500 font-semibold mb-2">App Name</label>
              <input type="text" value="IndCric" disabled className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white" />
            </div>
            <div>
              <label className="block text-yellow-500 font-semibold mb-2">Version</label>
              <input type="text" value="1.0.0" disabled className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
