const express = require('express');
const router = express.Router();
const {
  getProductos,
  getStockBajo,
  getProductoById,
  createProducto
} = require('../controllers/productoController');

// Rutas públicas
router.get('/', getProductos);
router.get('/stock-bajo', getStockBajo);
router.get('/:id', getProductoById);
router.post('/', createProducto);  // Temporalmente pública

module.exports = router;