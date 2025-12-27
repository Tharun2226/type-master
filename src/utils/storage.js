// Local Storage utility functions
const STORAGE_KEYS = {
  HISTORY: "typemaster_history",
  BEST_SCORES: "typemaster_best_scores",
  SETTINGS: "typemaster_settings",
  ACHIEVEMENTS: "typemaster_achievements",
};

// Save test result to history
export const saveTestResult = (result) => {
  const history = getHistory();
  const newEntry = {
    ...result,
    id: Date.now(),
    timestamp: new Date().toISOString(),
  };

  history.unshift(newEntry);

  // Keep only last 50 results
  if (history.length > 50) {
    history.splice(50);
  }

  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  updateBestScores(result);
  checkAchievements(result);

  return newEntry;
};

// Get test history
export const getHistory = () => {
  const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
  return data ? JSON.parse(data) : [];
};

// Update best scores
const updateBestScores = (result) => {
  const bestScores = getBestScores();
  const { difficulty, wpm, accuracy } = result;

  if (!bestScores[difficulty] || wpm > bestScores[difficulty].wpm) {
    bestScores[difficulty] = { wpm, accuracy, date: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEYS.BEST_SCORES, JSON.stringify(bestScores));
  }
};

// Get best scores
export const getBestScores = () => {
  const data = localStorage.getItem(STORAGE_KEYS.BEST_SCORES);
  return data ? JSON.parse(data) : {};
};

// Settings management
export const getSettings = () => {
  const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return data
    ? JSON.parse(data)
    : {
        theme: "dark",
        soundEnabled: true,
        difficulty: "medium",
        testDuration: 60,
      };
};

export const saveSettings = (settings) => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
};

// Achievements system
const ACHIEVEMENTS = [
  {
    id: "first_test",
    name: "First Steps",
    description: "Complete your first typing test",
    icon: "🎯",
  },
  {
    id: "speed_demon_25",
    name: "Getting Started",
    description: "Reach 25 WPM",
    icon: "🐢",
  },
  {
    id: "speed_demon_45",
    name: "Speed Demon",
    description: "Reach 45 WPM",
    icon: "⚡",
  },
  {
    id: "speed_demon_60",
    name: "Lightning Fast",
    description: "Reach 60 WPM",
    icon: "⚡⚡",
  },
  {
    id: "speed_demon_80",
    name: "Sonic Speed",
    description: "Reach 80 WPM",
    icon: "🚀",
  },
  {
    id: "perfect_accuracy",
    name: "Perfectionist",
    description: "Achieve 100% accuracy",
    icon: "💯",
  },
  {
    id: "consistent_10",
    name: "Consistent Performer",
    description: "Complete 10 tests",
    icon: "🎪",
  },
  {
    id: "consistent_50",
    name: "Dedicated Typist",
    description: "Complete 50 tests",
    icon: "🏆",
  },
  {
    id: "accurate_95",
    name: "Accuracy Master",
    description: "Maintain 95%+ accuracy",
    icon: "🎯",
  },
  {
    id: "easy_master",
    name: "Easy Mode Champion",
    description: "Complete 10 tests on Easy difficulty",
    icon: "🟢",
  },
  {
    id: "medium_master",
    name: "Medium Mode Master",
    description: "Complete 10 tests on Medium difficulty",
    icon: "🟡",
  },
  {
    id: "hard_master",
    name: "Hard Mode Hero",
    description: "Complete 10 tests on Hard difficulty",
    icon: "🔴",
  },
  {
    id: "marathon_runner",
    name: "Marathon Runner",
    description: "Complete a 5-minute test",
    icon: "🏃",
  },
  {
    id: "speed_60_hard",
    name: "Hard Mode Speed King",
    description: "Reach 60 WPM on Hard difficulty",
    icon: "👑",
  },
];

const checkAchievements = (result) => {
  const achievements = getAchievements();
  const history = getHistory();
  const newAchievements = [];

  ACHIEVEMENTS.forEach((achievement) => {
    if (!achievements.includes(achievement.id)) {
      let unlocked = false;

      switch (achievement.id) {
        case "first_test":
          unlocked = history.length >= 1;
          break;
        case "speed_demon_25":
          unlocked = result.wpm >= 25;
          break;
        case "speed_demon_45":
          unlocked = result.wpm >= 45;
          break;
        case "speed_demon_60":
          unlocked = result.wpm >= 60;
          break;
        case "speed_demon_80":
          unlocked = result.wpm >= 80;
          break;
        case "perfect_accuracy":
          unlocked = result.accuracy === 100;
          break;
        case "consistent_10":
          unlocked = history.length >= 10;
          break;
        case "consistent_50":
          unlocked = history.length >= 50;
          break;
        case "accurate_95":
          unlocked = result.accuracy >= 95;
          break;
        case "easy_master":
          unlocked =
            history.filter((t) => t.difficulty === "easy").length >= 10;
          break;
        case "medium_master":
          unlocked =
            history.filter((t) => t.difficulty === "medium").length >= 10;
          break;
        case "hard_master":
          unlocked =
            history.filter((t) => t.difficulty === "hard").length >= 10;
          break;
        case "marathon_runner":
          unlocked =
            result.timeSpent >= 300 || history.some((t) => t.timeSpent >= 300);
          break;
        case "speed_60_hard":
          unlocked = result.difficulty === "hard" && result.wpm >= 60;
          break;
      }

      if (unlocked) {
        achievements.push(achievement.id);
        newAchievements.push(achievement);
      }
    }
  });

  if (newAchievements.length > 0) {
    localStorage.setItem(
      STORAGE_KEYS.ACHIEVEMENTS,
      JSON.stringify(achievements)
    );
  }

  return newAchievements;
};

export const getAchievements = () => {
  const data = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
  return data ? JSON.parse(data) : [];
};

export const getAllAchievements = () => ACHIEVEMENTS;

// Statistics calculation
export const getStatistics = () => {
  const history = getHistory();

  if (history.length === 0) {
    return {
      totalTests: 0,
      averageWPM: 0,
      averageAccuracy: 0,
      bestWPM: 0,
      totalWordsTyped: 0,
    };
  }

  const totalWPM = history.reduce((sum, test) => sum + test.wpm, 0);
  const totalAccuracy = history.reduce((sum, test) => sum + test.accuracy, 0);
  const totalWords = history.reduce(
    (sum, test) => sum + (test.wordsTyped || 0),
    0
  );
  const bestWPM = Math.max(...history.map((test) => test.wpm));

  return {
    totalTests: history.length,
    averageWPM: Math.round(totalWPM / history.length),
    averageAccuracy: Math.round(totalAccuracy / history.length),
    bestWPM: bestWPM,
    totalWordsTyped: totalWords,
  };
};

// Clear all data
export const clearAllData = () => {
  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
};
