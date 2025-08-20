import React from 'react';
import Layout from '../components/Layout';

const MyAccount: React.FC = () => {
  return (
    <Layout 
      title="My Account" 
      breadcrumbItems={[{ label: 'My Account' }]}
    >
      <div className="flex items-center justify-center min-h-[400px] text-lg text-gray-600 font-tt-commons">
        My Account content goes here...
      </div>
    </Layout>
  );
};

export default MyAccount;