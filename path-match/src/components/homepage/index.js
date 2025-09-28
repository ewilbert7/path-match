import React, { useState } from 'react';
import Offer from './offer';
import ApplicationProcess from './applicationprocess';

 const Homepage = () => {
     const [activeIndex, setActiveIndex] = useState(0);
 
     const cards = [
         {
             title: "Mona's Story",
             description: "At the meetings that decided where I would live, there were regularly physical fights amongst my family. I still got sent back to them each time. My mum struggled with alcoholism when I was growing up, but I was only a child and really didn’t understand it. I was put into kinship care with my Gran when I was 8 years old, and was also split up from my sisters who lived with my other Gran. I couldn’t see them without official supervision or notice.",
             image: "/person1.png",
             url: "https://mcrpathways.org/monas-story/"
         },
         {
             title: "Rodrigo's Story",
             description: "I arrived in the UK with no English. I only had my older brother to look after me. My country was a very corrupt place. Me and my brothers were fleeing the army as he was a protester, which was against the law. When I arrived in the UK it was like an interrogation. They kept asking me the same questions over and over. I was scared and looking for help. We were fleeing imminent danger and kept getting told reasons why we should be sent back.",
             image: "/person2.png", 
             url: "https://mcrpathways.org/rodrigos-story/"
         },
         {
             title: "Person1's Story",
             description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed mollis, nisl sed dictum finibus, nunc velit pellentesque enim, vitae ultricies magna dolor at nibh. Praesent scelerisque turpis ut purus ultrices, quis accumsan magna pulvinar. Nulla sit amet nisi id nibh egestas vestibulum. Integer congue gravida suscipit. Praesent vitae nisl ornare, mattis eros elementum, sagittis ex. Cras luctus dictum nulla et eleifend. Donec sit amet libero sit.",
             image: "/person3.png",
             url: "https://mcrpathways.org/monas-story/"
         },
         {
            title: "Person2's Story",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed mollis, nisl sed dictum finibus, nunc velit pellentesque enim, vitae ultricies magna dolor at nibh. Praesent scelerisque turpis ut purus ultrices, quis accumsan magna pulvinar. Nulla sit amet nisi id nibh egestas vestibulum. Integer congue gravida suscipit. Praesent vitae nisl ornare, mattis eros elementum, sagittis ex. Cras luctus dictum nulla et eleifend. Donec sit amet libero sit.",
            image: "/person4.png",
            url: "https://mcrpathways.org/rodrigos-story/"
        },
     ];
 
     const handlePrev = () => {
         setActiveIndex((prevIndex) => (prevIndex === 0 ? cards.length - 1 : prevIndex - 1));
     };
 
     const handleNext = () => {
         setActiveIndex((prevIndex) => (prevIndex === cards.length - 1 ? 0 : prevIndex + 1));
     };
 
     return (
         <div className="flex flex-col items-center min-h-screen min-w-screen">

             {/* Hero Section */}
             <section id="home-section" className='min-w-full bg-[#cfe7f4] lg:py-8'>
                 <div className="lg:mx-20 min-w-screen items-center">
                     <div className='grid grid-cols-1 lg:grid-cols-8 items-center'>
                         <div className='col-span-7'>
                             <h1 className="md:text-3xl lg:text-5xl font-semibold mb-10 text-black lg:text-start text-center">
                             Be a part of something bigger <br/>than yourself
                             </h1>
                             <p className='text-black lg:text-xl font-normal mb-10 lg:text-start text-center'>MCR Pathways was founded in 2007 to address the gap in life-chances and educational <br/>outcomes, between care-experienced young people and their peers. The MCR charity <br/>was established to support young people who have experienced disadvantage and help them <br/> realise their full potential through education.</p>
                             <div className='md:flex align-middle justify-center lg:justify-start'>
                                 <a href='#offer-section' className='text-xl w-full md:w-auto font-semibold rounded-full text-[#2b88ba] py-5 px-6 bg-primary hover:text-primary lg:px-14 mr-6 border border-2 border-primary border-[#2b88ba] hover:bg-[#2b88ba] hover:text-white'>Learn More</a>
                                 <a href='/signup' className='text-xl w-full md:w-auto font-semibold rounded-full text-white bg-[#2b88ba] py-5 px-6 bg-primary hover:text-primary lg:px-14 mr-6 border border-2 border-primary border-[#2b88ba] hover:border-white'>Join Us</a>
                                 {/* <a href='#about-section' className='flex border w-full md:w-auto mt-5 md:mt-0 border-primary justify-center rounded-full text-xl font-medium items-center py-5 px-10 text-primary hover:text-white hover:bg-primary'>Explore now</a> */}
                             </div>
                         </div>
                         <div className=''>
                             {/* <div className=' bg-white p-2 gap-5 items-centerrounded-xl absolute'> */}
                                 <img src={"/hero.png"} className="max-w-lg lg:float-right" alt="mentor-mentee interaction cartoon"/>
                                 {/* <p className='text-lg font-normal'>More than 500+ <br /> recipes.</p> */}
                             {/* </div> */}
                             {/* <Image src="/images/hero/banner-image.png" alt="nothing" width={1000} height={805} /> */}
                         </div>
                     </div>
                 </div>
             </section>

             {/* Carousel */}
             <section id="testimonial-section" className="pt-8 px-10">
                <h1 className="md:text-3xl lg:text-5xl font-semibold mb-10 text-black  text-center">Impact Stories</h1>
                <div className="relative min-w-lg mt-8 mx-10">
                    {/* Left Button */}
                    <button
                        onClick={handlePrev}
                        className="ml-2 lg:ml-15 absolute left-0 top-1/2 w-10 transform -translate-y-1/2 bg-gray-300 p-2 rounded-full shadow-md hover:bg-[#2c1b58] hover:text-white"
                    >
                        &#8592;
                    </button>
    
                    {/* Active Card */}
                <div className="p-4 py-10 bg-gray-100 rounded-lg shadow-md flex items-center lg:mx-20">
                    {/* Text Content */}
                    <div className="flex-1 text-left">
                            <h2 className="text-xl font-bold ml-10 mb-4">{cards[activeIndex].title}</h2>
                            <p className="text-gray-700 mb-10 mx-10">{cards[activeIndex].description}</p>
                            <a href={cards[activeIndex].url} rel="noreferrer" target="_blank" className='ml-10 text-md w-full md:w-auto font-semibold rounded-full text-[#2c1b58] py-3 px-3 bg-primary hover:text-primary lg:px-14 mr-6 border border-primary border-[#2c1b58] hover:bg-[#2c1b58] hover:text-white'>Learn More</a>
                        </div>
    
                        {/* Image */}
                        <div className="flex-shrink-0ml-4 mr-10">
                            <img
                                src={cards[activeIndex].image}
                                alt={cards[activeIndex].title}
                                className="w-40 h-40 object-cover rounded-lg"
                            />
                        </div>
                        
                    </div>
    
    
    
                    {/* Right Button */}
                    <button
                        onClick={handleNext}
                        className="mr-2 absolute right-0 top-1/2 w-10 transform -translate-y-1/2 bg-gray-300 p-2 rounded-full shadow-md hover:bg-[#2c1b58] hover:text-white"
                    >
                        &#8594;
                    </button>
    
                    {/* Dots Navigation */}
                    <div className="flex justify-center mt-4 space-x-2">
                        {cards.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`w-3 h-3 rounded-full ${
                                    activeIndex === index ? 'bg-[#2c1b58]' : 'bg-gray-400'
                                }`}
                            ></button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Offer Section */}
            <section id="offer-section" className='min-w-full pt-20'>
                <Offer/>
            </section>

            {/* Application Process Section */}
            <section id="app-process-section" className='min-w-full'>
                <ApplicationProcess/>
            </section>
         </div>
 
 
     );
 };
 
 export default Homepage;
