"use client";

import React, { useState } from 'react';
import LandingPage from './landing/page';
import AdminDashboard from './admin/page';
import UserDashboard from './tester/page';

/* BELLA'S DEVELOPMENT PORTAL - ROOT
  ---------------------------------
  Acts as the "App Router" for the modular pages.
*/

export default function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'admin', 'tester'

  const navigate = (path) => {
    setCurrentView(path);
  };

  if (currentView === 'admin') {
    return <AdminDashboard onLogout={() => navigate('landing')} />;
  }

  if (currentView === 'tester') {
    return <UserDashboard onLogout={() => navigate('landing')} />;
  }

  // Default to Landing
  return <LandingPage onLogin={(role) => navigate(role)} />;
}
