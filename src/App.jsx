import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import TypingTest from "./components/TypingTest";
import ResultModal from "./components/ResultModal";
import Statistics from "./components/Statistics";
import Achievements from "./components/Achievements";
import {
  saveTestResult,
  getAllAchievements,
  getAchievements,
} from "./utils/storage";

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const [difficulty, setDifficulty] = useState("medium");
  const [timeDuration, setTimeDuration] = useState(60);
  const [showResult, setShowResult] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [newAchievements, setNewAchievements] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTestComplete = (result) => {
    setTestResult(result);
    const savedResult = saveTestResult(result);

    // Check for new achievements
    const allAchievements = getAllAchievements();
    const unlockedIds = getAchievements();
    const newlyUnlocked = allAchievements.filter(
      (a) =>
        unlockedIds.includes(a.id) &&
        !newAchievements.some((na) => na.id === a.id)
    );
    setNewAchievements(newlyUnlocked);
    setShowResult(true);
  };

  const handleRetry = () => {
    setShowResult(false);
    setTestResult(null);
    setRefreshKey((prev) => prev + 1);
  };

  const handleCloseResult = () => {
    setShowResult(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src="/logo.png"
                alt="TypeMaster Logo"
                className="w-10 h-10 sm:w-12 sm:h-12"
              />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                  TypeMaster
                </h1>
                <p className="text-xs sm:text-sm text-gray-500">
                  Improve your typing skills
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex gap-2">
              <NavButton active={location.pathname === "/"} to="/" icon="🏠">
                Practice
              </NavButton>
              <NavButton
                active={location.pathname === "/stats"}
                to="/stats"
                icon="📊"
              >
                Stats
              </NavButton>
              <NavButton
                active={location.pathname === "/achievements"}
                to="/achievements"
                icon="🏆"
              >
                Achievements
              </NavButton>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 sm:py-8">
        <Routes>
          <Route
            path="/"
            element={
              <div className="grid grid-cols-1 lg:grid-cols-[20fr_65fr_15fr] gap-4 sm:gap-6">
                {/* Left Sidebar - Difficulty Selector */}
                <div>
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border-2 border-gray-300 p-4 sm:p-6 shadow-xl lg:sticky lg:top-24">
                    <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
                      <div className="bg-indigo-100 p-1.5 sm:p-2 rounded-lg">
                        <svg
                          className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600"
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
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-gray-900">
                          Difficulty Level
                        </h3>
                        <p className="text-xs text-gray-500">
                          Choose your challenge
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2 sm:space-y-3">
                      <DifficultyButton
                        active={difficulty === "easy"}
                        onClick={() => setDifficulty("easy")}
                        color="green"
                        icon="🟢"
                      >
                        Easy
                      </DifficultyButton>
                      <DifficultyButton
                        active={difficulty === "medium"}
                        onClick={() => setDifficulty("medium")}
                        color="yellow"
                        icon="🟡"
                      >
                        Medium
                      </DifficultyButton>
                      <DifficultyButton
                        active={difficulty === "hard"}
                        onClick={() => setDifficulty("hard")}
                        color="red"
                        icon="🔴"
                      >
                        Hard
                      </DifficultyButton>
                    </div>
                  </div>
                </div>

                {/* Middle Content - Typing Test */}
                <div>
                  <TypingTest
                    key={`${difficulty}-${timeDuration}-${refreshKey}`}
                    difficulty={difficulty}
                    timeDuration={timeDuration}
                    onComplete={handleTestComplete}
                  />
                </div>

                {/* Right Sidebar - Time Duration Selector */}
                <div>
                  <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border-2 border-gray-300 p-4 sm:p-6 shadow-xl lg:sticky lg:top-24">
                    <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                      <div className="bg-blue-100 p-1.5 sm:p-2 rounded-lg">
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">
                          Test Duration
                        </h3>
                        <p className="text-xs text-gray-500">
                          Choose time limit
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <TimeButton
                        active={timeDuration === 30}
                        onClick={() => setTimeDuration(30)}
                      >
                        30 seconds
                      </TimeButton>
                      <TimeButton
                        active={timeDuration === 60}
                        onClick={() => setTimeDuration(60)}
                      >
                        60 seconds
                      </TimeButton>
                      <TimeButton
                        active={timeDuration === 120}
                        onClick={() => setTimeDuration(120)}
                      >
                        2 minutes
                      </TimeButton>
                      <TimeButton
                        active={timeDuration === 300}
                        onClick={() => setTimeDuration(300)}
                      >
                        5 minutes
                      </TimeButton>
                    </div>
                  </div>
                </div>
              </div>
            }
          />
          <Route
            path="/stats"
            element={
              <div className="animate-in fade-in duration-300">
                <Statistics />
              </div>
            }
          />
          <Route
            path="/achievements"
            element={
              <div className="animate-in fade-in duration-300">
                <Achievements />
              </div>
            }
          />
        </Routes>
      </main>

      {/* Result Modal */}
      {showResult && testResult && (
        <ResultModal
          result={testResult}
          newAchievements={newAchievements}
          onClose={handleCloseResult}
          onRetry={handleRetry}
        />
      )}

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-12 mb-6 px-4 sm:px-6">
        <div className="bg-white rounded-xl border-2 border-gray-300 p-6 shadow-lg">
          <div className="text-center space-y-3">
            <p className="text-gray-700 font-semibold">
              Built with <span className="text-blue-600 font-bold">React</span>,{" "}
              <span className="text-cyan-600 font-bold">Tailwind CSS</span> &{" "}
              <span className="text-purple-600 font-bold">Local Storage</span>
            </p>
            <p className="text-gray-600 text-sm">
              © 2025 All rights reserved by{" "}
              <span className="font-bold text-gray-900">
                Tharun Kumar Reddy Ayodhyapuram
              </span>
            </p>
            <p className="text-gray-500 text-xs">
              Practice daily to improve your typing skills! 🚀
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

const NavButton = ({ active, to, icon, children }) => (
  <Link
    to={to}
    className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
      active ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-100"
    }`}
  >
    <span>{icon}</span>
    <span className="hidden md:inline">{children}</span>
  </Link>
);

const DifficultyButton = ({ active, onClick, color, icon, children }) => {
  const colors = {
    green: active
      ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-500/50 scale-105"
      : "bg-white hover:bg-gradient-to-br hover:from-emerald-50 hover:to-emerald-100 text-gray-700 border-gray-300 hover:border-emerald-400",
    yellow: active
      ? "bg-gradient-to-br from-amber-500 to-amber-600 text-white border-amber-600 shadow-lg shadow-amber-500/50 scale-105"
      : "bg-white hover:bg-gradient-to-br hover:from-amber-50 hover:to-amber-100 text-gray-700 border-gray-300 hover:border-amber-400",
    red: active
      ? "bg-gradient-to-br from-rose-500 to-rose-600 text-white border-rose-600 shadow-lg shadow-rose-500/50 scale-105"
      : "bg-white hover:bg-gradient-to-br hover:from-rose-50 hover:to-rose-100 text-gray-700 border-gray-300 hover:border-rose-400",
  };

  return (
    <button
      onClick={onClick}
      className={`w-full px-5 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 border-2 group ${
        active ? `${colors[color]}` : `${colors[color]}`
      }`}
    >
      <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
        {icon}
      </span>
      <div className="text-left flex-1">
        <div
          className={`font-bold text-base ${
            active ? "text-white" : "text-gray-900"
          }`}
        >
          {children}
        </div>
        <div
          className={`text-xs ${active ? "text-white/90" : "text-gray-500"}`}
        >
          {color === "green"
            ? "Perfect for beginners"
            : color === "yellow"
            ? "Balanced challenge"
            : "Expert level"}
        </div>
      </div>
      {active && (
        <svg
          className="w-5 h-5 text-white"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </button>
  );
};

const TimeButton = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`w-full px-4 py-2.5 rounded-lg font-medium transition-all duration-200 text-sm ${
      active
        ? "bg-blue-600 text-white shadow-md"
        : "bg-white text-gray-700 border border-gray-300 hover:bg-blue-50 hover:border-blue-300"
    }`}
  >
    {children}
  </button>
);

export default App;
