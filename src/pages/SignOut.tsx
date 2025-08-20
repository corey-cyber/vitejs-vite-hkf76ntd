import React from 'react';
import Layout from '../components/Layout';

const SignOut: React.FC = () => {
  return (
    <Layout 
      title="Sign Out" 
      breadcrumbItems={[{ label: 'Sign Out' }]}
    >
      <div className="flex items-center justify-center min-h-[400px] text-lg text-gray-600 font-tt-commons">
        Sign Out content goes here...
      </div>
    </Layout>
  );
};

export default SignOut;