const supabase = require('../config/supabase');

// Obtener todos los productos
const getProductos = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('productos')
      .select(`
        *,
        categorias (nombre),
        inventario (cantidad, stock_minimo)
      `)
      .order('nombre');

    if (error) throw error;
    
    res.json({ 
      success: true, 
      data: data,
      count: data.length 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Obtener productos con stock bajo
const getStockBajo = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('vista_stock_bajo')
      .select('*');

    if (error) throw error;
    res.json({ 
      success: true, 
      data: data 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Obtener producto por ID
const getProductoById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('productos')
      .select(`
        *,
        categorias (nombre),
        inventario (cantidad, stock_minimo)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado'
      });
    }

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Crear producto
const createProducto = async (req, res) => {
  try {
    const { 
      nombre, 
      descripcion, 
      precio_venta, 
      categoria_id, 
      sku,
      stock_inicial = 0 
    } = req.body;

    if (!nombre || !precio_venta || !categoria_id || !sku) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos: nombre, precio_venta, categoria_id, sku'
      });
    }

    // Insertar producto
    const { data: producto, error: errProd } = await supabase
      .from('productos')
      .insert([{ 
        nombre, 
        descripcion, 
        precio_venta, 
        categoria_id, 
        sku 
      }])
      .select()
      .single();

    if (errProd) throw errProd;

    // Crear registro en inventario
    const { error: errInv } = await supabase
      .from('inventario')
      .insert([{ 
        producto_id: producto.id, 
        cantidad: stock_inicial 
      }]);

    if (errInv) throw errInv;

    res.status(201).json({ 
      success: true, 
      data: producto 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

module.exports = {
  getProductos,
  getStockBajo,
  getProductoById,
  createProducto
};