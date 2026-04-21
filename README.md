# Hotel Management System - Frontend 🏨✨

Este proyecto es la interfaz de usuario desarrollada en **Angular** para la gestión de habitaciones y reservas de hotel. Ofrece una experiencia fluida y reactiva, permitiendo a los administradores gestionar el inventario y las reservas con validaciones en tiempo real conectandose con el backend hecho en Spring Boot.

## 🚀 Tecnologías y Herramientas

* **Angular 21+**
* **Angular Material**: Componentes UI profesionales (tablas, formularios, modales).
* **RxJS**: Gestión de flujos de datos asíncronos y peticiones HTTP.
* **TypeScript**: Tipado fuerte para un código más seguro y mantenible.
* **JWT Decode**: Manejo de sesiones y tokens de seguridad.

---

## 🏗️ Estructura de Componentes

El proyecto está organizado en dos módulos funcionales principales:

### 1. RoomComponent (Gestión de Habitaciones)
Este módulo se encarga del inventario del hotel.
- **Visualización**: Tabla dinámica con número de habitación, tipo, precio y etiquetas de disponibilidad.
- **Registro**: Formulario reactivo para dar de alta nuevas habitaciones.
- **Acciones**: Botones de acción rápida para conmutar el estado de disponibilidad (Disponible/Ocupada).

### 2. ReservationComponent (Gestión de Reservas)
El núcleo operativo de la aplicación.
- **Historial**: Listado detallado que vincula al cliente con la habitación y sus fechas.
- **Formulario Inteligente**: 
  - Selector desplegable (`mat-select`) que filtra automáticamente solo las habitaciones disponibles.
  - Datepicker integrado para evitar errores de formato en fechas.

### 3. CustomerComponent (Gestión de Clientes)
Este módulo se encarga del inventario del hotel.
- **Visualización**: Tabla dinámica con número de habitación, tipo, precio y etiquetas de disponibilidad.
- **Registro**: Formulario reactivo para dar de alta nuevas habitaciones.
- **Acciones**: Botones de acción rápida para conmutar el estado de disponibilidad (Disponible/Ocupada).

### 4. ReportComponent (Reportes)
Este módulo se encarga del inventario del hotel.
- **Visualización**: Tabla dinámica con número de habitación, tipo, precio y etiquetas de disponibilidad.
- **Registro**: Formulario reactivo para dar de alta nuevas habitaciones.
- **Acciones**: Botones de acción rápida para conmutar el estado de disponibilidad (Disponible/Ocupada).

### 5. LoginComponent (Inicio de Sesión)
Este módulo se encarga del inventario del hotel.
- **Visualización**: Tabla dinámica con número de habitación, tipo, precio y etiquetas de disponibilidad.
- **Registro**: Formulario reactivo para dar de alta nuevas habitaciones.
- **Acciones**: Botones de acción rápida para conmutar el estado de disponibilidad (Disponible/Ocupada).
---

## 🛡️ Validaciones e Integridad

Para asegurar la calidad de los datos antes de enviarlos al backend (Spring Boot), se han implementado:

* **Validación de Formularios**: Uso de `Validators.required` para evitar campos vacíos.
* **Lógica de Fechas**: Validador personalizado que impide que el *Check-out* sea anterior al *Check-in*.
* **Feedback de Usuario**: Notificaciones visuales (SnackBars o mensajes de alerta) cuando una habitación no está disponible o existe un conflicto de fechas reportado por la API.

---

## 🔧 Configuración e Instalación

### Requisitos
- **Node.js** (v16.x o superior)
- **Angular CLI** installed (`npm install -g @angular/cli`)

### Pasos para el despliegue local

1. **Clonar el repositorio**:
   ```bash
   git clone [https://github.com/alexhizjimenez/reservations-angular-frontend.git](https://github.com/alexhizjimenez/reservations-angular-frontend.git)
   cd reservations-angular-frontend