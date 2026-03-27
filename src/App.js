import React from 'react';
import './App.css';
import SignIn from "./components/login.js";
import SignUp from "./components/signup.js";
import Test from "./components/test.js";
import Save from "./components/save.js";
import Profile from "./components/Profile.js";
import { Experiment } from "@probat/react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Control component - Original implementation
function AppControl() {
  return (
    <Router>
      <Routes>
        <Route index element={<Navigate to="login" replace />} />
        <Route path='/login' element={<SignIn />} />
        <Route path='/register' element={<SignUp />} />
        <Route path='/home' element={<Test />} />
        <Route path='/save' element={<Save />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
    </Router>
  );
}

// Variant component - V2 implementation
function AppVariant() {
  return (
    <Router>
      <Routes>
        <Route index element={<Navigate to="login" replace />} />
        <Route path='/login' element={<SignIn />} />
        <Route path='/register' element={<SignUp />} />
        <Route path='/home' element={<Test />} />
        <Route path='/save' element={<Save />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
    </Router>
  );
}

// Wrapper component with A/B experiment
function App() {
  return (
    <Experiment
      id="exp_App_20260327_8f4a9c12"
      control={<AppControl />}
      variants={{ V2: <AppVariant /> }}
    />
  );
}

export default App;
