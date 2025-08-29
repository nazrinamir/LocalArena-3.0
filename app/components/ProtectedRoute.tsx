'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requireTeam?: boolean;
    fallback?: React.ReactNode;
}

export default function ProtectedRoute({
    children,
    requireTeam = false,
    fallback
}: ProtectedRouteProps) {
    const { user, team, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading) {
            if (!user) {
                router.push('/auth/login');
                return;
            }

            if (requireTeam && user.role === 'team_owner' && !team) {
                router.push('/register');
                return;
            }
        }
    }, [user, team, isLoading, requireTeam, router]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                    <p className="text-black">Loading...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return fallback || (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-black mb-4">Access Denied</h1>
                    <p className="text-black mb-4">Please log in to access this page.</p>
                    <button
                        onClick={() => router.push('/auth/login')}
                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                    >
                        Sign In
                    </button>
                </div>
            </div>
        );
    }

    if (requireTeam && user.role === 'team_owner' && !team) {
        return fallback || (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-black mb-4">Team Required</h1>
                    <p className="text-black mb-4">You need to register a team first.</p>
                    <button
                        onClick={() => router.push('/register')}
                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                    >
                        Register Team
                    </button>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
