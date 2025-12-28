# Configuración de Firebase

## Paso 1: Crear archivo .env.local

Crea un archivo `.env.local` en la raíz del proyecto con las siguientes credenciales:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyAb6lvWy8aO7R0FnvWX-2Kv8iKFDeeoIAM
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=promanagersv.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=promanagersv
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=promanagersv.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1063635630986
NEXT_PUBLIC_FIREBASE_APP_ID=1:1063635630986:web:d3a9b29a64ed8044eb2673
```

## Paso 2: Configurar Firebase Authentication

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona el proyecto "promanagersv"
3. Ve a **Authentication** > **Sign-in method**
4. Habilita los siguientes proveedores:
   - **Email/Password** (Habilitar)
   - **Google** (Habilitar y configurar)

## Paso 3: Configurar Firestore Database

1. Ve a **Firestore Database** en Firebase Console
2. Crea la base de datos en modo de producción (o prueba inicialmente)
3. Ve a **Rules** y copia el contenido del archivo `firestore.rules` del proyecto
4. Publica las reglas

## Paso 4: Instalar dependencias

```bash
npm install
```

## Paso 5: Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Importante

- El archivo `.env.local` no se debe subir a Git (ya está en .gitignore)
- Las reglas de Firestore deben ser publicadas para que la aplicación funcione correctamente
- Asegúrate de que Authentication esté habilitado antes de intentar iniciar sesión

