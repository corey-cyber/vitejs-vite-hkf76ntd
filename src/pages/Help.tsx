import React from 'react';
import Layout from '../components/Layout';

const Help: React.FC = () => {
  return (
    <Layout 
      title="Help" 
      breadcrumbItems={[{ label: 'Help' }]}
    >
      <div className="flex items-center justify-center min-h-[400px] text-lg text-gray-600 font-tt-commons">
        Help content goes here...
      </div>
    </Layout>
  );
};

export default Help;