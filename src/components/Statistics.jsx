import { useState, useEffect } from "react";
import { getStatistics, getBestScores, getHistory } from "../utils/storage";

const Statistics = () => {
  const [stats, setStats] = useState(null);
  const [bestScores, setBestScores] = useState({});
  const [recentTests, setRecentTests] = useState([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    setStats(getStatistics());
    setBestScores(getBestScores());
    setRecentTests(getHistory().slice(0, 10));
  };

  if (!stats) return null;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Overall Stats */}
      <div className="bg-white rounded-xl sm:rounded-2xl border-2 border-gray-300 p-4 sm:p-6 md:p-8 shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
          <span className="text-3xl sm:text-4xl">📊</span>
          Your Statistics
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          <StatCard
            title="Total Tests"
            value={stats.totalTests}
            icon="🎯"
            color="fuchsia"
          />
          <StatCard
            title="Average WPM"
            value={stats.averageWPM}
            icon="⚡"
            color="purple"
          />
          <StatCard
            title="Best WPM"
            value={stats.bestWPM}
            icon="🚀"
            color="orange"
          />
          <StatCard
            title="Avg Accuracy"
            value={`${stats.averageAccuracy}%`}
            icon="💯"
            color="emerald"
          />
          <StatCard
            title="Words Typed"
            value={stats.totalWordsTyped}
            icon="📝"
            color="pink"
          />
        </div>
      </div>

      {/* Best Scores by Difficulty */}
      <div className="bg-white rounded-xl sm:rounded-2xl border-2 border-gray-300 p-4 sm:p-6 md:p-8 shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
          <span className="text-3xl sm:text-4xl">🏆</span>
          Best Scores
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {["easy", "medium", "hard"].map((difficulty) => {
            const score = bestScores[difficulty];
            return (
              <div
                key={difficulty}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-300 rounded-xl p-4 sm:p-5 hover:shadow-xl hover:border-gray-400 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-semibold capitalize text-gray-900">
                    {difficulty}
                  </span>
                  <span className="text-2xl">
                    {difficulty === "easy"
                      ? "🟢"
                      : difficulty === "medium"
                      ? "🟡"
                      : "🔴"}
                  </span>
                </div>
                {score ? (
                  <>
                    <div className="text-4xl font-bold text-gray-900 mb-1">
                      {score.wpm} WPM
                    </div>
                    <div className="text-sm text-gray-700 font-semibold">
                      {score.accuracy}% accuracy
                    </div>
                    <div className="text-xs text-gray-600 mt-2">
                      {new Date(score.date).toLocaleDateString()}
                    </div>
                  </>
                ) : (
                  <div className="text-gray-600 text-sm font-medium">
                    No tests yet
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Tests */}
      <div className="bg-white rounded-xl sm:rounded-2xl border-2 border-gray-300 p-4 sm:p-6 md:p-8 shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
          <span className="text-3xl sm:text-4xl">📈</span>
          Recent Tests
        </h2>
        {recentTests.length > 0 ? (
          <div className="space-y-2 max-h-[400px] sm:max-h-[600px] overflow-y-auto pr-1 sm:pr-2">
            {recentTests.map((test, index) => (
              <div
                key={test.id}
                className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-4 hover:bg-gray-100 hover:border-gray-300 transition-all"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-gray-600">
                    #{index + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="font-semibold text-sm sm:text-base text-gray-900">
                        {test.wpm} WPM
                      </span>
                      <span className="text-gray-400 hidden sm:inline">•</span>
                      <span className="text-green-600 font-medium text-sm sm:text-base">
                        {test.accuracy}% accuracy
                      </span>
                      <span className="text-gray-400 hidden sm:inline">•</span>
                      <span className="text-xs capitalize px-2 py-0.5 sm:py-1 rounded bg-gray-200 text-gray-700 font-medium">
                        {test.difficulty}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {new Date(test.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-700">
                    {test.wordsTyped} words
                  </div>
                  <div className="text-xs text-gray-600">
                    {test.errors} errors
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center bg-gray-100 border-2 border-gray-300 rounded-xl py-12">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-gray-700 font-semibold text-lg">
              No tests completed yet
            </p>
            <p className="text-gray-600 mt-2">
              Start typing to see your progress!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => {
  const colors = {
    fuchsia:
      "bg-gradient-to-br from-fuchsia-100 to-fuchsia-200 border-fuchsia-400",
    purple: "bg-gradient-to-br from-purple-100 to-purple-200 border-purple-400",
    orange: "bg-gradient-to-br from-orange-100 to-orange-200 border-orange-400",
    emerald:
      "bg-gradient-to-br from-emerald-100 to-emerald-200 border-emerald-400",
    pink: "bg-gradient-to-br from-pink-100 to-pink-200 border-pink-400",
  };

  return (
    <div
      className={`${colors[color]} border-2 rounded-xl p-4 sm:p-6 text-center hover:shadow-xl hover:scale-105 transition-all duration-300`}
    >
      <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">{icon}</div>
      <div className="text-3xl sm:text-4xl font-black mb-1 sm:mb-2 text-gray-900">
        {value}
      </div>
      <div className="text-xs sm:text-sm text-gray-800 font-bold uppercase tracking-wide">
        {title}
      </div>
    </div>
  );
};

export default Statistics;
