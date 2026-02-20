import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UserContext from './UserContext';
import Header from './core/layout/Header';
import Home from './core/layout/Home';
import Login from './features/users/Login';
import Register from './features/users/Register';
import Profile from './features/users/Profile';
import './core/global.scss';
import PatientsPage from './features/patients/PatientPage';
import SchedulePage from './features/assistants/SchedulePage';
import VetAppointmentsPage from './features/appointments/VetAppointementsPage';

const App = () => {
  let token = localStorage.getItem('token');
  if(token) token = JSON.parse(atob(token.split('.')[1]));
  const [user, setUser] = useState(token);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <BrowserRouter>
        <Header />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/patients" element={<PatientsPage/>}/>
            <Route path="/schedule" element={<SchedulePage/>}/>
            <Route path="/vet" element={<VetAppointmentsPage/>}/>
          </Routes>
        </div>
      </BrowserRouter>
    </UserContext.Provider>
  );
}

export default App;
