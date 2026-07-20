# SportMonitor - Sistema de Monitoreo Deportivo

Sistema de monitoreo deportivo con aplicación web y aplicación wearable que permite la comunicación e intercambio de información en tiempo real mediante el uso de sensores, notificaciones y servicios de comunicación.

## Características

### Aplicación Web (6 pantallas)
1. **Dashboard Principal** - Visualización de estadísticas agregadas en tiempo real
2. **Gestión de Dispositivos** - Registro y administración de wearables
3. **Monitoreo en Tiempo Real** - Visualización de datos de sensores con gráficos
4. **Gestión de Notificaciones** - Envío de notificaciones a dispositivos
5. **Historial de Eventos** - Registro de actividades del sistema
6. **Detalles del Dispositivo** - Información completa de cada wearable

### Aplicación Wearable (4 pantallas)
1. **Dashboard/Inicio** - Pantalla principal con progreso circular y estadísticas
2. **Sensores** - Visualización de datos de sensores en tiempo real
3. **Notificaciones** - Recepción de notificaciones desde la web
4. **Configuración** - Ajustes del dispositivo

## Sensores Utilizados
- **Acelerómetro** - Detección de pasos mediante movimiento
- **Frecuencia Cardíaca** - Estimación basada en actividad física
- **Contador de Pasos** - Detección automática de pasos
- **Cálculo de Calorías** - Basado en pasos realizados
- **Distancia** - Cálculo basado en longitud de paso promedio
- **Batería** - Nivel de batería del dispositivo

## Tecnologías Utilizadas

- **React 19** - Framework frontend
- **React Router DOM** - Navegación entre pantallas
- **Lucide React** - Iconos
- **Capacitor** - Build para Android
- **Vite** - Build tool y dev server

## Instalación y Configuración

### Requisitos Previos
- Node.js (v16 o superior)
- npm o yarn
- Android Studio (para build de Android)
- Dispositivo Android para pruebas

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd examen
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo (web)**
```bash
npm run dev
```
Abre http://localhost:5174 en tu navegador

4. **Cambiar entre vistas**
   - En la barra lateral, haz clic en "Cambiar a: Wearable" para ver la interfaz del reloj
   - Haz clic en "Cambiar a: Web" para volver a la vista web

## Build para Android

### Configuración Inicial (solo una vez)

1. **Instalar Capacitor** (ya instalado en este proyecto)
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
```

2. **Inicializar Capacitor** (ya inicializado)
```bash
npx cap init SportMonitor com.sportmonitor.app
```

3. **Agregar plataforma Android** (ya agregada)
```bash
npx cap add android
```

### Generar Build para Android

1. **Construir la aplicación web**
```bash
npm run build
```

2. **Sincronizar con Capacitor**
```bash
npx cap sync android
```

3. **Abrir en Android Studio**
```bash
npx cap open android
```

O directamente compilar y ejecutar:
```bash
npx cap run android
```

Esto abrirá el proyecto de Android Studio. Desde ahí puedes:
- Ejecutar la app en un emulador
- Ejecutar la app en un dispositivo físico conectado por USB
- Generar el APK para distribución

### Generar APK

En Android Studio:
1. Ve a **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Espera a que se complete el build
3. El APK se generará en: `android/app/build/outputs/apk/debug/app-debug.apk`

## Uso de la Aplicación

### En la Aplicación Web

1. **Iniciar Monitoreo**
   - Ve a cualquier pantalla
   - Los datos se actualizan automáticamente cada 2 segundos
   - En dispositivos móviles, los sensores reales detectarán tu movimiento

2. **Registrar Dispositivos**
   - Ve a "Dispositivos" en el menú lateral
   - Haz clic en "Nuevo Dispositivo"
   - Ingresa un nombre y registra

3. **Enviar Notificaciones**
   - Ve a "Notificaciones" en el menú lateral
   - Selecciona uno o varios dispositivos
   - Escribe el mensaje y selecciona el tipo
   - Haz clic en "Enviar Notificación"

4. **Ver Historial**
   - Ve a "Eventos" para ver todas las actividades del sistema

### En la Aplicación Wearable (Android)

1. **Iniciar Seguimiento**
   - En el dashboard, presiona el botón verde "Iniciar"
   - La app comenzará a detectar tus pasos usando el acelerómetro
   - Los datos se actualizan en tiempo real

2. **Ver Sensores**
   - Presiona el ícono de actividad en la barra inferior
   - Visualiza todos los sensores en tiempo real

3. **Recibir Notificaciones**
   - Las notificaciones enviadas desde la web aparecerán aquí
   - Se muestran con diferentes colores según el tipo

4. **Configuración**
   - Ajusta el volumen, modo oscuro, vibración
   - Ve información del dispositivo

## Sensores en Dispositivo Real

La aplicación utiliza la API de DeviceMotion para detectar movimiento:

- **Detección de Pasos**: Analiza la aceleración del dispositivo para contar pasos
- **Frecuencia Cardíaca**: Se estima basándose en la intensidad de la actividad
- **Calorías**: Calculadas basándose en el número de pasos
- **Distancia**: Estimada según la longitud promedio de paso

### Permisos Requeridos en Android

La aplicación requiere los siguientes permisos (configurados automáticamente):
- `ACTIVITY_RECOGNITION` - Para detectar pasos y actividad física
- `INTERNET` - Para comunicación (si se usa backend)
- `VIBRATE` - Para notificaciones con vibración

## Estructura del Proyecto

```
examen/
├── src/
│   ├── components/
│   │   ├── web/                    # Componentes de la app web
│   │   │   ├── WebDashboard.jsx
│   │   │   ├── DeviceManagement.jsx
│   │   │   ├── RealTimeMonitoring.jsx
│   │   │   ├── Notifications.jsx
│   │   │   ├── EventHistory.jsx
│   │   │   ├── DeviceDetails.jsx
│   │   │   └── WebNavigation.jsx
│   │   └── wearable/               # Componentes de la app wearable
│   │       ├── WearableDashboard.jsx
│   │       ├── WearableSensors.jsx
│   │       ├── WearableNotifications.jsx
│   │       └── WearableSettings.jsx
│   ├── context/
│   │   └── AppContext.jsx          # Estado global
│   ├── services/
│   │   └── sensorService.js        # Servicio de sensores
│   ├── App.jsx                     # Componente principal
│   ├── App.css                     # Estilos globales
│   └── index.css                   # Estilos base
├── android/                         # Proyecto Android (generado)
├── capacitor.config.json            # Configuración de Capacitor
├── package.json
└── vite.config.js
```

## Comunicación entre Aplicaciones

Las aplicaciones se comunican mediante:
- **Estado compartido** en tiempo real
- **Notificaciones** push desde web a wearable
- **Datos de sensores** sincronizados cada 2 segundos
- **Eventos** registrados en el historial

## Notas Importantes

1. **Sensores Reales**: La detección de pasos funciona mejor con el dispositivo en movimiento real (caminando, corriendo)

2. **Modo Desarrollo**: En el navegador, los sensores simulados proporcionan datos de prueba. En Android, se usan los sensores reales

3. **Batería**: El nivel de batería se obtiene del sistema cuando está disponible

4. **Multi-dispositivo**: La aplicación soporta múltiples wearables simultáneamente

## Solución de Problemas

### Los sensores no funcionan en Android
- Asegúrate de haber concedido los permisos de actividad física
- Verifica que los sensores estén habilitados en el dispositivo
- Revisa la consola de logs de Android Studio

### El build falla
- Asegúrate de tener Android Studio instalado
- Verifica que el SDK de Android esté configurado correctamente
- Ejecuta `npx cap sync android` después de cada cambio

### Los datos no se actualizan
- Verifica que el monitoreo esté activo (botón verde "Iniciar")
- En la app web, los datos se actualizan automáticamente cada 2 segundos
- En la app wearable, los sensores requieren movimiento real

## Autor

Desarrollado para el examen de Sistemas de Monitoreo Deportivo

## Licencia

Este proyecto es de uso académico.#   E x a m e n  
 