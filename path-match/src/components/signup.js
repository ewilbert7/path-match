import React, { useState } from "react";

const Signup = () => {
    const [location, setLocation] = useState("");
    const [motivation, setMotivation] = useState("");
    const [wordCount, setWordCount] = useState(0);
    const [interests, setInterests] = useState([""]);
    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 4;

    const handleLocationChange = (e) => {
        setLocation(e.target.value);
    };

    const handleMotivationChange = (e) => {
        const text = e.target.value;
        const words = text.trim().split(/\s+/).filter(word => word.length > 0);
        setWordCount(words.length);
        setMotivation(text);
    };

    const handleInterestChange = (index, value) => {
        const newInterests = [...interests];
        newInterests[index] = value;
        setInterests(newInterests);
    };

    const addInterestField = () => {
        setInterests([...interests, ""]);
    };

    const removeInterestField = (index) => {
        if (interests.length > 1) {
            const newInterests = interests.filter((_, i) => i !== index);
            setInterests(newInterests);
        }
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

    const renderStepIndicator = () => {
        return (
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    {Array.from({ length: totalSteps }).map((_, index) => (
                        <React.Fragment key={index}>
                            <div className="flex flex-col items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                    index + 1 < currentStep 
                                        ? 'bg-blue-600 text-white' 
                                        : index + 1 === currentStep 
                                            ? 'bg-blue-600 text-white border-2 border-blue-600' 
                                            : 'bg-gray-200 text-gray-600'
                                }`}>
                                    {index + 1 < currentStep ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    ) : (
                                        <span>{index + 1}</span>
                                    )}
                                </div>
                                <span className="text-xs mt-1 text-gray-600">
                                    {index === 0 ? 'Personal' : 
                                     index === 1 ? 'Background' : 
                                     index === 2 ? 'Interests' : 'Motivation'}
                                </span>
                            </div>
                            {index < totalSteps - 1 && (
                                <div className={`flex-1 h-1 mx-2 ${
                                    index + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                                }`}></div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        );
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
                            <p className="text-sm text-gray-600 mb-4">Please provide your basic information to get started with your application.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name" 
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200" 
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email" 
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200" 
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input 
                                    type="tel" 
                                    id="phone" 
                                    name="phone" 
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200" 
                                    placeholder="+44 123 456 7890"
                                />
                            </div>
                            <div>
                                <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                                <input 
                                    type="date" 
                                    id="dob" 
                                    name="dob" 
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                />
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Background Information</h3>
                            <p className="text-sm text-gray-600 mb-4">Tell us about your background and experience.</p>
                        </div>
                        <div>
                            <label htmlFor="occupation" className="block text-sm font-medium text-gray-700 mb-1">Current Occupation</label>
                            <input 
                                type="text" 
                                id="occupation" 
                                name="occupation" 
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200" 
                                placeholder="e.g., Software Engineer, Teacher, etc."
                            />
                        </div>
                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Where are you located?</label>
                            <select 
                                id="location" 
                                name="location" 
                                value={location}
                                onChange={handleLocationChange}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                            >
                                <option value="">Please Select</option>
                                <option value="aberdeenshire">Aberdeenshire</option>
                                <option value="argyllandbute">Argyll and Bute</option>
                                <option value="clackmannanshire">Clackmannanshire</option>
                                <option value="dundee">Dundee</option>
                                <option value="easthdunbartonshire">East Dunbartonshire</option>
                                <option value="edinburgh">Edinburgh</option>
                                <option value="falkirk">Falkirk</option>
                                <option value="fife">Fife</option>
                                <option value="glasgow">Glasgow</option>
                                <option value="hertfordshire">Hertfordshire</option>
                                <option value="highland">Highland</option>
                                <option value="inverclyde">Inverclyde</option>
                                <option value="northayrshire">North Ayrshire</option>
                                <option value="perthandkinross">Perth & Kinross</option>
                                <option value="westlondon">West London</option>
                                <option value="southlanarkshire">South Lanarkshire</option>
                                <option value="stirling">Stirling</option>
                                <option value="surrey">Surrey</option>
                                <option value="westernisles ">Western Isles</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">Previous Mentoring Experience</label>
                            <select 
                                id="experience" 
                                name="experience" 
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                            >
                                <option value="">Please Select</option>
                                <option value="none">No previous experience</option>
                                <option value="less-than-1">Less than 1 year</option>
                                <option value="1-3">1-3 years</option>
                                <option value="3-5">3-5 years</option>
                                <option value="5-plus">5+ years</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="race" className="block text-sm font-medium text-gray-700 mb-1">Race/Ethnicity (Optional)</label>
                            <select 
                                id="race" 
                                name="race" 
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                            >
                                <option value="">Prefer not to say</option>
                                <option value="asian">Asian</option>
                                <option value="black">Black or African American</option>
                                <option value="hispanic">Hispanic or Latino</option>
                                <option value="middle-eastern">Middle Eastern</option>
                                <option value="native-american">Native American</option>
                                <option value="pacific-islander">Pacific Islander</option>
                                <option value="white">White or Caucasian</option>
                                <option value="mixed">Mixed Race</option>
                                <option value="other">Other</option>
                            </select>
                            <p className="text-xs text-gray-500 mt-1">This information helps us ensure diverse representation in our mentorship program.</p>
                        </div>
                        <div>
                            <label htmlFor="languages" className="block text-sm font-medium text-gray-700 mb-1">Languages Spoken (Optional)</label>
                            <input 
                                type="text" 
                                id="languages" 
                                name="languages" 
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200" 
                                placeholder="e.g., English, Spanish, French"
                            />
                            <p className="text-xs text-gray-500 mt-1">List languages you can speak fluently, separated by commas.</p>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Your Interests</h3>
                            <p className="text-sm text-gray-600 mb-4">Tell us about your interests and hobbies to help us match you with the right mentee.</p>
                        </div>
                        <div className="space-y-2">
                            {interests.map((interest, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <div className="relative flex-1">
                                        <input
                                            type="text"
                                            value={interest}
                                            onChange={(e) => handleInterestChange(index, e.target.value)}
                                            placeholder="Enter an interest (e.g., reading, hiking, coding)"
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 pr-10"
                                        />
                                        {index === interests.length - 1 && (
                                            <button
                                                type="button"
                                                onClick={addInterestField}
                                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-blue-600 hover:text-blue-800"
                                                title="Add another interest"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        )}
                                    </div>
                                    {interests.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeInterestField(index)}
                                            className="p-2 text-red-500 hover:text-red-700"
                                            title="Remove this interest"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                            ))}
                            <p className="text-sm text-gray-500 mt-1">Type an interest and click the + button to add more</p>
                        </div>
                        <div>
                            <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">Skills You Can Share</label>
                            <textarea
                                id="skills"
                                name="skills"
                                rows="3"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                placeholder="List any skills you have that could benefit a mentee (e.g., public speaking, coding, writing, etc.)"
                            ></textarea>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Your Motivation</h3>
                            <p className="text-sm text-gray-600 mb-4">Tell us why you want to become a mentor and what you hope to achieve.</p>
                        </div>
                        <div>
                            <label htmlFor="motivation" className="block text-sm font-medium text-gray-700 mb-1">
                                Why do you want to become a mentor? (max 150 words)
                            </label>
                            <textarea
                                id="motivation"
                                name="motivation"
                                value={motivation}
                                onChange={handleMotivationChange}
                                rows="4"
                                className={`w-full px-4 py-2 rounded-lg border ${
                                    wordCount > 150 ? 'border-red-500' : 'border-gray-300'
                                } focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200`}
                                placeholder="Tell us why you want to become a mentor..."
                            />
                            <div className={`text-sm mt-1 ${wordCount > 150 ? 'text-red-500' : 'text-gray-500'}`}>
                                {wordCount}/150 words
                            </div>
                        </div>
                        <div>
                            <label htmlFor="goals" className="block text-sm font-medium text-gray-700 mb-1">What are your goals as a mentor?</label>
                            <textarea
                                id="goals"
                                name="goals"
                                rows="3"
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                                placeholder="What do you hope to achieve through this mentorship program?"
                            ></textarea>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Mentor Application</h1>
                    <p className="text-lg text-gray-600">Join PathMatch and make a difference in a young person's life</p>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="p-6 md:p-8">
                        {renderStepIndicator()}
                        {renderStepContent()}
                    </div>
                    
                    <div className="bg-gray-50 px-6 py-4 flex justify-between">
                        <button
                            type="button"
                            onClick={prevStep}
                            className={`px-4 py-2 rounded-lg font-medium ${
                                currentStep === 1 
                                    ? 'text-gray-400 cursor-not-allowed' 
                                    : 'text-gray-700 hover:bg-gray-200'
                            }`}
                            disabled={currentStep === 1}
                        >
                            Previous
                        </button>
                        
                        {currentStep < totalSteps ? (
                            <button
                                type="button"
                                onClick={nextStep}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition duration-200"
                            >
                                Next
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={wordCount > 150}
                            >
                                Submit Application
                            </button>
                        )}
                    </div>
                </div>
                
                <div className="mt-8 text-center text-sm text-gray-500">
                    <p>By submitting this application, you agree to our <a href="/terms" className="text-blue-600 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a></p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
