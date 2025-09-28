import React, { useState } from 'react';

const MentorMenteeDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPerson, setSelectedPerson] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Hardcoded data for mentors and mentees
    const hardcodedData = [
        {
            id: 1,
            mentor: {
                name: "John Smith",
                email: "john.smith@example.com",
                interests: ["Reading", "Hiking", "Photography"],
                skills: ["Leadership", "Communication", "Problem Solving"],
                experience: "5 years in software development",
                availability: "Weekdays (9am-4pm)",
                bio: "Experienced software developer with a passion for mentoring young people in technology.",
                about: "I've been working in the tech industry for over 5 years, specializing in full-stack development. My journey began at a small startup where I learned the importance of wearing multiple hats and solving complex problems with limited resources. I'm passionate about clean code, user experience, and building scalable applications. Outside of work, I enjoy hiking in the Scottish Highlands and photography, which helps me maintain a balanced perspective on life. I believe in the power of technology to transform lives and am committed to helping the next generation of developers find their path in this ever-evolving field.",
                education: "BSc Computer Science, University of Edinburgh",
                workHistory: [
                    { company: "Tech Solutions Ltd", role: "Senior Developer", duration: "2020-Present" },
                    { company: "Digital Innovations", role: "Software Engineer", duration: "2018-2020" }
                ],
                mentoringExperience: "3 years mentoring high school students in coding",
                preferredMentoringStyle: "Hands-on with regular check-ins",
                languages: ["English", "Spanish"],
                certifications: ["AWS Certified Developer", "Scrum Master"],
                socialLinks: {
                    linkedin: "linkedin.com/in/johnsmith",
                    github: "github.com/johnsmith"
                }
            },
            mentee: {
                name: "Emma Johnson",
                interests: ["Art", "Music", "Science"],
                skills: ["Creativity", "Critical Thinking", "Teamwork"],
                goals: "To improve my coding skills and build a portfolio",
                availability: "After school on weekdays",
                bio: "High school student interested in pursuing a career in technology."
            },
            matchScore: 85
        },
        {
            id: 2,
            mentor: {
                name: "Sarah Williams",
                email: "sarah.williams@example.com",
                interests: ["Cooking", "Travel", "Languages"],
                skills: ["Multilingual", "Cultural Awareness", "Adaptability"],
                experience: "10 years in international business",
                availability: "Weekdays (9am-4pm)",
                bio: "International business consultant with experience working in multiple countries.",
                about: "With a decade of experience in international business, I've had the opportunity to work across Europe, Asia, and North America. My expertise lies in helping companies expand into new markets and navigate cultural differences. I hold an MBA from the University of Glasgow and speak four languages fluently. My approach to mentoring is structured yet flexible, focusing on setting clear goals while adapting to each mentee's unique learning style. I believe that understanding different cultures and perspectives is crucial in today's globalized world, and I'm passionate about sharing this knowledge with young people who are just starting their careers.",
                education: "MBA, University of Glasgow",
                workHistory: [
                    { company: "Global Business Solutions", role: "Senior Consultant", duration: "2019-Present" },
                    { company: "International Trade Ltd", role: "Business Analyst", duration: "2015-2019" }
                ],
                mentoringExperience: "5 years mentoring university students in business",
                preferredMentoringStyle: "Structured with monthly goals",
                languages: ["English", "French", "Spanish", "Mandarin"],
                certifications: ["Project Management Professional", "Business Analysis Professional"],
                socialLinks: {
                    linkedin: "linkedin.com/in/sarahwilliams",
                    twitter: "twitter.com/sarahwilliams"
                }
            },
            mentee: {
                name: "Michael Brown",
                interests: ["Sports", "Math", "Technology"],
                skills: ["Analytical Thinking", "Physical Fitness", "Time Management"],
                goals: "To improve my language skills and learn about different cultures",
                availability: "Weekends",
                bio: "Athletic student with a strong interest in international affairs."
            },
            matchScore: 78
        },
        {
            id: 3,
            mentor: {
                name: "David Lee",
                email: "david.lee@example.com",
                interests: ["Coding", "Gaming", "Chess"],
                skills: ["Programming", "Strategic Thinking", "Problem Solving"],
                experience: "8 years in game development",
                availability: "Weekdays (9am-4pm)",
                bio: "Game developer with a passion for teaching programming to beginners.",
                about: "I've spent the last 8 years in the gaming industry, working on both indie projects and AAA titles. My journey began with a degree in Computer Science and a passion for creating immersive experiences. I specialize in game mechanics design and optimization, with a particular focus on making complex systems accessible to players. I'm an avid chess player and believe that strategic thinking in chess directly translates to problem-solving in programming. My mentoring approach combines hands-on coding sessions with game design principles, making learning both practical and enjoyable. I'm committed to helping young people discover the creative and technical aspects of game development, showing them how coding can be both challenging and incredibly rewarding.",
                education: "BSc Computer Science, University of St Andrews",
                workHistory: [
                    { company: "Game Studio X", role: "Senior Game Developer", duration: "2019-Present" },
                    { company: "Indie Games Collective", role: "Game Designer", duration: "2016-2019" },
                    { company: "Tech Entertainment", role: "Junior Developer", duration: "2014-2016" }
                ],
                mentoringExperience: "4 years mentoring aspiring game developers",
                preferredMentoringStyle: "Project-based learning with regular feedback",
                languages: ["English", "Korean"],
                certifications: ["Unity Certified Developer", "Game Design Professional"],
                socialLinks: {
                    linkedin: "linkedin.com/in/davidlee",
                    github: "github.com/davidlee",
                    portfolio: "davidlee.games"
                }
            },
            mentee: {
                name: "Sophia Garcia",
                interests: ["Computer Science", "Robotics", "Chess"],
                skills: ["Logical Thinking", "Creativity", "Team Collaboration"],
                goals: "To develop my programming skills and create my own games",
                availability: "After school on weekdays",
                bio: "Tech-savvy student with a strong interest in game development."
            },
            matchScore: 92
        },
        {
            id: 4,
            mentor: {
                name: "Emily Davis",
                email: "emily.davis@example.com",
                interests: ["Writing", "Theater", "Dance"],
                skills: ["Creative Writing", "Public Speaking", "Performance"],
                experience: "7 years in journalism and creative writing",
                availability: "Weekdays (9am-4pm)",
                bio: "Former journalist turned creative writing teacher with a passion for storytelling.",
                about: "My career has taken me from the fast-paced world of journalism to the more reflective realm of creative writing education. After graduating with a degree in English Literature, I worked as a reporter for five years, covering everything from local politics to arts and culture. This experience gave me a strong foundation in research, interviewing, and deadline-driven writing. I then transitioned to teaching creative writing at the university level, where I discovered my true passion: helping others find their voice through writing. I believe that storytelling is a powerful tool for personal growth and social change. My mentoring style is supportive yet challenging, encouraging mentees to push beyond their comfort zones while providing constructive feedback. I'm particularly interested in helping young people develop their creative voice and build confidence in their writing abilities.",
                education: "MA Creative Writing, University of Edinburgh",
                workHistory: [
                    { company: "Edinburgh Creative Writing Center", role: "Writing Instructor", duration: "2020-Present" },
                    { company: "The Daily Herald", role: "Features Writer", duration: "2017-2020" },
                    { company: "City News", role: "Reporter", duration: "2015-2017" }
                ],
                mentoringExperience: "3 years mentoring aspiring writers",
                preferredMentoringStyle: "Workshop-based with individual feedback sessions",
                languages: ["English", "French"],
                certifications: ["Teaching English as a Foreign Language", "Creative Writing Workshop Facilitator"],
                socialLinks: {
                    linkedin: "linkedin.com/in/emilydavis",
                    twitter: "twitter.com/emilydavis",
                    website: "emilydaviswriter.com"
                }
            },
            mentee: {
                name: "Lucas Wilson",
                interests: ["Drama", "Creative Writing", "Music"],
                skills: ["Acting", "Writing", "Musical Ability"],
                goals: "To improve my writing skills and develop my creative voice",
                availability: "Weekends",
                bio: "Creative student with a passion for the performing arts."
            },
            matchScore: 88
        },
        {
            id: 5,
            mentor: {
                name: "Robert Taylor",
                email: "robert.taylor@example.com",
                interests: ["Business", "Finance", "Golf"],
                skills: ["Financial Analysis", "Strategic Planning", "Networking"],
                experience: "15 years in investment banking",
                availability: "Weekdays (9am-4pm)",
                bio: "Investment banker with extensive experience in financial markets and business strategy.",
                about: "With 15 years in investment banking, I've witnessed firsthand the evolution of financial markets through various economic cycles. My career began in London before I moved to Edinburgh to establish a regional office for a major investment firm. I specialize in mergers and acquisitions, with a particular focus on technology and healthcare sectors. My approach to mentoring is structured and goal-oriented, drawing from my experience in strategic planning and risk management. I believe that understanding financial markets is crucial for young people, regardless of their career path, as it provides valuable insights into how the global economy functions. I'm passionate about demystifying complex financial concepts and helping young people develop the analytical skills needed in today's business environment. Outside of work, I'm an avid golfer and find that the strategic thinking required in golf mirrors many aspects of business decision-making.",
                education: "MBA, London Business School",
                workHistory: [
                    { company: "Edinburgh Investment Partners", role: "Managing Director", duration: "2015-Present" },
                    { company: "London Financial Group", role: "Senior Associate", duration: "2010-2015" },
                    { company: "Global Banking Corp", role: "Analyst", duration: "2008-2010" }
                ],
                mentoringExperience: "7 years mentoring business students and young professionals",
                preferredMentoringStyle: "Case study approach with real-world applications",
                languages: ["English", "German"],
                certifications: ["Chartered Financial Analyst", "Financial Risk Manager"],
                socialLinks: {
                    linkedin: "linkedin.com/in/roberttaylor",
                    twitter: "twitter.com/roberttaylor"
                }
            },
            mentee: {
                name: "Olivia Martinez",
                interests: ["Economics", "Entrepreneurship", "Public Speaking"],
                skills: ["Analytical Thinking", "Leadership", "Communication"],
                goals: "To learn about business and finance, and develop my entrepreneurial skills",
                availability: "After school on weekdays",
                bio: "Ambitious student with a strong interest in business and economics."
            },
            matchScore: 90
        }
    ];

    const [mentorMenteeMatches] = useState(hardcodedData);

    // Filter matches based on search term
    const filteredMatches = mentorMenteeMatches.filter(match => 
        match.mentee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.mentor.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleContactMentor = (matchId) => {
        // In a real application, this would open a contact form or email client
        alert(`Contacting mentor for match ${matchId}`);
    };

    const openPersonModal = (person, type) => {
        setSelectedPerson({...person, type});
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedPerson(null);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 flex flex-col items-center">
            <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold text-gray-900">Mentor-Mentee Matching Dashboard</h1>
                        <a 
                            href="/dashboard" 
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition-colors"
                        >
                            Back to Dashboard
                        </a>
                    </div>
                    
                    {/* Search Bar */}
                    <div className="mb-8 max-w-2xl mx-auto">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search by student name or mentor name..."
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Mentor-Mentee Matches Table */}
                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Mentee
                                    </th>
                                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Mentor
                                    </th>
                                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Match Score
                                    </th>
                                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredMatches.map((match) => (
                                    <tr key={match.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <button 
                                                onClick={() => openPersonModal(match.mentee, 'mentee')}
                                                className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline focus:outline-none"
                                            >
                                                {match.mentee.name}
                                            </button>
                                            <div className="text-xs text-gray-400 mt-1">
                                                Interests: {match.mentee.interests.join(', ')}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <button 
                                                onClick={() => openPersonModal(match.mentor, 'mentor')}
                                                className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline focus:outline-none"
                                            >
                                                {match.mentor.name}
                                            </button>
                                            <div className="text-sm text-gray-500">{match.mentor.email}</div>
                                            <div className="text-xs text-gray-400 mt-1">
                                                Interests: {match.mentor.interests.join(', ')}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="w-24 bg-gray-200 rounded-full h-2.5 mr-2">
                                                    <div 
                                                        className={`h-2.5 rounded-full ${
                                                            match.matchScore >= 90 ? 'bg-green-500' : 
                                                            match.matchScore >= 80 ? 'bg-blue-500' : 
                                                            match.matchScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                                                        }`}
                                                        style={{ width: `${match.matchScore}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium text-gray-700">{match.matchScore}%</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            <button
                                                onClick={() => handleContactMentor(match.id)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
                                            >
                                                Contact Mentor
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal for detailed person information */}
            {isModalOpen && selectedPerson && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-900">
                                    {selectedPerson.type === 'mentor' ? 'Mentor' : 'Mentee'} Profile
                                </h2>
                                <button 
                                    onClick={closeModal}
                                    className="text-gray-500 hover:text-gray-700 focus:outline-none"
                                >
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            
                            <div className="mb-6">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">{selectedPerson.name}</h3>
                                {selectedPerson.type === 'mentor' && (
                                    <p className="text-gray-600 mb-4">{selectedPerson.email}</p>
                                )}
                            </div>
                            
                            {selectedPerson.type === 'mentor' ? (
                                // Enhanced Mentor Profile
                                <div className="space-y-6">
                                    {/* Bio Section */}
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <h4 className="text-lg font-medium text-gray-800 mb-2">About</h4>
                                        <p className="text-gray-600 mb-4">{selectedPerson.bio}</p>
                                        <div className="border-t border-gray-200 pt-4">
                                            <h5 className="text-md font-medium text-gray-700 mb-2">In-Depth Profile</h5>
                                            <p className="text-gray-600 leading-relaxed">{selectedPerson.about}</p>
                                        </div>
                                    </div>
                                    
                                    {/* Education & Experience */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Education</h4>
                                            <p className="text-gray-600">{selectedPerson.education}</p>
                                        </div>
                                        
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Professional Experience</h4>
                                            <ul className="space-y-2">
                                                {selectedPerson.workHistory && selectedPerson.workHistory.map((job, index) => (
                                                    <li key={index} className="text-gray-600">
                                                        <span className="font-medium">{job.role}</span> at {job.company} ({job.duration})
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    
                                    {/* Skills & Interests */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Skills</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedPerson.skills.map((skill, index) => (
                                                    <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Interests</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedPerson.interests.map((interest, index) => (
                                                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                                        {interest}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Mentoring Details */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Mentoring Experience</h4>
                                            <p className="text-gray-600">{selectedPerson.mentoringExperience}</p>
                                        </div>
                                        
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Mentoring Style</h4>
                                            <p className="text-gray-600">{selectedPerson.preferredMentoringStyle}</p>
                                        </div>
                                    </div>
                                    
                                    {/* Availability & Languages */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Availability</h4>
                                            <p className="text-gray-600">{selectedPerson.availability}</p>
                                        </div>
                                        
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Languages</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedPerson.languages && selectedPerson.languages.map((language, index) => (
                                                    <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                                                        {language}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Certifications & Social Links */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h4 className="text-lg font-medium text-gray-800 mb-2">Certifications</h4>
                                            <ul className="list-disc list-inside text-gray-600">
                                                {selectedPerson.certifications && selectedPerson.certifications.map((cert, index) => (
                                                    <li key={index}>{cert}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                // Existing Mentee Profile
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="text-lg font-medium text-gray-800 mb-2">Interests</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedPerson.interests.map((interest, index) => (
                                                <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                                    {interest}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h4 className="text-lg font-medium text-gray-800 mb-2">Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedPerson.skills.map((skill, index) => (
                                                <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h4 className="text-lg font-medium text-gray-800 mb-2">Goals</h4>
                                        <p className="text-gray-600">{selectedPerson.goals}</p>
                                    </div>
                                    
                                    <div>
                                        <h4 className="text-lg font-medium text-gray-800 mb-2">Availability</h4>
                                        <p className="text-gray-600">{selectedPerson.availability}</p>
                                    </div>
                                    
                                    <div className="md:col-span-2">
                                        <h4 className="text-lg font-medium text-gray-800 mb-2">Bio</h4>
                                        <p className="text-gray-600">{selectedPerson.bio}</p>
                                    </div>
                                </div>
                            )}
                            
                            <div className="mt-8 flex justify-end">
                                <button 
                                    onClick={closeModal}
                                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MentorMenteeDashboard; 
