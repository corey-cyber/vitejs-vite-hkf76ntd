import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Calendar, Star, Package, Target } from 'lucide-react';

interface AchievementsSectionProps {
  showEmptyStates?: boolean;
}

const AchievementsSection: React.FC<AchievementsSectionProps> = ({ showEmptyStates = false }) => {
  const achievements = [
    {
      id: 'visits',
      title: 'Complete 50 Visits',
      description: showEmptyStates ? 'Complete your first visit to start' : '3 more to reach 50 visits',
      nextMilestone: 'Next: 75',
      icon: CalendarCheck,
      iconColor: 'text-pinch-red',
      borderColor: 'border-pinch-red'
    },
    {
      id: 'streak',
      title: 'Active 6 Months Streak',
      description: showEmptyStates ? 'Stay active for your first month' : '2 more months for 6-month streak',
      nextMilestone: 'Next: 12',
      icon: Calendar,
      iconColor: 'text-purple-600',
      borderColor: 'border-purple-600'
    },
    {
      id: 'reviews',
      title: 'Earn 25 Five-Star Reviews',
      description: showEmptyStates ? 'Earn your first five-star review' : '8 more for 25 five-star reviews',
      nextMilestone: 'Next: 50',
      icon: Star,
      iconColor: 'text-yellow-500',
      borderColor: 'border-yellow-500'
    },
    {
      id: 'tox',
      title: 'Complete 100 Tox Injections',
      description: showEmptyStates ? 'Complete your first Tox injection' : '15 more injections to reach 100',
      nextMilestone: 'Next: 250',
      icon: Package,
      iconColor: 'text-green-600',
      borderColor: 'border-green-600'
    },
    {
      id: 'fillers',
      title: 'Complete 50 Filler Treatments',
      description: showEmptyStates ? 'Complete your first filler treatment' : '8 more treatments to reach 50',
      nextMilestone: 'Next: 100',
      icon: Package,
      iconColor: 'text-blue-600',
      borderColor: 'border-blue-600'
    }
  ];

  return (
    <div className="mt-0">
      {showEmptyStates && (
        <div className="bg-white border border-pinch-border rounded-lg p-8 text-center mb-6">
          <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Target size={32} className="text-pinch-red" />
          </div>
          <h3 className="font-tt-commons text-2xl font-semibold text-black mb-3">Unlock Your Achievements</h3>
          <p className="font-tt-commons text-lg text-gray-600 mb-6 max-w-md mx-auto">
            Start completing visits and treatments to unlock achievements and track your professional milestones.
          </p>
        </div>
      )}
      
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-tt-commons text-2xl font-semibold text-black m-0">Your Achievements</h2>
      </div>
      <div className="flex flex-col gap-4">
        {achievements.map((achievement) => {
          const IconComponent = achievement.icon;
          
          return (
            <div key={achievement.id} className="bg-white border border-pinch-border rounded-lg p-5 flex flex-col gap-4 transition-all duration-200 hover:border-gray-300 hover:shadow-lg bg-pinch-red/5">
              <div className="flex items-start gap-3 relative">
                <div className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-pinch-beige border-2 ${achievement.borderColor} flex items-center justify-center flex-shrink-0`}>
                  <IconComponent size={20} className={achievement.iconColor} />
                </div>
                <div className="flex-1">
                  <h3 className="font-tt-commons text-base font-semibold text-black m-0 mb-1 leading-tight">
                    {achievement.title}
                  </h3>
                  <div className="font-tt-commons text-sm font-normal text-gray-600">
                    {achievement.description}
                  </div>
                </div>
                <div className="absolute top-0 right-0 bg-gray-100 text-gray-700 font-tt-commons text-xs font-medium py-1 px-3 rounded-xl whitespace-nowrap">
                  {achievement.nextMilestone}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <Link to="/achievements" className="inline-flex items-center justify-center py-3 px-6 mt-4 bg-transparent border-2 border-pinch-red rounded-lg text-pinch-red font-tt-commons text-sm font-semibold no-underline transition-all duration-200 cursor-pointer hover:bg-pinch-red hover:text-white hover:no-underline active:bg-pinch-red-dark active:border-pinch-red-dark">
        See All Achievements
      </Link>
    </div>
  );
};

export default AchievementsSection;