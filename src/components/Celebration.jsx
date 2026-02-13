import React, { useState, useEffect } from 'react';

const Celebration = ({ setMessage, setFloatingHearts, setShowChoiceOverlay }) => {
  const [showEnvelope, setShowEnvelope] = useState(false);

  const handleYesClick = () => {
    // Transition to envelope view
    setShowEnvelope(true);
  };

  // Effect to trigger hearts after envelope appears
  useEffect(() => {
    if (showEnvelope) {
      // Wait a moment for the envelope to be visible
      setTimeout(() => {
        setMessage("Yay! 💖 You're officially my Valentine! 💖");
        
        // Trigger floating hearts
        const hearts = [];
        for (let i = 0; i < 60; i++) {
          hearts.push({
            id: Date.now() + i,
            style: {
              left: `${Math.random() * 100}vw`,
              top: `${Math.random() * 100}vh`,
              fontSize: `${Math.random() * 24 + 16}px`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${Math.random() * 4 + 3}s`,
              opacity: `${Math.random() * 0.5 + 0.4}`,
              zIndex: 1000,
            },
          });
        }
        setFloatingHearts(hearts);
        
        setTimeout(() => setFloatingHearts([]), 6000);
        
        // Close overlay after hearts
        setTimeout(() => setShowChoiceOverlay(false), 3000);
      }, 1500); // Wait 1.5 seconds before triggering hearts
    }
  }, [showEnvelope, setMessage, setFloatingHearts, setShowChoiceOverlay]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-pink-50 to-rose-50 flex items-center justify-center z-50 p-4">
      {!showEnvelope ? (
        // First step: Show "Will you be my Valentine?" with Yes/No buttons
       <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 max-w-md w-full text-center shadow-2xl border border-pink-200">
            <h1 className="text-3xl font-bold text-pink-700 mb-4">Will you be my Valentine?</h1>
            <p className="text-gray-600 mb-6 italic">Please say yes huhuhuhuhu 💌</p>
            
            <div className="flex justify-center gap-6">
              <button
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-lg font-bold hover:from-pink-600 hover:to-rose-600 transition-all transform hover:scale-105"
                onClick={handleYesClick}
              >
                Yes
              </button>
              
              <button
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-lg font-bold cursor-not-allowed"
                onMouseEnter={(e) => {
                  const btn = e.target;
                  const container = btn.parentElement;
                  const w = container.offsetWidth;
                  const h = container.offsetHeight;
                  
                  const newX = Math.random() * (w - btn.offsetWidth - 50) + 25;
                  const newY = Math.random() * (h - btn.offsetHeight - 50) + 25;
                  
                  btn.style.position = 'absolute';
                  btn.style.left = `${newX}px`;
                  btn.style.top = `${newY}px`;
                  btn.style.transition = 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)';
                }}
              >
                No
              </button>
            </div>
          </div>
      ) : (
        // Second step: Show the envelope with letter (last prompt)
         <div className="fixed inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-fuchsia-50 flex items-center justify-center z-50 p-4">
      {/* Background: Cute static envelope */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        aria-hidden="true"
      >
        {/* Envelope shape — soft pink, rounded, with details */}
        <div className="relative w-64 h-48 mx-auto mt-10">
          {/* Envelope body */}
          <div className="absolute inset-0 bg-pink-200 rounded-2xl shadow-lg"></div>
          
          {/* Flap (soft triangle) */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[80px] border-r-[80px] border-b-[46px] border-l-transparent border-r-transparent border-b-pink-300"></div>
          
          {/* Heart seal */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-pink-400 text-xl">❤️</div>
          
          {/* Ribbon */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-pink-400 rounded-full"></div>
          
          {/* Corner hearts */}
          <div className="absolute top-3 left-3 text-pink-300 text-lg">♡</div>
          <div className="absolute top-3 right-3 text-pink-300 text-lg">♡</div>
          <div className="absolute bottom-3 left-3 text-pink-300 text-lg">♡</div>
          <div className="absolute bottom-3 right-3 text-pink-300 text-lg">♡</div>
        </div>
      </div>

      {/* Foreground: Letter (paper) with cute design */}
      <div className="relative bg-white rounded-2xl p-6 max-w-md w-full text-center shadow-xl border border-pink-100 overflow-hidden">
        {/* Paper decoration: subtle fold line & border */}
        <div className="absolute top-0 left-0 w-full h-1 bg-pink-100 rounded-t-lg"></div>
        <div className="absolute top-0 left-0 w-1 h-full bg-pink-100 rounded-l-lg"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-pink-100 rounded-b-lg"></div>
        <div className="absolute top-0 right-0 w-1 h-full bg-pink-100 rounded-r-lg"></div>

        {/* Letter content */}
        <div className="relative z-10">
          <div className="flex justify-center mb-4">
            <span className="text-4xl">💌</span>
          </div>
          
          <h2 className="text-xl font-bold text-rose-700 mb-2">HI MYLALABSHONEYBUNCHSUGARPLUM!!</h2>
          
          <p className="text-gray-700 text-sm leading-relaxed mb-5 px-2">
           Thank you for being my valentine this year! 💓<br />
            I LOVE YOUU SOOOOOO MUUUUCHHH!!!!<br />
            Valentines Day:<br />
            • Dress Attire: <bold>Red & Black</bold><br />
            • Dress up beautifully, but only Red & Black!!<br />
            • Be happy and assured that you won't have to think about anything <br />
            • Your presence is enough!!<br />
            <br />
            Happy Valentine’s Day, my forever Valentine. ❤️
          </p>

          <div className="mt-6">
            <div className="text-3xl mb-2">💕</div>
            <div className="text-sm text-gray-500 italic">
              — With all my love, always & forever
            </div>
          </div>
        </div>

        {/* Bottom action buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            className="px-5 py-2.5 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-full text-sm font-bold hover:from-pink-500 hover:to-rose-600 transition-all shadow-md"
          >
            💌 Yes, I'm yours!
          </button>
          
        </div>
      </div>
    </div>
      )}
    </div>
  );
};

export default Celebration;