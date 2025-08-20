import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Syringe, Droplets, Sparkles, Zap, Heart } from 'lucide-react';

interface SkillsSectionProps {
  showEmptyStates?: boolean;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ showEmptyStates = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const allSkills = [
    {
      id: 'tox',
      title: 'Tox',
      status: showEmptyStates ? 'to-learn' : 'completed',
      statusText: showEmptyStates ? 'To Learn' : 'Public',
      icon: Syringe,
      iconColor: showEmptyStates ? 'text-red-500' : 'text-green-600',
      statusColor: showEmptyStates ? 'text-red-500' : 'text-green-600',
      buttonColor: 'bg-pinch-red hover:bg-pinch-red-dark active:bg-pinch-red-darker',
      buttonText: 'Learn',
      completedDate: showEmptyStates ? undefined : 'Mar. 24\''
    },
    {
      id: 'fillers',
      title: 'Fillers',
      status: showEmptyStates ? 'to-learn' : 'completed',
      statusText: showEmptyStates ? 'To Learn' : 'Public',
      icon: Droplets,
      iconColor: showEmptyStates ? 'text-red-500' : 'text-green-600',
      statusColor: showEmptyStates ? 'text-red-500' : 'text-green-600',
      buttonColor: 'bg-pinch-red hover:bg-pinch-red-dark active:bg-pinch-red-darker',
      buttonText: 'Learn',
      completedDate: showEmptyStates ? undefined : 'Jan. 23\''
    },
    {
      id: 'microneedling',
      title: 'Microneedling',
      status: showEmptyStates ? 'to-learn' : 'sandbox',
      statusText: showEmptyStates ? 'To Learn' : 'Sandbox Only',
      icon: Zap,
      iconColor: showEmptyStates ? 'text-red-500' : 'text-yellow-600',
      statusColor: showEmptyStates ? 'text-red-500' : 'text-yellow-600',
      buttonColor: showEmptyStates ? 'bg-pinch-red hover:bg-pinch-red-dark active:bg-pinch-red-darker' : 'bg-yellow-600 hover:bg-yellow-700 active:bg-yellow-700',
      buttonText: showEmptyStates ? 'Learn' : 'Graduate'
    },
    {
      id: 'chemical-peels',
      title: 'Chemical Peels',
      status: showEmptyStates ? 'to-learn' : 'sandbox',
      statusText: showEmptyStates ? 'To Learn' : 'Sandbox Only',
      icon: Sparkles,
      iconColor: showEmptyStates ? 'text-red-500' : 'text-yellow-600',
      statusColor: showEmptyStates ? 'text-red-500' : 'text-yellow-600',
      buttonColor: showEmptyStates ? 'bg-pinch-red hover:bg-pinch-red-dark active:bg-pinch-red-darker' : 'bg-yellow-600 hover:bg-yellow-700 active:bg-yellow-700',
      buttonText: showEmptyStates ? 'Learn' : 'Graduate'
    },
    {
      id: 'hydraglow',
      title: 'HydraGlow',
      status: 'to-learn',
      statusText: 'To Learn',
      icon: Heart,
      iconColor: 'text-red-500',
      statusColor: 'text-red-500',
      buttonColor: 'bg-pinch-red hover:bg-pinch-red-dark active:bg-pinch-red-darker',
      buttonText: 'Learn'
    }
  ];

  // Sort skills by status priority: sandbox -> to-learn -> completed
  const skills = [...allSkills].sort((a, b) => {
    const statusOrder = { 'sandbox': 0, 'to-learn': 1, 'completed': 2 };
    return statusOrder[a.status as keyof typeof statusOrder] - statusOrder[b.status as keyof typeof statusOrder];
  });

  const skillsPerView = 4;
  const maxIndex = Math.max(0, skills.length - skillsPerView);

  // Limit to 3 skills on dashboard
  const dashboardSkills = skills.slice(0, 3);

  const goToPrevious = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  const visibleSkills = dashboardSkills;

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-tt-commons text-2xl font-semibold text-black m-0">Your Skills</h2>
        <Link
          to="/skills"
          className="inline-flex items-center justify-center py-2 px-4 bg-transparent border-2 border-pinch-red rounded-lg text-pinch-red font-tt-commons text-sm font-semibold no-underline transition-all duration-200 cursor-pointer hover:bg-pinch-red hover:text-white hover:no-underline active:bg-pinch-red-dark active:border-pinch-red-dark"
        >
          See All Skills
        </Link>
      </div>

      {/* Desktop Navigation */}
      <div className="lg:hidden">
        <div className="flex gap-4">
          {visibleSkills.map((skill) => {
            const IconComponent = skill.icon;
            
            return (
              <div 
                key={skill.id}
                className="flex-1 bg-pinch-beige border border-pinch-border rounded-lg p-6 flex flex-col items-center text-center"
              >
                {/* Icon Circle */}
               <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
                 <IconComponent size={20} className={skill.iconColor} />
                </div>

                {/* Title */}
                <h3 className="font-tt-commons text-lg font-semibold text-black m-0 mb-3">
                  {skill.title}
                </h3>

                {/* Status */}
                <div className="mb-4">
                  <span className={`font-tt-commons text-sm font-medium ${skill.statusColor}`}>
                    {skill.statusText}
                  </span>
                  {skill.status === 'completed' && skill.completedDate && !showEmptyStates && (
                    <div className="font-tt-commons text-xs text-gray-600 mt-1">
                      Completed {skill.completedDate}
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                {(skill.status !== 'completed' || showEmptyStates) && (
                  <button className={`text-white border-none rounded-full py-2 px-4 cursor-pointer transition-all duration-200 font-tt-commons text-sm font-semibold hover:-translate-y-0.5 hover:shadow-lg ${skill.buttonColor}`}>
                    {skill.buttonText}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Scrollable */}
      <div className="hidden lg:flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory -webkit-overflow-scrolling-touch">
        {skills.map((skill) => {
          const IconComponent = skill.icon;
          
          return (
            <div 
              key={skill.id}
              className="flex-[0_0_280px] bg-pinch-beige border border-pinch-border rounded-lg p-6 flex flex-col items-center text-center snap-start"
            >
              {/* Icon Circle */}
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
                <IconComponent size={20} className={skill.iconColor} />
              </div>

              {/* Title */}
              <h3 className="font-tt-commons text-lg font-semibold text-black m-0 mb-3">
                {skill.title}
              </h3>

              {/* Status */}
              <div className="mb-4">
                <span className={`font-tt-commons text-sm font-medium ${skill.statusColor}`}>
                  {skill.statusText}
                </span>
                {skill.status === 'completed' && skill.completedDate && !showEmptyStates && (
                  <div className="font-tt-commons text-xs text-gray-600 mt-1">
                    Completed {skill.completedDate}
                  </div>
                )}
              </div>

              {/* CTA Button */}
              {(skill.status !== 'completed' || showEmptyStates) && (
                <button className={`text-white border-none rounded-full py-2 px-4 cursor-pointer transition-all duration-200 font-tt-commons text-sm font-semibold hover:-translate-y-0.5 hover:shadow-lg ${skill.buttonColor}`}>
                  {skill.buttonText}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsSection;