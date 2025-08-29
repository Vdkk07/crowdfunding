"use client"
import React, { useState,useEffect } from "react";

function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPhrase, setPhraseIndex] = useState(0);
  
  const phrases = [
    "Transparent Crowdfunding via Blockchain",
    "No Third Party Required for Trust",
    "Value Locked in Smart Contracts",
    "Direct Peer-to-Peer Funding",
    "Decentralized Fundraising Solution"
  ];
  
  useEffect(() => {
    const phrase = phrases[currentPhrase];
    
    if (currentIndex < phrase.length) {
      // Still typing current phrase
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + phrase[currentIndex]);
        setCurrentIndex(prevIndex => prevIndex + 1);
      }, 100);
      
      return () => clearTimeout(timeout);
    } else {
      // Finished typing current phrase, pause before moving to next phrase
      const pauseTimeout = setTimeout(() => {
        setDisplayedText("");
        setCurrentIndex(0);
        setPhraseIndex((currentPhrase + 1) % phrases.length);
      }, 2000);
      
      return () => clearTimeout(pauseTimeout);
    }
  }, [currentIndex, currentPhrase]);

  const commonClasses = {
    link: "text-base font-medium text-gray-900 transition-all duration-200 rounded hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900",
    button: "inline-flex items-center justify-center px-4 py-4 text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900",
    stats: "text-4xl font-bold text-gray-900",
  };

  const artworks = [
    {
      title: "Ely-The Angry Girl",
      img: "https://www.auraui.com/memeimage/nft2.jpg",
      price: "2.00 ETH",
      usd: "$9,394",
    },
    {
      title: "Jenny-Retro Art",
      img: "https://www.auraui.com/memeimage/nft1.jpg",
      price: "1.67 ETH",
      usd: "$7,627",
    },
  
  ];

  return (
    <section className="w-screen h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Navbar */}
     

      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-300 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-pink-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-90 text-5xl items-center font-bold text-center py-10">
      <h1 className="min-h-16 inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
        {displayedText}
        <span className="ml-1 animate-blink">|</span>
      </h1>
        </div>

      {/* Main content */}
      <div className="w-full h-full py-12 sm:py-16 lg:py-20 xl:py-0 flex flex-col lg:flex-row items-center justify-center">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-[1400px] w-full h-full flex flex-col lg:flex-row items-center border-black border-2 rounded-4xl">
          <div className="max-w-md text-center xl:max-w-lg lg:text-left pt-16 lg:pt-0">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-5xl lg:leading-tight">
            Empower Dreams <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">✨ Through Crowdfunding</span>
            </h1>
            <p className="mt-5 text-lg font-medium text-gray-700 lg:mt-8">
            Support innovative projects and bring ideas to life
            </p>
            <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-4 text-sm font-bold text-white bg-gray-900 rounded-full border-transparent hover:bg-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
              >
                Explore Projects
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-4 text-sm font-bold text-gray-900 bg-white rounded-full border border-gray-300 hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
              >
                Start a Campaign
              </a>
            </div>
            <div className="mt-12 lg:mt-16">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            </div>
            <div className="inline-grid grid-cols-2 mt-8 gap-x-12">
              {[
                { label: "Backers", value: "50k+" },
                { label: "Projects Funded", value: "17k+" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-4xl font-bold text-gray-900">{value}</p>
                  <p className="mt-2 text-base font-medium text-gray-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-16 lg:mt-0 lg:w-1/2 flex justify-center">
            <div className="relative w-full ">
              <div className="flex gap-8 p-4">
                {artworks.map((art, index) => (
                  <div 
                    key={index} 
                    className={`transform transition-all duration-500 ${
                      activeIndex === index 
                        ? "scale-100 opacity-100" 
                        : "scale-90 opacity-70"
                    } flex-none w-full sm:w-2/3 lg:w-full max-w-sm`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <div className="overflow-hidden bg-white rounded-xl shadow-xl transform transition-all duration-300 hover:translate-y--2 hover:shadow-2xl">
                      <div className="relative aspect-square">
                        <img className="object-cover w-full h-full" src={art.img} alt={art.title} />
                        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-gray-900">
                          {art.price}
                        </div>
                      </div>
                      <div className="p-6">
                        <p className="text-xl font-bold text-gray-900">{art.title}</p>
                        <div className="mt-4 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                              Total Amount
                            </p>
                            <div className="flex items-end mt-1">
                              <p className="text-lg font-bold text-gray-900">{art.price}</p>
                              {art.usd && (
                                <p className="ml-2 text-sm font-medium text-gray-500">({art.usd})</p>
                              )}
                            </div>
                          </div>
                          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                            <span className="text-xs font-medium">🔥</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 mt-6 gap-x-4">
                          <a
                            href="#"
                            className="inline-flex items-center justify-center px-4 py-3 text-sm font-bold text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                          >
                            View Campaign
                          </a>
                          <a
                            href="#"
                            className="inline-flex items-center justify-center px-4 py-3 text-sm font-bold text-gray-900 bg-transparent border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                          >
                            Donate
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Navigation dots */}
              <div className="flex justify-center mt-8 space-x-2">
                {artworks.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      activeIndex === index ? "bg-gray-900" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;