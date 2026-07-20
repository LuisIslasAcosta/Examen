import { useAppContext } from '../../context/AppContext';
import { Bell, CheckCircle, AlertCircle, Info, Activity, Settings } from 'lucide-react';
import './WearableNotifications.css';

const WearableNotifications = ({ onNavigate }) => {
  const { notifications } = useAppContext();

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle size={20} />;
      case 'warning': return <AlertCircle size={20} />;
      case 'error': return <AlertCircle size={20} />;
      default: return <Info size={20} />;
    }
  };

  const getNotificationColor = (type) => {
    switch(type) {
      case 'success': return '#4caf50';
      case 'warning': return '#ff9800';
      case 'error': return '#f44336';
      default: return '#2196f3';
    }
  };

  return (
    <div className="wearable-notifications">
      <div className="notifications-header">
        <h1>Notificaciones</h1>
        <p className="subtitle">Mensajes recibidos</p>
      </div>

      <div className="notifications-list">
        {notifications.length > 0 ? (
          notifications.map(notification => (
            <div 
              key={notification.id} 
              className="notification-card"
              style={{ borderLeftColor: getNotificationColor(notification.type) }}
            >
              <div className="notification-icon" style={{ color: getNotificationColor(notification.type) }}>
                {getNotificationIcon(notification.type)}
              </div>
              <div className="notification-content">
                <p className="notification-message">{notification.message}</p>
                <span className="notification-time">
                  {new Date(notification.timestamp).toLocaleString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="no-notifications">
            <Bell size={48} />
            <p>No hay notificaciones</p>
          </div>
        )}
      </div>

      <div className="wearable-nav">
        <button className="nav-btn" onClick={() => onNavigate('dashboard')}>
          <Activity size={24} />
        </button>
        <button className="nav-btn" onClick={() => onNavigate('sensors')}>
          <Activity size={24} />
        </button>
        <button className="nav-btn" onClick={() => onNavigate('settings')}>
          <Settings size={24} />
        </button>
      </div>
    </div>
  );
};

export default WearableNotifications;