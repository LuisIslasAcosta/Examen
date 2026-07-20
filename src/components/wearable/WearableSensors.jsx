import { useAppContext } from '../../context/AppContext';
import { Heart, Activity, Flame, MapPin, Battery, Signal, Bell, Settings } from 'lucide-react';
import './WearableSensors.css';

const WearableSensors = ({ onNavigate }) => {
  const { wearables, isTracking } = useAppContext();
  const wearable = wearables[0];

  if (!wearable) {
    return (
      <div className="wearable-sensors">
        <div className="no-data">
          <p>No hay dispositivo</p>
        </div>
      </div>
    );
  }

  const sensors = [
    {
      id: 'heartRate',
      name: 'Frecuencia Cardíaca',
      value: wearable.data.heartRate,
      unit: 'BPM',
      icon: Heart,
      color: '#f44336',
      status: isTracking ? 'active' : 'inactive'
    },
    {
      id: 'steps',
      name: 'Pasos',
      value: wearable.data.steps,
      unit: 'pasos',
      icon: Activity,
      color: '#2196f3',
      status: isTracking ? 'active' : 'inactive'
    },
    {
      id: 'calories',
      name: 'Calorías',
      value: wearable.data.calories.toFixed(2),
      unit: 'kcal',
      icon: Flame,
      color: '#ff9800',
      status: isTracking ? 'active' : 'inactive'
    },
    {
      id: 'distance',
      name: 'Distancia',
      value: wearable.data.distance.toFixed(2),
      unit: 'km',
      icon: MapPin,
      color: '#4caf50',
      status: isTracking ? 'active' : 'inactive'
    }
  ];

  return (
    <div className="wearable-sensors">
      <div className="sensors-header">
        <h1>Sensores</h1>
        <p className="subtitle">Datos en tiempo real</p>
      </div>

      <div className="sensors-list">
        {sensors.map(sensor => (
          <div key={sensor.id} className={`sensor-card ${sensor.status}`}>
            <div className="sensor-icon" style={{ backgroundColor: `${sensor.color}20`, color: sensor.color }}>
              <sensor.icon size={28} />
            </div>
            <div className="sensor-info">
              <span className="sensor-name">{sensor.name}</span>
              <div className="sensor-value-row">
                <span className="sensor-value">{sensor.value}</span>
                <span className="sensor-unit">{sensor.unit}</span>
              </div>
            </div>
            <div className={`sensor-status ${sensor.status}`}>
              <span className="status-dot"></span>
            </div>
          </div>
        ))}
      </div>

      <div className="device-status">
        <div className="status-item">
          <Battery size={18} />
          <div className="status-info">
            <span className="status-label">Batería</span>
            <span className="status-value">{wearable.data.battery.toFixed(0)}%</span>
          </div>
        </div>
        <div className="status-item">
          <Signal size={18} />
          <div className="status-info">
            <span className="status-label">Señal</span>
            <span className="status-value">Fuerte</span>
          </div>
        </div>
      </div>

      <div className="wearable-nav">
        <button className="nav-btn" onClick={() => onNavigate('dashboard')}>
          <Activity size={24} />
        </button>
        <button className="nav-btn" onClick={() => onNavigate('notifications')}>
          <Bell size={24} />
        </button>
        <button className="nav-btn" onClick={() => onNavigate('settings')}>
          <Settings size={24} />
        </button>
      </div>
    </div>
  );
};

export default WearableSensors;