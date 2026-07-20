import { useAppContext } from '../../context/AppContext';
import { Activity, Flame, MapPin, Users, RefreshCw } from 'lucide-react';
import './WebDashboard.css';

const WebDashboard = () => {
  const { wearables, isTracking, setIsTracking, addEvent } = useAppContext();

  const totalSteps = wearables.reduce((sum, w) => sum + w.data.steps, 0);
  const totalCalories = wearables.reduce((sum, w) => sum + w.data.calories, 0);
  const totalDistance = wearables.reduce((sum, w) => sum + w.data.distance, 0);
  const activeUsers = wearables.filter(w => w.status === 'active').length;

  const handleToggleTracking = () => {
    setIsTracking(!isTracking);
    addEvent({
      type: isTracking ? 'tracking_stopped' : 'tracking_started',
      message: isTracking ? 'Monitoreo detenido' : 'Monitoreo iniciado'
    });
  };

  return (
    <div className="web-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard Principal</h1>
          <p className="subtitle">Monitoreo en tiempo real</p>
          <p className="last-update">Última actualización: {new Date().toLocaleTimeString('es-ES')}</p>
        </div>
        <button className="refresh-btn" onClick={handleToggleTracking}>
          <RefreshCw size={24} className={isTracking ? 'spinning' : ''} />
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card steps">
          <div className="stat-icon">
            <Activity size={32} />
          </div>
          <div className="stat-content">
            <h3>PASOS TOTALES</h3>
            <p className="stat-value">{totalSteps.toLocaleString()}</p>
            <span className="stat-label">Hoy</span>
          </div>
        </div>

        <div className="stat-card calories">
          <div className="stat-icon">
            <Flame size={32} />
          </div>
          <div className="stat-content">
            <h3>CALORÍAS</h3>
            <p className="stat-value">{totalCalories.toFixed(2)}</p>
            <span className="stat-label">Quemadas hoy</span>
          </div>
        </div>

        <div className="stat-card distance">
          <div className="stat-icon">
            <MapPin size={32} />
          </div>
          <div className="stat-content">
            <h3>DISTANCIA</h3>
            <p className="stat-value">{totalDistance.toFixed(2)}</p>
            <span className="stat-label">km recorridos hoy</span>
          </div>
        </div>

        <div className="stat-card users">
          <div className="stat-icon">
            <Users size={32} />
          </div>
          <div className="stat-content">
            <h3>USUARIOS ACTIVOS</h3>
            <p className="stat-value">{activeUsers}</p>
            <span className="stat-label">En línea ahora</span>
          </div>
        </div>
      </div>

      <div className="tracking-status">
        <div className={`status-indicator ${isTracking ? 'active' : 'inactive'}`}>
          <span className="status-dot"></span>
          <span>{isTracking ? 'Monitoreo Activo' : 'Monitoreo Inactivo'}</span>
        </div>
      </div>
    </div>
  );
};

export default WebDashboard;