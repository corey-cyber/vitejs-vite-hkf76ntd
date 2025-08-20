import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { CalendarCheck, DollarSign, Star, Info, TrendingUp } from 'lucide-react';

interface ProgressSectionProps {
  primaryPeriod: string;
  setPrimaryPeriod: (period: string) => void;
  showComparison: boolean;
  setShowComparison: (show: boolean) => void;
  showEmptyStates?: boolean;
}

const ProgressSection: React.FC<ProgressSectionProps> = ({
  primaryPeriod,
  setPrimaryPeriod,
  showComparison,
  setShowComparison,
  showEmptyStates = false
}) => {
  const [showEarningsModal, setShowEarningsModal] = React.useState(false);
  const periodOptions = ['month', 'quarter', 'year', 'all time'];

  // Function to generate data based on period
  const generateData = (period: string, baseValue: number, variance: number) => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();
    
    const monthAbbreviations = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    switch (period) {
      case 'month':
        // Calculate weeks in current month
        const today = new Date();
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const firstSunday = new Date(firstDayOfMonth);
        const dayOfWeek = firstDayOfMonth.getDay();
        firstSunday.setDate(firstDayOfMonth.getDate() - dayOfWeek);
        
        const weeks = [];
        let currentWeekStart = new Date(firstSunday);
        let weekNumber = 1;
        
        while (currentWeekStart.getMonth() <= today.getMonth() && currentWeekStart <= today) {
          const weekEnd = new Date(currentWeekStart);
          weekEnd.setDate(currentWeekStart.getDate() + 6);
          
          // Check if this week has started
          if (currentWeekStart <= today) {
            const isCurrentWeek = today >= currentWeekStart && today <= weekEnd;
            const endDate = isCurrentWeek ? today : weekEnd;
            
            // Format dates
            const startMonth = monthAbbreviations[currentWeekStart.getMonth()];
            const endMonth = monthAbbreviations[endDate.getMonth()];
            
            const formatDate = (date: Date) => {
              const day = date.getDate();
              const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                           day === 2 || day === 22 ? 'nd' : 
                           day === 3 || day === 23 ? 'rd' : 'th';
              return `${day}${suffix}`;
            };
            
            let label, shortLabel;
            if (isCurrentWeek && endDate.getDate() === today.getDate()) {
              if (startMonth === endMonth) {
                label = `${startMonth} ${formatDate(currentWeekStart)} – today`;
                shortLabel = `${startMonth} ${formatDate(currentWeekStart)}–today`;
              } else {
                label = `${startMonth} ${formatDate(currentWeekStart)} – ${endMonth} today`;
                shortLabel = `${startMonth} ${formatDate(currentWeekStart)}–today`;
              }
            } else {
              if (startMonth === endMonth) {
                label = `${startMonth} ${formatDate(currentWeekStart)} – ${formatDate(endDate)}`;
                shortLabel = `${startMonth} ${formatDate(currentWeekStart)}–${formatDate(endDate)}`;
              } else {
                label = `${startMonth} ${formatDate(currentWeekStart)} – ${endMonth} ${formatDate(endDate)}`;
                shortLabel = `${startMonth} ${formatDate(currentWeekStart)}–${formatDate(endDate)}`;
              }
            }
            
            weeks.push({
              period: weekNumber,
              label,
              shortLabel,
              current: Math.max(0, Math.floor((baseValue + Math.random() * variance - variance/2))),
              previous: Math.max(0, Math.floor((baseValue + Math.random() * variance - variance/2) * 0.8))
            });
            
            weekNumber++;
          }
          
          currentWeekStart.setDate(currentWeekStart.getDate() + 7);
          
          // Break if we've gone too far into the future or next month
          if (currentWeekStart > today || weekNumber > 6) break;
        }
        
        return weeks;
      case 'quarter':
        return Array.from({ length: 3 }, (_, i) => {
          const monthIndex = (currentMonth - 2 + i) % 12;
          const year = currentYear + Math.floor((currentMonth - 2 + i) / 12);
          const label = `${monthAbbreviations[monthIndex]} ${year.toString().slice(-2)}`;
          const shortLabel = monthAbbreviations[monthIndex];
          
          return {
            period: i + 1,
            label,
            shortLabel,
            current: Math.max(0, Math.floor((baseValue + Math.random() * variance - variance/2) * 2.5)),
            previous: Math.max(0, Math.floor((baseValue + Math.random() * variance - variance/2) * 2.5 * 0.8))
          };
        });
      case 'year':
        return Array.from({ length: 12 }, (_, i) => {
          const monthIndex = (currentMonth - 11 + i + 12) % 12;
          const year = currentYear + Math.floor((currentMonth - 11 + i) / 12);
          const label = `${monthAbbreviations[monthIndex]} ${year.toString().slice(-2)}`;
          const shortLabel = monthAbbreviations[monthIndex];
          
          return {
            period: i + 1,
            label,
            shortLabel,
            current: Math.max(0, Math.floor((baseValue + Math.random() * variance - variance/2) * 8)),
            previous: Math.max(0, Math.floor((baseValue + Math.random() * variance - variance/2) * 8 * 0.8))
          };
        });
      case 'all time':
        return Array.from({ length: 24 }, (_, i) => {
          const monthIndex = (currentMonth - 23 + i + 24) % 12;
          const year = currentYear + Math.floor((currentMonth - 23 + i) / 12);
          const label = `${monthAbbreviations[monthIndex]} ${year.toString().slice(-2)}`;
          const shortLabel = monthAbbreviations[monthIndex];
          
          return {
            period: i + 1,
            label,
            shortLabel,
            current: Math.max(0, Math.floor((baseValue + Math.random() * variance - variance/2) * 12)),
            previous: Math.max(0, Math.floor((baseValue + Math.random() * variance - variance/2) * 12 * 0.8))
          };
        });
      default:
        return [];
    }
  };

  // Generate data for each metric
  const appointmentsData = showEmptyStates ? generateData(primaryPeriod, 0, 0) : generateData(primaryPeriod, 3, 4);
  const earningsData = showEmptyStates ? generateData(primaryPeriod, 0, 0) : generateData(primaryPeriod, 120, 80);
  const reviewsData = showEmptyStates ? generateData(primaryPeriod, 0, 0) : generateData(primaryPeriod, 2, 3);

  // Calculate totals and changes
  const appointmentsTotal = appointmentsData.reduce((sum, day) => sum + day.current, 0);
  const appointmentsPrevious = appointmentsData.reduce((sum, day) => sum + day.previous, 0);
  const appointmentsChange = appointmentsPrevious > 0 ? Math.round(((appointmentsTotal - appointmentsPrevious) / appointmentsPrevious) * 100) : 0;

  const earningsTotal = earningsData.reduce((sum, day) => sum + day.current, 0);
  const earningsPrevious = earningsData.reduce((sum, day) => sum + day.previous, 0);
  const earningsChange = earningsPrevious > 0 ? Math.round(((earningsTotal - earningsPrevious) / earningsPrevious) * 100) : 0;

  const reviewsTotal = reviewsData.reduce((sum, day) => sum + day.current, 0);
  const reviewsPrevious = reviewsData.reduce((sum, day) => sum + day.previous, 0);
  const reviewsChange = reviewsPrevious > 0 ? Math.round(((reviewsTotal - reviewsPrevious) / reviewsPrevious) * 100) : 0;

  const getPeriodLabel = () => primaryPeriod === 'all time' ? primaryPeriod : `this ${primaryPeriod}`;
  const getPreviousPeriodLabel = () => `prior ${primaryPeriod}`;

  const toggleComparison = () => {
    if (primaryPeriod === 'all time') return;
    setShowComparison(!showComparison);
  };

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label, metricType }: any) => {
    if (active && payload && payload.length) {
      const currentValue = payload.find((p: any) => p.dataKey === 'current')?.value;
      const previousValue = payload.find((p: any) => p.dataKey === 'previous')?.value;
      
      const formatValue = (value: number) => {
        if (metricType === 'earnings') {
          return `$${value.toLocaleString()}`;
        }
        return value.toString();
      };

      const getDateLabel = () => {
        const metric = metrics.find(m => m.id === metricType);
        const dataPoint = metric?.data.find(d => d.period === label);
        return dataPoint ? dataPoint.label : `Period ${label}`;
      };

      return (
        <div className="bg-white border border-pinch-border rounded-lg p-3 shadow-lg font-tt-commons">
          <p className="m-0 mb-2 text-sm font-semibold text-black">
            {getDateLabel()}
          </p>
          <div className="text-xs text-gray-600">
            <div className="mb-1">
              <span 
                className="inline-block w-2 h-2 rounded-sm mr-1.5"
                style={{
                  backgroundColor: metricType === 'appointments' ? '#A54047' : metricType === 'earnings' ? '#D97706' : '#10B981'
                }}
              ></span>
              <span className="ml-1.5">
                Current: {formatValue(currentValue)}
              </span>
            </div>
            {showComparison && previousValue !== undefined && (
              <div>
                <span 
                  className="inline-block w-2 h-2 rounded-sm mr-1.5"
                  style={{
                    backgroundColor: metricType === 'appointments' ? 'rgba(165, 64, 71, 0.5)' : metricType === 'earnings' ? 'rgba(217, 119, 6, 0.5)' : 'rgba(16, 185, 129, 0.5)'
                  }}
                ></span>
                <span className="ml-1.5">
                  Previous: {formatValue(previousValue)}
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;

  // Close tooltip when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.earnings-modal') && !target.closest('.earnings-info-button')) {
        setShowEarningsModal(false);
      }
    };

    if (showEarningsModal) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEarningsModal]);
  };

  const metrics = [
    {
      id: 'appointments',
      title: 'Visits',
      icon: CalendarCheck,
      data: appointmentsData,
      total: appointmentsTotal,
      previous: appointmentsPrevious,
      change: appointmentsChange,
      color: '#A54047',
      colorFaded: 'rgba(165, 64, 71, 0.5)'
    },
    {
      id: 'earnings',
      title: 'Est. Earnings',
      icon: DollarSign,
      data: earningsData,
      total: earningsTotal,
      previous: earningsPrevious,
      change: earningsChange,
      color: '#D97706',
      colorFaded: 'rgba(217, 119, 6, 0.5)',
      formatValue: (value: number) => `$${value.toLocaleString()}`
    },
    {
      id: 'reviews',
      title: 'Reviews',
      icon: Star,
      data: reviewsData,
      total: reviewsTotal,
      previous: reviewsPrevious,
      change: reviewsChange,
      color: '#10B981',
      colorFaded: 'rgba(16, 185, 129, 0.5)'
    }
  ];

  return (
    <div>
      <h2 className="font-tt-commons text-2xl font-semibold text-black mb-5">Your Progress</h2>
      {showEmptyStates ? (
        <div className="border border-pinch-border rounded-md p-8 bg-white text-center">
          <div className="mb-6">
            <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <TrendingUp size={32} className="text-pinch-red" />
            </div>
            <h3 className="font-tt-commons text-2xl font-semibold text-black mb-3">Start Your Journey</h3>
            <p className="font-tt-commons text-lg text-gray-600 mb-6 max-w-md mx-auto">
              Once you complete your first visits, you'll see your progress charts here. Track your visits, earnings, and reviews over time.
            </p>
          </div>
        </div>
      ) : (
        <div className="border border-pinch-border rounded-md p-6 bg-white">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="font-tt-commons text-lg text-black font-normal">
            {primaryPeriod === 'all time' ? "How you're doing" : "Here's how you're doing this"}
          </span>
          <select 
            className="font-tt-commons text-base py-2 px-3 border border-pinch-border rounded bg-white text-black cursor-pointer min-w-[120px] focus:outline-none focus:border-pinch-red hover:border-gray-400"
            value={primaryPeriod}
            onChange={(e) => setPrimaryPeriod(e.target.value)}
          >
            {periodOptions.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <button 
            className={`flex items-center gap-1.5 py-2 px-4 bg-transparent border-2 border-pinch-red rounded-lg font-tt-commons text-sm font-semibold text-pinch-red cursor-pointer transition-all duration-200 ml-auto ${primaryPeriod === 'all time' ? 'border-gray-300 text-gray-400 cursor-not-allowed opacity-60' : 'hover:bg-pinch-red hover:text-white hover:no-underline active:bg-pinch-red-dark active:border-pinch-red-dark'}`}
            onClick={toggleComparison}
            disabled={primaryPeriod === 'all time'}
          >
            <span>{showComparison ? '- Hide Comparison' : '+ Compare'}</span>
          </button>
        </div>

        <div className="flex flex-wrap justify-around gap-4 mt-6 lg:flex-col lg:gap-3">
          {metrics.map((metric) => {
            const IconComponent = metric.icon;
            
            return (
              <div key={metric.id} className="flex-1 rounded-md p-5 min-w-[450px] bg-pinch-beige lg:min-w-0">
                <div className="flex items-center w-full">
                  <div className="flex items-center gap-2">
                    <IconComponent size={16} />
                    <h3 className="font-tt-commons text-lg font-semibold text-black m-0 pl-2.5">{metric.title}</h3>
                    {metric.id === 'earnings' && (
                      <div className="relative">
                        <button
                          onClick={() => setShowEarningsModal(true)}
                          className="earnings-info-button ml-2 p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200 cursor-pointer border-none"
                        >
                          <Info size={14} className="text-gray-600" />
                        </button>
                      </div>
                    )}
                  </div>
                  {showComparison && (
                    <div className={`font-tt-commons text-sm font-normal ml-auto ${metric.change >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {metric.change >= 0 ? '+' : ''}{metric.change}%
                    </div>
                  )}
                </div>
                <div className="flex gap-4 mt-4 lg:flex-col lg:gap-3">
                  <div className="flex-1 flex flex-col gap-4 max-w-[130px] lg:max-w-none">
                    <div className="flex items-end gap-3">
                      <div className="flex flex-col gap-1">
                        <div className="font-tt-commons text-4xl font-bold text-black leading-none">
                          {metric.formatValue ? (
                            <>
                              <sup className="text-lg">$</sup>{metric.total.toLocaleString()}
                            </>
                          ) : metric.total.toLocaleString()}
                        </div>
                        <div className="font-tt-commons text-sm text-gray-600 font-normal">{getPeriodLabel()}</div>
                      </div>
                      <div className="w-2 h-6 rounded-t-sm min-w-[8px] mb-1 ml-1" style={{ backgroundColor: metric.color }}></div>
                    </div>
                    {showComparison && (
                      <div className="flex items-end gap-3">
                        <div className="flex flex-col gap-1">
                          <div className="font-tt-commons text-4xl font-bold text-black leading-none">
                            {metric.formatValue ? (
                              <>
                                <sup className="text-lg">$</sup>{metric.previous.toLocaleString()}
                              </>
                            ) : metric.previous.toLocaleString()}
                          </div>
                          <div className="font-tt-commons text-sm text-gray-600 font-normal">{getPreviousPeriodLabel()}</div>
                        </div>
                        <div className="w-2 h-6 rounded-t-sm min-w-[8px] mb-1 ml-1" style={{ backgroundColor: metric.colorFaded }}></div>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 flex items-center justify-center min-h-[120px] lg:min-h-[100px]">
                    <ResponsiveContainer width="100%" height={120} maxHeight={120}>
                      <BarChart data={metric.data}>
                        <XAxis 
                          dataKey="period" 
                          axisLine={false} 
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#666' }}
                          interval={primaryPeriod === 'all time' ? 2 : 'preserveStartEnd'}
                          tickFormatter={(value) => {
                            const dataPoint = metric.data.find(d => d.period === value);
                            return dataPoint ? dataPoint.shortLabel : `${value}`;
                          }}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false}
                          tick={{ fontSize: 12, fill: '#666' }}
                          width={60}
                          tickFormatter={metric.id === 'earnings' ? (value) => `$${value.toLocaleString()}` : (value) => value.toLocaleString()}
                        />
                        <Tooltip content={<CustomTooltip metricType={metric.id} />} />
                        <Bar 
                          dataKey="current" 
                          fill={metric.color} 
                          radius={[2, 2, 0, 0]}
                        />
                        {showComparison && (
                          <Bar 
                            dataKey="previous" 
                            fill={metric.colorFaded} 
                            radius={[2, 2, 0, 0]}
                          />
                        )}
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      )}

      {/* Earnings Modal */}
      {showEarningsModal && (
        <div className="fixed inset-0 flex items-center justify-center z-[1000] p-4 animate-fade-in" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}>
          <div className="earnings-modal bg-white rounded-lg shadow-lg max-w-md w-full p-6 font-tt-commons animate-slide-up">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-black m-0">About Est. Earnings</h3>
              <button
                onClick={() => setShowEarningsModal(false)}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-200 cursor-pointer border-none bg-transparent"
              >
                <span className="text-gray-400 text-xl leading-none">×</span>
              </button>
            </div>
            <div className="text-sm text-gray-700 leading-relaxed">
              This graph represents only an estimate of your total earnings based on what you charged to your clients during the selected period. This may not include manual adjustments, additional earnings or expenses, incentive pay, delivery expenses.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressSection;