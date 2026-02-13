import React from "react";

const HowToPlayOverlay = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl max-w-md w-full border border-pink-500/30 shadow-2xl overflow-hidden">
        {/* Close button */}

        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-pink-600 to-rose-700 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">How To Play</h2>
            <p className="text-pink-100">Guess the word in 6 tries.</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close instructions"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Rules */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white">Rules</h3>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li className="flex items-start">
                <span className="text-pink-400 mr-2">•</span>
                <span>Each guess must be a valid 3-letter word.</span>
              </li>
              <li className="flex items-start">
                <span className="text-pink-400 mr-2">•</span>
                <span>
                  The color of the tiles will show how close your guess was to
                  the word.
                </span>
              </li>
            </ul>
          </div>

          {/* Examples */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Examples</h3>

            {/* Example 1: Correct letter */}
            <div className="mb-4">
              <div className="flex gap-1 mb-2">
                <div className="w-10 h-10 bg-green-500 border-2 border-green-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  Y
                </div>
                <div className="w-10 h-10 bg-gray-700 border-2 border-gray-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  E
                </div>
                <div className="w-10 h-10 bg-gray-700 border-2 border-gray-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  S
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Y is in the word and in the correct spot.
              </p>
            </div>

            {/* Example 2: Present letter */}
            <div className="mb-4">
              <div className="flex gap-1 mb-2">
                <div className="w-10 h-10 bg-gray-700 border-2 border-gray-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  E
                </div>
                <div className="w-10 h-10 bg-yellow-500 border-2 border-yellow-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  Y
                </div>
                <div className="w-10 h-10 bg-gray-700 border-2 border-gray-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  S
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Y is in the word but in the wrong spot.
              </p>
            </div>

            {/* Example 3: Absent letter */}
            <div className="mb-4">
              <div className="flex gap-1 mb-2">
                <div className="w-10 h-10 bg-gray-700 border-2 border-gray-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  N
                </div>
                <div className="w-10 h-10 bg-gray-700 border-2 border-gray-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  O
                </div>
                <div className="w-10 h-10 bg-gray-700 border-2 border-gray-600 rounded flex items-center justify-center text-white font-bold text-lg">
                  O
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                N, O, and O are not in the word in any spot.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HowToPlayOverlay;
