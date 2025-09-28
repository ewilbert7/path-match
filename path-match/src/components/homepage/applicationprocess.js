import React from 'react';

function ApplicationProcess() {
  const bullet = <span className="mr-2 text-lg">•</span>;

  return (
    <div className="section bg-white">
      <div className="max-w-3xl mx-auto px-4 py-6 text-gray-800">
        <h1 className="md:text-3xl lg:text-5xl font-bold mb-6 text-center">Mentor Application Overview</h1>

        {/* Eligibility */}
        <section className="bg-gray-50 p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">✅ Eligibility</h2>
          <ul className="space-y-2">
            <li className="flex items-start">{bullet}<span><strong>Be at least 21 years old</strong></span></li>
            <li className="flex items-start">{bullet}<span><strong>Commit to 1 hour per week during the school year at a nearby school</strong></span></li>
          </ul>
        </section>

        {/* Application Steps */}
        <section className="bg-gray-50 p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">📝 Application Steps & Time Estimates</h2>
          <ul className="space-y-2">
            <li className="flex items-start">{bullet}<span><strong>Registration Form:</strong> ~10 minutes</span></li>
            <li className="flex items-start">{bullet}<span><strong>Interview:</strong> ~60 minutes</span></li>
            <li className="flex items-start">{bullet}<span><strong>PVG/DBS Application:</strong> ~30 minutes</span></li>
            <li className="flex items-start">{bullet}<span><strong>Mentor Training:</strong> ~3 hours</span></li>
            <li className="flex items-start">{bullet}<span><strong>Online Safeguarding Training:</strong> ~30 minutes</span></li>
            <li className="flex items-start">{bullet}<span><strong>Approval:</strong> After successful completion of all above</span></li>
            <li className="flex items-start">{bullet}<span><strong>Matching:</strong> With a mentee</span></li>
            <li className="flex items-start">{bullet}<span><strong>Induction Meeting:</strong> ~1 hour</span></li>
            <li className="flex items-start">{bullet}<span><strong>Weekly Meetings:</strong> 1 hour per week during the school term</span></li>
          </ul>
        </section>

        {/* Expectations */}
        <section className="bg-gray-50 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">🔍 What to Expect</h2>
          <ul className="space-y-2">
            <li className="flex items-start">{bullet}<span><strong>Recruitment:</strong> Takes ~60 days from registration to approval.</span></li>
            <li className="flex items-start">{bullet}<span><strong>Matching:</strong> Approximate matching time is 6 weeks</span></li>
            <li className="flex items-start">{bullet}<span><strong>Interest Gaps:</strong> Mentors and mentees may have different hobbies or age perspectives.</span></li>
            <li className="flex items-start">{bullet}<span><strong>Location Imbalance:</strong> High mentor demand in some schools, low in others.</span></li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default ApplicationProcess;
