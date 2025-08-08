// server.js

// 1. Importar librerías necesarias
const express = require('express');
const cors = require('cors');
const path = require('path');

// 2. Configurar Express y middlewares
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors()); // Permite peticiones desde el frontend
app.use(express.json()); // Habilita el uso de JSON en las peticiones

// Simulación de una base de datos.
// En un proyecto real, esto se conectaría a una base de datos como PostgreSQL o MySQL.
let products = [
  { id: 1, name: 'Smartphone Pro Max', category: 'tecnologia', price: 899, emoji: '📱' },
  { id: 2, name: 'Laptop Gaming', category: 'tecnologia', price: 1299, emoji: '💻' },
  { id: 3, name: 'Auriculares Bluetooth', category: 'audio', price: 199, emoji: '🎧' },
  { id: 4, name: 'Smartwatch Pro', category: 'tecnologia', price: 299, emoji: '⌚' },
  { id: 5, name: 'Altavoz Inteligente', category: 'audio', price: 149, emoji: '🔊' },
  { id: 6, name: 'Cámara Digital 4K', category: 'tecnologia', price: 799, emoji: '📷' }
];

// 3. Definir las rutas (API REST)
// Ruta para obtener todos los productos
app.get('/api/products', (req, res) => {
  console.log('GET request received for /api/products');
  res.json(products);
});

// Ruta para simular el procesamiento de una compra
app.post('/api/purchase', (req, res) => {
  const purchaseData = req.body;
  console.log('POST request received for /api/purchase with data:', purchaseData);

  // Lógica de negocio simulada
  if (!purchaseData.email || !purchaseData.fullName) {
    return res.status(400).json({ success: false, message: 'Faltan datos de compra.' });
  }

  // Simular la generación de un número de orden y una respuesta
  const orderNumber = 'TS' + Math.random().toString(36).substr(2, 9).toUpperCase();
  console.log(`Order ${orderNumber} processed successfully.`);

  res.json({
    success: true,
    message: '¡Pedido realizado con éxito!',
    orderNumber: orderNumber
  });
});

// 4. Servir el archivo HTML del frontend
app.use(express.static(path.join(__dirname, 'public')));

// Ruta por defecto para enviar el archivo index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 5. Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});