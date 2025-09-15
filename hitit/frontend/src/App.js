import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import SelectPorts from './pages/SelectPorts';
import AvailFlights from './pages/AvailFlights';
import PassengerInfo from './pages/PassengerInfo';
import Payment from './pages/Payment';
import ReservationInfo from './pages/ReservationInfo';
import Menu from './Menu';
import PnrSearch from './pages/PnrSearch';
import UserManagement from './pages/UserManagement';

function App() {
  const location = useLocation();
  const hideMenu = location.pathname === '/login';
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);

  return (
    <div>
      {!hideMenu && <Menu />}
      <div style={{ marginLeft: !hideMenu ? 180 : 0 }}>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/select-ports" element={isAuthenticated ? <SelectPorts /> : <Navigate to="/login" />} />
          <Route path="/avail-flights" element={isAuthenticated ? <AvailFlights /> : <Navigate to="/login" />} />
          <Route path="/passenger-info" element={isAuthenticated ? <PassengerInfo /> : <Navigate to="/login" />} />
          <Route path="/payment" element={isAuthenticated ? <Payment /> : <Navigate to="/login" />} />
          <Route path="/reservation-info" element={isAuthenticated ? <ReservationInfo /> : <Navigate to="/login" />} />
          <Route path="/pnr-search" element={isAuthenticated ? <PnrSearch /> : <Navigate to="/login" />} />
          <Route path="/user-management" element={isAuthenticated ? <UserManagement /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to={isAuthenticated ? "/select-ports" : "/login"} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
