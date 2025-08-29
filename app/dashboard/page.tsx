'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

// Mock data for demonstration
const mockTeamData = {
    id: 1,
    name: "Kuala Lumpur Warriors",
    location: "Kuala Lumpur",
    skillLevel: "Intermediate",
    players: 15,
    established: "2020",
    description: "Competitive team looking for weekend matches. We play with passion and respect.",
    contactPerson: "Ahmad Rahman",
    email: "ahmad@klwarriors.com",
    phone: "+60123456789",
    rating: 4.5,
    matchesPlayed: 24,
    wins: 15,
    losses: 6,
    draws: 3
};

const mockIncomingRequests = [
    {
        id: 1,
        fromTeam: "Penang FC United",
        fromLocation: "Penang",
        skillLevel: "Advanced",
        proposedDate: "2024-02-15",
        proposedTime: "16:00",
        venue: "Stadium Shah Alam",
        message: "Hi! We're visiting KL and would love to have a friendly match. Are you available?",
        requestDate: "2024-01-28",
        status: "pending"
    },
    {
        id: 2,
        fromTeam: "Selangor Thunder",
        fromLocation: "Shah Alam",
        skillLevel: "Intermediate",
        proposedDate: "2024-02-22",
        proposedTime: "18:00",
        venue: "Local Community Field",
        message: "Looking forward to a competitive match between our teams!",
        requestDate: "2024-01-25",
        status: "pending"
    }
];

const mockOutgoingRequests = [
    {
        id: 1,
        toTeam: "Johor Bahru Strikers",
        toLocation: "Johor Bahru",
        proposedDate: "2024-02-20",
        proposedTime: "15:00",
        venue: "Johor Sports Complex",
        status: "pending",
        sentDate: "2024-01-26"
    },
    {
        id: 2,
        toTeam: "Melaka Legends",
        toLocation: "Melaka",
        proposedDate: "2024-02-18",
        proposedTime: "17:00",
        venue: "Historic Melaka Stadium",
        status: "accepted",
        sentDate: "2024-01-20"
    }
];

const mockUpcomingMatches = [
    {
        id: 1,
        opponent: "Melaka Legends",
        date: "2024-02-18",
        time: "17:00",
        venue: "Historic Melaka Stadium",
        type: "Away"
    },
    {
        id: 2,
        opponent: "Sabah Eagles",
        date: "2024-03-05",
        time: "16:00",
        venue: "Stadium Shah Alam",
        type: "Home"
    }
];

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState('overview');
    const [showRequestModal, setShowRequestModal] = useState(false);
    const { user, team, logout } = useAuth();

    const handleRequestResponse = (requestId: number, response: 'accept' | 'decline') => {
        // Handle request response logic here
        console.log(`Request ${requestId} ${response}ed`);
        alert(`Match request ${response}ed successfully!`);
    };

    const renderOverview = () => (
        <div className="space-y-6">
            {/* Team Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-green-600">{mockTeamData.matchesPlayed}</div>
                    <div className="text-black">Total Matches</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-blue-600">{mockTeamData.wins}</div>
                    <div className="text-black">Wins</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-red-600">{mockTeamData.losses}</div>
                    <div className="text-black">Losses</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-yellow-600">{mockTeamData.draws}</div>
                    <div className="text-black">Draws</div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-black mb-4">Quick Actions</h3>
                <div className="flex flex-wrap gap-4">
                    <Link href="/teams" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                        Find Teams
                    </Link>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                        Schedule Practice
                    </button>
                    <Link href="/dashboard?tab=profile" className="border border-gray-300 text-black px-4 py-2 rounded-md hover:bg-gray-50">
                        Edit Profile
                    </Link>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-black mb-4">Recent Activity</h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-md">
                        <div>
                            <div className="font-medium text-green-800">Match Request Accepted</div>
                            <div className="text-sm text-green-600">Melaka Legends accepted your match request</div>
                        </div>
                        <div className="text-sm text-green-600">2 days ago</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-md">
                        <div>
                            <div className="font-medium text-blue-800">New Match Request</div>
                            <div className="text-sm text-blue-600">Selangor Thunder wants to play</div>
                        </div>
                        <div className="text-sm text-blue-600">3 days ago</div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                        <div>
                            <div className="font-medium text-gray-800">Match Completed</div>
                            <div className="text-sm text-gray-600">Won 3-1 against Penang United</div>
                        </div>
                        <div className="text-sm text-gray-600">1 week ago</div>
                    </div>
                </div>
            </div>

            {/* Upcoming Matches */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-black mb-4">Upcoming Matches</h3>
                <div className="space-y-3">
                    {mockUpcomingMatches.map(match => (
                        <div key={match.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                            <div>
                                <div className="font-medium text-black">vs {match.opponent}</div>
                                <div className="text-sm text-black">{match.venue} • {match.type}</div>
                            </div>
                            <div className="text-right">
                                <div className="font-medium text-black">{match.date}</div>
                                <div className="text-sm text-black">{match.time}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderRequests = () => (
        <div className="space-y-6">
            {/* Incoming Requests */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Incoming Requests ({mockIncomingRequests.filter(r => r.status === 'pending').length})
                </h3>
                <div className="space-y-4">
                    {mockIncomingRequests.filter(r => r.status === 'pending').map(request => (
                        <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <div>
                                    <h4 className="font-semibold text-gray-900">{request.fromTeam}</h4>
                                    <p className="text-sm text-gray-600">{request.fromLocation} • {request.skillLevel}</p>
                                </div>
                                <div className="text-sm text-gray-500">
                                    Requested on {new Date(request.requestDate).toLocaleDateString()}
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                    <div>
                                        <span className="font-medium">Date:</span> {new Date(request.proposedDate).toLocaleDateString()}
                                    </div>
                                    <div>
                                        <span className="font-medium">Time:</span> {request.proposedTime}
                                    </div>
                                    <div>
                                        <span className="font-medium">Venue:</span> {request.venue}
                                    </div>
                                </div>
                            </div>

                            {request.message && (
                                <div className="mb-4 p-3 bg-gray-50 rounded-md">
                                    <p className="text-sm text-gray-700">"{request.message}"</p>
                                </div>
                            )}

                            <div className="flex space-x-3">
                                <button
                                    onClick={() => handleRequestResponse(request.id, 'accept')}
                                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                                >
                                    Accept
                                </button>
                                <button
                                    onClick={() => handleRequestResponse(request.id, 'decline')}
                                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                                >
                                    Decline
                                </button>
                                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50">
                                    Counter Offer
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Outgoing Requests */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Outgoing Requests</h3>
                <div className="space-y-4">
                    {mockOutgoingRequests.map(request => (
                        <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="font-semibold text-gray-900">{request.toTeam}</h4>
                                    <p className="text-sm text-gray-600">{request.toLocation}</p>
                                    <p className="text-sm text-gray-600">
                                        {new Date(request.proposedDate).toLocaleDateString()} at {request.proposedTime}
                                    </p>
                                    <p className="text-sm text-gray-600">{request.venue}</p>
                                </div>
                                <div className="text-right">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                        request.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                    </span>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Sent {new Date(request.sentDate).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderProfile = () => (
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Team Profile</h3>

            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Team Name</label>
                        <input
                            type="text"
                            defaultValue={mockTeamData.name}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                        <input
                            type="text"
                            defaultValue={mockTeamData.location}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Skill Level</label>
                        <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500">
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate" selected>Intermediate</option>
                            <option value="Advanced">Advanced</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Number of Players</label>
                        <input
                            type="number"
                            defaultValue={mockTeamData.players}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person</label>
                        <input
                            type="text"
                            defaultValue={mockTeamData.contactPerson}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input
                            type="tel"
                            defaultValue={mockTeamData.phone}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Team Description</label>
                    <textarea
                        rows={4}
                        defaultValue={mockTeamData.description}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
                    />
                </div>

                <div className="flex justify-end">
                    <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700">
                        Update Profile
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50">
                {/* Navigation */}
                <nav className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16">
                            <Link href="/" className="flex items-center">
                                <h1 className="text-2xl font-bold text-green-600">⚽ Lokarena</h1>
                            </Link>
                            <div className="flex items-center space-x-4">
                                <Link href="/teams" className="text-black hover:text-green-600 px-3 py-2">
                                    Browse Teams
                                </Link>
                                <div className="flex items-center space-x-4">
                                    <button onClick={logout} className="text-black hover:text-green-600 px-3 py-2">
                                        Sign Out
                                    </button>
                                    <div className="flex items-center space-x-2">
                                        <img
                                            src={user?.avatar || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop`}
                                            alt={user?.name || 'User'}
                                            className="w-8 h-8 rounded-full"
                                        />
                                        <span className="text-sm font-medium text-black">{team?.name || user?.name}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-black mb-2">Team Dashboard</h1>
                        <p className="text-black">Manage your team, view requests, and track your football journey</p>
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-gray-200 mb-8">
                        <nav className="-mb-px flex space-x-8">
                            <button
                                onClick={() => setActiveTab('overview')}
                                className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'overview'
                                    ? 'border-green-500 text-green-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => setActiveTab('requests')}
                                className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'requests'
                                    ? 'border-green-500 text-green-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                Match Requests ({mockIncomingRequests.filter(r => r.status === 'pending').length})
                            </button>
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'profile'
                                    ? 'border-green-500 text-green-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                Team Profile
                            </button>
                        </nav>
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'overview' && renderOverview()}
                    {activeTab === 'requests' && renderRequests()}
                    {activeTab === 'profile' && renderProfile()}
                </div>
            </div>
        </ProtectedRoute>
    );
}
