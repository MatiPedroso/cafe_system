# Sistema de Pedidos - Café & Delicias

Aplicación React simple para gestión de pedidos en un local gastronómico.

## 🚀 Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

## 🧭 Rutas de la Aplicación

- `/cliente` - Vista del cliente para crear pedidos
- `/operador` - Panel operativo para gestionar pedidos
- `/` - Redirige automáticamente a `/cliente`

## 📋 Funcionalidades

### 1. Creación de Pedidos (Vista Cliente)
- Menú con 3 productos de ejemplo
- Selección de productos con ajuste de cantidad (+/-)
- Botón para confirmar pedido
- Al confirmar, se crea un pedido con estado inicial "Pendiente de pago"

### 2. Panel Operativo (Vista Operador)
- Lista de todos los pedidos creados
- Cambio de estado mediante botones:
  - **Pendiente de pago** → Confirmar Pago
  - **Pago confirmado** → Iniciar Preparación
  - **En preparación** → Marcar como Preparado
  - **Preparado** → Entregar
  - **Entregado** (estado final)
- Actualización visual en tiempo real

## 🏗️ Estructura del Proyecto

```
Cafe_system/
├── src/
│   ├── App.jsx          # Componente principal con routing y estado compartido
│   ├── Navigation.jsx   # Barra de navegación entre vistas
│   ├── MenuView.jsx     # Vista del cliente (menú y pedidos)
│   ├── OrderPanel.jsx   # Panel operativo (lista de pedidos)
│   ├── OrderCard.jsx    # Tarjeta individual de pedido
│   ├── App.css          # Estilos globales
│   └── main.jsx         # Punto de entrada
├── index.html
├── package.json
└── vite.config.js
```
