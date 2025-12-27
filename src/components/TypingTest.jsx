import { useState, useEffect, useRef } from "react";

const TypingTest = ({ difficulty, timeDuration = 60, onComplete }) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typedChars, setTypedChars] = useState([]);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeDuration);
  const [errors, setErrors] = useState(0);
  const [totalCharsTyped, setTotalCharsTyped] = useState(0);
  const [paragraphsCompleted, setParagraphsCompleted] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    // Load first paragraph
    import("../utils/textSamples").then((module) => {
      setCurrentText(module.getRandomText(difficulty));
    });
  }, [difficulty]);

  useEffect(() => {
    setTimeLeft(timeDuration);
  }, [timeDuration]);

  useEffect(() => {
    let interval;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTestComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  useEffect(() => {
    // Focus on container to capture key events
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, []);

  const loadNextParagraph = () => {
    import("../utils/textSamples").then((module) => {
      setCurrentText(module.getNextParagraph(difficulty));
      setCurrentIndex(0);
      setTypedChars([]);
      setParagraphsCompleted((prev) => prev + 1);
    });
  };

  const handleKeyPress = (e) => {
    if (timeLeft === 0) return;

    // Prevent default behavior for all keys
    e.preventDefault();

    // Start test on first keypress
    if (!isActive && e.key.length === 1) {
      setIsActive(true);
    }

    const key = e.key;

    // Handle backspace (only on easy and medium difficulty)
    if (key === "Backspace" && difficulty !== "hard") {
      if (currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
        setTypedChars((prev) => prev.slice(0, -1));
        setTotalCharsTyped((prev) => prev + 1);
      }
      return;
    }

    // Only process printable characters
    if (key.length === 1) {
      const isCorrect = key === currentText[currentIndex];

      if (!isCorrect) {
        setErrors((prev) => prev + 1);
      }

      setTypedChars((prev) => [...prev, { char: key, correct: isCorrect }]);
      setCurrentIndex((prev) => prev + 1);
      setTotalCharsTyped((prev) => prev + 1);

      // Check if paragraph is complete
      if (currentIndex + 1 >= currentText.length) {
        loadNextParagraph();
      }
    }
  };

  const handleTestComplete = () => {
    setIsActive(false);

    const wordsTyped = Math.floor(totalCharsTyped / 5); // Standard: 5 chars = 1 word
    const timeElapsed = (timeDuration - timeLeft) / 60; // in minutes
    const wpm = timeElapsed > 0 ? Math.round(wordsTyped / timeElapsed) : 0;
    const accuracy =
      totalCharsTyped > 0
        ? Math.round(((totalCharsTyped - errors) / totalCharsTyped) * 100)
        : 0;

    const result = {
      wpm,
      accuracy,
      difficulty,
      wordsTyped,
      errors,
      timeSpent: timeDuration - timeLeft,
    };

    onComplete(result);
  };

  const resetTest = () => {
    import("../utils/textSamples").then((module) => {
      setCurrentText(module.getRandomText(difficulty));
      setCurrentIndex(0);
      setTypedChars([]);
      setIsActive(false);
      setTimeLeft(timeDuration);
      setErrors(0);
      setTotalCharsTyped(0);
      setParagraphsCompleted(0);
      containerRef.current?.focus();
    });
  };

  const getCharacterClass = (index) => {
    if (index === currentIndex) {
      return "text-gray-900 border-b-4 border-indigo-600 bg-indigo-100 font-bold";
    }
    if (index < currentIndex && index < typedChars.length) {
      return typedChars[index].correct
        ? "text-green-600 font-semibold"
        : "text-red-600 bg-red-100 font-semibold";
    }
    return "text-gray-800";
  };

  const progress =
    totalCharsTyped > 0
      ? Math.min((currentIndex / currentText.length) * 100, 100)
      : 0;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyPress}
      className="bg-white rounded-xl border-2 border-gray-300 p-8 shadow-sm focus:outline-none focus:border-indigo-500"
    >
      {/* Header Stats */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <div className="flex flex-wrap gap-3">
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg px-4 py-2">
            <div className="text-xs text-indigo-900 font-semibold mb-1">
              Time
            </div>
            <div className="text-2xl font-bold text-indigo-700">
              {timeLeft}s
            </div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2">
            <div className="text-xs text-emerald-900 font-semibold mb-1">
              Accuracy
            </div>
            <div className="text-2xl font-bold text-emerald-700">
              {totalCharsTyped > 0
                ? Math.round(
                    ((totalCharsTyped - errors) / totalCharsTyped) * 100
                  )
                : 0}
              %
            </div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg px-4 py-2">
            <div className="text-xs text-purple-900 font-semibold mb-1">
              WPM
            </div>
            <div className="text-2xl font-bold text-purple-700">
              {isActive && timeDuration - timeLeft > 0
                ? Math.round(
                    totalCharsTyped / 5 / ((timeDuration - timeLeft) / 60)
                  )
                : 0}
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
            <div className="text-xs text-amber-900 font-semibold mb-1">
              Paragraphs
            </div>
            <div className="text-2xl font-bold text-amber-700">
              {paragraphsCompleted}
            </div>
          </div>
        </div>
        <button
          onClick={resetTest}
          className="px-5 py-2.5 text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg transition-all duration-200 flex items-center gap-2 font-semibold"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Reset
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 h-3 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
        <div
          className="h-full bg-indigo-600 transition-all duration-300 shadow-sm"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Text Display */}
      <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-10 mb-4 min-h-[280px] max-h-[400px] overflow-y-auto text-2xl leading-loose select-none break-words">
        {currentText.split("").map((char, index) => (
          <span
            key={index}
            className={`${getCharacterClass(
              index
            )} transition-all duration-100 rounded px-0.5 inline-block`}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>

      {/* Instructions */}
      <div className="mt-4 text-center">
        {!isActive && timeLeft === timeDuration ? (
          <div className="text-sm text-gray-700 font-medium space-y-2">
            <p className="text-lg">👆 Click here and start typing to begin</p>
            {difficulty === "hard" && (
              <p className="text-rose-600 font-bold">
                ⚠️ HARD MODE: No backspace allowed!
              </p>
            )}
          </div>
        ) : isActive ? (
          <div className="text-sm text-gray-600">
            {difficulty === "hard" ? (
              <span className="text-rose-600 font-semibold">
                No backspace - Keep typing!
              </span>
            ) : (
              <span>
                Press{" "}
                <kbd className="px-2 py-1 bg-gray-200 rounded">Backspace</kbd>{" "}
                to correct mistakes
              </span>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default TypingTest;
