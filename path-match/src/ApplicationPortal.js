import React from 'react';

const Flowchart = () => {
  return (
    <>
      
      <div className="flex justify-center items-center h-screen">
        {/* Main Container */}
        <div className="flex space-x-24">
          {/* Circle for Application */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-white border-2 border-black rounded-full flex items-center justify-center">
              <span className="text-lg font-bold">Q</span>
            </div>
            <span className="mt-4 text-xl font-semibold">Application</span>
          </div>

          {/* Arrow */}
          <div className="flex flex-col items-center">
            <div className="w-0 h-16 border-l-2 border-black"></div>
          </div>

          {/* Circle for Jobs */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-white border-2 border-black rounded-full flex items-center justify-center">
              <span className="text-lg font-bold">2</span>
            </div>
            <span className="mt-4 text-xl font-semibold">Jobs</span>
          </div>

          {/* Arrow */}
          <div className="flex flex-col items-center">
            <div className="w-0 h-16 border-l-2 border-black"></div>
          </div>

          {/* Circle for Interview */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-white border-2 border-black rounded-full flex items-center justify-center">
              <span className="text-lg font-bold">I</span>
            </div>
            <span className="mt-4 text-xl font-semibold">Interview</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Flowchart;
