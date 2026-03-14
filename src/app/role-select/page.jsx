'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function RoleSelect() {
  const router = useRouter();

  const handleRoleSelect = (role) => {
    localStorage.setItem('selectedRole', role);
    router.push(`/login?role=${role}`);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="w-full max-w-3xl px-6">
        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Library Management</h1>
          <p className="mt-3 text-lg text-gray-500">Select how you'd like to continue</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Card
            className="group cursor-pointer border-transparent bg-white/70 backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] hover:bg-white hover:shadow-xl hover:ring-2 hover:ring-primary/20"
            onClick={() => handleRoleSelect('student')}
          >
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl transition-transform duration-200 group-hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1 4 3 6 3s6-2 6-3v-5"/></svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Student</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Browse the catalog, borrow books, and manage your reading list
              </p>
              <Button className="mt-6 w-full" size="lg">
                Continue as Student
              </Button>
            </CardContent>
          </Card>

          <Card
            className="group cursor-pointer border-transparent bg-white/70 backdrop-blur-sm transition-all duration-200 hover:scale-[1.02] hover:bg-white hover:shadow-xl hover:ring-2 hover:ring-primary/20"
            onClick={() => handleRoleSelect('admin')}
          >
            <CardContent className="flex flex-col items-center p-8 text-center">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-2xl transition-transform duration-200 group-hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-700"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Administrator</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Manage inventory, oversee students, and handle library operations
              </p>
              <Button className="mt-6 w-full" size="lg">
                Continue as Admin
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
