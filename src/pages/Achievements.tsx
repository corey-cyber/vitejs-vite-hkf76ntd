import React from 'react';
import { Trophy } from 'lucide-react';
import Layout from '../components/Layout';

const Achievements: React.FC = () => {
  // Achievement categories with current progress and completed milestones
  const achievementCategories = [
    {
      id: 'visits', 
      title: 'Visits',
      color: '#A54047',
      current: { value: 47, target: 50, next: 75 },
      completed: [
        { milestone: 10, date: 'Jan 2024', description: 'First 10 visits completed' },
        { milestone: 25, date: 'Feb 2024', description: 'Quarter century of visits' },
      ]
    },
    {
      id: 'streaks',
      title: 'Active Months Streak',
      color: '#8B5CF6',
      current: { value: 4, target: 6, next: 12 },
      completed: [
        { milestone: 1, date: 'Oct 2023', description: 'First month active' },
        { milestone: 3, date: 'Dec 2023', description: 'Three months in a row' },
      ]
    },
    {
      id: 'reviews',
      title: '5-Star Reviews',
      color: '#F59E0B',
      current: { value: 17, target: 25, next: 50 },
      completed: [
        { milestone: 5, date: 'Oct 2023', description: 'First five 5-star reviews' },
        { milestone: 10, date: 'Dec 2023', description: 'Double digit 5-star reviews' },
        { milestone: 15, date: 'Feb 2024', description: 'Trusted provider status' },
      ]
    },
    {
      id: 'tox',
      title: 'Tox Injections',
      color: '#10B981',
      current: { value: 85, target: 100, next: 250 },
      completed: [
        { milestone: 10, date: 'Feb 2023', description: 'First 10 Tox injections' },
        { milestone: 25, date: 'May 2023', description: 'Quarter century of injections' },
        { milestone: 50, date: 'Sep 2023', description: 'Half century milestone' },
      ]
    },
    {
      id: 'filler',
      title: 'Filler Treatments',
      color: '#3B82F6',
      current: { value: 42, target: 50, next: 100 },
      completed: [
        { milestone: 10, date: 'Mar 2023', description: 'First 10 filler treatments' },
        { milestone: 25, date: 'Jul 2023', description: 'Expert level treatments' },
      ]
    },
    {
      id: 'peels',
      title: 'Chemical Peels',
      color: '#EC4899',
      current: { value: 18, target: 25, next: 50 },
      completed: [
        { milestone: 5, date: 'Jun 2023', description: 'First 5 chemical peels' },
        { milestone: 10, date: 'Oct 2023', description: 'Double digit peels' },
      ]
    },
    {
      id: 'hydraglow',
      title: 'HydraGlow Facials',
      color: '#06B6D4',
      current: { value: 32, target: 50, next: 100 },
      completed: [
        { milestone: 10, date: 'Apr 2023', description: 'First 10 HydraGlow facials' },
        { milestone: 25, date: 'Aug 2023', description: 'Facial specialist status' },
      ]
    },
    {
      id: 'microneedling',
      title: 'Microneedling Treatments',
      color: '#8B5CF6',
      current: { value: 12, target: 25, next: 50 },
      completed: [
        { milestone: 5, date: 'May 2023', description: 'First 5 microneedling treatments' },
        { milestone: 10, date: 'Sep 2023', description: 'Advanced technique mastery' },
      ]
    }
  ];

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getProgressColor = (progress: number) => {
    if (progress === 100) return '#22C55E';
    if (progress >= 75) return '#F59E0B';
    return '#A54047';
  };

  return (
    <Layout 
      title="Your Achievements" 
      breadcrumbItems={[
        { label: 'Dashboard', href: '/' },
        { label: 'Your Achievements' }
      ]}
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-pinch-beige border border-pinch-border rounded-lg p-8 mb-8">
          <div className="flex justify-center gap-12 lg:flex-col lg:gap-6">
            <div className="text-center">
              <div className="font-tt-commons text-5xl font-bold text-pinch-red leading-none mb-2">15</div>
              <div className="font-tt-commons text-base font-medium text-gray-600">Total Achievements</div>
            </div>
            <div className="text-center">
              <div className="font-tt-commons text-5xl font-bold text-pinch-red leading-none mb-2">8</div>
              <div className="font-tt-commons text-base font-medium text-gray-600">In Progress</div>
            </div>
            <div className="text-center">
              <div className="font-tt-commons text-5xl font-bold text-pinch-red leading-none mb-2">7</div>
              <div className="font-tt-commons text-base font-medium text-gray-600">Completed</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {achievementCategories.map((category) => {
            const progress = calculateProgress(category.current.value, category.current.target);
            const progressColor = getProgressColor(progress);
            const isCompleted = progress === 100;

            return (
              <div key={category.id} className="bg-white border border-pinch-border rounded-lg p-8">
                <div className="mb-6">
                  <div className="flex items-center gap-3">
                    <h2 className="font-tt-commons text-3xl font-semibold text-black m-0">{category.title}</h2>
                  </div>
                </div>

                {/* Current Progress */}
                <div className="bg-pinch-beige border border-pinch-border rounded-lg p-6 mb-6">
                  <div className="flex justify-between items-center lg:flex-col lg:items-start lg:gap-4">
                    <div className="flex-1">
                      <h3 className="font-tt-commons text-xl font-semibold text-black m-0 mb-2">
                        {isCompleted ? `Completed ${category.current.target}` : `Working toward ${category.current.target}`}
                      </h3>
                      <div className="font-tt-commons text-base text-gray-600 m-0">
                        {category.current.value} of {category.current.target} completed
                        {!isCompleted && ` • ${category.current.target - category.current.value} more to go`}
                      </div>
                    </div>
                    <div className="relative w-15 h-15 flex-shrink-0 lg:self-center">
                      <svg className="w-15 h-15 transition-all duration-300" width="60" height="60">
                        <circle
                          className="transition-all duration-300"
                          stroke="#E4E4E4"
                          strokeWidth="4"
                          fill="transparent"
                          r="26"
                          cx="30"
                          cy="30"
                        />
                        <circle
                          className="transition-all duration-300"
                          stroke={progressColor}
                          strokeWidth="4"
                          fill="transparent"
                          r="26"
                          cx="30"
                          cy="30"
                          strokeDasharray="163.36"
                          strokeDashoffset={163.36 - (163.36 * progress) / 100}
                          transform="rotate(-90 30 30)"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                        {isCompleted ? (
                          <Trophy size={20} style={{ color: progressColor }} />
                        ) : (
                          <span className="font-tt-commons text-sm font-semibold text-black">{Math.round(progress)}%</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {!isCompleted && (
                    <div className="flex gap-2 items-center mt-4">
                      <span className="font-tt-commons text-sm text-gray-600">Next milestone:</span>
                      <span className="font-tt-commons text-sm font-semibold text-pinch-red">{category.current.next} {category.title}</span>
                    </div>
                  )}
                </div>

                {/* Completed Achievements */}
                {category.completed.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-tt-commons text-lg font-semibold text-black m-0 mb-4">Completed Milestones</h3>
                    <div className="flex flex-col gap-4">
                      {category.completed.map((achievement, index) => (
                        <div key={index} className="flex items-start gap-4 bg-white border border-pinch-border rounded-lg p-5">
                          <div className="w-12 h-12 bg-pinch-beige rounded-full flex items-center justify-center flex-shrink-0">
                            <Trophy size={20} style={{ color: category.color }} />
                          </div>
                          <div className="flex-1">
                            <div className="font-tt-commons text-lg font-semibold text-black m-0 mb-1">
                              {achievement.milestone} {category.title}
                            </div>
                            <div className="font-tt-commons text-sm text-gray-600 m-0 mb-2">
                              {achievement.description}
                            </div>
                            <div className="font-tt-commons text-xs font-medium text-pinch-red m-0">
                              Completed {achievement.date}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Achievements;