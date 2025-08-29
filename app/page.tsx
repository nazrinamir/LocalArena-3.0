'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from './contexts/AuthContext';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-green-600">⚽ Lokarena</h1>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#features" className="text-black hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">Features</a>
                <a href="#how-it-works" className="text-black hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">How It Works</a>
                <Link href="/teams" className="text-black hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">
                  Find Teams
                </Link>
                {user ? (
                  <div className="flex items-center space-x-3">
                    <Link href="/dashboard" className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors">
                      Dashboard
                    </Link>
                    <div className="relative group">
                      <button className="flex items-center space-x-2 text-black hover:text-green-600">
                        <img
                          src={user.avatar || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop`}
                          alt={user.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-sm">{user.name}</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                        <Link href="/profile" className="block px-4 py-2 text-sm text-black hover:bg-gray-100">Profile</Link>
                        <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm text-black hover:bg-gray-100">Sign Out</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Link href="/auth/login" className="text-black hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium">
                      Sign In
                    </Link>
                    <Link href="/auth/signup" className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors">
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#features" className="text-black hover:text-green-600 block px-3 py-2 text-base font-medium">Features</a>
              <a href="#how-it-works" className="text-black hover:text-green-600 block px-3 py-2 text-base font-medium">How It Works</a>
              <Link href="/teams" className="text-black hover:text-green-600 block px-3 py-2 text-base font-medium">
                Find Teams
              </Link>
              {user ? (
                <>
                  <Link href="/dashboard" className="bg-green-600 text-white block px-3 py-2 text-base font-medium hover:bg-green-700">
                    Dashboard
                  </Link>
                  <Link href="/profile" className="text-black hover:text-green-600 block px-3 py-2 text-base font-medium">
                    Profile
                  </Link>
                  <button onClick={logout} className="text-black hover:text-green-600 block px-3 py-2 text-base font-medium w-full text-left">
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="text-black hover:text-green-600 block px-3 py-2 text-base font-medium">
                    Sign In
                  </Link>
                  <Link href="/auth/signup" className="bg-green-600 text-white block px-3 py-2 text-base font-medium hover:bg-green-700">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
            Find Your Perfect
            <span className="text-green-600 block">Football Match</span>
          </h1>
          <p className="text-xl text-black mb-8 max-w-3xl mx-auto">
            Connect with football teams across Malaysia. Schedule matches, find opponents, and grow your football community with Lokarena.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/teams" className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors">
              Browse Teams
            </Link>
            <Link href="/register" className="border border-green-600 text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-50 transition-colors">
              Register Your Team
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black mb-4">Why Choose Lokarena?</h2>
            <p className="text-lg text-black">Everything you need to organize and find football matches</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
              <p className="text-black">Find teams that match your skill level, location, and preferred playing times.</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📅</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Scheduling</h3>
              <p className="text-black">Coordinate match dates, times, and venues with integrated scheduling tools.</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
              <p className="text-black">Keep track of your matches, results, and team statistics over time.</p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div id="how-it-works" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black mb-4">How It Works</h2>
            <p className="text-lg text-black">Get started in just a few simple steps</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="text-lg font-semibold mb-2">Register Your Team</h3>
              <p className="text-black">Create a profile for your football team with details about your skill level and preferences.</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="text-lg font-semibold mb-2">Browse & Filter</h3>
              <p className="text-black">Search for teams in your area using our smart filtering system.</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="text-lg font-semibold mb-2">Send Request</h3>
              <p className="text-black">Send match requests to teams you'd like to play against.</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">4</div>
              <h3 className="text-lg font-semibold mb-2">Play & Enjoy</h3>
              <p className="text-black">Coordinate the match details and enjoy playing football!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Find Your Next Match?</h2>
          <p className="text-xl text-green-100 mb-8">Join hundreds of teams already using Lokarena</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
              Get Started Now
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-bold text-green-400 mb-2">⚽ Lokarena</h3>
            <p className="text-gray-400">Connecting football teams across Malaysia</p>
            <div className="mt-4 text-sm text-gray-500">
              © 2024 Lokarena. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
