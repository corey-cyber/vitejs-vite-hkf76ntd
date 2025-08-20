import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import MySchedule from './pages/MySchedule';
import Messages from './pages/Messages';
import ProductsSupplies from './pages/ProductsSupplies';
import ExplorePinch from './pages/ExplorePinch';
import MyAccount from './pages/MyAccount';
import Help from './pages/Help';
import SignOut from './pages/SignOut.tsx';
import Achievements from './pages/Achievements';
import Skills from './pages/Skills';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/my-schedule" element={<MySchedule />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/products-supplies" element={<ProductsSupplies />} />
      <Route path="/explore-pinch" element={<ExplorePinch />} />
      <Route path="/my-account" element={<MyAccount />} />
      <Route path="/help" element={<Help />} />
      <Route path="/sign-out" element={<SignOut />} />
      <Route path="/achievements" element={<Achievements />} />
      <Route path="/skills" element={<Skills />} />
    </Routes>
  );
};

export default App;