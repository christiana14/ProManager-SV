# ProManager SV

Aplicación SaaS moderna para gestión de proyectos migrada de prototipo HTML/CSS/JS a Next.js 14+ con Firebase.

## Stack Tecnológico

- **Frontend**: Next.js 14+ (App Router) con TypeScript
- **Estilos**: Tailwind CSS
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **Estado**: Zustand
- **Librerías**: date-fns, html2pdf.js, lucide-react

## Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
2. Habilita Authentication (Email/Password y Google)
3. Crea una base de datos Firestore
4. Copia las credenciales a `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_proyecto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id
```

### 3. Configurar Reglas de Firestore

Copia el contenido de `firestore.rules` a la configuración de reglas de seguridad en Firebase Console.

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

## Características

- ✅ Autenticación (Email/Password y Google)
- ✅ Multi-tenancy (cada usuario solo ve sus datos)
- ✅ Dashboard con KPIs en tiempo real
- ✅ Gestión completa de proyectos (CRUD)
- ✅ Tabla editable inline de tareas
- ✅ Calendario mensual interactivo
- ✅ Eventos sueltos (reuniones/recordatorios)
- ✅ Exportación a PDF
- ✅ Backup/Import de datos JSON
- ✅ Gestión de colaboradores

## Estructura del Proyecto

```
app/
  (auth)/          # Rutas públicas
  (protected)/     # Rutas protegidas
components/        # Componentes React
lib/
  firebase/        # Configuración Firebase
  stores/          # Stores Zustand
  utils/           # Utilidades
types/             # Tipos TypeScript
```

