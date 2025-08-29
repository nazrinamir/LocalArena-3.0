'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    id: string;
    email: string;
    name: string;
    role: 'team_owner' | 'player' | 'admin';
    teamId?: string;
    avatar?: string;
}

interface Team {
    id: string;
    name: string;
    location: string;
    skillLevel: string;
    players: number;
    ownerId: string;
}

interface AuthContextType {
    user: User | null;
    team: Team | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    signup: (userData: {
        email: string;
        password: string;
        name: string;
        role: 'team_owner' | 'player';
    }) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
    updateUser: (userData: Partial<User>) => void;
    updateTeam: (teamData: Partial<Team>) => void;
    createTeam: (teamData: Omit<Team, 'id' | 'ownerId'>) => Promise<{ success: boolean; teamId?: string; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database
const mockUsers: User[] = [
    {
        id: '1',
        email: 'ahmad@klwarriors.com',
        name: 'Ahmad Rahman',
        role: 'team_owner',
        teamId: '1',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    },
    {
        id: '2',
        email: 'lim@penangfc.com',
        name: 'Lim Wei Ming',
        role: 'team_owner',
        teamId: '2',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
        id: '3',
        email: 'player@example.com',
        name: 'Hassan Ali',
        role: 'player',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    }
];

// Mock teams database
const mockTeams: Team[] = [
    {
        id: '1',
        name: 'Kuala Lumpur Warriors',
        location: 'Kuala Lumpur',
        skillLevel: 'Intermediate',
        players: 15,
        ownerId: '1'
    },
    {
        id: '2',
        name: 'Penang FC United',
        location: 'Penang',
        skillLevel: 'Advanced',
        players: 18,
        ownerId: '2'
    }
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [team, setTeam] = useState<Team | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Check for stored auth data on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('lokarena_user');
        const storedTeam = localStorage.getItem('lokarena_team');

        if (storedUser) {
            const userData = JSON.parse(storedUser);
            setUser(userData);

            if (storedTeam) {
                setTeam(JSON.parse(storedTeam));
            } else if (userData.teamId) {
                // Find team if user has teamId but no stored team
                const userTeam = mockTeams.find(t => t.id === userData.teamId);
                if (userTeam) {
                    setTeam(userTeam);
                    localStorage.setItem('lokarena_team', JSON.stringify(userTeam));
                }
            }
        }

        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Mock authentication - in real app, this would be an API call
            const foundUser = mockUsers.find(u => u.email === email);

            if (!foundUser) {
                return { success: false, error: 'User not found' };
            }

            // In real app, password would be verified on backend
            if (password !== 'password123') {
                return { success: false, error: 'Invalid password' };
            }

            setUser(foundUser);
            localStorage.setItem('lokarena_user', JSON.stringify(foundUser));

            // Load team if user is team owner
            if (foundUser.teamId) {
                const userTeam = mockTeams.find(t => t.id === foundUser.teamId);
                if (userTeam) {
                    setTeam(userTeam);
                    localStorage.setItem('lokarena_team', JSON.stringify(userTeam));
                }
            }

            return { success: true };
        } catch (error) {
            return { success: false, error: 'Login failed. Please try again.' };
        }
    };

    const signup = async (userData: {
        email: string;
        password: string;
        name: string;
        role: 'team_owner' | 'player';
    }): Promise<{ success: boolean; error?: string }> => {
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Check if user already exists
            const existingUser = mockUsers.find(u => u.email === userData.email);
            if (existingUser) {
                return { success: false, error: 'User with this email already exists' };
            }

            // Create new user
            const newUser: User = {
                id: (mockUsers.length + 1).toString(),
                email: userData.email,
                name: userData.name,
                role: userData.role,
                avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&sig=${Date.now()}`
            };

            mockUsers.push(newUser);
            setUser(newUser);
            localStorage.setItem('lokarena_user', JSON.stringify(newUser));

            return { success: true };
        } catch (error) {
            return { success: false, error: 'Signup failed. Please try again.' };
        }
    };

    const logout = () => {
        setUser(null);
        setTeam(null);
        localStorage.removeItem('lokarena_user');
        localStorage.removeItem('lokarena_team');
    };

    const updateUser = (userData: Partial<User>) => {
        if (user) {
            const updatedUser = { ...user, ...userData };
            setUser(updatedUser);
            localStorage.setItem('lokarena_user', JSON.stringify(updatedUser));

            // Update in mock database
            const userIndex = mockUsers.findIndex(u => u.id === user.id);
            if (userIndex !== -1) {
                mockUsers[userIndex] = updatedUser;
            }
        }
    };

    const updateTeam = (teamData: Partial<Team>) => {
        if (team) {
            const updatedTeam = { ...team, ...teamData };
            setTeam(updatedTeam);
            localStorage.setItem('lokarena_team', JSON.stringify(updatedTeam));

            // Update in mock database
            const teamIndex = mockTeams.findIndex(t => t.id === team.id);
            if (teamIndex !== -1) {
                mockTeams[teamIndex] = updatedTeam;
            }
        }
    };

    const createTeam = async (teamData: Omit<Team, 'id' | 'ownerId'>): Promise<{ success: boolean; teamId?: string; error?: string }> => {
        try {
            if (!user) {
                return { success: false, error: 'User must be logged in to create a team' };
            }

            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            const newTeam: Team = {
                ...teamData,
                id: (mockTeams.length + 1).toString(),
                ownerId: user.id
            };

            mockTeams.push(newTeam);
            setTeam(newTeam);
            localStorage.setItem('lokarena_team', JSON.stringify(newTeam));

            // Update user with team ID
            const updatedUser = { ...user, teamId: newTeam.id };
            setUser(updatedUser);
            localStorage.setItem('lokarena_user', JSON.stringify(updatedUser));

            return { success: true, teamId: newTeam.id };
        } catch (error) {
            return { success: false, error: 'Failed to create team. Please try again.' };
        }
    };

    const value: AuthContextType = {
        user,
        team,
        isLoading,
        login,
        signup,
        logout,
        updateUser,
        updateTeam,
        createTeam
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
