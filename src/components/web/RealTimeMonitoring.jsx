import { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Activity, Heart, Zap, TrendingUp, Watch, Flame, MapPin } from 'lucide-react';
import './RealTimeMonitoring.css';

const RealTimeMonitoring = () => {
  const { wearables, isTracking } = useAppContext();
  const [selectedWearable, setSelectedWearable] = useState(wearables[0]?.id || null);
  const [heartRateHistory, setHeartRateHistory] = useState([]);

  useEffect(() => {
    if (!isTracking) return;

    const interval = setInterval(() => {
      setHeartRateHistory(prev => {
        const wearable = wearables.find(w => w.id === selectedWearable);
        if (wearable) {
          const newEntry = {
            time: new Date().toLocaleTimeString('es-ES'),
            value: wearable.data.heartRate
          };
          return [...prev.slice(-19), newEntry];
        }
        return prev;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isTracking, selectedWearable, wearables]);

  const selectedDevice = wearables.find(w => w.id === selectedWearable);

  return (
    <div className="realtime-monitoring">
      <div className="page-header">
        <div>
          <h1>Monitoreo en Tiempo Real</h1>
          <p className="subtitle">Visualización de datos de sensores</p>
        </div>
        <div className={`tracking-badge ${isTracking ? 'active' : 'inactive'}`}>
          <span className="pulse-dot"></span>
          {isTracking ? 'En vivo' : 'Pausado'}
        </div>
      </div>

      <div className="monitoring-content">
        <div className="device-selector">
          <h3>Seleccionar Dispositivo</h3>
          <div className="device-buttons">
            {wearables.map(wearable => (
              <button
                key={wearable.id}
                className={`device-btn ${selectedWearable === wearable.id ? 'selected' : ''}`}
                onClick={() => setSelectedWearable(wearable.id)}
              >
                <Watch size={20} />
                {wearable.name}
              </button>
            ))}
          </div>
        </div>

        {selectedDevice && (
          <>
            <div className="live-stats">
              <div className="live-stat-card heart-rate">
                <div className="live-icon">
                  <Heart size={40} />
                </div>
                <div className="live-data">
                  <span className="live-value">{selectedDevice.data.heartRate}</span>
                  <span className="live-label">BPM</span>
                </div>
                <div className="live-status">
                  <Zap size={16} />
                  <span>Frecuencia Cardíaca</span>
                </div>
              </div>

              <div className="live-stat-card steps">
                <div className="live-icon">
                  <Activity size={40} />
                </div>
                <div className="live-data">
                  <span className="live-value">{selectedDevice.data.steps}</span>
                  <span className="live-label">pasos</span>
                </div>
                <div className="live-status">
                  <TrendingUp size={16} />
                  <span>Actividad</span>
                </div>
              </div>

              <div className="live-stat-card calories">
                <div className="live-icon">
                  <Flame size={40} />
                </div>
                <div className="live-data">
                  <span className="live-value">{selectedDevice.data.calories.toFixed(2)}</span>
                  <span className="live-label">kcal</span>
                </div>
                <div className="live-status">
                  <Zap size={16} />
                  <span>Calorías</span>
                </div>
              </div>

              <div className="live-stat-card distance">
                <div className="live-icon">
                  <MapPin size={40} />
                </div>
                <div className="live-data">
                  <span className="live-value">{selectedDevice.data.distance.toFixed(2)}</span>
                  <span className="live-label">km</span>
                </div>
                <div className="live-status">
                  <TrendingUp size={16} />
                  <span>Distancia</span>
                </div>
              </div>
            </div>

            <div className="heart-rate-chart">
              <h3>Historial de Frecuencia Cardíaca</h3>
              <div className="chart-container">
                {heartRateHistory.length > 0 ? (
                  <div className="chart-bars">
                    {heartRateHistory.map((entry, index) => (
                      <div key={index} className="chart-bar-wrapper">
                        <div 
                          className="chart-bar" 
                          style={{ 
                            height: `${(entry.value / 200) * 100}%`,
                            backgroundColor: entry.value > 100 ? '#f44336' : '#4caf50'
                          }}
                        >
                          <span className="bar-value">{entry.value}</span>
                        </div>
                        <span className="bar-time">{entry.time}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-data">
                    <Activity size={48} />
                    <p>Inicia el monitoreo para ver datos en tiempo real</p>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RealTimeMonitoring;