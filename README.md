# DjLuzCore - Premium DJ Booking Website

Una pàgina web premium, moderna i visualmente impactant per a DJ DjLuzCore.

## 🎨 Características

- **Diseño Premium**: Efectos neon, animaciones fluidas y glow dinámico
- **Calendari Interactivo**: Vistas mensual, setmanal y diaria con gestión de horas
- **Sistema de Reservas**: Modal elegante con formulario completo
- **Panel Administrador**: Gestión completa de reservas con autenticación
- **100% en Catalán**: Interfaz completamente en catalán
- **Responsive**: Diseño perfecto para móvil y escritorio

## 🚀 Tecnología

- **Next.js 14** - Framework React moderno
- **TypeScript** - Tipado seguro
- **Tailwind CSS** - Estilos utility-first
- **Supabase** - Base de datos y autenticación
- **Zustand** - Gestión de estado
- **React Icons** - Iconos modernos
- **React Hot Toast** - Notificaciones

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local

# Ejecutar servidor de desarrollo
npm run dev
```

## 🔧 Configuración Supabase

Crea estas tablas en tu proyecto Supabase:

### Tabla `bookings`
```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nom TEXT NOT NULL,
  correu TEXT NOT NULL,
  telefon TEXT NOT NULL,
  tipus_event TEXT NOT NULL,
  data DATE NOT NULL,
  hora TIME NOT NULL,
  notes TEXT,
  estat TEXT DEFAULT 'pendente',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Tabla `blocked_dates`
```sql
CREATE TABLE blocked_dates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  data DATE NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Tabla `available_hours`
```sql
CREATE TABLE available_hours (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  dia_setmana TEXT NOT NULL,
  hora_inici TIME NOT NULL,
  hora_fi TIME NOT NULL
);
```

### Tabla `profiles`
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 📱 Secciones

### 🎭 Hero Section
- Logo animado
- Eslogan principal
- Botones de acción (Reservar, Contactar)
- Efectos de luz y ondas de audio

### 📅 Calendario
- Vistas mensual, setmanal y diaria
- Colores por estado: verde (disponible), rojo (reservado), gris (bloquejado)
- Selección de horas disponibles

### 📋 Sistema de Reservas
- Modal premium con validación
- Envía datos a Supabase
- Confirmación visual al usuario

### 🔐 Panel Administrador
- Autenticación segura con Supabase Auth
- Gestión de reservas (aprobar, rebutjar, eliminar)
- Estadísticas en tiempo real
- Búsqueda y filtrado de reservas

### 📞 Contacto y Redes Sociales
- WhatsApp directo
- Email de contacto
- Enlaces a redes sociales
- Comunidad WhatsApp

## 🎨 Colores Neon

- **Azul Eléctrico**: `#00d9ff`
- **Violeta**: `#b325ff`
- **Magenta**: `#ff00ff`
- **Verde**: `#00ff88`
- **Rojo**: `#ff0055`

## 📝 Variables de Entorno

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚀 Deployment

```bash
# Build para producción
npm run build

# Iniciar servidor
npm run start
```

## 📧 Contacto

- **Email**: djluzcore@gmail.com
- **WhatsApp**: +34 641 225 886
- **Instagram**: @djluzcore
- **TikTok**: @djluzcore
- **YouTube**: @DjLuzCore

## 📄 Licencia

Todos los derechos reservados © DjLuzCore 2024
