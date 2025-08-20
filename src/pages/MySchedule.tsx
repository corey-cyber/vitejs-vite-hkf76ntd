import React from 'react';
import Layout from '../components/Layout';

const MySchedule: React.FC = () => {
  return (
    <Layout 
      title="My Schedule" 
      breadcrumbItems={[{ label: 'My Schedule' }]}
    >
      <div className="flex items-center justify-center min-h-[400px] text-lg text-gray-600 font-tt-commons">
        My Schedule content goes here...
      </div>
    </Layout>
  );
};

export default MySchedule;