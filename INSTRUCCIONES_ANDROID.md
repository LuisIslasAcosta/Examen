# Instrucciones para Ejecutar en Android Studio

## Error Común del Emulador

Si ves el error: `'closed' error on device serial #emulator-5554`

### Solución 1: Reiniciar el Emulador

1. **Cerrar el emulador actual**
   - En Android Studio, ve a **Tools** → **AVD Manager**
   - Cierra el emulador que está fallando (clic en la X)

2. **Limpiar el proyecto**
   ```bash
   # En la terminal de Android Studio o en la raíz del proyecto
   cd android
   ./gradlew clean
   cd ..
   ```

3. **Re-sincronizar**
   ```bash
   npx cap sync android
   ```

4. **Reiniciar el emulador**
   - En AVD Manager, inicia el emulador nuevamente
   - Espera a que cargue completamente (verás la pantalla de Android)

5. **Ejecutar la app**
   - Click en el botón verde "Run" (triángulo) en Android Studio
   - Selecciona el emulador
   - La app se instalará y ejecutará

### Solución 2: Usar Dispositivo Físico (Recomendado)

Si el emulador sigue fallando, usa tu teléfono Android:

1. **Habilitar Depuración USB en tu teléfono**
   - Ve a **Ajustes** → **Acerca del teléfono**
   - Toca 7 veces en "Número de compilación" para activar "Opciones de desarrollador"
   - Ve a **Ajustes** → **Opciones de desarrollador**
   - Activa **"Depuración USB"**

2. **Conectar el teléfono a tu PC**
   - Usa un cable USB
   - En el teléfono, acepta el mensaje de "Permitir depuración USB"

3. **Ejecutar en Android Studio**
   - Click en el botón "Run" (triángulo verde)
   - Selecciona tu dispositivo de la lista
   - La app se instalará automáticamente

### Solución 3: Verificar Configuración del Emulador

1. **Crear un nuevo emulador**
   - Ve a **Tools** → **AVD Manager**
   - Click en "Create Virtual Device"
   - Selecciona un dispositivo (ej: Samsung Galaxy S21)
   - Selecciona una imagen de sistema (API 30 o superior)
   - Completa la configuración

2. **Verificar HAXM**
   - Ve a **Tools** → **SDK Manager** → **SDK Tools**
   - Asegúrate de que "Intel x86 Emulator Accelerator (HAXM)" esté instalado

## Comandos Útiles

### Limpiar y reconstruir
```bash
# En la raíz del proyecto
npm run build
npx cap sync android
cd android
./gradlew clean
cd ..
npx cap sync android
```

### Ejecutar directamente
```bash
# Esto compila, sincroniza y ejecuta en un solo comando
npx cap run android
```

### Ver logs de la app
En Android Studio, ve a **View** → **Tool Windows** → **Logcat** para ver los logs en tiempo real.

## Permisos de la App

La app requiere estos permisos (se solicitan al instalar):

- **Actividad Física** - Para detectar pasos y movimiento
- **Vibración** - Para notificaciones
- **Internet** - Para comunicación (si aplica)

Al instalar la app, acepta todos los permisos cuando el sistema lo solicite.

## Uso de la App en Android

1. **Primera ejecución**
   - Acepta todos los permisos
   - La app mostrará la vista "Wearable" por defecto

2. **Cambiar entre vistas**
   - La app tiene dos modos: Web y Wearable
   - Por defecto inicia en modo Wearable (diseño de reloj)
   - Para cambiar a modo Web, necesitas modificar el código o agregar un botón

3. **Iniciar monitoreo**
   - Presiona el botón verde "Iniciar"
   - Camina o muévete para detectar pasos
   - Los datos se actualizan cada 2 segundos

4. **Ver sensores**
   - Presiona el ícono de actividad en la barra inferior
   - Verás todos los sensores en tiempo real

## Solución de Problemas

### La app no se instala
```bash
# Desinstala la versión anterior primero
cd android
./gradlew uninstallAll
cd ..
npx cap sync android
```

### Error de compilación
```bash
# Limpia todo y reconstruye
cd android
./gradlew clean
cd ..
rm -rf dist/
npm run build
npx cap sync android
```

### Los sensores no funcionan
- Asegúrate de haber aceptado el permiso de "Actividad Física"
- Verifica que los sensores estén habilitados en tu teléfono
- Camina con el teléfono en la mano para detectar pasos

## Notas Importantes

1. **Emulador vs Dispositivo Real**: Los sensores funcionan mejor en un dispositivo físico. El emulador puede no detectar movimiento real.

2. **Primera vez**: La primera compilación tarda más tiempo. Las siguientes serán más rápidas.

3. **Hot Reload**: Para desarrollo, puedes usar `npm run dev` en el navegador y ver los cambios en tiempo real. Solo usa `npx cap run android` para probar en el dispositivo.

4. **Build de Producción**: Para generar el APK final:
   - En Android Studio: **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
   - El APK estará en: `android/app/build/outputs/apk/debug/app-debug.apk`