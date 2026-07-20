import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Send, Bell, CheckCircle, AlertCircle, Info, Watch } from 'lucide-react';
import './Notifications.css';

const Notifications = () => {
  const { wearables, sendNotificationToWearable, notifications } = useAppContext();
  const [selectedDevices, setSelectedDevices] = useState([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');

  const handleDeviceToggle = (deviceId) => {
    setSelectedDevices(prev => 
      prev.includes(deviceId)
        ? prev.filter(id => id !== deviceId)
        : [...prev, deviceId]
    );
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (message.trim() && selectedDevices.length > 0) {
      selectedDevices.forEach(deviceId => {
        sendNotificationToWearable(deviceId, message);
      });
      setMessage('');
      setSelectedDevices([]);
    }
  };

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle size={20} />;
      case 'warning': return <AlertCircle size={20} />;
      case 'error': return <AlertCircle size={20} />;
      default: return <Info size={20} />;
    }
  };

  return (
    <div className="notifications-page">
      <div className="page-header">
        <div>
          <h1>Gestión de Notificaciones</h1>
          <p className="subtitle">Envío de notificaciones a dispositivos wearables</p>
        </div>
      </div>

      <div className="notifications-content">
        <div className="send-notification">
          <h2>Enviar Nueva Notificación</h2>
          <form onSubmit={handleSend}>
            <div className="form-group">
              <label>Seleccionar Dispositivos</label>
              <div className="device-checkboxes">
                {wearables.map(wearable => (
                  <label key={wearable.id} className="device-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedDevices.includes(wearable.id)}
                      onChange={() => handleDeviceToggle(wearable.id)}
                    />
                    <span className="checkmark"></span>
                    <Watch size={18} />
                    <span>{wearable.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Tipo de Notificación</label>
              <div className="type-buttons">
                <button
                  type="button"
                  className={`type-btn ${messageType === 'info' ? 'selected' : ''}`}
                  onClick={() => setMessageType('info')}
                >
                  <Info size={18} />
                  Informativa
                </button>
                <button
                  type="button"
                  className={`type-btn ${messageType === 'success' ? 'selected' : ''}`}
                  onClick={() => setMessageType('success')}
                >
                  <CheckCircle size={18} />
                  Éxito
                </button>
                <button
                  type="button"
                  className={`type-btn ${messageType === 'warning' ? 'selected' : ''}`}
                  onClick={() => setMessageType('warning')}
                >
                  <AlertCircle size={18} />
                  Advertencia
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Mensaje</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe tu mensaje aquí..."
                rows="4"
                required
              />
            </div>

            <button 
              type="submit" 
              className="send-btn"
              disabled={selectedDevices.length === 0 || !message.trim()}
            >
              <Send size={20} />
              Enviar Notificación
            </button>
          </form>
        </div>

        <div className="recent-notifications">
          <h2>Notificaciones Recientes</h2>
          <div className="notifications-list">
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <div key={notification.id} className={`notification-item ${notification.type}`}>
                  <div className="notification-icon">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="notification-content">
                    <p>{notification.message}</p>
                    <span className="notification-time">
                      {new Date(notification.timestamp).toLocaleString('es-ES')}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-notifications">
                <Bell size={48} />
                <p>No hay notificaciones recientes</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;