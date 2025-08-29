'use client';

import { useState } from 'react';
import Link from 'next/link';

const malaysianStates = [
    "Kuala Lumpur", "Selangor", "Penang", "Johor", "Perak",
    "Kedah", "Kelantan", "Terengganu", "Pahang", "Negeri Sembilan",
    "Melaka", "Perlis", "Sabah", "Sarawak"
];

const skillLevels = ["Beginner", "Intermediate", "Advanced"];
const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        teamName: '',
        description: '',
        location: '',
        state: '',
        skillLevel: '',
        numberOfPlayers: '',
        established: '',
        contactPerson: '',
        email: '',
        phone: '',
        preferredDays: [] as string[],
        preferredTimeSlots: [] as string[],
        homeVenue: '',
        venueCapacity: '',
        socialMedia: {
            facebook: '',
            instagram: '',
            whatsapp: ''
        }
    });

    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 4;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent as keyof typeof prev] as any,
                    [child]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleCheckboxChange = (value: string, field: 'preferredDays' | 'preferredTimeSlots') => {
        setFormData(prev => ({
            ...prev,
            [field]: prev[field].includes(value)
                ? prev[field].filter(item => item !== value)
                : [...prev[field], value]
        }));
    };

    const nextStep = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Team Registration Data:', formData);
        // Here you would typically send the data to your backend
        alert('Team registration submitted successfully! We will review your application and get back to you soon.');
    };

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center mb-8">
            {Array.from({ length: totalSteps }, (_, i) => (
                <div key={i} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${i + 1 <= currentStep ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                        }`}>
                        {i + 1}
                    </div>
                    {i < totalSteps - 1 && (
                        <div className={`w-12 h-1 mx-2 ${i + 1 < currentStep ? 'bg-green-600' : 'bg-gray-200'
                            }`} />
                    )}
                </div>
            ))}
        </div>
    );

    const renderStep1 = () => (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold text-black mb-4">Basic Team Information</h3>

            <div>
                <label className="block text-sm font-medium text-black mb-2">
                    Team Name *
                </label>
                <input
                    type="text"
                    name="teamName"
                    value={formData.teamName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                    placeholder="Enter your team name"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-black mb-2">
                    Team Description *
                </label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                    placeholder="Tell us about your team, playing style, goals, etc."
                    required
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-black mb-2">
                        Location/City *
                    </label>
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        placeholder="e.g., Kuala Lumpur, Petaling Jaya"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-black mb-2">
                        State *
                    </label>
                    <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        required
                    >
                        <option value="">Select State</option>
                        {malaysianStates.map(state => (
                            <option key={state} value={state}>{state}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm font-medium text-black mb-2">
                        Skill Level *
                    </label>
                    <select
                        name="skillLevel"
                        value={formData.skillLevel}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        required
                    >
                        <option value="">Select Level</option>
                        {skillLevels.map(level => (
                            <option key={level} value={level}>{level}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-black mb-2">
                        Number of Players *
                    </label>
                    <input
                        type="number"
                        name="numberOfPlayers"
                        value={formData.numberOfPlayers}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        placeholder="e.g., 15"
                        min="11"
                        max="30"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-black mb-2">
                        Year Established *
                    </label>
                    <input
                        type="number"
                        name="established"
                        value={formData.established}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        placeholder="e.g., 2020"
                        min="1990"
                        max={new Date().getFullYear()}
                        required
                    />
                </div>
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold text-black mb-4">Contact Information</h3>

            <div>
                <label className="block text-sm font-medium text-black mb-2">
                    Contact Person *
                </label>
                <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                    placeholder="Team captain or manager name"
                    required
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-black mb-2">
                        Email Address *
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        placeholder="team@example.com"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-black mb-2">
                        Phone Number *
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        placeholder="+60123456789"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-black mb-4">
                    Social Media (Optional)
                </label>
                <div className="space-y-3">
                    <input
                        type="url"
                        name="socialMedia.facebook"
                        value={formData.socialMedia.facebook}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        placeholder="Facebook page URL"
                    />
                    <input
                        type="url"
                        name="socialMedia.instagram"
                        value={formData.socialMedia.instagram}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        placeholder="Instagram profile URL"
                    />
                    <input
                        type="tel"
                        name="socialMedia.whatsapp"
                        value={formData.socialMedia.whatsapp}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                        placeholder="WhatsApp number (for team communication)"
                    />
                </div>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold text-black mb-4">Playing Preferences</h3>

            <div>
                <label className="block text-sm font-medium text-black mb-4">
                    Preferred Playing Days *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {daysOfWeek.map(day => (
                        <label key={day} className="flex items-center">
                            <input
                                type="checkbox"
                                checked={formData.preferredDays.includes(day)}
                                onChange={() => handleCheckboxChange(day, 'preferredDays')}
                                className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                            />
                            <span className="ml-2 text-sm text-black">{day}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-black mb-4">
                    Preferred Time Slots *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {["Morning (6AM-12PM)", "Afternoon (12PM-6PM)", "Evening (6PM-10PM)"].map(slot => (
                        <label key={slot} className="flex items-center">
                            <input
                                type="checkbox"
                                checked={formData.preferredTimeSlots.includes(slot)}
                                onChange={() => handleCheckboxChange(slot, 'preferredTimeSlots')}
                                className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                            />
                            <span className="ml-2 text-sm text-black">{slot}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-black mb-2">
                    Home Venue/Field
                </label>
                <input
                    type="text"
                    name="homeVenue"
                    value={formData.homeVenue}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                    placeholder="e.g., Stadium Shah Alam, Local Community Field"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-black mb-2">
                    Venue Capacity (if applicable)
                </label>
                <input
                    type="number"
                    name="venueCapacity"
                    value={formData.venueCapacity}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-black"
                    placeholder="Number of spectators your venue can accommodate"
                />
            </div>
        </div>
    );

    const renderStep4 = () => (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold text-black mb-4">Review Your Information</h3>

            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <div>
                    <h4 className="font-semibold text-black">Team Information</h4>
                    <p><strong>Name:</strong> {formData.teamName}</p>
                    <p><strong>Location:</strong> {formData.location}, {formData.state}</p>
                    <p><strong>Skill Level:</strong> {formData.skillLevel}</p>
                    <p><strong>Players:</strong> {formData.numberOfPlayers}</p>
                    <p><strong>Established:</strong> {formData.established}</p>
                </div>

                <div>
                    <h4 className="font-semibold text-black">Contact</h4>
                    <p><strong>Contact Person:</strong> {formData.contactPerson}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Phone:</strong> {formData.phone}</p>
                </div>

                <div>
                    <h4 className="font-semibold text-black">Playing Preferences</h4>
                    <p><strong>Preferred Days:</strong> {formData.preferredDays.join(', ') || 'None selected'}</p>
                    <p><strong>Preferred Times:</strong> {formData.preferredTimeSlots.join(', ') || 'None selected'}</p>
                    {formData.homeVenue && <p><strong>Home Venue:</strong> {formData.homeVenue}</p>}
                </div>

                <div>
                    <h4 className="font-semibold text-black">Description</h4>
                    <p className="text-gray-600">{formData.description}</p>
                </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">What happens next?</h4>
                <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Your team registration will be reviewed by our team</li>
                    <li>• We'll verify your information and contact you within 24-48 hours</li>
                    <li>• Once approved, you can start browsing and requesting matches</li>
                    <li>• You'll receive access to your team dashboard and profile management</li>
                </ul>
            </div>
        </div>
    );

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
                                Browse Teams
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-black mb-2">Register Your Team</h1>
                    <p className="text-gray-600">Join the Lokarena community and start finding matches</p>
                </div>

                {/* Step Indicator */}
                {renderStepIndicator()}

                {/* Form */}
                <div className="bg-white rounded-lg shadow-sm p-8">
                    <form onSubmit={handleSubmit}>
                        {currentStep === 1 && renderStep1()}
                        {currentStep === 2 && renderStep2()}
                        {currentStep === 3 && renderStep3()}
                        {currentStep === 4 && renderStep4()}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                            <button
                                type="button"
                                onClick={prevStep}
                                className={`px-6 py-2 rounded-md font-medium ${currentStep === 1
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-gray-200 text-black hover:bg-gray-300'
                                    }`}
                                disabled={currentStep === 1}
                            >
                                Previous
                            </button>

                            {currentStep < totalSteps ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="px-6 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700"
                                >
                                    Next
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700"
                                >
                                    Submit Registration
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
