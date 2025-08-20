import React from 'react';
import Layout from '../components/Layout';

const ExplorePinch: React.FC = () => {
  return (
    <Layout 
      title="Explore Pinch" 
      breadcrumbItems={[{ label: 'Explore Pinch' }]}
    >
      <div className="flex items-center justify-center min-h-[400px] text-lg text-gray-600 font-tt-commons">
        Explore Pinch content goes here...
      </div>
    </Layout>
  );
};

export default ExplorePinch;