import { useAppContext } from '../../context/AppContext';
import { sensorService } from '../../services/sensorService';
import { Activity, Flame, MapPin, Play, Pause, Bell, Settings, LayoutDashboard } from 'lucide-react';
import './WearableDashboard.css';

const WearableDashboard = ({ onNavigate }) => {
  const { wearables, isTracking, setIsTracking, addEvent, setCurrentView } = useAppContext();
  const wearable = wearables[0]; // Use first wearable for display

  const handleToggleTracking = () => {
    if (!isTracking) {
      sensorService.startTracking();
    } else {
      sensorService.stopTracking();
    }
    setIsTracking(!isTracking);
    addEvent({
      type: isTracking ? 'tracking_stopped' : 'tracking_started',
      message: isTracking ? 'Monitoreo detenido' : 'Monitoreo iniciado'
    });
  };

  if (!wearable) {
    return (
      <div className="wearable-dashboard">
        <div className="no-data">
          <p>No hay dispositivo</p>
        </div>
      </div>
    );
  }

  return (
    <div className="wearable-dashboard">
      <div className="watch-header">
        <div className="time-display">
          <h1>{new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</h1>
          <p>{new Date().toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })}</p>
        </div>
      </div>

      <div className="circular-progress">
        <div className="progress-ring">
          <svg viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="#2a2a4a"
              strokeWidth="12"
            />
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="#4a90e2"
              strokeWidth="12"
              strokeDasharray={`${(wearable.data.steps % 10000) / 10000 * 565.48} 565.48`}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
            />
          </svg>
          <div className="progress-content">
            <Activity size={32} color="#4a90e2" />
            <span className="steps-count">{wearable.data.steps}</span>
            <span className="steps-label">pasos</span>
          </div>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-item calories">
          <Flame size={20} color="#f44336" />
          <div className="stat-info">
            <span className="stat-value">{wearable.data.calories.toFixed(0)}</span>
            <span className="stat-label">kcal</span>
          </div>
        </div>

        <div className="stat-item distance">
          <MapPin size={20} color="#4caf50" />
          <div className="stat-info">
            <span className="stat-value">{wearable.data.distance.toFixed(2)}</span>
            <span className="stat-label">km</span>
          </div>
        </div>
      </div>

      <button 
        className={`tracking-btn ${isTracking ? 'active' : ''}`}
        onClick={handleToggleTracking}
      >
        {isTracking ? <Pause size={24} /> : <Play size={24} />}
        <span>{isTracking ? 'Pausar' : 'Iniciar'}</span>
      </button>

      <div className="wearable-nav">
        <button className="nav-btn" onClick={() => onNavigate('sensors')}>
          <Activity size={24} />
        </button>
        <button className="nav-btn" onClick={() => onNavigate('notifications')}>
          <Bell size={24} />
        </button>
        <button className="nav-btn" onClick={() => onNavigate('settings')}>
          <Settings size={24} />
        </button>
      </div>

      <button 
        className="view-toggle-wearable"
        onClick={() => setCurrentView('web')}
      >
        <LayoutDashboard size={20} />
        <span>Ver Web</span>
      </button>
    </div>
  );
};

export default WearableDashboard;