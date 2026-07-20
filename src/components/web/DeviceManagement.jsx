import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Plus, Trash2, Watch, Battery, Signal, Activity, Flame, MapPin } from 'lucide-react';
import './DeviceManagement.css';

const DeviceManagement = () => {
  const { wearables, registerWearable, addEvent, addNotification } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newDeviceName, setNewDeviceName] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    if (newDeviceName.trim()) {
      const device = registerWearable(newDeviceName);
      addNotification(`Dispositivo "${newDeviceName}" registrado exitosamente`, 'success');
      addEvent({
        type: 'device_registered',
        deviceId: device.id,
        deviceName: newDeviceName
      });
      setNewDeviceName('');
      setShowAddForm(false);
    }
  };

  const handleDelete = (id) => {
    addEvent({
      type: 'device_deleted',
      deviceId: id
    });
    addNotification('Dispositivo eliminado', 'warning');
  };

  return (
    <div className="device-management">
      <div className="page-header">
        <div>
          <h1>Gestión de Dispositivos</h1>
          <p className="subtitle">Registro y administración de wearables</p>
        </div>
        <button className="add-btn" onClick={() => setShowAddForm(!showAddForm)}>
          <Plus size={20} />
          Nuevo Dispositivo
        </button>
      </div>

      {showAddForm && (
        <form className="add-device-form" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Nombre del dispositivo"
            value={newDeviceName}
            onChange={(e) => setNewDeviceName(e.target.value)}
            autoFocus
          />
          <button type="submit" className="submit-btn">Registrar</button>
        </form>
      )}

      <div className="devices-grid">
        {wearables.map(wearable => (
          <div key={wearable.id} className="device-card">
            <div className="device-header">
              <div className="device-icon">
                <Watch size={32} />
              </div>
              <div className="device-info">
                <h3>{wearable.name}</h3>
                <span className={`status-badge ${wearable.status}`}>
                  {wearable.status === 'active' ? 'Activo' : 'Inactivo'}
                </span>
              </div>
              <button 
                className="delete-btn"
                onClick={() => handleDelete(wearable.id)}
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="device-stats">
              <div className="device-stat">
                <Activity size={16} />
                <div>
                  <span className="stat-number">{wearable.data.steps}</span>
                  <span className="stat-label">pasos</span>
                </div>
              </div>
              <div className="device-stat">
                <Flame size={16} />
                <div>
                  <span className="stat-number">{wearable.data.calories.toFixed(2)}</span>
                  <span className="stat-label">kcal</span>
                </div>
              </div>
              <div className="device-stat">
                <MapPin size={16} />
                <div>
                  <span className="stat-number">{wearable.data.distance.toFixed(2)}</span>
                  <span className="stat-label">km</span>
                </div>
              </div>
            </div>

            <div className="device-footer">
              <div className="battery">
                <Battery size={16} />
                <span>{wearable.data.battery.toFixed(0)}%</span>
              </div>
              <div className="signal">
                <Signal size={16} />
                <span>Fuerte</span>
              </div>
              <span className="last-update">
                {new Date(wearable.lastUpdate).toLocaleTimeString('es-ES')}
              </span>
            </div>
          </div>
        ))}
      </div>

      {wearables.length === 0 && (
        <div className="empty-state">
          <Watch size={64} />
          <h3>No hay dispositivos registrados</h3>
          <p>Comienza registrando tu primer wearable</p>
        </div>
      )}
    </div>
  );
};

export default DeviceManagement;