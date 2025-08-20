import React, { useState } from 'react';
import Layout from '../components/Layout';
import SkillsSection from '../components/SkillsSection';
import ProgressSection from '../components/ProgressSection';
import LeaderboardSection from '../components/LeaderboardSection';
import AchievementsSection from '../components/AchievementsSection';
import QuickLinksSection from '../components/QuickLinksSection';

const Dashboard: React.FC = () => {
  const [primaryPeriod, setPrimaryPeriod] = useState('month');
  const [showComparison, setShowComparison] = useState(false);
  const [leaderboardTab, setLeaderboardTab] = useState('month');
  const [showEmptyStates, setShowEmptyStates] = useState(false);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [showProductTour, setShowProductTour] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  return (
    <Layout 
      title={showEmptyStates ? "Welcome to Pinch, Sarah! 👏" : "Welcome back, Sarah! 👋"} 
      breadcrumbItems={[{ label: 'Dashboard' }]}
      showEmptyStates={showEmptyStates}
      onToggleEmptyStates={setShowEmptyStates}
      onShowAchievement={() => setShowAchievementModal(true)}
      onShowProductTour={() => {
        setShowProductTour(true);
        setTourStep(0);
      }}
    >
      <div className="flex flex-col gap-6 xl:flex-row xl:gap-8">
        <div className="flex-1 xl:flex-[0_0_70%]">
          <SkillsSection showEmptyStates={showEmptyStates} />
          
          <ProgressSection 
            primaryPeriod={primaryPeriod}
            setPrimaryPeriod={setPrimaryPeriod}
            showComparison={showComparison}
            setShowComparison={setShowComparison}
            showEmptyStates={showEmptyStates}
          />

          <LeaderboardSection 
            leaderboardTab={leaderboardTab}
            setLeaderboardTab={setLeaderboardTab}
            showEmptyStates={showEmptyStates}
          />
        </div>

        <div className="flex flex-col gap-6 xl:flex-[0_0_30%]">
          <AchievementsSection showEmptyStates={showEmptyStates} />
          <QuickLinksSection />
        </div>
      </div>
      
      {/* Achievement Modal */}
      {showAchievementModal && (
        <div className="fixed inset-0 flex items-center justify-center z-[2000] p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
          <div className="bg-white rounded-xl shadow-lg p-8 font-tt-commons text-center relative overflow-hidden max-w-[500px]">
            {/* Confetti Animation */}
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 opacity-80"
                  style={{
                    backgroundColor: ['#A54047', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6'][i % 5],
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `confetti 3s ease-out ${Math.random() * 2}s infinite`,
                    transform: `rotate(${Math.random() * 360}deg)`
                  }}
                />
              ))}
            </div>
            
            {/* Achievement Content */}
            <div className="relative z-10">
              <div className="w-20 h-20 bg-pinch-red rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white"/>
                </svg>
              </div>
              
              <h2 className="font-tt-commons text-3xl font-bold text-black mb-4">
                🎉 Achievement Unlocked!
              </h2>
              
              <div className="bg-pinch-beige rounded-lg p-6 mb-6">
                <h3 className="font-tt-commons text-xl font-semibold text-pinch-red mb-2">
                  25 Visits Milestone
                </h3>
                <p className="font-tt-commons text-base text-gray-700">
                  Congratulations! You've successfully completed 25 client visits. Your dedication to providing excellent care is truly paying off.
                </p>
              </div>
              
              <div className="mb-8">
                <h4 className="font-tt-commons text-lg font-semibold text-black mb-3">
                  What's Next?
                </h4>
                <p className="font-tt-commons text-base text-gray-600 mb-4">
                  You're now 50% of the way to your next major milestone of 50 visits! Keep up the amazing work and continue building those client relationships.
                </p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="font-tt-commons text-sm text-gray-700 font-medium">
                    💡 Pro Tip: Consistent quality service leads to more referrals and repeat clients!
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => {
                    setShowAchievementModal(false);
                    // Navigate to achievements page would go here
                    window.location.href = '/achievements';
                  }}
                  className="bg-pinch-red text-white border-none rounded-lg py-3 px-6 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-pinch-red-dark active:bg-pinch-red-darker"
                >
                  View Achievements
                </button>
                <button
                  onClick={() => setShowAchievementModal(false)}
                  className="bg-gray-100 text-gray-700 border-none rounded-lg py-3 px-6 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-gray-200 active:bg-gray-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Product Tour */}
      {showProductTour && (
        <div className="fixed inset-0 z-[2000] bg-black/60">
          {/* Tour Steps */}
          {tourStep === 0 && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-lg p-8 font-tt-commons text-center max-w-[500px] w-full mx-4">
              <div className="w-16 h-16 bg-pinch-red rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L13.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white"/>
                </svg>
              </div>
              <h2 className="font-tt-commons text-3xl font-bold text-black mb-4">
                Welcome to the New Pinch! 🎉
              </h2>
              <p className="font-tt-commons text-lg text-gray-600 mb-6">
                We've completely redesigned your dashboard to help you track your progress, celebrate achievements, and grow your practice more effectively.
              </p>
              <p className="font-tt-commons text-base text-gray-600 mb-8">
                Let's take a quick tour of all the new features!
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setTourStep(1)}
                  className="bg-pinch-red text-white border-none rounded-lg py-3 px-6 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-pinch-red-dark active:bg-pinch-red-darker"
                >
                  Start Tour
                </button>
                <button
                  onClick={() => setShowProductTour(false)}
                  className="bg-gray-100 text-gray-700 border-none rounded-lg py-3 px-6 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-gray-200 active:bg-gray-300"
                >
                  Skip Tour
                </button>
              </div>
            </div>
          )}
          
          {/* Skills Section Tour */}
          {tourStep === 1 && (
            <div className="absolute top-[180px] left-[60px] bg-white rounded-xl shadow-lg p-6 font-tt-commons w-[420px] lg:top-[120px] lg:left-[20px] lg:right-[20px] lg:w-auto lg:max-w-[400px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-pinch-red rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
                  <h3 className="font-tt-commons text-xl font-semibold text-black m-0">Your Skills</h3>
                </div>
                <p className="font-tt-commons text-base text-gray-600 mb-4">
                  Track your certification progress across different treatments. See which skills you've mastered, which are in sandbox mode, and what's next to learn.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setTourStep(2)}
                    className="bg-pinch-red text-white border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-pinch-red-dark"
                  >
                    Next
                  </button>
                  <button
                    onClick={() => setShowProductTour(false)}
                    className="bg-gray-100 text-gray-700 border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-gray-200"
                  >
                    Skip
                  </button>
                </div>
              {/* Arrow pointing to skills section */}
              <div className="absolute -bottom-2 left-8 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white lg:hidden"></div>
            </div>
          )}
          
          {/* Progress Section Tour */}
          {tourStep === 2 && (
            <div className="absolute top-[420px] left-[60px] bg-white rounded-xl shadow-lg p-6 font-tt-commons w-[420px] lg:top-[300px] lg:left-[20px] lg:right-[20px] lg:w-auto lg:max-w-[400px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-pinch-red rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
                  <h3 className="font-tt-commons text-xl font-semibold text-black m-0">Your Progress</h3>
                </div>
                <p className="font-tt-commons text-base text-gray-600 mb-4">
                  Visualize your business growth with interactive charts showing visits, earnings, and reviews over different time periods. Compare current performance with previous periods.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setTourStep(3)}
                    className="bg-pinch-red text-white border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-pinch-red-dark"
                  >
                    Next
                  </button>
                  <button
                    onClick={() => setShowProductTour(false)}
                    className="bg-gray-100 text-gray-700 border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-gray-200"
                  >
                    Skip
                  </button>
                </div>
              {/* Arrow pointing to progress section */}
              <div className="absolute -bottom-2 left-8 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white lg:hidden"></div>
            </div>
          )}
          
          {/* Leaderboard Section Tour */}
          {tourStep === 3 && (
            <div className="absolute top-[720px] left-[60px] bg-white rounded-xl shadow-lg p-6 font-tt-commons w-[420px] lg:top-[500px] lg:left-[20px] lg:right-[20px] lg:w-auto lg:max-w-[400px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-pinch-red rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
                  <h3 className="font-tt-commons text-xl font-semibold text-black m-0">Leaderboard</h3>
                </div>
                <p className="font-tt-commons text-base text-gray-600 mb-4">
                  See how you rank among other Pinch providers in your state, class, and across the entire platform. Track your competitive position over time.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setTourStep(4)}
                    className="bg-pinch-red text-white border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-pinch-red-dark"
                  >
                    Next
                  </button>
                  <button
                    onClick={() => setShowProductTour(false)}
                    className="bg-gray-100 text-gray-700 border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-gray-200"
                  >
                    Skip
                  </button>
                </div>
              {/* Arrow pointing to leaderboard section */}
              <div className="absolute -bottom-2 left-8 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white lg:hidden"></div>
            </div>
          )}
          
          {/* Achievements Section Tour */}
          {tourStep === 4 && (
            <div className="absolute top-[180px] right-[60px] bg-white rounded-xl shadow-lg p-6 font-tt-commons w-[420px] lg:top-[120px] lg:left-[20px] lg:right-[20px] lg:w-auto lg:max-w-[400px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-pinch-red rounded-full flex items-center justify-center text-white font-bold text-sm">4</div>
                  <h3 className="font-tt-commons text-xl font-semibold text-black m-0">Your Achievements</h3>
                </div>
                <p className="font-tt-commons text-base text-gray-600 mb-4">
                  Celebrate your milestones! Track progress toward visit goals, review targets, and treatment milestones. Each achievement unlocked shows your growing expertise.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setTourStep(5)}
                    className="bg-pinch-red text-white border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-pinch-red-dark"
                  >
                    Next
                  </button>
                  <button
                    onClick={() => setShowProductTour(false)}
                    className="bg-gray-100 text-gray-700 border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-gray-200"
                  >
                    Skip
                  </button>
                </div>
              {/* Arrow pointing to achievements section */}
              <div className="absolute -bottom-2 right-8 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white lg:hidden"></div>
            </div>
          )}
          
          {/* Quick Links Section Tour */}
          {tourStep === 5 && (
            <div className="absolute top-[480px] right-[60px] bg-white rounded-xl shadow-lg p-6 font-tt-commons w-[420px] lg:top-[350px] lg:left-[20px] lg:right-[20px] lg:w-auto lg:max-w-[400px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-pinch-red rounded-full flex items-center justify-center text-white font-bold text-sm">5</div>
                  <h3 className="font-tt-commons text-xl font-semibold text-black m-0">Quick Links</h3>
                </div>
                <p className="font-tt-commons text-base text-gray-600 mb-4">
                  Access your most important actions quickly. Book appointments, order supplies, check messages, and explore new training opportunities.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setTourStep(6)}
                    className="bg-pinch-red text-white border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-pinch-red-dark"
                  >
                    Finish Tour
                  </button>
                  <button
                    onClick={() => setShowProductTour(false)}
                    className="bg-gray-100 text-gray-700 border-none rounded-lg py-2 px-4 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-gray-200"
                  >
                    Skip
                  </button>
                </div>
              {/* Arrow pointing to quick links section */}
              <div className="absolute -bottom-2 right-8 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white lg:hidden"></div>
            </div>
          )}
          
          {/* Tour Complete */}
          {tourStep === 6 && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-lg p-8 font-tt-commons text-center max-w-[500px] w-full mx-4">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h2 className="font-tt-commons text-3xl font-bold text-black mb-4">
                Tour Complete! 🎉
              </h2>
              <p className="font-tt-commons text-lg text-gray-600 mb-6">
                You're all set to make the most of your new Pinch dashboard. Start tracking your progress, celebrating achievements, and growing your practice!
              </p>
              <div className="bg-pinch-beige rounded-lg p-4 mb-6">
                <p className="font-tt-commons text-sm text-gray-700 font-medium">
                  💡 Pro Tip: Check back regularly to see your progress and unlock new achievements as you grow your practice!
                </p>
              </div>
              <button
                onClick={() => setShowProductTour(false)}
                className="bg-pinch-red text-white border-none rounded-lg py-3 px-6 font-tt-commons text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-pinch-red-dark active:bg-pinch-red-darker"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      )}
      
      <style>{`
        @keyframes confetti {
          0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </Layout>
  );
};

export default Dashboard;