import React, { useState } from 'react';

const MentorApplicationFlowchart = () => {
  const [activeStep, setActiveStep] = useState(null);
  
  const steps = [
    {
      id: 1,
      title: "Registration Form",
      duration: "(~10 mins)",
      description: "Complete the mentor registration form with your personal details, experience, and availability."
    },
    {
      id: 2,
      title: "Mentor Interview",
      duration: "(~60 mins)",
      description: "Participate in an interview to discuss your background, motivation, and suitability for the mentor role."
    },
    {
      id: 3,
      title: "PVG/DBS",
      duration: "(~30 mins)",
      description: "Complete the necessary background check application (PVG/DBS) required for working with vulnerable individuals."
    },
    {
      id: 4,
      title: "Mentor Training",
      duration: "(~3 hours)",
      description: "Attend comprehensive training covering mentoring techniques, responsibilities, and program guidelines."
    },
    {
      id: 5,
      title: "Safeguarding",
      duration: "(~30 mins)",
      description: "Complete mandatory online safeguarding training to ensure the protection of mentees."
    },
    {
      id: 6,
      title: "Approval",
      duration: "",
      description: "Mentors are approved after successfully completing all previous stages of the application process."
    },
    {
      id: 7,
      title: "Matching",
      duration: "",
      description: "You'll be matched with a suitable mentee based on skills, experience, and preferences."
    },
    {
      id: 8,
      title: "Induction",
      duration: "(~1 hour)",
      description: "Attend a final induction meeting to prepare for your first mentoring session and meet your mentee."
    }
  ];
  
  const handleStepClick = (id) => {
    if (activeStep === id) {
      setActiveStep(null); // Close if already open
    } else {
      setActiveStep(id); // Open the clicked step
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="flex flex-col w-full max-w-3xl">
        {/* Description box that appears when a step is clicked */}
        {activeStep && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 shadow-md">
            <h3 className="font-bold text-lg text-blue-800">
              Step {activeStep}: {steps.find(s => s.id === activeStep).title}  
              {steps.find(s => s.id === activeStep).duration}
            </h3>
            <p className="mt-2">{steps.find(s => s.id === activeStep).description}</p>
          </div>
        )}
        
        {/* First row */}
        <div className="flex flex-wrap justify-center mb-8">
          {/* Step 1: Registration Form */}
          <div className="flex flex-col items-center m-2">
            <button 
              className={`w-20 h-20 bg-white border-2 ${activeStep === 1 ? 'border-blue-500 bg-blue-100' : 'border-black'} rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 focus:outline-none`}
              onClick={() => handleStepClick(1)}
            >
              <span className="text-lg font-bold">1</span>
            </button>
            <span className="mt-2 text-center font-semibold text-sm">Registration Form</span>
            <span className="text-xs text-gray-600">(~10 mins)</span>
          </div>
          
          {/* Arrow */}
          <div className="flex items-center mx-1 mt-10">
            <div className="w-6 h-0 border-t-2 border-black"></div>
            <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-t-transparent border-b-transparent border-l-black"></div>
          </div>
          
          {/* Step 2: Interview */}
          <div className="flex flex-col items-center m-2">
            <button 
              className={`w-20 h-20 bg-white border-2 ${activeStep === 2 ? 'border-blue-500 bg-blue-100' : 'border-black'} rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 focus:outline-none`}
              onClick={() => handleStepClick(2)}
            >
              <span className="text-lg font-bold">2</span>
            </button>
            <span className="mt-2 text-center font-semibold text-sm">Mentor Interview</span>
            <span className="text-xs text-gray-600">(~60 mins)</span>
          </div>
          
          {/* Arrow */}
          <div className="flex items-center mx-1 mt-10">
            <div className="w-6 h-0 border-t-2 border-black"></div>
            <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-t-transparent border-b-transparent border-l-black"></div>
          </div>
          
          {/* Step 3: PVG/DBS */}
          <div className="flex flex-col items-center m-2">
            <button 
              className={`w-20 h-20 bg-white border-2 ${activeStep === 3 ? 'border-blue-500 bg-blue-100' : 'border-black'} rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 focus:outline-none`}
              onClick={() => handleStepClick(3)}
            >
              <span className="text-lg font-bold">3</span>
            </button>
            <span className="mt-2 text-center font-semibold text-sm">PVG/DBS</span>
            <span className="text-xs text-gray-600">(~30 mins)</span>
          </div>
          
          {/* Arrow */}
          <div className="flex items-center mx-1 mt-10">
            <div className="w-6 h-0 border-t-2 border-black"></div>
            <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-t-transparent border-b-transparent border-l-black"></div>
          </div>
          
          {/* Step 4: Training */}
          <div className="flex flex-col items-center m-2">
            <button 
              className={`w-20 h-20 bg-white border-2 ${activeStep === 4 ? 'border-blue-500 bg-blue-100' : 'border-black'} rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 focus:outline-none`}
              onClick={() => handleStepClick(4)}
            >
              <span className="text-lg font-bold">4</span>
            </button>
            <span className="mt-2 text-center font-semibold text-sm">Mentor Training</span>
            <span className="text-xs text-gray-600">(~3 hours)</span>
          </div>
        </div>
        
        {/* Down arrow connecting rows */}
        <div className="flex justify-center mb-4">
          <div className="flex flex-col items-center">
            <div className="h-8 w-0 border-l-2 border-black"></div>
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-black"></div>
          </div>
        </div>
        
        {/* Second row */}
        <div className="flex flex-wrap justify-center">
          {/* Step 8: Induction (showing in reverse order for flow) */}
          <div className="flex flex-col items-center m-2">
            <button 
              className={`w-20 h-20 bg-white border-2 ${activeStep === 8 ? 'border-blue-500 bg-blue-100' : 'border-black'} rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 focus:outline-none`}
              onClick={() => handleStepClick(8)}
            >
              <span className="text-lg font-bold">8</span>
            </button>
            <span className="mt-2 text-center font-semibold text-sm">Induction</span>
            <span className="text-xs text-gray-600">(~1 hour)</span>
          </div>
          
          {/* Arrow pointing left */}
          <div className="flex items-center mx-1 mt-10">
            <div className="w-0 h-0 border-t-4 border-b-4 border-r-6 border-t-transparent border-b-transparent border-r-black"></div>
            <div className="w-6 h-0 border-t-2 border-black"></div>
          </div>
          
          {/* Step 7: Matching */}
          <div className="flex flex-col items-center m-2">
            <button 
              className={`w-20 h-20 bg-white border-2 ${activeStep === 7 ? 'border-blue-500 bg-blue-100' : 'border-black'} rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 focus:outline-none`}
              onClick={() => handleStepClick(7)}
            >
              <span className="text-lg font-bold">7</span>
            </button>
            <span className="mt-2 text-center font-semibold text-sm">Matching</span>
          </div>
          
          {/* Arrow pointing left */}
          <div className="flex items-center mx-1 mt-10">
            <div className="w-0 h-0 border-t-4 border-b-4 border-r-6 border-t-transparent border-b-transparent border-r-black"></div>
            <div className="w-6 h-0 border-t-2 border-black"></div>
          </div>
          
          {/* Step 6: Approval */}
          <div className="flex flex-col items-center m-2">
            <button 
              className={`w-20 h-20 bg-white border-2 ${activeStep === 6 ? 'border-blue-500 bg-blue-100' : 'border-black'} rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 focus:outline-none`}
              onClick={() => handleStepClick(6)}
            >
              <span className="text-lg font-bold">6</span>
            </button>
            <span className="mt-2 text-center font-semibold text-sm">Approval</span>
          </div>
          
          {/* Arrow pointing left */}
          <div className="flex items-center mx-1 mt-10">
            <div className="w-0 h-0 border-t-4 border-b-4 border-r-6 border-t-transparent border-b-transparent border-r-black"></div>
            <div className="w-6 h-0 border-t-2 border-black"></div>
          </div>
          
          {/* Step 5: Online Safeguarding */}
          <div className="flex flex-col items-center m-2">
            <button 
              className={`w-20 h-20 bg-white border-2 ${activeStep === 5 ? 'border-blue-500 bg-blue-100' : 'border-black'} rounded-full flex items-center justify-center transition-colors hover:bg-blue-50 focus:outline-none`}
              onClick={() => handleStepClick(5)}
            >
              <span className="text-lg font-bold">5</span>
            </button>
            <span className="mt-2 text-center font-semibold text-sm">Safeguarding</span>
            <span className="text-xs text-gray-600">(~30 mins)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorApplicationFlowchart;