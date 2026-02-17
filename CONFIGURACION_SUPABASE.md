# 🔧 CONFIGURACIÓN DE SUPABASE - SOLUCIÓN AL PROBLEMA DE REGISTRO

## ❌ Problema Identificado

El proyecto **NO tiene archivo `.env.local`** configurado, por lo que las variables de entorno de Supabase no están disponibles. Esto impide que los usuarios se registren.

## ✅ Solución

### Paso 1: Crear archivo `.env.local`

En la raíz del proyecto (`C:\Users\PcVip\Desktop\constimaster`), crea un archivo llamado `.env.local` con el siguiente contenido:

```bash
# ===========================================
# CONFIGURACIÓN DE SUPABASE
# ===========================================

# URL de tu proyecto Supabase
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co

# Clave anónima (para el frontend/cliente)
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui

# Clave de servicio (para el backend/servidor)
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key-aqui
```

### Paso 2: Obtener las claves de Supabase

1. **Ve a tu proyecto en Supabase Dashboard**
2. **Settings** → **API**
3. **Copia las siguientes claves:**

#### 🔑 Clave Anónima (NEXT_PUBLIC_SUPABASE_ANON_KEY)
- Es la clave que empieza con `eyJ...`
- Se usa para el frontend/cliente
- **NO es la misma que la service role**

#### 🔑 Clave de Servicio (SUPABASE_SERVICE_ROLE_KEY)
- Es la clave que empieza con `eyJ...` pero es DIFERENTE a la anónima
- Se usa para operaciones del servidor
- **Tiene permisos elevados, manténla segura**

### Paso 3: Reemplazar los valores

En tu archivo `.env.local`, reemplaza:

- `https://tu-proyecto.supabase.co` → Tu URL real de Supabase
- `tu-anon-key-aqui` → Tu clave anónima real
- `tu-service-role-key-aqui` → Tu clave de servicio real

### Paso 4: Verificar que las claves son diferentes

**IMPORTANTE:** Las claves `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY` deben ser **DIFERENTES**.

Si son iguales, significa que copiaste mal una de ellas.

### Paso 5: Reiniciar el servidor

Después de crear el archivo `.env.local`:

```bash
# Detener el servidor (Ctrl+C)
# Luego ejecutar:
npm run dev
# o
yarn dev
```

## 🔍 Verificación

Para verificar que todo funciona:

1. **Abre la aplicación en el navegador**
2. **Intenta registrarte con un nuevo usuario**
3. **Si funciona, el problema está solucionado**

## 🚨 Si el problema persiste

Si después de configurar las variables de entorno el registro sigue fallando:

1. **Verifica que las claves son correctas** en Supabase Dashboard
2. **Asegúrate de que las claves son diferentes** entre sí
3. **Revisa la consola del navegador** para errores específicos
4. **Verifica que el proyecto de Supabase esté activo**

## 📝 Estructura del archivo .env.local

```bash
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY5ODc2ODAwMCwiZXhwIjoyMDE0MzQ0MDAwfQ.ANON_KEY_HERE
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNjk4NzY4MDAwLCJleHAiOjIwMTQzNDQwMDB9.SERVICE_ROLE_KEY_HERE
```

**Nota:** Las claves de ejemplo son ficticias. Usa las claves reales de tu proyecto Supabase.
