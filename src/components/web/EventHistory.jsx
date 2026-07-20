import { useAppContext } from '../../context/AppContext';
import { History, Activity, Watch, Bell, Trash2, Play, RefreshCw } from 'lucide-react';
import './EventHistory.css';

const EventHistory = () => {
  const { events } = useAppContext();

  const getEventIcon = (type) => {
    switch(type) {
      case 'wearable_registered': return <Watch size={20} />;
      case 'device_registered': return <Watch size={20} />;
      case 'device_deleted': return <Trash2 size={20} />;
      case 'notification_sent': return <Bell size={20} />;
      case 'tracking_started': return <Play size={20} />;
      case 'tracking_stopped': return <RefreshCw size={20} />;
      default: return <Activity size={20} />;
    }
  };

  const getEventColor = (type) => {
    switch(type) {
      case 'wearable_registered':
      case 'device_registered':
        return 'success';
      case 'device_deleted':
        return 'danger';
      case 'notification_sent':
        return 'info';
      case 'tracking_started':
        return 'success';
      case 'tracking_stopped':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getEventLabel = (type) => {
    const labels = {
      wearable_registered: 'Wearable Registrado',
      device_registered: 'Dispositivo Registrado',
      device_deleted: 'Dispositivo Eliminado',
      notification_sent: 'Notificación Enviada',
      tracking_started: 'Monitoreo Iniciado',
      tracking_stopped: 'Monitoreo Detenido'
    };
    return labels[type] || type;
  };

  return (
    <div className="event-history">
      <div className="page-header">
        <div>
          <h1>Historial de Eventos</h1>
          <p className="subtitle">Registro de actividades y eventos del sistema</p>
        </div>
        <div className="events-count">
          <History size={24} />
          <span>{events.length} eventos</span>
        </div>
      </div>

      <div className="events-container">
        {events.length > 0 ? (
          <div className="events-list">
            {events.map(event => (
              <div key={event.id} className={`event-item ${getEventColor(event.type)}`}>
                <div className="event-icon">
                  {getEventIcon(event.type)}
                </div>
                <div className="event-content">
                  <div className="event-header">
                    <h3>{getEventLabel(event.type)}</h3>
                    <span className="event-time">
                      {new Date(event.timestamp).toLocaleString('es-ES')}
                    </span>
                  </div>
                  <div className="event-details">
                    {event.deviceName && (
                      <span className="event-detail">
                        <Watch size={14} />
                        {event.deviceName}
                      </span>
                    )}
                    {event.message && (
                      <span className="event-detail">
                        <Activity size={14} />
                        {event.message}
                      </span>
                    )}
                    {event.wearableId && (
                      <span className="event-detail">
                        ID: {event.wearableId}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-events">
            <History size={64} />
            <h3>No hay eventos registrados</h3>
            <p>Los eventos aparecerán aquí cuando se realicen acciones en el sistema</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventHistory;