import React from 'react';
import { Calendar, Package, MessageSquare, Compass } from 'lucide-react';

const QuickLinksSection: React.FC = () => {
  const quickLinks = [
    {
      id: 'book-appointment',
      title: 'Book Appointment',
      description: 'Schedule a new client session',
      icon: Calendar
    },
    {
      id: 'order-supplies',
      title: 'Order Supplies',
      description: 'Restock your essential products',
      icon: Package
    },
    {
      id: 'client-messages',
      title: 'Client Messages',
      description: '3 unread messages waiting',
      icon: MessageSquare
    },
    {
      id: 'explore-training',
      title: 'Explore Training',
      description: 'Discover new skills and techniques',
      icon: Compass
    }
  ];

  return (
    <div className="mt-6">
      <h2 className="font-tt-commons text-2xl font-semibold text-black mb-5">Quick Links</h2>
      <div className="flex flex-col gap-4">
        {quickLinks.map((link) => {
          const IconComponent = link.icon;
          
          return (
            <div key={link.id} className="bg-pinch-beige border border-pinch-border rounded-md p-5 flex flex-col gap-3 cursor-pointer transition-all duration-200 hover:bg-[#f5f1ec] hover:border-gray-300 hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <h3 className="font-tt-commons text-base font-semibold text-black m-0 mb-1">
                    {link.title}
                  </h3>
                  <p className="font-tt-commons text-sm font-normal text-gray-600 leading-tight">
                    {link.description}
                  </p>
                </div>
                <div className="flex-shrink-0 mt-0.5 text-pinch-red">
                  <IconComponent size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuickLinksSection;