import { createContext, useContext, useState, useEffect } from 'react';
import { sensorService } from '../services/sensorService';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState('web'); // 'web' or 'wearable'
  const [wearables, setWearables] = useState([
    {
      id: 1,
      name: 'Wearable 1',
      status: 'active',
      lastUpdate: new Date().toISOString(),
      data: {
        steps: 0,
        calories: 0,
        distance: 0,
        heartRate: 0,
        battery: 100
      }
    },
    {
      id: 2,
      name: 'Wearable 2',
      status: 'active',
      lastUpdate: new Date().toISOString(),
      data: {
        steps: 0,
        calories: 0,
        distance: 0,
        heartRate: 0,
        battery: 100
      }
    }
  ]);

  const [notifications, setNotifications] = useState([]);
  const [events, setEvents] = useState([]);
  const [isTracking, setIsTracking] = useState(false);

  // Real-time data updates using REAL sensors
  useEffect(() => {
    if (!isTracking) return;

    const interval = setInterval(() => {
      setWearables(prev => prev.map(wearable => {
        // Obtener datos REALES de los sensores
        const sensorData = sensorService.getSensorData();
        
        return {
          ...wearable,
          lastUpdate: new Date().toISOString(),
          data: {
            steps: sensorData.steps,
            heartRate: sensorData.heartRate,
            calories: sensorData.calories,
            distance: sensorData.distance,
            battery: Math.max(0, wearable.data.battery - 0.05)
          }
        };
      }));
    }, 1000); // Actualizar cada 1 segundo para mayor precisión

    return () => clearInterval(interval);
  }, [isTracking]);

  const addNotification = (message, type = 'info') => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [notification, ...prev]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  };

  const addEvent = (event) => {
    setEvents(prev => [{
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...event
    }, ...prev]);
  };

  const sendNotificationToWearable = (wearableId, message) => {
    addNotification(`Notificación enviada a Wearable ${wearableId}: ${message}`);
    addEvent({
      type: 'notification_sent',
      wearableId,
      message
    });
  };

  const registerWearable = (name) => {
    const newWearable = {
      id: Date.now(),
      name,
      status: 'active',
      lastUpdate: new Date().toISOString(),
      data: {
        steps: 0,
        calories: 0,
        distance: 0,
        heartRate: 0,
        battery: 100
      }
    };
    setWearables(prev => [...prev, newWearable]);
    addEvent({
      type: 'wearable_registered',
      wearableId: newWearable.id,
      name
    });
    return newWearable;
  };

  const value = {
    currentView,
    setCurrentView,
    wearables,
    setWearables,
    notifications,
    addNotification,
    events,
    addEvent,
    isTracking,
    setIsTracking,
    sendNotificationToWearable,
    registerWearable
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};