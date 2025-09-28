import React from 'react';

function Offer() {
  const bullet = <span className="mr-2 text-lg">•</span>;

  return (
    <div>
      <h1 className="md:text-3xl lg:text-5xl font-bold mb-6 text-center">MCR PathMatch: An Overview</h1>
      <div className="mx-20 flex flex-col md:flex-row justify-center  m-auto px-4 py-10 lg:gap-10 gap-5">
        {/* What */}
        <div className="bg-[#cfe7f4] shadow-md rounded-lg p-6 py-10 mt-8 md:mt-0 md:w-1/2">
          <h1 className="text-3xl md:text-2xl font-bold mb-6 text-center">What We Offer: Mentors for Mentors</h1>
          <p className="mb-6 text-lg">
            Mentoring can be powerful — but it can also feel overwhelming, especially if you're new to it.
            That’s why MCR Pathways has built something unique: <strong>Mentors for Mentors</strong>, a support system where <em>mentors help each other</em> to help their mentees.
          </p>
          <p className="mb-6 text-lg">
            Whether you’re unsure how to handle a conversation, feeling disconnected, or just need someone to talk to — you won’t face it alone.
            <strong>We match mentors with experienced peers</strong> who offer support, guidance, and encouragement throughout your journey.
          </p>
        </div>

        {/* Why */}
        <div className="bg-[#cfe7f4] shadow-md rounded-lg p-6 py-10 mt-8 md:mt-0 md:w-1/2">
          <h1 className="text-3xl md:text-2xl font-bold mb-6 text-center">Why This Matters</h1>
          <ul className="space-y-3">
            <li className="flex  text-lg text-left">
              {bullet}
              <span><strong>You’re supported too:</strong> Mentors get guidance just like mentees.</span>
            </li>
            <li className="flex text-lg text-left">
              {bullet}
              <span><strong>Learn together:</strong> Share tips and grow with fellow mentors.</span>
            </li>
            <li className="flex  text-lg text-left">
              {bullet}
              <span><strong>Never alone:</strong> Help is always one message away.</span>
            </li>
            <li className="flex  text-lg text-left">
              {bullet}
              <span><strong>Space for young mentors:</strong> Learn without pressure, grow with support.</span>
            </li>
            <li className="flex  text-lg text-left">
              {bullet}
              <span><strong>Real community:</strong> A network that lifts each other up.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

  );
}

export default Offer;


