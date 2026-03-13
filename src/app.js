const express = require('express');
const cors = require('cors');
require('dotenv').config();

const productosRoutes = require('./routes/productos');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/productos', productosRoutes);

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    nombre: 'GLAMM API',
    version: '1.0.0',
    endpoints: {
      productos: '/api/productos',
      stockBajo: '/api/productos/stock-bajo',
      productoPorId: '/api/productos/:id'
    }
  });
});

// Health check para Render
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString() 
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 GLAMM backend corriendo en puerto ${PORT}`);
});