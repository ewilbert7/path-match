import React, { useState } from 'react';
import questions from "./questions.json";

const Exercise = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // Track selected answers
  const [isSubmitting, setIsSubmitting] = useState(false); // Track submission state
  const [isSubmitted, setIsSubmitted] = useState(false); // Track if the form is submitted

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleAnswerChange = (questionIndex, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answerIndex, // Store the selected answer for the current question
    });
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true); // Mark the form as submitted
    }, 5000);
  };

  if (isSubmitting) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold text-black">Generating Feedback <br/> <br/> Please wait while the AI analyzes your response </h1>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className=" flex justify-center flex-col mx-auto h-screen w-3/4">
        <div className="shadow-md rounded-lg p-6 py-10 bg-[#cfe7f4] w-md">
            <h1 className="font-bold text-3xl  text-black">Your Feedback</h1>
            <h1 className="text-2xl mt-2 text-left text-black">Your Strengths</h1>
            <p className="text-md mt-3  text-left text-black">Creating a safe space with open-ended questions to encourage sharing, acknowledging feelings and sharing relatable stories, and showing continued support with a thoughtful note are all excellent strategies.</p> 
            <h1 className="text-2xl mt-5 text-left text-black">Areas of Improvement</h1>
            <p className="text-md mt-3  text-left text-black"> Consider proactively addressing potential barriers or underlying issues by also offering resources or practical assistance, and explicitly stating your belief in their capabilities. For example, instead of just sharing stories, you could also help them research pilot training programs or connect them with entrepreneurs. </p>

            
            {/* <p className="text-md mt-3  text-left text-black">Creating a safe space with open-ended questions to encourage sharing, acknowledging feelings and sharing relatable stories, and showing continued support with a thoughtful note are all excellent strategies. Consider proactively addressing potential barriers or underlying issues by also offering resources or practical assistance, and explicitly stating your belief in their capabilities. For example, instead of just sharing stories, you could also help them research pilot training programs or connect them with entrepreneurs. </p> */}
        </div>
        
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full p-4 items-center">
      {/* Display Question */}
      <div className="max-w-2xl w-full">
        <h1 className="text-2xl font-bold mb-6 mt-4 text-black text-center">
          {questions[currentQuestionIndex].question}
        </h1>
      </div>

      {/* Display Answer Options */}
      {questions[currentQuestionIndex].answerOptions.map((answer, index) => (
        <div
          key={index}
          className="flex w-full max-w-2xl py-4 pl-5 m-2 ml-0 space-x-2 border-2 cursor-pointer bg-white/5 border-white/10 rounded-xl"
        >
          <input
            type="radio"
            name={`question-${currentQuestionIndex}`} // Unique name for each question
            className="w-6 h-6 bg-black"
            checked={selectedAnswers[currentQuestionIndex] === index} // Check if this option is selected
            onChange={() => handleAnswerChange(currentQuestionIndex, index)} // Update selected answer
          />
          <p className="ml-6 text-black text-left">
            {Object.values(answer)[0]}
          </p>
        </div>
      ))}

      {/* Next Question or Submit Button */}
      {currentQuestionIndex < questions.length - 1 ? (
        <button
          onClick={handleNextQuestion}
          className="ml-10 text-md w-full md:w-auto font-semibold rounded-full text-[#2c1b58] py-3 px-3 bg-primary hover:text-primary lg:px-14 mr-6 border border-3 border-primary border-[#2c1b58] hover:bg-[#2c1b58] hover:text-white"
        >
          Next Question
        </button>
      ) : (
        <button
          onClick={handleSubmit}
          className="ml-10 text-md w-full md:w-auto font-semibold rounded-full text-white py-3 px-3 bg-[#2c1b58]  lg:px-14 mr-6 border border-primary border-white"
        >
          Submit
        </button>
      )}
    </div>
  );
};

export default Exercise;