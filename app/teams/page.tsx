'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Mock data for demonstration
const mockTeams = [
    {
        id: 1,
        name: "Kuala Lumpur Warriors",
        location: "Kuala Lumpur",
        skillLevel: "Intermediate",
        players: 15,
        established: "2020",
        description: "Competitive team looking for weekend matches. We play with passion and respect.",
        preferredDays: ["Saturday", "Sunday"],
        contactPerson: "Ahmad Rahman",
        rating: 4.5,
        matchesPlayed: 24,
        image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=300&h=200&fit=crop"
    },
    {
        id: 2,
        name: "Penang FC United",
        location: "Penang",
        skillLevel: "Advanced",
        players: 18,
        established: "2018",
        description: "Professional level team seeking challenging opponents for competitive matches.",
        preferredDays: ["Friday", "Saturday"],
        contactPerson: "Lim Wei Ming",
        rating: 4.8,
        matchesPlayed: 45,
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=300&h=200&fit=crop"
    },
    {
        id: 3,
        name: "Johor Bahru Strikers",
        location: "Johor Bahru",
        skillLevel: "Beginner",
        players: 12,
        established: "2022",
        description: "New team learning and growing together. Perfect for friendly matches.",
        preferredDays: ["Sunday"],
        contactPerson: "Siti Nurhaliza",
        rating: 4.2,
        matchesPlayed: 8,
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=300&h=200&fit=crop"
    },
    {
        id: 4,
        name: "Selangor Thunder",
        location: "Shah Alam",
        skillLevel: "Intermediate",
        players: 16,
        established: "2019",
        description: "Enthusiastic team that loves the beautiful game. Fair play guaranteed!",
        preferredDays: ["Saturday", "Sunday"],
        contactPerson: "Raj Kumar",
        rating: 4.6,
        matchesPlayed: 32,
        image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=300&h=200&fit=crop"
    },
    {
        id: 5,
        name: "Sabah Eagles",
        location: "Kota Kinabalu",
        skillLevel: "Advanced",
        players: 20,
        established: "2017",
        description: "Experienced team from East Malaysia. We travel for good matches!",
        preferredDays: ["Saturday"],
        contactPerson: "David Lim",
        rating: 4.7,
        matchesPlayed: 38,
        image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=300&h=200&fit=crop"
    },
    {
        id: 6,
        name: "Melaka Legends",
        location: "Melaka",
        skillLevel: "Intermediate",
        players: 14,
        established: "2021",
        description: "Historic city, modern football. We play with tradition and heart.",
        preferredDays: ["Friday", "Sunday"],
        contactPerson: "Hassan Abdullah",
        rating: 4.3,
        matchesPlayed: 19,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop"
    }
];

const states = [
    "All States", "Kuala Lumpur", "Selangor", "Penang", "Johor", "Perak",
    "Kedah", "Kelantan", "Terengganu", "Pahang", "Negeri Sembilan",
    "Melaka", "Perlis", "Sabah", "Sarawak"
];

const skillLevels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

export default function TeamsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedState, setSelectedState] = useState('All States');
    const [selectedSkillLevel, setSelectedSkillLevel] = useState('All Levels');
    const [filteredTeams, setFilteredTeams] = useState(mockTeams);

    // Auto-search when filters change
    useEffect(() => {
        let filtered = mockTeams;

        if (searchTerm) {
            filtered = filtered.filter(team =>
                team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                team.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                team.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedState !== 'All States') {
            filtered = filtered.filter(team =>
                team.location.includes(selectedState)
            );
        }

        if (selectedSkillLevel !== 'All Levels') {
            filtered = filtered.filter(team =>
                team.skillLevel === selectedSkillLevel
            );
        }

        setFilteredTeams(filtered);
    }, [searchTerm, selectedState, selectedSkillLevel]);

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
                            <Link href="/register" className="text-black hover:text-green-600 px-3 py-2">
                                Register Team
                            </Link>
                            <Link href="/dashboard" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
                                Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-black mb-2">Find Football Teams</h1>
                    <p className="text-black">Discover and connect with football teams across Malaysia</p>
                </div>

                {/* Search and Filters */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-black mb-2">
                                Search Teams
                            </label>
                            <input
                                type="text"
                                placeholder="Search by team name, location, or description..."
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black mb-2">
                                Location
                            </label>
                            <select
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                value={selectedState}
                                onChange={(e) => setSelectedState(e.target.value)}
                            >
                                {states.map(state => (
                                    <option key={state} value={state}>{state}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black mb-2">
                                Skill Level
                            </label>
                            <select
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                                value={selectedSkillLevel}
                                onChange={(e) => setSelectedSkillLevel(e.target.value)}
                            >
                                {skillLevels.map(level => (
                                    <option key={level} value={level}>{level}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-6">
                    <p className="text-black">
                        Showing {filteredTeams.length} team{filteredTeams.length !== 1 ? 's' : ''}
                    </p>
                </div>

                {/* Teams Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTeams.map(team => (
                        <div key={team.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                            <div
                                className="h-48 bg-cover bg-center"
                                style={{ backgroundImage: `url(${team.image})` }}
                            />

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="text-xl font-semibold text-black">{team.name}</h3>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${team.skillLevel === 'Beginner' ? 'bg-green-100 text-green-800' :
                                        team.skillLevel === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                        {team.skillLevel}
                                    </span>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center text-sm text-black">
                                        <span className="mr-2">📍</span>
                                        {team.location}
                                    </div>
                                    <div className="flex items-center text-sm text-black">
                                        <span className="mr-2">👥</span>
                                        {team.players} players
                                    </div>
                                    <div className="flex items-center text-sm text-black">
                                        <span className="mr-2">📅</span>
                                        Est. {team.established}
                                    </div>
                                    <div className="flex items-center text-sm text-black">
                                        <span className="mr-2">⚽</span>
                                        {team.matchesPlayed} matches played
                                    </div>
                                </div>

                                <p className="text-black text-sm mb-4 line-clamp-2">
                                    {team.description}
                                </p>

                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center">
                                        {renderStars(team.rating)}
                                        <span className="ml-2 text-sm text-black">({team.rating})</span>
                                    </div>
                                    <div className="text-sm text-black">
                                        Plays: {team.preferredDays.join(', ')}
                                    </div>
                                </div>

                                <div className="flex space-x-2">
                                    <button className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors">
                                        Request Match
                                    </button>
                                    <Link
                                        href={`/teams/${team.id}`}
                                        className="flex-1 border border-green-600 text-green-600 py-2 px-4 rounded-md text-center hover:bg-green-50 transition-colors"
                                    >
                                        View Profile
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredTeams.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-gray-400 text-6xl mb-4">⚽</div>
                        <h3 className="text-xl font-semibold text-black mb-2">No teams found</h3>
                        <p className="text-black mb-4">Try adjusting your search criteria or filters</p>
                        <button
                            onClick={() => {
                                setSearchTerm('');
                                setSelectedState('All States');
                                setSelectedSkillLevel('All Levels');
                            }}
                            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
