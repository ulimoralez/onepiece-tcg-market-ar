# Setup Perfiles y Sistema de Confianza

Después de hacer push, necesitás ejecutar la migración de la base de datos para agregar las tablas de perfiles y likes.

## Paso 1: Acceder al SQL Editor de Supabase

1. Entrá a tu dashboard de Supabase
2. Selecciona tu proyecto
3. En el menú izquierdo, ve a **SQL Editor**
4. Haz click en **New Query**

## Paso 2: Ejecutar la Migración

1. Abrí el archivo `scripts/migration-profiles.sql` del proyecto
2. Copiar TODO el contenido
3. Pegalo en el SQL Editor de Supabase
4. Haz click en **Run**

> ⚠️ Espera a que termine la ejecución. Si todo está correcto, no verás errores.

## Paso 3: Crear el Bucket de Storage

1. En Supabase, ve a **Storage**
2. Haz click en **Create new bucket**
3. Nombre: `profile-images`
4. Marca como **Public bucket**
5. Haz click en **Create bucket**

> Las políticas RLS ya están definidas en la migración SQL, así que no necesitás configurarlas manualmente.

## Paso 4: (Opcional) Verificar en Vercel

- Si tenés auto-deploy habilitado en Vercel + GitHub, la app debería estar en línea con los cambios
- El build puede tardar 2-3 minutos
- Consultá el dashboard de Vercel para ver el estado del deploy

## ¿Qué se agregó?

### Nuevas Tablas
- **user_profiles**: Almacena perfil de cada usuario (foto, bio, ubicación, etc.)
- **user_likes**: Registro de "likes" entre usuarios (quién confía en quién)

### Nuevas Páginas
- `/profile` → Redirige al perfil del usuario autenticado
- `/profile/edit` → Editar foto, nombre, bio y ubicación
- `/users/[username]` → Ver perfil público de cualquier usuario

### Nuevas Features
- Foto de perfil (obligatoria)
- Descripción/bio
- Ubicación (opcional)
- Sistema de "likes" para marcar confianza
- Ver lista pública de quiénes confían en un vendedor
- Contador de confianza en el perfil

## Flujo de Usuario

### Primera vez que entras
1. Te autentificás
2. Se crea automáticamente un perfil con username único
3. Podés ir a `/profile/edit` para agregar foto y detalles

### Ver perfil de otro usuario
1. Entrá a `/users/[nombre-usuario]`
2. Si estás autenticado, podés clickear "Confiar en vendedor" (like)
3. Ves la lista de usuarios que ya confían en ese vendedor

### Editar tu perfil
1. Navega a "Mi Perfil" en el navbar (si estás autenticado)
2. O entra directamente a `/profile/edit`
3. Actualiza foto, nombre, bio, ubicación

## Troubleshooting

**Error: "user_profiles" table doesn't exist**
- Ejecutaste la migración SQL? Verificá que haya corrido sin errores

**Las fotos de perfil no suben**
- ¿Creaste el bucket `profile-images` en Supabase Storage?
- ¿Está marcado como Public?

**Los perfiles no cargan en producción**
- Vercel puede estar redeployando. Espera 2-3 minutos
- Consultá el deploy log en Vercel

## Próximas Features (Ideas)

- Agregar cartas del usuario en su perfil público
- Feedback/comentarios de compradores
- Badges de confianza (platino, oro, plata)
- Histórico de ventas
- Sistema de reseñas detalladas
