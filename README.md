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

## 🎨 Características de Diseño

- **UI limpia y minimalista**: Sin animaciones complejas
- **Código con tarjetas (cards)**: Para productos y pedidos
- **Estados diferenciados por color**:
  - Pendiente de pago: Amarillo
  - Pago confirmado: Azul claro
  - En preparación: Amarillo/naranja
  - Preparado: Verde claro
  - Entregado: Verde oscuro
- **Responsive**: Se adapta a pantallas pequeñas

## 🔧 Tecnologías Utilizadas

- **React 18** con Hooks (useState)
- **React Router DOM 6** para navegación entre vistas
- **Vite** como build tool
- **CSS puro** (sin librerías externas)
- **Estado local** (sin backend)

## 📖 Flujo de la Aplicación

1. La aplicación inicia en la ruta `/cliente` (vista del cliente)
2. El usuario navega entre vistas usando la barra de navegación superior
3. **En la Vista Cliente (/cliente)**:
   - Selecciona productos del menú y ajusta cantidades
   - Al confirmar, se crea un pedido con ID único y estado "Pendiente de pago"
4. **En el Panel Operativo (/operador)**:
   - El pedido aparece automáticamente en la lista
   - El operador puede cambiar el estado del pedido usando los botones
   - El estado se actualiza visualmente en tiempo real
5. Los pedidos se mantienen sincronizados entre ambas vistas (estado compartido)

## 💡 Datos de Ejemplo

```javascript
Productos:
- Café Espresso: $2500
- Medialunas x3: $1800
- Tostado completo: $3500
```

## ⚠️ Notas

- No requiere backend ni base de datos
- Sin autenticación ni routing
- Los datos se pierden al recargar la página (estado en memoria)
- Código simple y legible, ideal para demostración
