'use client';
import AdminAuthGuard from '@/app/components/admin/AdminAuthGuard';
import AdminLayout from '@/app/components/admin/AdminLayout';
import AdsManager from '@/app/components/admin/AdsManager';

export default function UploadAdPage() {
  return (
    <AdminAuthGuard requiredPermissions={['ads:upload']}>
      <AdminLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Upload New Ad</h1>
            <p className="text-gray-600 mt-1">Upload and configure advertisements</p>
          </div>
          <AdsManager />
        </div>
      </AdminLayout>
    </AdminAuthGuard>
  );
}
