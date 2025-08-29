'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage() {
    const { user, team, updateUser, updateTeam, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('personal');
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const [personalForm, setPersonalForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        avatar: user?.avatar || ''
    });

    const [teamForm, setTeamForm] = useState({
        name: team?.name || '',
        location: team?.location || '',
        skillLevel: team?.skillLevel || '',
        players: team?.players || 0
    });

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPersonalForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleTeamChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setTeamForm(prev => ({
            ...prev,
            [name]: name === 'players' ? parseInt(value) || 0 : value
        }));
    };

    const handleSavePersonal = async () => {
        setIsSaving(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            updateUser(personalForm);
            setIsEditing(false);
            alert('Profile updated successfully!');
        } catch (error) {
            alert('Failed to update profile');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveTeam = async () => {
        setIsSaving(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            updateTeam(teamForm);
            setIsEditing(false);
            alert('Team information updated successfully!');
        } catch (error) {
            alert('Failed to update team information');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteAccount = async () => {
        try {
            // Simulate API call for account deletion
            await new Promise(resolve => setTimeout(resolve, 1000));
            alert('Account deletion requested. You will receive a confirmation email.');
            logout();
        } catch (error) {
            alert('Failed to delete account');
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-black mb-4">Access Denied</h1>
                    <p className="text-gray-600 mb-4">Please log in to view your profile.</p>
                    <Link href="/auth/login" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                        Sign In
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation */}
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link href="/" className="flex items-center">
                            <h1 className="text-2xl font-bold text-green-600">⚽ Lokarena</h1>
                        </Link>
                        <div className="flex items-center space-x-4">
                            <Link href="/dashboard" className="text-black hover:text-green-600 px-3 py-2">
                                Dashboard
                            </Link>
                            <Link href="/teams" className="text-black hover:text-green-600 px-3 py-2">
                                Browse Teams
                            </Link>
                            <div className="flex items-center space-x-2">
                                <img
                                    src={user.avatar || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop`}
                                    alt={user.name}
                                    className="w-8 h-8 rounded-full"
                                />
                                <span className="text-sm font-medium text-black">{user.name}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-black mb-2">Profile Settings</h1>
                    <p className="text-black">Manage your account and team information</p>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200 mb-8">
                    <nav className="-mb-px flex space-x-8">
                        <button
                            onClick={() => setActiveTab('personal')}
                            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'personal'
                                ? 'border-green-500 text-green-600'
                                : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300'
                                }`}
                        >
                            Personal Information
                        </button>
                        {user.role === 'team_owner' && team && (
                            <button
                                onClick={() => setActiveTab('team')}
                                className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'team'
                                    ? 'border-green-500 text-green-600'
                                    : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300'
                                    }`}
                            >
                                Team Information
                            </button>
                        )}
                        <button
                            onClick={() => setActiveTab('security')}
                            className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'security'
                                ? 'border-green-500 text-green-600'
                                : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300'
                                }`}
                        >
                            Security
                        </button>
                    </nav>
                </div>

                {/* Personal Information Tab */}
                {activeTab === 'personal' && (
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold text-black">Personal Information</h2>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                            >
                                {isEditing ? 'Cancel' : 'Edit'}
                            </button>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center space-x-6">
                                <img
                                    src={user.avatar || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop`}
                                    alt={user.name}
                                    className="w-20 h-20 rounded-full"
                                />
                                <div>
                                    <h3 className="text-lg font-medium text-black">{user.name}</h3>
                                    <p className="text-sm text-gray-600">{user.role === 'team_owner' ? 'Team Owner' : 'Player'}</p>
                                    {isEditing && (
                                        <button className="mt-2 text-sm text-green-600 hover:text-green-700">
                                            Change photo
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Full Name
                                    </label>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            name="name"
                                            value={personalForm.name}
                                            onChange={handlePersonalChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                        />
                                    ) : (
                                        <p className="py-2 text-black">{user.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Email Address
                                    </label>
                                    {isEditing ? (
                                        <input
                                            type="email"
                                            name="email"
                                            value={personalForm.email}
                                            onChange={handlePersonalChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                        />
                                    ) : (
                                        <p className="py-2 text-black">{user.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Account Type
                                    </label>
                                    <p className="py-2 text-black capitalize">
                                        {user.role === 'team_owner' ? 'Team Owner/Manager' : 'Player'}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Member Since
                                    </label>
                                    <p className="py-2 text-black">January 2024</p>
                                </div>
                            </div>

                            {isEditing && (
                                <div className="flex justify-end space-x-3">
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="border border-gray-300 text-black px-4 py-2 rounded-md hover:bg-gray-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSavePersonal}
                                        disabled={isSaving}
                                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
                                    >
                                        {isSaving ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Team Information Tab */}
                {activeTab === 'team' && user.role === 'team_owner' && team && (
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold text-black">Team Information</h2>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                            >
                                {isEditing ? 'Cancel' : 'Edit'}
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-black mb-2">
                                    Team Name
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="name"
                                        value={teamForm.name}
                                        onChange={handleTeamChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                    />
                                ) : (
                                    <p className="py-2 text-black">{team.name}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-black mb-2">
                                    Location
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="location"
                                        value={teamForm.location}
                                        onChange={handleTeamChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                    />
                                ) : (
                                    <p className="py-2 text-black">{team.location}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-black mb-2">
                                    Skill Level
                                </label>
                                {isEditing ? (
                                    <select
                                        name="skillLevel"
                                        value={teamForm.skillLevel}
                                        onChange={handleTeamChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                    >
                                        <option value="Beginner">Beginner</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Advanced">Advanced</option>
                                    </select>
                                ) : (
                                    <p className="py-2 text-black">{team.skillLevel}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-black mb-2">
                                    Number of Players
                                </label>
                                {isEditing ? (
                                    <input
                                        type="number"
                                        name="players"
                                        value={teamForm.players}
                                        onChange={handleTeamChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                        min="11"
                                        max="30"
                                    />
                                ) : (
                                    <p className="py-2 text-black">{team.players}</p>
                                )}
                            </div>
                        </div>

                        {isEditing && (
                            <div className="flex justify-end space-x-3 mt-6">
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="border border-gray-300 text-black px-4 py-2 rounded-md hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSaveTeam}
                                    disabled={isSaving}
                                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
                                >
                                    {isSaving ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-xl font-semibold text-black mb-6">Password & Security</h2>

                            <div className="space-y-4">
                                <div>
                                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                                        Change Password
                                    </button>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Update your password to keep your account secure
                                    </p>
                                </div>

                                <div>
                                    <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                                        Enable Two-Factor Authentication
                                    </button>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Add an extra layer of security to your account
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-xl font-semibold text-black mb-6">Account Actions</h2>

                            <div className="space-y-4">
                                <div>
                                    <button
                                        onClick={logout}
                                        className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
                                    >
                                        Sign Out
                                    </button>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Sign out of your account on this device
                                    </p>
                                </div>

                                <div className="border-t border-gray-200 pt-4">
                                    <button
                                        onClick={() => setShowDeleteConfirm(true)}
                                        className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                                    >
                                        Delete Account
                                    </button>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Permanently delete your account and all associated data
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h3 className="text-lg font-semibold text-black mb-4">Delete Account</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete your account? This action cannot be undone and will permanently delete all your data.
                        </p>
                        <div className="flex space-x-3">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="flex-1 border border-gray-300 text-black py-2 px-4 rounded-md hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteAccount}
                                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
                            >
                                Delete Account
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
