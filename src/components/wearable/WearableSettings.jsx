import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Settings, Battery, Wifi, Volume2, Vibrate, Moon, User, Activity, Bell } from 'lucide-react';
import './WearableSettings.css';

const WearableSettings = ({ onNavigate }) => {
  const { wearables } = useAppContext();
  const wearable = wearables[0];
  
  const [settings, setSettings] = useState({
    brightness: 80,
    volume: 70,
    vibration: true,
    darkMode: true,
    notifications: true
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (!wearable) {
    return (
      <div className="wearable-settings">
        <div className="no-data">
          <p>No hay dispositivo</p>
        </div>
      </div>
    );
  }

  return (
    <div className="wearable-settings">
      <div className="settings-header">
        <h1>Configuración</h1>
        <p className="subtitle">Ajustes del dispositivo</p>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h3>Dispositivo</h3>
          
          <div className="setting-item">
            <div className="setting-icon">
              <User size={20} />
            </div>
            <div className="setting-info">
              <span className="setting-label">Usuario</span>
              <span className="setting-value">Atleta 1</span>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-icon">
              <Battery size={20} />
            </div>
            <div className="setting-info">
              <span className="setting-label">Batería</span>
              <span className="setting-value">{wearable.data.battery.toFixed(0)}%</span>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-icon">
              <Wifi size={20} />
            </div>
            <div className="setting-info">
              <span className="setting-label">Conexión</span>
              <span className="setting-value">Bluetooth</span>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>Preferencias</h3>

          <div className="setting-item">
            <div className="setting-icon">
              <Volume2 size={20} />
            </div>
            <div className="setting-info">
              <span className="setting-label">Volumen</span>
              <span className="setting-value">{settings.volume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={settings.volume}
              onChange={(e) => setSettings(prev => ({ ...prev, volume: Number(e.target.value) }))}
              className="setting-slider"
            />
          </div>

          <div className="setting-item">
            <div className="setting-icon">
              <Moon size={20} />
            </div>
            <div className="setting-info">
              <span className="setting-label">Modo Oscuro</span>
            </div>
            <button 
              className={`toggle-btn ${settings.darkMode ? 'active' : ''}`}
              onClick={() => toggleSetting('darkMode')}
            >
              <div className="toggle-slider"></div>
            </button>
          </div>

          <div className="setting-item">
            <div className="setting-icon">
              <Vibrate size={20} />
            </div>
            <div className="setting-info">
              <span className="setting-label">Vibración</span>
            </div>
            <button 
              className={`toggle-btn ${settings.vibration ? 'active' : ''}`}
              onClick={() => toggleSetting('vibration')}
            >
              <div className="toggle-slider"></div>
            </button>
          </div>

          <div className="setting-item">
            <div className="setting-icon">
              <Settings size={20} />
            </div>
            <div className="setting-info">
              <span className="setting-label">Notificaciones</span>
            </div>
            <button 
              className={`toggle-btn ${settings.notifications ? 'active' : ''}`}
              onClick={() => toggleSetting('notifications')}
            >
              <div className="toggle-slider"></div>
            </button>
          </div>
        </div>

        <div className="settings-section">
          <h3>Información</h3>
          
          <div className="info-item">
            <span className="info-label">Versión</span>
            <span className="info-value">1.0.0</span>
          </div>

          <div className="info-item">
            <span className="info-label">Modelo</span>
            <span className="info-value">SportWatch Pro</span>
          </div>

          <div className="info-item">
            <span className="info-label">ID Dispositivo</span>
            <span className="info-value">#{wearable.id}</span>
          </div>
        </div>
      </div>

      <div className="wearable-nav">
        <button className="nav-btn" onClick={() => onNavigate('dashboard')}>
          <Activity size={24} />
        </button>
        <button className="nav-btn" onClick={() => onNavigate('sensors')}>
          <Activity size={24} />
        </button>
        <button className="nav-btn" onClick={() => onNavigate('notifications')}>
          <Bell size={24} />
        </button>
      </div>
    </div>
  );
};

export default WearableSettings;