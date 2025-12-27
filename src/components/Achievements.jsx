import { useState, useEffect } from "react";
import { getAllAchievements, getAchievements } from "../utils/storage";

const Achievements = () => {
  const [allAchievements, setAllAchievements] = useState([]);
  const [unlockedIds, setUnlockedIds] = useState([]);

  useEffect(() => {
    setAllAchievements(getAllAchievements());
    setUnlockedIds(getAchievements());
  }, []);

  const unlockedCount = unlockedIds.length;
  const totalCount = allAchievements.length;
  const progress = totalCount > 0 ? (unlockedCount / totalCount) * 100 : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl border-2 border-gray-300 p-4 sm:p-6 md:p-8 shadow-lg">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            🏆 Achievements
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg font-semibold mb-3 sm:mb-4 px-2">
            Unlock achievements by completing challenges and improving your
            typing skills!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <div className="text-xl sm:text-2xl font-bold">
              {unlockedCount} / {totalCount}
            </div>
            <div className="flex-1 w-full sm:max-w-xs h-3 sm:h-4 bg-gray-200 rounded-full overflow-hidden border-2 border-gray-300">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 shadow-lg"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-sm text-gray-400">{Math.round(progress)}%</div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {allAchievements.map((achievement) => {
            const isUnlocked = unlockedIds.includes(achievement.id);
            return (
              <div
                key={achievement.id}
                className={`relative p-4 sm:p-6 rounded-xl border transition-all duration-300 ${
                  isUnlocked
                    ? "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/50 shadow-lg shadow-yellow-500/20"
                    : "bg-white/5 border-white/10 opacity-60"
                }`}
              >
                {isUnlocked && (
                  <div className="absolute top-2 right-2">
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      ✓ Unlocked
                    </span>
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <div className={`text-5xl ${!isUnlocked && "grayscale"}`}>
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h3
                      className={`text-xl font-bold mb-1 ${
                        isUnlocked ? "text-gray-900" : "text-gray-500"
                      }`}
                    >
                      {achievement.name}
                    </h3>
                    <p
                      className={`text-sm ${
                        isUnlocked ? "text-gray-700" : "text-gray-400"
                      }`}
                    >
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Achievements;
