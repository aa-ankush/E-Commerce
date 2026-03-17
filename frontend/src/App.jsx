import React from 'react'

import { BrowserRouter,Route,Routes  } from "react-router-dom";
import UserLayout from './components/layout/UserLayout';
import Home from './pages/Home';
import {Toaster} from "sonner"
import Login from './pages/Login';
import RegisterPage from './pages/RegisterPage';
import Profile from './pages/Profile';
import CollectionPage from './pages/CollectionPage';

export default function App() {
  return (
    <BrowserRouter>
    <Toaster position="top-right"></Toaster>
      <Routes>
        <Route path="/" element={<UserLayout />} >
          <Route index element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<RegisterPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/collections/:collection" element={<CollectionPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}


