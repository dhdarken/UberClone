# Uber Clon

App móvil tipo Uber con **React Native**, **Expo** y **Supabase** (auth + base de datos).

## Características

- Autenticación (registro / login / logout)
- Perfiles de usuario en Supabase
- Solicitar viajes y guardarlos en la base de datos
- Historial de viajes en tiempo real
- Destinos guardados por usuario
- Mapa con ubicación GPS

---

## 1. Configurar Supabase

### Crear proyecto

1. Ve a [supabase.com](https://supabase.com) y crea un proyecto gratis
2. Espera a que termine de crearse

### Ejecutar el schema SQL

1. En el dashboard: **SQL Editor** → **New query**
2. Copia y pega todo el contenido de `supabase/schema.sql`
3. Pulsa **Run**

Esto crea las tablas `profiles`, `rides`, `saved_places`, políticas RLS y el trigger al registrarse.

### Desactivar confirmación de email (recomendado en desarrollo)

1. **Authentication** → **Providers** → **Email**
2. Desactiva **Confirm email**

Así puedes iniciar sesión inmediatamente después de registrarte.

### Obtener las API keys

1. **Project Settings** → **API**
2. Copia:
   - **Project URL**
   - **anon public** key

---

## 2. Configurar variables de entorno

En la raíz del proyecto:

```bash
# Copia el ejemplo
copy .env.example .env
```

Edita `.env`:

```env
EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

> Reinicia el servidor de Expo después de cambiar el `.env`

---

## 3. Ejecutar la app

```bash
npm install
npm start
```

Escanea el QR con **Expo Go** o usa `a` (Android) / `w` (web).

---

## Estructura

```
app/
  (auth)/          # Login y registro
  (tabs)/          # Inicio, Actividad, Cuenta
  modal.tsx        # Buscar destino
contexts/          # AuthContext
lib/               # Cliente Supabase
services/          # rides, profile, places
supabase/          # schema.sql
types/             # Tipos de la BD
```

---

## Flujo de uso

1. **Regístrate** con email y contraseña
2. En **Inicio**, busca un destino
3. Elige tipo de viaje y **Confirma**
4. Ve a **Actividad** para ver tus viajes guardados en Supabase

---

## Tablas en Supabase

| Tabla | Descripción |
|-------|-------------|
| `profiles` | Nombre, teléfono, rating del usuario |
| `rides` | Viajes solicitados (origen, destino, precio, estado) |
| `saved_places` | Casa, Trabajo, etc. |

---

## Próximos pasos

- Panel de conductor
- Ubicación en tiempo real (Realtime)
- Pagos con Stripe
- Notificaciones push
