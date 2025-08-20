import React from 'react';
import { Trophy } from 'lucide-react';

interface LeaderboardSectionProps {
  leaderboardTab: string;
  setLeaderboardTab: (tab: string) => void;
  showEmptyStates?: boolean;
}

const LeaderboardSection: React.FC<LeaderboardSectionProps> = ({
  leaderboardTab,
  setLeaderboardTab,
  showEmptyStates = false
}) => {
  // Data for different time periods
  const leaderboardData = {
    month: [
      { id: 'pinch', title: 'TOP', percentage: '1%', subtitle: 'Pinch' },
      { id: 'state', title: 'TOP', percentage: '20%', subtitle: 'State' },
      { id: 'class', title: 'TOP', percentage: '25%', subtitle: 'Class' }
    ],
    quarter: [
      { id: 'pinch', title: 'TOP', percentage: '10%', subtitle: 'Pinch' },
      { id: 'state', title: 'TOP', percentage: '15%', subtitle: 'State' },
      { id: 'class', title: 'TOP', percentage: '20%', subtitle: 'Class' }
    ],
    year: [
      { id: 'pinch', title: 'TOP', percentage: '5%', subtitle: 'Pinch' },
      { id: 'state', title: 'TOP', percentage: '10%', subtitle: 'State' },
      { id: 'class', title: 'TOP', percentage: '15%', subtitle: 'Class' }
    ],
    'all-time': [
      { id: 'pinch', title: 'TOP', percentage: '15%', subtitle: 'Pinch' },
      { id: 'state', title: 'TOP', percentage: '25%', subtitle: 'State' },
      { id: 'class', title: 'TOP', percentage: '30%', subtitle: 'Class' }
    ]
  };

  // Visit counts for each time period
  const visitCounts = {
    month: showEmptyStates ? 0 : 12,
    quarter: showEmptyStates ? 0 : 47,
    year: showEmptyStates ? 0 : 156,
    'all-time': showEmptyStates ? 0 : 312
  };

  const currentData = leaderboardData[leaderboardTab as keyof typeof leaderboardData] || leaderboardData.year;
  const currentVisits = visitCounts[leaderboardTab as keyof typeof visitCounts] || visitCounts.year;

  // Function to get circle size based on percentage - ensures different sizes for each tab
  const getCircleSize = (percentage: string) => {
    const numericPercentage = parseInt(percentage.replace('%', ''));
    if (numericPercentage <= 1) return { desktop: 320, tablet: 200, mobile: 160 };   // 1% = Largest circle
    if (numericPercentage <= 5) return { desktop: 280, tablet: 170, mobile: 140 };   // 5% = Biggest circle
    if (numericPercentage <= 10) return { desktop: 240, tablet: 140, mobile: 120 };  // 10% = Large circle
    if (numericPercentage <= 15) return { desktop: 200, tablet: 115, mobile: 100 };  // 15% = Medium circle
    if (numericPercentage <= 20) return { desktop: 160, tablet: 95, mobile: 85 };   // 20% = Small circle
    if (numericPercentage <= 25) return { desktop: 130, tablet: 80, mobile: 70 };   // 25% = Smaller circle
    return { desktop: 110, tablet: 70, mobile: 60 }; // 30%+ = Smallest circle
  };

  // Function to calculate positions for horizontal layout (desktop)
  const calculateHorizontalPositions = (circles: typeof currentData) => {
    const sizes = circles.map(circle => getCircleSize(circle.percentage));
    const [centerSize, stateSize, classSize] = sizes;
    const gap = 15;
    
    return {
      center: {
        width: centerSize.desktop,
        height: centerSize.desktop,
        top: `calc(50% - ${centerSize.desktop / 2}px)`,
        left: `calc(50% - ${centerSize.desktop / 2}px)`
      },
      state: {
        width: stateSize.desktop,
        height: stateSize.desktop,
        top: `calc(50% - ${stateSize.desktop / 2}px)`,
        left: `calc(50% - ${centerSize.desktop / 2}px - ${stateSize.desktop}px - ${gap}px)`
      },
      class: {
        width: classSize.desktop,
        height: classSize.desktop,
        top: `calc(50% - ${classSize.desktop / 2}px)`,
        left: `calc(50% + ${centerSize.desktop / 2}px + ${gap}px)`
      }
    };
  };

  // Function to calculate positions for vertical layout (tablet/mobile)
  const calculatePositions = (circles: typeof currentData) => {
    const sizes = circles.map(circle => getCircleSize(circle.percentage));
    const [centerSize, stateSize, classSize] = sizes;
    
    return {
      center: {
        tablet: {
          width: centerSize.tablet,
          height: centerSize.tablet,
          top: 0,
          left: `calc(50% - ${centerSize.tablet / 2}px)`
        },
        mobile: {
          width: centerSize.mobile,
          height: centerSize.mobile,
          top: 0,
          left: `calc(50% - ${centerSize.mobile / 2}px)`
        }
      },
      state: {
        tablet: {
          width: stateSize.tablet,
          height: stateSize.tablet,
          top: centerSize.tablet + 10,
          left: `calc(50% - ${stateSize.tablet / 2}px - ${stateSize.tablet / 2}px - 8px)`
        },
        mobile: {
          width: stateSize.mobile,
          height: stateSize.mobile,
          top: centerSize.mobile + 8,
          left: `calc(50% - ${stateSize.mobile / 2}px - ${stateSize.mobile / 2}px - 6px)`
        }
      },
      class: {
        tablet: {
          width: classSize.tablet,
          height: classSize.tablet,
          top: centerSize.tablet + 10,
          left: `calc(50% - ${classSize.tablet / 2}px + ${classSize.tablet / 2}px + 8px)`
        },
        mobile: {
          width: classSize.mobile,
          height: classSize.mobile,
          top: centerSize.mobile + 8,
          left: `calc(50% - ${classSize.mobile / 2}px + ${classSize.mobile / 2}px + 6px)`
        }
      }
    };
  };

  const horizontalPositions = calculateHorizontalPositions(currentData);
  const positions = calculatePositions(currentData);

  // Helper function to get horizontal layout styles
  const getHorizontalCircleStyle = (position: any) => ({
    width: `${position.width}px`,
    height: `${position.height}px`,
    top: position.top,
    left: position.left
  });

  // Helper function to get tablet styles
  const getTabletStyle = (position: any) => ({
    width: `${position.tablet.width}px`,
    height: `${position.tablet.height}px`,
    top: `${position.tablet.top}px`,
    left: position.tablet.left
  });

  // Helper function to get mobile styles
  const getMobileStyle = (position: any) => ({
    width: `${position.mobile.width}px`,
    height: `${position.mobile.height}px`,
    top: `${position.mobile.top}px`,
    left: position.mobile.left
  });

  // Helper function to get text size classes for mobile
  const getTextSizeClasses = (type: 'title' | 'percentage' | 'subtitle', screenSize: 'desktop' | 'tablet' | 'mobile' = 'desktop') => {
    if (screenSize === 'mobile') {
      switch (type) {
        case 'title':
          return 'text-sm font-semibold';
        case 'percentage':
          return 'text-2xl font-bold';
        case 'subtitle':
          return 'text-sm font-medium';
        default:
          return '';
      }
    } else if (screenSize === 'tablet') {
      switch (type) {
        case 'title':
          return 'text-base font-semibold';
        case 'percentage':
          return 'text-3xl font-bold';
        case 'subtitle':
          return 'text-base font-medium';
        default:
          return '';
      }
    } else { // desktop
      switch (type) {
        case 'title':
          return 'text-lg font-semibold';
        case 'percentage':
          return 'text-5xl font-bold';
        case 'subtitle':
          return 'text-lg font-medium';
        default:
          return '';
      }
    }
  };

  const getSideTextSizeClasses = (type: 'title' | 'percentage' | 'subtitle', screenSize: 'desktop' | 'tablet' | 'mobile' = 'desktop') => {
    if (screenSize === 'mobile') {
      switch (type) {
        case 'title':
          return 'text-sm font-semibold';
        case 'percentage':
          return 'text-xl font-bold';
        case 'subtitle':
          return 'text-sm font-medium';
        default:
          return '';
      }
    } else if (screenSize === 'tablet') {
      switch (type) {
        case 'title':
          return 'text-base font-semibold';
        case 'percentage':
          return 'text-2xl font-bold';
        case 'subtitle':
          return 'text-base font-medium';
        default:
          return '';
      }
    } else { // desktop
      switch (type) {
        case 'title':
          return 'text-base font-semibold';
        case 'percentage':
          return 'text-4xl font-bold';
        case 'subtitle':
          return 'text-base font-medium';
        default:
          return '';
      }
    }
  };

  const getSmallestTextSizeClasses = (type: 'title' | 'percentage' | 'subtitle', screenSize: 'desktop' | 'tablet' | 'mobile' = 'desktop') => {
    if (screenSize === 'mobile') {
      switch (type) {
        case 'title':
          return 'text-sm font-semibold';
        case 'percentage':
          return 'text-lg font-bold';
        case 'subtitle':
          return 'text-sm font-medium';
        default:
          return '';
      }
    } else if (screenSize === 'tablet') {
      switch (type) {
        case 'title':
          return 'text-sm font-semibold';
        case 'percentage':
          return 'text-xl font-bold';
        case 'subtitle':
          return 'text-base font-medium';
        default:
          return '';
      }
    } else { // desktop
      switch (type) {
        case 'title':
          return 'text-sm font-semibold';
        case 'percentage':
          return 'text-3xl font-bold';
        case 'subtitle':
          return 'text-base font-medium';
        default:
          return '';
      }
    }
  };

  return (
    <div className="mt-6">
      <h2 className="font-tt-commons text-2xl font-semibold text-black mb-5">Leaderboard</h2>
      
      {showEmptyStates ? (
        <div className="border border-pinch-border rounded-md p-8 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Trophy size={32} className="text-pinch-red" />
            </div>
            <h3 className="font-tt-commons text-2xl font-semibold text-black mb-3">Climb the Leaderboard</h3>
            <p className="font-tt-commons text-lg text-gray-600 mb-6 max-w-md mx-auto">
              Complete your first visits to see how you rank against other providers in your area. Every visit counts towards your ranking!
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-pinch-border rounded-md p-8 overflow-hidden lg:p-5">
        {/* Dropdown Section */}
        <div className="flex items-center gap-4 flex-wrap mb-8">
          <span className="font-tt-commons text-lg text-black font-normal lg:text-base">Here's where you rank this</span>
          <select 
            className="font-tt-commons text-base py-2 px-3 border border-pinch-border rounded bg-white text-black cursor-pointer min-w-[120px] focus:outline-none focus:border-pinch-red hover:border-gray-400"
            value={leaderboardTab}
            onChange={(e) => setLeaderboardTab(e.target.value)}
          >
            <option value="month">month</option>
            <option value="quarter">quarter</option>
            <option value="year">year</option>
            <option value="all-time">all time</option>
          </select>
        </div>

        {/* Hero Number Section */}
        <div className="flex items-center justify-center mb-8">
          <div className="text-center">
            <div className="font-tt-commons text-5xl font-bold leading-none mb-2 lg:text-4xl">
              {currentVisits}
            </div>
            <div className="font-tt-commons text-lg font-medium text-gray-600 lg:text-base">
              Total Visits This {leaderboardTab === 'all-time' ? 'All Time' : leaderboardTab.charAt(0).toUpperCase() + leaderboardTab.slice(1)}
            </div>
          </div>
        </div>

        {/* Desktop Circles */}
        <div className="relative flex items-center justify-center xl:block xl:h-[280px] lg:hidden" style={{ height: '280px' }}>
          {/* Center Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getHorizontalCircleStyle(horizontalPositions.center)}
          >
            <div className={`font-tt-commons ${getTextSizeClasses('title', 'desktop')} text-white uppercase tracking-wide mb-2`}>
              {currentData[0].title}
            </div>
            <div className={`font-tt-commons ${getTextSizeClasses('percentage', 'desktop')} text-white leading-none mb-2`}>
              {currentData[0].percentage}
            </div>
            <div className={`font-tt-commons ${getTextSizeClasses('subtitle', 'desktop')} text-white leading-tight px-2`}>
              {currentData[0].subtitle}
            </div>
          </div>

          {/* State Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getHorizontalCircleStyle(horizontalPositions.state)}
          >
            <div className={`font-tt-commons ${getSideTextSizeClasses('title', 'desktop')} text-white uppercase tracking-wide mb-1`}>
              {currentData[1].title}
            </div>
            <div className={`font-tt-commons ${getSideTextSizeClasses('percentage', 'desktop')} text-white leading-none mb-1`}>
              {currentData[1].percentage}
            </div>
            <div className={`font-tt-commons ${getSideTextSizeClasses('subtitle', 'desktop')} text-white leading-tight px-1`}>
              {currentData[1].subtitle}
            </div>
          </div>

          {/* Class Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getHorizontalCircleStyle(horizontalPositions.class)}
          >
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('title', 'desktop')} text-white uppercase tracking-wide mb-1`}>
              {currentData[2].title}
            </div>
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('percentage', 'desktop')} text-white leading-none mb-1`}>
              {currentData[2].percentage}
            </div>
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('subtitle', 'desktop')} text-white leading-tight px-1`}>
              {currentData[2].subtitle}
            </div>
          </div>
        </div>

        {/* Tablet Circles */}
        <div className="relative hidden items-center justify-center xl:hidden lg:flex md:hidden" style={{ height: '300px' }}>
          {/* Center Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getTabletStyle(positions.center)}
          >
            <div className={`font-tt-commons ${getTextSizeClasses('title', 'tablet')} text-white uppercase tracking-wide mb-1`}>
              {currentData[0].title}
            </div>
            <div className={`font-tt-commons ${getTextSizeClasses('percentage', 'tablet')} text-white leading-none mb-1`}>
              {currentData[0].percentage}
            </div>
            <div className={`font-tt-commons ${getTextSizeClasses('subtitle', 'tablet')} text-white leading-tight px-1`}>
              {currentData[0].subtitle}
            </div>
          </div>

          {/* State Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getTabletStyle(positions.state)}
          >
            <div className={`font-tt-commons ${getSideTextSizeClasses('title', 'tablet')} text-white uppercase tracking-wide mb-1`}>
              {currentData[1].title}
            </div>
            <div className={`font-tt-commons ${getSideTextSizeClasses('percentage', 'tablet')} text-white leading-none mb-1`}>
              {currentData[1].percentage}
            </div>
            <div className={`font-tt-commons ${getSideTextSizeClasses('subtitle', 'tablet')} text-white leading-tight px-1`}>
              {currentData[1].subtitle}
            </div>
          </div>

          {/* Class Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getTabletStyle(positions.class)}
          >
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('title', 'tablet')} text-white uppercase tracking-wide mb-1`}>
              {currentData[2].title}
            </div>
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('percentage', 'tablet')} text-white leading-none mb-1`}>
              {currentData[2].percentage}
            </div>
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('subtitle', 'tablet')} text-white leading-tight px-1`}>
              {currentData[2].subtitle}
            </div>
          </div>
        </div>

        {/* Mobile Circles */}
        <div className="relative hidden items-center justify-center md:flex" style={{ height: '240px' }}>
          {/* Center Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getMobileStyle(positions.center)}
          >
            <div className={`font-tt-commons ${getTextSizeClasses('title', 'mobile')} text-white uppercase tracking-wide mb-1`}>
              {currentData[0].title}
            </div>
            <div className={`font-tt-commons ${getTextSizeClasses('percentage', 'mobile')} text-white leading-none mb-1`}>
              {currentData[0].percentage}
            </div>
            <div className={`font-tt-commons ${getTextSizeClasses('subtitle', 'mobile')} text-white leading-tight px-1`}>
              {currentData[0].subtitle}
            </div>
          </div>

          {/* State Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getMobileStyle(positions.state)}
          >
            <div className={`font-tt-commons ${getSideTextSizeClasses('title', 'mobile')} text-white uppercase tracking-wide mb-1`}>
              {currentData[1].title}
            </div>
            <div className={`font-tt-commons ${getSideTextSizeClasses('percentage', 'mobile')} text-white leading-none mb-1`}>
              {currentData[1].percentage}
            </div>
            <div className={`font-tt-commons ${getSideTextSizeClasses('subtitle', 'mobile')} text-white leading-tight px-1`}>
              {currentData[1].subtitle}
            </div>
          </div>

          {/* Class Circle */}
          <div 
            className="absolute bg-pinch-red rounded-full flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out"
            style={getMobileStyle(positions.class)}
          >
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('title', 'mobile')} text-white uppercase tracking-wide mb-1`}>
              {currentData[2].title}
            </div>
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('percentage', 'mobile')} text-white leading-none mb-1`}>
              {currentData[2].percentage}
            </div>
            <div className={`font-tt-commons ${getSmallestTextSizeClasses('subtitle', 'mobile')} text-white leading-tight px-1`}>
              {currentData[2].subtitle}
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};

export default LeaderboardSection;