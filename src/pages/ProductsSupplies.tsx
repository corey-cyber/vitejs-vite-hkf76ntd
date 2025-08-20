import React from 'react';
import Layout from '../components/Layout';

const ProductsSupplies: React.FC = () => {
  return (
    <Layout 
      title="Products & Supplies" 
      breadcrumbItems={[{ label: 'Products & Supplies' }]}
    >
      <div className="flex items-center justify-center min-h-[400px] text-lg text-gray-600 font-tt-commons">
        Products & Supplies content goes here...
      </div>
    </Layout>
  );
};

export default ProductsSupplies;