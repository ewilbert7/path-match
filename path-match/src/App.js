import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './components/homepage';
import Exercise from './components/exercise';
// import Offer from './components/homepage/offer';
// import ApplicationProcess from './components/homepage/applicationprocess';
import Navbar from './Navbar';
// import ApplicationProcess from './ApplicationProcess';
// import Offer from './Offer';
import Footer from './components/homepage/footer';
import Signup from './components/signup';
// import ApplicationPortal from './ApplicationPortal';
import MentorMenteeDashboard from './components/mentor/MentorMenteeDashboard';
import ApplicationPortal from './components/ApplicationPortal'; // Corrected import

function App() {
  return (
    <Router>
      <div className="App flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Homepage />
                {/* <Offer />  */}
                {/* <ApplicationProcess />  */}
              </>
            } />
            <Route path="/signup" element={<Signup />} />
            <Route path="/applicationportal" element={<ApplicationPortal />} />
            <Route path="/mentor-mentee-dashboard" element={<MentorMenteeDashboard />} />
            <Route path="/exercise" element={<Exercise />} />
            <Route path="/application" element={<ApplicationPortal />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
