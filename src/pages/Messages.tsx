import React from 'react';
import Layout from '../components/Layout';

const Messages: React.FC = () => {
  return (
    <Layout 
      title="Messages" 
      breadcrumbItems={[{ label: 'Messages' }]}
    >
      <div className="flex items-center justify-center min-h-[400px] text-lg text-gray-600 font-tt-commons">
        Messages content goes here...
      </div>
    </Layout>
  );
};

export default Messages;