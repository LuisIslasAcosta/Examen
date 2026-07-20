import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useAppContext } from './context/AppContext'
import { sensorService } from './services/sensorService'
import WebNavigation from './components/web/WebNavigation'
import WebDashboard from './components/web/WebDashboard'
import DeviceManagement from './components/web/DeviceManagement'
import RealTimeMonitoring from './components/web/RealTimeMonitoring'
import Notifications from './components/web/Notifications'
import EventHistory from './components/web/EventHistory'
import DeviceDetails from './components/web/DeviceDetails'
import WearableDashboard from './components/wearable/WearableDashboard'
import WearableSensors from './components/wearable/WearableSensors'
import WearableNotifications from './components/wearable/WearableNotifications'
import WearableSettings from './components/wearable/WearableSettings'
import './App.css'

const AppContent = () => {
  const { currentView } = useAppContext();
  const [wearableScreen, setWearableScreen] = useState('dashboard');

  // Inicializar sensores al arrancar la app
  useEffect(() => {
    sensorService.initSensors();
  }, []);

  const handleWearableNavigate = (screen) => {
    setWearableScreen(screen);
  };

  return (
    <div className="app">
      {currentView === 'web' ? (
        <div className="web-app">
          <WebNavigation />
          <main className="web-content">
            <Routes>
              <Route path="/" element={<WebDashboard />} />
              <Route path="/devices" element={<DeviceManagement />} />
              <Route path="/monitoring" element={<RealTimeMonitoring />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/events" element={<EventHistory />} />
              <Route path="/details" element={<DeviceDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      ) : (
        <div className="wearable-app">
          {wearableScreen === 'dashboard' && (
            <WearableDashboard onNavigate={handleWearableNavigate} />
          )}
          {wearableScreen === 'sensors' && (
            <WearableSensors onNavigate={handleWearableNavigate} />
          )}
          {wearableScreen === 'notifications' && (
            <WearableNotifications onNavigate={handleWearableNavigate} />
          )}
          {wearableScreen === 'settings' && (
            <WearableSettings onNavigate={handleWearableNavigate} />
          )}
        </div>
      )}
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  )
}

export default App