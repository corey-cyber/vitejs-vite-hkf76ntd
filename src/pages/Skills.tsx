import React from 'react';
import Layout from '../components/Layout';
import { Syringe, Droplets, Sparkles, Zap, Heart } from 'lucide-react';

const Skills: React.FC = () => {
  const allSkills = [
    {
      id: 'tox',
      title: 'Tox',
      status: 'completed',
      statusText: 'Public',
      icon: Syringe,
      iconColor: 'text-green-600',
      statusColor: 'text-green-600',
      completedDate: 'Mar. 24\'',
      description: 'Advanced botulinum toxin injection techniques for facial rejuvenation and therapeutic applications.'
    },
    {
      id: 'fillers',
      title: 'Fillers',
      status: 'completed',
      statusText: 'Public',
      icon: Droplets,
      iconColor: 'text-green-600',
      statusColor: 'text-green-600',
      completedDate: 'Jan. 23\'',
      description: 'Dermal filler injection techniques for volume restoration and facial contouring.'
    },
    {
      id: 'microneedling',
      title: 'Microneedling',
      status: 'sandbox',
      statusText: 'Sandbox Only',
      icon: Zap,
      iconColor: 'text-yellow-600',
      statusColor: 'text-yellow-600',
      buttonColor: 'bg-yellow-600 hover:bg-yellow-700 active:bg-yellow-700',
      buttonText: 'Graduate',
      description: 'Collagen induction therapy using controlled micro-injuries to improve skin texture and appearance.'
    },
    {
      id: 'chemical-peels',
      title: 'Chemical Peels',
      status: 'sandbox',
      statusText: 'Sandbox Only',
      icon: Sparkles,
      iconColor: 'text-yellow-600',
      statusColor: 'text-yellow-600',
      buttonColor: 'bg-yellow-600 hover:bg-yellow-700 active:bg-yellow-700',
      buttonText: 'Graduate',
      description: 'Chemical exfoliation treatments to improve skin tone, texture, and reduce signs of aging.'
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
      buttonText: 'Learn',
      description: 'Hydrating facial treatment combining cleansing, exfoliation, and moisturizing for glowing skin.'
    }
  ];

  // Sort skills by status priority: sandbox -> to-learn -> completed
  const skills = [...allSkills].sort((a, b) => {
    const statusOrder = { 'sandbox': 0, 'to-learn': 1, 'completed': 2 };
    return statusOrder[a.status as keyof typeof statusOrder] - statusOrder[b.status as keyof typeof statusOrder];
  });

  return (
    <Layout 
      title="All Skills" 
      breadcrumbItems={[
        { label: 'Dashboard', href: '/' },
        { label: 'All Skills' }
      ]}
    >
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 xl:grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {skills.map((skill) => {
            const IconComponent = skill.icon;
            
            return (
              <div 
                key={skill.id}
                className="bg-pinch-beige border border-pinch-border rounded-lg p-6 flex flex-col items-center text-center hover:shadow-lg transition-all duration-200 card-hover"
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
                  <IconComponent size={20} className={skill.iconColor} />
                </div>

                {/* Title */}
                <h3 className="font-tt-commons text-xl font-semibold text-black m-0 mb-3">
                  {skill.title}
                </h3>

                {/* Description */}
                <p className="font-tt-commons text-sm text-gray-600 mb-4 text-center leading-relaxed">
                  {skill.description}
                </p>

                {/* Status */}
                <div className="mb-4">
                  <span className={`font-tt-commons text-sm font-medium ${skill.statusColor}`}>
                    {skill.statusText}
                  </span>
                  {skill.status === 'completed' && skill.completedDate && (
                    <div className="font-tt-commons text-xs text-gray-600 mt-1">
                      Completed {skill.completedDate}
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                {skill.status !== 'completed' && (
                  <button className={`text-white border-none rounded-full py-3 px-6 cursor-pointer transition-all duration-200 font-tt-commons text-sm font-semibold hover:-translate-y-0.5 hover:shadow-lg ${skill.buttonColor}`}>
                    {skill.buttonText}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Skills;