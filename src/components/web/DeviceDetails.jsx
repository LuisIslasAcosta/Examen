import { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Activity, Flame, MapPin, Heart, Battery, Signal, Calendar, Watch } from 'lucide-react';
import './DeviceDetails.css';

const DeviceDetails = () => {
  const { wearables } = useAppContext();
  const [selectedWearableId, setSelectedWearableId] = useState(wearables[0]?.id || null);

  const selectedDevice = wearables.find(w => w.id === selectedWearableId);

  if (!selectedDevice) {
    return (
      <div className="device-details">
        <div className="no-device-selected">
          <Activity size={64} />
          <h3>Selecciona un dispositivo para ver los detalles</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="device-details">
      <div className="page-header">
        <div>
          <h1>Detalles del Dispositivo</h1>
          <p className="subtitle">Información completa y estadísticas</p>
        </div>
      </div>

      <div className="device-selector-bar">
        <label>Seleccionar Dispositivo:</label>
        <select 
          value={selectedWearableId} 
          onChange={(e) => setSelectedWearableId(Number(e.target.value))}
        >
          {wearables.map(wearable => (
            <option key={wearable.id} value={wearable.id}>
              {wearable.name}
            </option>
          ))}
        </select>
      </div>

      <div className="details-content">
        <div className="device-info-card">
          <div className="device-header-info">
            <div className="device-icon-large">
              <Watch size={48} />
            </div>
            <div className="device-main-info">
              <h2>{selectedDevice.name}</h2>
              <span className={`status-badge ${selectedDevice.status}`}>
                {selectedDevice.status === 'active' ? 'Activo' : 'Inactivo'}
              </span>
            </div>
          </div>

          <div className="device-meta">
            <div className="meta-item">
              <Calendar size={16} />
              <div>
                <span className="meta-label">Última actualización</span>
                <span className="meta-value">
                  {new Date(selectedDevice.lastUpdate).toLocaleString('es-ES')}
                </span>
              </div>
            </div>
            <div className="meta-item">
              <Battery size={16} />
              <div>
                <span className="meta-label">Batería</span>
                <span className="meta-value">{selectedDevice.data.battery.toFixed(0)}%</span>
              </div>
            </div>
            <div className="meta-item">
              <Signal size={16} />
              <div>
                <span className="meta-label">Señal</span>
                <span className="meta-value">Fuerte</span>
              </div>
            </div>
          </div>
        </div>

        <div className="sensors-grid">
          <h3>Datos de Sensores</h3>
          <div className="sensors-cards">
            <div className="sensor-card steps">
              <div className="sensor-icon">
                <Activity size={32} />
              </div>
              <div className="sensor-data">
                <span className="sensor-value">{selectedDevice.data.steps.toLocaleString()}</span>
                <span className="sensor-label">Pasos</span>
              </div>
            </div>

            <div className="sensor-card calories">
              <div className="sensor-icon">
                <Flame size={32} />
              </div>
              <div className="sensor-data">
                <span className="sensor-value">{selectedDevice.data.calories.toFixed(2)}</span>
                <span className="sensor-label">Calorías (kcal)</span>
              </div>
            </div>

            <div className="sensor-card distance">
              <div className="sensor-icon">
                <MapPin size={32} />
              </div>
              <div className="sensor-data">
                <span className="sensor-value">{selectedDevice.data.distance.toFixed(2)}</span>
                <span className="sensor-label">Distancia (km)</span>
              </div>
            </div>

            <div className="sensor-card heart-rate">
              <div className="sensor-icon">
                <Heart size={32} />
              </div>
              <div className="sensor-data">
                <span className="sensor-value">{selectedDevice.data.heartRate}</span>
                <span className="sensor-label">Frecuencia Cardíaca (BPM)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="device-stats-summary">
          <h3>Resumen de Actividad</h3>
          <div className="summary-cards">
            <div className="summary-card">
              <div className="summary-icon">
                <Activity size={24} />
              </div>
              <div className="summary-content">
                <span className="summary-label">Total Pasos</span>
                <span className="summary-value">{selectedDevice.data.steps.toLocaleString()}</span>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">
                <Flame size={24} />
              </div>
              <div className="summary-content">
                <span className="summary-label">Calorías Quemadas</span>
                <span className="summary-value">{selectedDevice.data.calories.toFixed(2)} kcal</span>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">
                <MapPin size={24} />
              </div>
              <div className="summary-content">
                <span className="summary-label">Distancia Recorrida</span>
                <span className="summary-value">{selectedDevice.data.distance.toFixed(2)} km</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceDetails;