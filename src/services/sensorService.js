// Servicio para acceder a sensores reales del dispositivo
class SensorService {
  constructor() {
    this.isTracking = false;
    this.stepCount = 0;
    this.lastStepTime = Date.now();
    this.lastAcceleration = { x: 0, y: 0, z: 0 };
    this.stepThreshold = 2.5; // Umbral ajustado para detección de pasos
    this.minTimeBetweenSteps = 250; // ms mínimo entre pasos
    this.accelerationHistory = [];
    this.maxHistoryLength = 10;
  }

  // Inicializar sensores
  async initSensors() {
    try {
      // Verificar si DeviceMotionEvent está disponible
      if (typeof DeviceMotionEvent !== 'undefined') {
        console.log('DeviceMotion API disponible');
        
        // En Android 10+ se necesita solicitar permiso
        if (typeof DeviceMotionEvent.requestPermission === 'function') {
          try {
            const permission = await DeviceMotionEvent.requestPermission();
            if (permission === 'granted') {
              this.startMotionListener();
            }
          } catch (error) {
            console.error('Error solicitando permiso de motion:', error);
          }
        } else {
          // Android o iOS sin necesidad de permiso explícito
          this.startMotionListener();
        }
      } else {
        console.warn('DeviceMotion API no disponible');
      }

      return true;
    } catch (error) {
      console.error('Error al inicializar sensores:', error);
      return false;
    }
  }

  // Iniciar listener de movimiento
  startMotionListener() {
    const handleMotion = (event) => {
      if (!this.isTracking) return;

      const acceleration = event.accelerationIncludingGravity;
      if (!acceleration) return;

      // Guardar en historial
      this.accelerationHistory.push({
        x: acceleration.x || 0,
        y: acceleration.y || 0,
        z: acceleration.z || 0,
        timestamp: Date.now()
      });

      // Mantener solo los últimos 10 valores
      if (this.accelerationHistory.length > this.maxHistoryLength) {
        this.accelerationHistory.shift();
      }

      // Detectar pasos
      this.detectStep(acceleration);
    };

    window.addEventListener('devicemotion', handleMotion, true);
  }

  // Detectar paso basado en aceleración
  detectStep(acceleration) {
    const now = Date.now();
    
    // Calcular magnitud de la aceleración
    const magnitude = Math.sqrt(
      (acceleration.x || 0) ** 2 +
      (acceleration.y || 0) ** 2 +
      (acceleration.z || 0) ** 2
    );

    // Detectar pico de aceleración (paso)
    const lastMagnitude = Math.sqrt(
      this.lastAcceleration.x ** 2 +
      this.lastAcceleration.y ** 2 +
      this.lastAcceleration.z ** 2
    );

    // Si hay un pico significativo y ha pasado suficiente tiempo
    if (magnitude > this.stepThreshold &&
        magnitude > lastMagnitude &&
        (now - this.lastStepTime) > this.minTimeBetweenSteps) {
      
      this.stepCount++;
      this.lastStepTime = now;
      
      // Log para debugging
      console.log(`Paso detectado #${this.stepCount}`, {
        magnitud: magnitude.toFixed(2),
        x: acceleration.x?.toFixed(2),
        y: acceleration.y?.toFixed(2),
        z: acceleration.z?.toFixed(2)
      });
    }

    this.lastAcceleration = {
      x: acceleration.x || 0,
      y: acceleration.y || 0,
      z: acceleration.z || 0
    };
  }

  // Iniciar seguimiento
  startTracking() {
    console.log('Iniciando seguimiento de sensores...');
    this.isTracking = true;
    this.stepCount = 0;
    this.lastStepTime = Date.now();
    this.accelerationHistory = [];
  }

  // Detener seguimiento
  stopTracking() {
    console.log('Deteniendo seguimiento. Total pasos:', this.stepCount);
    this.isTracking = false;
  }

  // Obtener datos actuales de los sensores
  getSensorData() {
    // Calcular frecuencia cardíaca estimada basada en actividad
    const heartRate = this.calculateHeartRate();
    
    // Calcular calorías basadas en pasos reales
    const calories = this.calculateCalories(this.stepCount);
    
    // Calcular distancia basada en pasos
    const distance = this.calculateDistance(this.stepCount);

    return {
      steps: this.stepCount,
      heartRate: heartRate,
      calories: calories,
      distance: distance,
      isTracking: this.isTracking,
      lastUpdate: new Date().toISOString(),
      acceleration: this.lastAcceleration
    };
  }

  // Calcular frecuencia cardíaca estimada
  calculateHeartRate() {
    if (!this.isTracking || this.stepCount === 0) {
      return 70; // Ritmo cardíaco en reposo
    }

    // Basado en la intensidad de la actividad
    const baseRate = 70;
    const activityFactor = Math.min(this.stepCount * 0.3, 80);
    const randomVariation = Math.floor(Math.random() * 10) - 5;
    
    return Math.floor(baseRate + activityFactor + randomVariation);
  }

  // Calcular calorías (aproximadamente 0.04 kcal por paso)
  calculateCalories(steps) {
    return parseFloat((steps * 0.04).toFixed(2));
  }

  // Calcular distancia (aproximadamente 0.0007 km por paso = 70cm)
  calculateDistance(steps) {
    return parseFloat((steps * 0.0007).toFixed(2));
  }

  // Obtener nivel de batería
  async getBatteryLevel() {
    try {
      if ('getBattery' in navigator) {
        const battery = await navigator.getBattery();
        return Math.floor(battery.level * 100);
      }
      return 100;
    } catch (error) {
      console.error('Error al obtener batería:', error);
      return 100;
    }
  }

  // Obtener historial de aceleración para debugging
  getAccelerationHistory() {
    return this.accelerationHistory;
  }
}

export const sensorService = new SensorService();