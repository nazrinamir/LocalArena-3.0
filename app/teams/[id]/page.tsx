'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Mock team data - in a real app, this would come from an API
const mockTeamData: { [key: string]: any } = {
    "1": {
        id: 1,
        name: "Kuala Lumpur Warriors",
        location: "Kuala Lumpur",
        skillLevel: "Intermediate",
        players: 15,
        established: "2020",
        description: "Competitive team looking for weekend matches. We play with passion and respect. Our team was formed by a group of friends who share a love for football and have been playing together for years. We believe in fair play and sportsmanship above all else.",
        preferredDays: ["Saturday", "Sunday"],
        contactPerson: "Ahmad Rahman",
        email: "ahmad@klwarriors.com",
        phone: "+60123456789",
        rating: 4.5,
        matchesPlayed: 24,
        wins: 15,
        losses: 6,
        draws: 3,
        homeVenue: "Stadium Shah Alam",
        venueCapacity: "80,000",
        socialMedia: {
            facebook: "https://facebook.com/klwarriors",
            instagram: "https://instagram.com/klwarriors",
            whatsapp: "+60123456789"
        },
        achievements: [
            "Selangor League Champions 2023",
            "KL Open Tournament Runner-up 2022",
            "Fair Play Award 2021"
        ],
        recentMatches: [
            { opponent: "Penang FC United", result: "W", score: "3-1", date: "2024-01-15" },
            { opponent: "Johor Strikers", result: "D", score: "2-2", date: "2024-01-08" },
            { opponent: "Selangor Thunder", result: "W", score: "1-0", date: "2024-01-02" },
            { opponent: "Melaka Legends", result: "L", score: "0-2", date: "2023-12-20" },
            { opponent: "Sabah Eagles", result: "W", score: "4-2", date: "2023-12-15" }
        ],
        gallery: [
            "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=300&fit=crop",
            "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=300&fit=crop"
        ]
    }
};

export default function TeamProfilePage() {
    const params = useParams();
    const teamId = params.id as string;
    const team = mockTeamData[teamId];

    const [showRequestModal, setShowRequestModal] = useState(false);
    const [requestForm, setRequestForm] = useState({
        proposedDate: '',
        proposedTime: '',
        venue: '',
        message: '',
        isHomeMatch: false
    });

    if (!team) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-black mb-4">Team Not Found</h1>
                    <p className="text-gray-600 mb-4">The team you're looking for doesn't exist.</p>
                    <Link href="/teams" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                        Browse Teams
                    </Link>
                </div>
            </div>
        );
    }

    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<span key={i} className="text-yellow-400">★</span>);
        }

        if (hasHalfStar) {
            stars.push(<span key="half" className="text-yellow-400">☆</span>);
        }

        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<span key={`empty-${i}`} className="text-gray-300">★</span>);
        }

        return stars;
    };

    const handleRequestSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Match request submitted:', requestForm);
        alert('Match request sent successfully! The team will be notified and can respond through their dashboard.');
        setShowRequestModal(false);
        setRequestForm({
            proposedDate: '',
            proposedTime: '',
            venue: '',
            message: '',
            isHomeMatch: false
        });
    };

    const winPercentage = Math.round((team.wins / team.matchesPlayed) * 100);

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
                            <Link href="/teams" className="text-black hover:text-green-600 px-3 py-2">
                                ← Back to Teams
                            </Link>
                            <Link href="/dashboard" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                                Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Hero Section */}
                <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
                    <div
                        className="h-48 bg-cover bg-center relative"
                        style={{ backgroundImage: `url(${team.gallery[0]})` }}
                    >
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
                            <div className="p-6 text-white">
                                <h1 className="text-3xl font-bold mb-2">{team.name}</h1>
                                <div className="flex items-center space-x-4 text-sm">
                                    <span>📍 {team.location}</span>
                                    <span>👥 {team.players} players</span>
                                    <span>📅 Est. {team.established}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between mb-6">
                            <div className="flex items-center space-x-4">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${team.skillLevel === 'Beginner' ? 'bg-green-100 text-green-800' :
                                    team.skillLevel === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-red-100 text-red-800'
                                    }`}>
                                    {team.skillLevel}
                                </span>

                                <div className="flex items-center">
                                    {renderStars(team.rating)}
                                    <span className="ml-2 text-sm text-gray-600">({team.rating})</span>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowRequestModal(true)}
                                className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 font-medium"
                            >
                                Request Match
                            </button>
                        </div>

                        <p className="text-gray-600 leading-relaxed">
                            {team.description}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Statistics */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-xl font-semibold text-black mb-6">Team Statistics</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-green-600">{team.matchesPlayed}</div>
                                    <div className="text-sm text-gray-600">Total Matches</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-blue-600">{team.wins}</div>
                                    <div className="text-sm text-gray-600">Wins</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-red-600">{team.losses}</div>
                                    <div className="text-sm text-gray-600">Losses</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-yellow-600">{team.draws}</div>
                                    <div className="text-sm text-gray-600">Draws</div>
                                </div>
                            </div>

                            <div className="mt-6 bg-gray-50 rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-black">Win Rate</span>
                                    <span className="text-sm text-gray-600">{winPercentage}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-green-600 h-2 rounded-full"
                                        style={{ width: `${winPercentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Matches */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-xl font-semibold text-black mb-6">Recent Matches</h2>
                            <div className="space-y-3">
                                {team.recentMatches.map((match: any, index: number) => (
                                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                                        <div className="flex items-center space-x-4">
                                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${match.result === 'W' ? 'bg-green-600' :
                                                match.result === 'L' ? 'bg-red-600' : 'bg-yellow-600'
                                                }`}>
                                                {match.result}
                                            </span>
                                            <div>
                                                <div className="font-medium text-black">vs {match.opponent}</div>
                                                <div className="text-sm text-gray-600">{new Date(match.date).toLocaleDateString()}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-bold text-black">{match.score}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Achievements */}
                        {team.achievements && team.achievements.length > 0 && (
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-xl font-semibold text-black mb-6">Achievements</h2>
                                <div className="space-y-3">
                                    {team.achievements.map((achievement: string, index: number) => (
                                        <div key={index} className="flex items-center space-x-3">
                                            <span className="text-yellow-500 text-xl">🏆</span>
                                            <span className="text-black">{achievement}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Gallery */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-xl font-semibold text-black mb-6">Team Gallery</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {team.gallery.slice(1).map((image: string, index: number) => (
                                    <div
                                        key={index}
                                        className="aspect-video bg-cover bg-center rounded-md"
                                        style={{ backgroundImage: `url(${image})` }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Contact Information */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-black mb-4">Contact Information</h3>
                            <div className="space-y-3">
                                <div>
                                    <div className="text-sm font-medium text-black">Contact Person</div>
                                    <div className="text-gray-600">{team.contactPerson}</div>
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-black">Email</div>
                                    <div className="text-gray-600">{team.email}</div>
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-black">Phone</div>
                                    <div className="text-gray-600">{team.phone}</div>
                                </div>
                            </div>
                        </div>

                        {/* Playing Preferences */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-black mb-4">Playing Preferences</h3>
                            <div className="space-y-3">
                                <div>
                                    <div className="text-sm font-medium text-black">Preferred Days</div>
                                    <div className="text-gray-600">{team.preferredDays.join(', ')}</div>
                                </div>
                                {team.homeVenue && (
                                    <div>
                                        <div className="text-sm font-medium text-black">Home Venue</div>
                                        <div className="text-gray-600">{team.homeVenue}</div>
                                        {team.venueCapacity && (
                                            <div className="text-sm text-gray-500">Capacity: {team.venueCapacity}</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Social Media */}
                        {team.socialMedia && (
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-semibold text-black mb-4">Connect With Us</h3>
                                <div className="space-y-2">
                                    {team.socialMedia.facebook && (
                                        <a href={team.socialMedia.facebook} target="_blank" rel="noopener noreferrer"
                                            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                                            <span>📘</span>
                                            <span>Facebook</span>
                                        </a>
                                    )}
                                    {team.socialMedia.instagram && (
                                        <a href={team.socialMedia.instagram} target="_blank" rel="noopener noreferrer"
                                            className="flex items-center space-x-2 text-pink-600 hover:text-pink-700">
                                            <span>📷</span>
                                            <span>Instagram</span>
                                        </a>
                                    )}
                                    {team.socialMedia.whatsapp && (
                                        <a href={`https://wa.me/${team.socialMedia.whatsapp.replace(/[^0-9]/g, '')}`}
                                            target="_blank" rel="noopener noreferrer"
                                            className="flex items-center space-x-2 text-green-600 hover:text-green-700">
                                            <span>💬</span>
                                            <span>WhatsApp</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Match Request Modal */}
            {showRequestModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-black">Request Match</h3>
                                <button
                                    onClick={() => setShowRequestModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <form onSubmit={handleRequestSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Proposed Date *
                                    </label>
                                    <input
                                        type="date"
                                        value={requestForm.proposedDate}
                                        onChange={(e) => setRequestForm(prev => ({ ...prev, proposedDate: e.target.value }))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Proposed Time *
                                    </label>
                                    <input
                                        type="time"
                                        value={requestForm.proposedTime}
                                        onChange={(e) => setRequestForm(prev => ({ ...prev, proposedTime: e.target.value }))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Venue *
                                    </label>
                                    <input
                                        type="text"
                                        value={requestForm.venue}
                                        onChange={(e) => setRequestForm(prev => ({ ...prev, venue: e.target.value }))}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                        placeholder="e.g., Stadium Shah Alam"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={requestForm.isHomeMatch}
                                            onChange={(e) => setRequestForm(prev => ({ ...prev, isHomeMatch: e.target.checked }))}
                                            className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                                        />
                                        <span className="ml-2 text-sm text-black">This is a home match for us</span>
                                    </label>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-black mb-2">
                                        Message (Optional)
                                    </label>
                                    <textarea
                                        value={requestForm.message}
                                        onChange={(e) => setRequestForm(prev => ({ ...prev, message: e.target.value }))}
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                        placeholder="Add a message to introduce your team or provide additional details..."
                                    />
                                </div>

                                <div className="flex space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowRequestModal(false)}
                                        className="flex-1 border border-gray-300 text-black py-2 px-4 rounded-md hover:bg-gray-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
                                    >
                                        Send Request
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
