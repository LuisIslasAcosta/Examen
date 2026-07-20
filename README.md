# SportMonitor - Sistema de Monitoreo Deportivo

---

## ¿Qué es?

Una aplicación que convierte tu celular Android en un smartwatch deportivo. Usa el acelerómetro para detectar pasos, calcular calorías y distancia recorrida en tiempo real. Incluye un dashboard web para visualizar las estadísticas y gestionar dispositivos.

---

## Características

- **Detección de pasos** en tiempo real usando el acelerómetro del dispositivo
- **Cálculo automático** de calorías quemadas y distancia en km
- **Meta diaria** de 10,000 pasos con progreso visual circular
- **Dashboard web** con actualización automática cada segundo
- **Notificaciones push** desde web hacia wearable
- **Modo offline** - funciona sin internet
- **Sincronización bidireccional** entre wearable y web
- **Múltiples dispositivos** - soporta varios wearables simultáneamente
- **Historial de eventos** - registro completo de actividades
- **Diseño responsivo** - adaptable a móviles, tablets y desktop

---

## Tecnologías

### Core
- **React 19.2.7** - Framework frontend
- **React Router DOM 7.6.1** - Navegación entre pantallas
- **Vite 8.1.5** - Build tool y dev server
- **Lucide React 0.511.0** - Iconos

### Servicios nativos
- **Capacitor 8.4.2** - Compilación nativa Android
- **DeviceMotion API** - Detección de movimiento y pasos
- **Battery API** - Nivel de batería del dispositivo

### Estado y Comunicación
- **Context API** - Estado global compartido
- **React Hooks** - Gestión de estado local

### Build
- **Capacitor Android** - Generación de APK nativo

---

## Estructura del proyecto

```
examen/
├── capacitor.config.json          # Configuración de Capacitor
├── package.json                   # Dependencias del proyecto
├── vite.config.js                 # Configuración de Vite
├── README.md                      # Documentación
├── INSTRUCCIONES_ANDROID.md       # Guía de Android Studio
├── android/                        # Proyecto Android nativo
│   ├── app/
│   │   └── src/main/
│   │       └── assets/
│   │           └── public/         # Web assets compilados
│   ├── build.gradle
│   └── settings.gradle
├── public/                         # Assets públicos
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.jsx                     # Componente principal con selector de modo
    ├── App.css                     # Estilos globales y responsivos
    ├── index.css                   # Estilos base
    ├── main.jsx                    # Punto de entrada
    ├── context/
    │   └── AppContext.jsx          # Estado global compartido
    ├── services/
    │   └── sensorService.js        # Lógica de detección de pasos
    ├── components/
    │   ├── web/                    # Modo dashboard web
    │   │   ├── WebNavigation.jsx       # Barra lateral de navegación
    │   │   ├── WebDashboard.jsx        # Dashboard principal
    │   │   ├── DeviceManagement.jsx    # Gestión de dispositivos
    │   │   ├── RealTimeMonitoring.jsx  # Monitoreo en tiempo real
    │   │   ├── Notifications.jsx       # Gestión de notificaciones
    │   │   ├── EventHistory.jsx        # Historial de eventos
    │   │   └── DeviceDetails.jsx       # Detalles de dispositivo
    │   └── wearable/               # Modo reloj inteligente
    │       ├── WearableDashboard.jsx   # Dashboard principal
    │       ├── WearableSensors.jsx     # Datos de sensores
    │       ├── WearableNotifications.jsx # Notificaciones
    │       └── WearableSettings.jsx    # Configuración
    └── assets/
```

---

## Instalación

### Requisitos
- Node.js 18+ 
- npm o yarn
- Android Studio (para compilar APK)
- Android 7.0+ (para modo wearable)

### Pasos

```bash
# 1. Clonar repositorio
git clone git@github.com:LuisIslasAcosta/Examen.git
cd examen

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo desarrollo (web)
npm run dev
# Abre http://localhost:5174 en tu navegador

# 4. Cambiar entre vistas
# - En la barra lateral, click en "Cambiar a: Wearable"
# - O desde el wearable, click en "Ver Web"
```

---

## Build para Android

### Configuración Inicial (solo una vez)

```bash
# 1. Inicializar Capacitor
npx cap init SportMonitor com.sportmonitor.app

# 2. Agregar plataforma Android
npx cap add android
```

### Generar APK

```bash
# 1. Construir la aplicación web
npm run build

# 2. Sincronizar con Capacitor
npx cap sync android

# 3. Abrir en Android Studio
npx cap open android

# 4. En Android Studio:
#    - Click en Run (triángulo verde)
#    - Seleccionar emulador o dispositivo
#    - La app se instalará automáticamente
```

### Generar APK de Producción

En Android Studio:
1. **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. El APK se generará en: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## Uso

### Modo Wearable (Android)

1. **Instalar la app** en tu dispositivo Android
2. **Conceder permisos** de actividad física cuando se soliciten
3. **Seleccionar modo Wearable** (por defecto)
4. **Presionar "Iniciar"** para comenzar la detección
5. **Caminar con el celular** para detectar pasos
6. **Ver estadísticas** en tiempo real:
   - Pasos totales
   - Calorías quemadas
   - Distancia recorrida
   - Progreso circular hacia meta de 10,000 pasos

**Pantallas disponibles:**
- **Dashboard**: Vista principal con métricas y progreso
- **Sensores**: Datos del acelerómetro en vivo
- **Notificaciones**: Historial de notificaciones recibidas
- **Configuración**: Ajustes del dispositivo

**Navegación:**
- Botones inferiores para cambiar entre pantallas
- Botón "Ver Web" para cambiar a modo dashboard

### Modo Web (Navegador)

1. **Abrir** http://localhost:5174
2. **Seleccionar modo Web** desde el botón en la barra lateral
3. **Visualizar dashboard** con estadísticas en tiempo real
4. **Gestionar dispositivos** wearables
5. **Enviar notificaciones** a dispositivos
6. **Ver historial** de eventos

**Pantallas disponibles:**
- **Dashboard Principal**: Estadísticas agregadas
- **Dispositivos**: Gestión de wearables
- **Monitoreo**: Datos en tiempo real con gráficos
- **Notificaciones**: Envío a dispositivos
- **Eventos**: Historial completo
- **Detalles**: Información de cada dispositivo

**Navegación:**
- Menú lateral con 6 opciones
- En móviles: botón hamburguesa (☰) para abrir/cerrar menú
- Botón "Cambiar a: Wearable" para cambiar de modo

---

## Sensores Utilizados

### Acelerómetro (DeviceMotion API)
- **Detección de pasos**: Analiza picos de aceleración
- **Umbral**: 2.5 m/s²
- **Frecuencia**: 1 Hz
- **Precisión**: Alta (depende del dispositivo)

### Cálculos Derivados
- **Calorías**: 0.04 kcal por paso
- **Distancia**: 70cm por paso (promedio)
- **Frecuencia cardíaca**: Estimada según intensidad de actividad

### Batería
- **API nativa**: Battery Status API
- **Actualización**: En tiempo real

---

## Comunicación entre Aplicaciones

### Estado Compartido
```javascript
{
  currentView: 'web' | 'wearable',
  wearables: Array de dispositivos,
  isTracking: boolean,
  notifications: Array de notificaciones,
  events: Array de eventos
}
```

### Flujo de Datos
1. **Wearable → Web**: Datos de sensores cada 1 segundo
2. **Web → Wearable**: Notificaciones push
3. **Sincronización**: Estado global compartido en tiempo real

---

## Permisos Android

```xml
<uses-permission android:name="android.permission.ACTIVITY_RECOGNITION" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.VIBRATE" />
```

- **ACTIVITY_RECOGNITION**: Acceso al acelerómetro para detectar pasos
- **INTERNET**: Comunicación entre dispositivos
- **VIBRATE**: Notificaciones con vibración

---

## Pruebas

### Manuales
- [x] Detección de pasos caminando
- [x] Cálculo de calorías y distancia
- [x] Actualización del dashboard web
- [x] Navegación entre modos web/wearable
- [x] Envío de notificaciones
- [x] Registro de eventos
- [x] Diseño responsivo en móviles
- [x] Funcionamiento offline

### Datos de Prueba
- Caminar 100 pasos: ~4 kcal, ~0.07 km
- Caminar 1,000 pasos: ~40 kcal, ~0.7 km
- Caminar 10,000 pasos: ~400 kcal, ~7 km

---

## Troubleshooting

**La app no detecta pasos**
- Verificar permisos de actividad física concedidos
- Probar caminando a diferente velocidad
- Verificar que el sensor del teléfono funcione correctamente
- Revisar logs en Android Studio (Logcat)

**El dashboard no se actualiza**
- Verificar que el monitoreo esté activo (botón verde "Iniciar")
- En móvil: los datos se actualizan cada 1 segundo
- En web: los datos se actualizan cada 1 segundo

**Error al compilar Android**
- Verificar Android Studio instalado
- Actualizar SDK de Android a API 30+
- Ejecutar: `npx cap sync android`
- Limpiar proyecto: `cd android && ./gradlew clean`

**La barra lateral no se cierra en móvil**
- Click en el área oscura (overlay) fuera del menú
- O selecciona una opción del menú

---

## Mejoras Futuras

- [ ] Autenticación de usuarios
- [ ] GPS para distancia precisa
- [ ] Gráficos de historial de actividad
- [ ] Comparativas entre usuarios
- [ ] Exportar datos a CSV/PDF
- [ ] Ritmo cardíaco (si el dispositivo lo soporta)
- [ ] Modo oscuro/claro automático
- [ ] Integración con redes sociales
- [ ] Backend con base de datos
- [ ] Notificaciones push reales (Firebase)

---

## Autor

Desarrollado para el examen de Sistemas de Monitoreo Deportivo

## Licencia

Este proyecto es de uso académico.

---

**Versión:** 1.0.0

**Última actualización:** Noviembre 2024