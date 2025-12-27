import { useEffect, useState } from "react";

const ResultModal = ({ result, onClose, onRetry, newAchievements }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  const getWPMRating = (wpm) => {
    if (wpm >= 100)
      return {
        text: "LEGENDARY!",
        emoji: "🔥",
        color: "from-orange-500 to-red-500",
        textColor: "text-orange-600",
      };
    if (wpm >= 75)
      return {
        text: "EXCELLENT!",
        emoji: "⚡",
        color: "from-purple-500 to-indigo-500",
        textColor: "text-purple-600",
      };
    if (wpm >= 50)
      return {
        text: "GREAT JOB!",
        emoji: "🎯",
        color: "from-blue-500 to-cyan-500",
        textColor: "text-blue-600",
      };
    if (wpm >= 30)
      return {
        text: "Good Work!",
        emoji: "💪",
        color: "from-green-500 to-emerald-500",
        textColor: "text-green-600",
      };
    return {
      text: "Keep Going!",
      emoji: "📈",
      color: "from-gray-400 to-gray-500",
      textColor: "text-gray-600",
    };
  };

  const rating = getWPMRating(result.wpm);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
      <div
        className={`bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-all duration-500 shadow-2xl border-2 border-gray-200 relative ${
          show ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 transition-all duration-200 group"
          aria-label="Close"
        >
          <svg
            className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header with celebration */}
        <div className="text-center mb-6 md:mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${rating.color} rounded-full mb-4 shadow-lg animate-bounce">
            <span className="text-3xl md:text-4xl">{rating.emoji}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {rating.text}
          </h2>
          <p className="text-gray-600 text-base md:text-lg">Test Complete!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-indigo-100 border-2 border-indigo-300 rounded-2xl p-4 md:p-6 text-center group hover:shadow-xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-full -mr-10 -mt-10"></div>
            <div className="text-xs md:text-sm font-bold text-indigo-900 mb-1 md:mb-2 uppercase tracking-wide">
              Words/Min
            </div>
            <div className="text-3xl md:text-5xl font-black text-indigo-600 mb-1">
              {result.wpm}
            </div>
            <div className="text-xs text-indigo-600 font-semibold">WPM</div>
          </div>
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-emerald-100 border-2 border-emerald-300 rounded-2xl p-4 md:p-6 text-center group hover:shadow-xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full -mr-10 -mt-10"></div>
            <div className="text-xs md:text-sm font-bold text-emerald-900 mb-1 md:mb-2 uppercase tracking-wide">
              Accuracy
            </div>
            <div className="text-3xl md:text-5xl font-black text-emerald-600 mb-1">
              {result.accuracy}%
            </div>
            <div className="text-xs text-emerald-600 font-semibold">
              Correct
            </div>
          </div>
          <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-2xl p-4 md:p-6 text-center group hover:shadow-xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full -mr-10 -mt-10"></div>
            <div className="text-xs md:text-sm font-bold text-purple-900 mb-1 md:mb-2 uppercase tracking-wide">
              Words
            </div>
            <div className="text-3xl md:text-5xl font-black text-purple-600 mb-1">
              {result.wordsTyped}
            </div>
            <div className="text-xs text-purple-600 font-semibold">Typed</div>
          </div>
          <div className="relative overflow-hidden bg-gradient-to-br from-rose-50 to-rose-100 border-2 border-rose-300 rounded-2xl p-4 md:p-6 text-center group hover:shadow-xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-rose-500/10 rounded-full -mr-10 -mt-10"></div>
            <div className="text-xs md:text-sm font-bold text-rose-900 mb-1 md:mb-2 uppercase tracking-wide">
              Errors
            </div>
            <div className="text-3xl md:text-5xl font-black text-rose-600 mb-1">
              {result.errors}
            </div>
            <div className="text-xs text-rose-600 font-semibold">Mistakes</div>
          </div>
        </div>

        {/* Achievements */}
        {newAchievements && newAchievements.length > 0 && (
          <div className="mb-8 bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-300 rounded-2xl p-5 shadow-lg">
            <h3 className="text-amber-900 font-bold mb-3 flex items-center gap-2 text-lg">
              <span className="text-3xl animate-bounce">🎉</span>
              <span>New Achievements!</span>
            </h3>
            <div className="space-y-3">
              {newAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-center gap-3 bg-white rounded-xl p-3 border border-amber-200"
                >
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <div className="font-bold text-gray-900">
                      {achievement.name}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {achievement.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
          <button
            onClick={onRetry}
            className="flex-1 px-4 md:px-6 py-3 md:py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-xl font-bold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 text-sm md:text-base"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5"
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
            Try Again
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 md:px-6 py-3 md:py-4 bg-white hover:bg-gray-50 border-2 border-gray-300 hover:border-gray-400 text-gray-700 rounded-xl font-bold transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm md:text-base"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            View Stats
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultModal;
