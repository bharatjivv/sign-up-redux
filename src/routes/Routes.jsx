import {Routes, Route } from 'react-router-dom';
import Signup from '../pages/Signup/Signup';
import Profile from '../pages/Profile/Profile';

export default function AppRoutes() {
  return (
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
  );
}
