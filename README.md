# VetCare - Sistema de Gestión Veterinaria

VetCare es un sistema full-stack académico para la gestión integral de clínicas veterinarias. La aplicación permite manejar información de pacientes (animales), citas, historiales clínicos y servicios veterinarios.

## Descripción General

Sistema de información para veterinarias que proporciona:
- Gestión de pacientes (animales)
- Control de citas y agendamiento
- Historiales clínicos y registros médicos
- Administración de servicios y tratamientos

## Estructura del Proyecto

```
VetCare/
├── backend/
│   ├── VetCare.sln              # Solución .NET
│   ├── VetCare.Domain/          # Capa de dominio (entidades, interfaces)
│   ├── VetCare.DataAccess/      # Capa de acceso a datos (repositorios, DbContext)
│   └── VetCare.API/             # API Web (controladores, configuración)
├── frontend/
│   └── vetcare-frontend/        # Aplicación Angular
│       ├── src/
│       │   ├── app/             # Componentes y servicios
│       │   ├── assets/          # Recursos estáticos
│       │   ├── styles.css       # Estilos globales
│       │   └── index.html       # HTML principal
│       ├── package.json         # Dependencias Node
│       └── angular.json         # Configuración Angular
└── README.md                     # Este archivo
```

## Tecnologías

### Backend
- **.NET 10.0** Web API
- **C#** 12
- **Entity Framework Core** (para acceso a datos)
- **SQL Server** (base de datos recomendada)

### Frontend
- **Angular 18**
- **TypeScript 5.4**
- **CSS3**
- **RxJS** (programación reactiva)
- **Node.js / npm** (gestor de dependencias)

## Requisitos Previos

### Backend
- .NET SDK 10.0 o superior
- SQL Server o compatible (LocalDB, Azure SQL, etc.)
- Visual Studio 2022 o VS Code con extensión C#

### Frontend
- Node.js v22.17.0 o superior
- npm 10.0.0 o superior (incluido con Node.js)
- Angular CLI 18 (instalado globalmente o vía npx)

## Instalación y Configuración

### Backend

```bash
cd backend

# Restaurar dependencias
dotnet restore

# Crear base de datos (cuando esté lista la configuración)
# dotnet ef database update

# Ejecutar la API
dotnet run --project VetCare.API
```

La API estará disponible en `https://localhost:5001` o `http://localhost:5000`

### Frontend

```bash
cd frontend/vetcare-frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## Estructura de Proyectos .NET

### VetCare.Domain
Capa de dominio con las entidades principales y contratos de interfaz.
- Entidades del negocio
- Interfaces de repositorios
- Especificaciones y enums

### VetCare.DataAccess
Capa de acceso a datos con Entity Framework Core.
- Configuración de DbContext
- Implementación de repositorios
- Migraciones de base de datos

### VetCare.API
API Web ASP.NET Core con controladores REST.
- Controladores API
- Inyección de dependencias
- Configuración de CORS
- Middleware de autenticación/autorización

## Configuración de Referencias

Las referencias entre proyectos están configuradas como sigue:

```
VetCare.DataAccess
    └─> VetCare.Domain

VetCare.API
    ├─> VetCare.Domain
    └─> VetCare.DataAccess
```

## Próximos Pasos

1. **Definir Entidades**: Crear las clases de dominio en `VetCare.Domain`
2. **Configurar DbContext**: Establecer la configuración de Entity Framework en `VetCare.DataAccess`
3. **Implementar Repositorios**: Crear patrones de acceso a datos
4. **Desarrollar Controladores**: Implementar endpoints REST en `VetCare.API`
5. **Crear Componentes Angular**: Desarrollar la interfaz de usuario en el frontend

## Contribuciones

Este es un proyecto académico. Los cambios deben seguir las convenciones de código establecidas.

## Licencia

Proyecto educativo - Uso académico solamente.

## Contacto

Para preguntas o sugerencias sobre el proyecto, contactar al equipo de desarrollo.
