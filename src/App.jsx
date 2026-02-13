import React, { useState, useEffect, useCallback } from "react";
import HowToPlayOverlay from "./components/HowToPlay";
import Celebration from "./components/Celebration";

const App = () => {
  const [currentRow, setCurrentRow] = useState(0);
  const [currentCol, setCurrentCol] = useState(0);
  const [currentGuess, setCurrentGuess] = useState("");
  const [grid, setGrid] = useState(
    Array(6) // Changed from 4 to 6 for 6 tries
      .fill()
      .map(() => Array(3).fill("")), // Fixed word length to 3
  );
  const [tileStatuses, setTileStatuses] = useState(
    Array(6) // Changed from 4 to 6 for 6 tries
      .fill()
      .map(() => Array(3).fill("")), // Fixed word length to 3
  );
  const [message, setMessage] = useState(
    "Goodluck mylalabshoneybunchsugarplum!!",
  );
  const [showSuccess, setShowSuccess] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [guessedLetters, setGuessedLetters] = useState({});
  const [showInstructions, setShowInstructions] = useState(true);
  const [showChoiceOverlay, setShowChoiceOverlay] = useState(false);

  const targetWord = "YES";

  const checkGuess = useCallback(
    (guess, row) => {
      const guessArray = guess.toUpperCase().split("");
      const targetArray = targetWord.split("");

      const newStatuses = [...tileStatuses];
      const usedTargetLetters = [...targetArray];
      const newGuessedLetters = { ...guessedLetters };

      // First pass: mark exact matches (green)
      for (let i = 0; i < 3; i++) {
        if (guessArray[i] === targetArray[i]) {
          newStatuses[row][i] = "bg-green-500 border-green-500 text-white";
          usedTargetLetters[i] = null;
          newGuessedLetters[guessArray[i]] =
            "bg-green-500 border-green-500 text-white";
        }
      }

      // Second pass: mark present letters (yellow)
      for (let i = 0; i < 3; i++) {
        if (!newStatuses[row][i].includes("green")) {
          const targetIndex = usedTargetLetters.indexOf(guessArray[i]);
          if (targetIndex !== -1) {
            newStatuses[row][i] = "bg-yellow-500 border-yellow-500 text-white";
            usedTargetLetters[targetIndex] = null;
            if (
              !newGuessedLetters[guessArray[i]] ||
              !newGuessedLetters[guessArray[i]].includes("green")
            ) {
              newGuessedLetters[guessArray[i]] =
                "bg-yellow-500 border-yellow-500 text-white";
            }
          } else {
            newStatuses[row][i] = "bg-gray-500 border-gray-500 text-white";
            if (!newGuessedLetters[guessArray[i]]) {
              newGuessedLetters[guessArray[i]] =
                "bg-gray-500 border-gray-500 text-white";
            }
          }
        }
      }

      setTileStatuses(newStatuses);
      setGuessedLetters(newGuessedLetters);
      return newStatuses[row].every((status) => status.includes("green"));
    },
    [targetWord, tileStatuses, guessedLetters],
  );

  const handleKeyPress = (key) => {
    if (showSuccess) return;

    if (key === "ENTER") {
      if (currentCol === 3) {
        const isCorrect = checkGuess(currentGuess, currentRow);
        if (isCorrect) {
          setMessage("Yes! 💖 You said YES! 💖");
          setShowSuccess(true);
          setTimeout(() => {
            triggerCelebration();
          }, 500);
        } else {
          if (currentRow == 2) {
            setCurrentRow((prev) => prev + 1);
            setCurrentCol(0);
            setCurrentGuess("");
            setMessage('Hint: "Will you be my Valentine?"');
          }
          else if (currentRow < 5) {
            setCurrentRow((prev) => prev + 1);
            setCurrentCol(0);
            setCurrentGuess("");
          } else {
            setMessage('Try ka ulit love, basta ang Hint ay "Will you be my Valentine?"');
            resetGame();
          }
        }
      }
    } else if (key === "BACKSPACE") {
      if (currentCol > 0) {
        const newGrid = [...grid];
        const letterToRemove = newGrid[currentRow][currentCol - 1];
        newGrid[currentRow][currentCol - 1] = "";
        setGrid(newGrid);
        setCurrentCol((prev) => prev - 1);
        setCurrentGuess((prev) => prev.slice(0, -1));

        // Reset letter status if it was only guessed once
        const remainingLetters =
          grid[currentRow].filter((letter) => letter !== "").join("") +
          currentGuess.slice(0, -1);
        if (!remainingLetters.includes(letterToRemove)) {
          setGuessedLetters((prev) => {
            const newLetters = { ...prev };
            if (
              newLetters[letterToRemove] &&
              !newLetters[letterToRemove].includes("green")
            ) {
              delete newLetters[letterToRemove];
            }
            return newLetters;
          });
        }
      }
    } else if (/[A-Z]/.test(key) && currentCol < 3) {
      const newGrid = [...grid];
      newGrid[currentRow][currentCol] = key;
      setGrid(newGrid);
      setCurrentCol((prev) => prev + 1);
      setCurrentGuess((prev) => prev + key);
    }
  };

  const resetGame = () => {
    setCurrentRow(0);
    setCurrentCol(0);
    setCurrentGuess("");
    setGrid(
      Array(6) // Changed from 3 to 6 for 6 tries
        .fill()
        .map(() => Array(3).fill("")), // Fixed word length to 3
    );
    setTileStatuses(
      Array(6) // Changed from 3 to 6 for 6 tries
        .fill()
        .map(() => Array(3).fill("")), // Fixed word length to 3
    );
    setGuessedLetters({});
    setShowSuccess(false);
  };

  const triggerCelebration = () => {
    const hearts = [];
    for (let i = 0; i < 50; i++) {
      hearts.push({
        id: Date.now() + i,
        style: {
          left: `${Math.random() * 100}vw`,
          top: `${Math.random() * 100}vh`, // Random vertical position
          animationDelay: `${Math.random() * 2}s`,
          fontSize: `${Math.random() * 30 + 20}px`,
          animationDuration: `${Math.random() * 3 + 3}s`,
          opacity: `${Math.random() * 0.5 + 0.5}`,
          zIndex: 1000,
        },
      });
    }
    setFloatingHearts(hearts);

    setTimeout(() => {
      setFloatingHearts([]);
      setMessage("You said Yes? But for clarity");
      setShowChoiceOverlay(true);
    }, 3000);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (e.key === "Backspace") {
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentCol, currentRow, currentGuess, showSuccess]);

  const renderTiles = () => {
    return grid.map((row, rowIndex) => (
      <div key={rowIndex} className="flex gap-1.5 justify-center">
        {row.map((letter, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            className={`w-18 h-18 border-4 rounded-md flex items-center justify-center text-4xl font-bold transition-all duration-300 ${
              tileStatuses[rowIndex][colIndex] || "border-pink-500 bg-white"
            } ${
              rowIndex === currentRow && colIndex === currentCol && !showSuccess
                ? "ring-2 ring-pink-300"
                : ""
            }`}
          >
            {letter}
          </div>
        ))}
      </div>
    ));
  };

  const renderKeyboard = () => {
    const firstRow = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
    const secondRow = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
    const thirdRow = ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"];

    return (
      <div className="flex flex-col gap-1 mb-8">
        <div className="flex gap-1 justify-center">
          {firstRow.map((letter) => (
            <button
              key={letter}
              className={`px-3 py-3 text-lg font-bold rounded-sm cursor-pointer transition-all duration-200 min-w-10 h-14 flex items-center justify-center ${
                guessedLetters[letter] ||
                "bg-white border-2 border-pink-500 hover:bg-pink-500 hover:text-white"
              }`}
              onClick={() => handleKeyPress(letter)}
              disabled={showSuccess}
            >
              {letter}
            </button>
          ))}
        </div>

        <div className="flex gap-1 justify-center">
          {secondRow.map((letter) => (
            <button
              key={letter}
              className={`px-3 py-3 text-lg font-bold rounded-sm cursor-pointer transition-all duration-200 min-w-10 h-14 flex items-center justify-center ${
                guessedLetters[letter] ||
                "bg-white border-2 border-pink-500 hover:bg-pink-500 hover:text-white"
              }`}
              onClick={() => handleKeyPress(letter)}
              disabled={showSuccess}
            >
              {letter}
            </button>
          ))}
        </div>

        <div className="flex gap-1 justify-center">
          <button
            key="ENTER"
            className={`px-4 py-3 text-sm font-bold rounded-sm cursor-pointer transition-all duration-200 min-w-16 h-14 flex items-center justify-center ${
              guessedLetters["ENTER"] ||
              "bg-green-500 text-white hover:bg-green-600"
            }`}
            onClick={() => handleKeyPress("ENTER")}
            disabled={showSuccess}
          >
            ENTER
          </button>

          {thirdRow.slice(1, -1).map((letter) => (
            <button
              key={letter}
              className={`px-3 py-3 text-lg font-bold rounded-sm cursor-pointer transition-all duration-200 min-w-10 h-14 flex items-center justify-center ${
                guessedLetters[letter] ||
                "bg-white border-2 border-pink-500 hover:bg-pink-500 hover:text-white"
              }`}
              onClick={() => handleKeyPress(letter)}
              disabled={showSuccess}
            >
              {letter}
            </button>
          ))}

          <button
            key="BACKSPACE"
            className={`px-4 py-3 text-sm font-bold rounded-sm cursor-pointer transition-all duration-200 min-w-16 h-14 flex items-center justify-center ${
              guessedLetters["BACKSPACE"] ||
              "bg-red-500 text-white hover:bg-red-600"
            }`}
            onClick={() => handleKeyPress("BACKSPACE")}
            disabled={showSuccess}
          >
            ⌫
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen flex justify-center items-center p-5 font-sans relative overflow-x-hidden ${
      showSuccess 
        ? 'animate-gradient-transition' 
        : 'bg-white'
    }`}>
      {floatingHearts.map((heart) => (
        <div
          key={heart.id}
          className="fixed pointer-events-none animate-float"
          style={{
            ...heart.style,
            '--duration': `${heart.style.animationDuration}`,
            '--startX': `${Math.random() > 0.5 ? '-' : ''}${Math.random() * 100}px`,
            '--endX': `${Math.random() > 0.5 ? '-' : ''}${Math.random() * 200}px`,
            '--startY': `${Math.random() > 0.5 ? '-' : ''}${Math.random() * 100}px`,
            '--endY': `${Math.random() > 0.5 ? '-' : ''}${Math.random() * 200}px`,
            '--rotate': `${Math.random() * 360}deg`,
          }}
        >
          ❤️
        </div>
      ))}

      <style>{`
        @keyframes float {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: translate(var(--startX), var(--startY)) rotate(calc(var(--rotate) / 2));
            opacity: 0.8;
          }
          100% {
            transform: translate(var(--endX), var(--endY)) rotate(var(--rotate));
            opacity: 0;
          }
        }
        .animate-float {
          animation: float var(--duration, 5s) linear forwards;
        }
        @keyframes gradient-transition {
          0% {
            background-color: white;
          }
          100% {
            background: linear-gradient(to bottom right, #fce7f3, #fee2e2, #fce7f3);
          }
        }
        .animate-gradient-transition {
          animation: gradient-transition 1s ease-in-out forwards;
        }
      `}</style>

      <div className="max-w-2xl w-full bg-white/95 backdrop-blur-sm rounded-xl py-2 px-10 text-center  relative overflow-hidden">
        <div className="mb-8 relative"></div>
        <div className="my-8">
          <div className="flex flex-col gap-1.5 max-w-xs mx-auto mb-4">
            {renderTiles()}
          </div>
          <div className="text-sm font-bold text-pink-600 min-h-6 animate-pulse mb-6">
            {message}
          </div>
          {renderKeyboard()}
        </div>
      </div>

      <HowToPlayOverlay
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
      />


      {showChoiceOverlay && (
        <Celebration
          setMessage={setMessage}
          setShowChoiceOverlay={setShowChoiceOverlay}
          setFloatingHearts={setFloatingHearts}
        />
      )}
    </div>
  );
};

export default App;