// Servidor Express con endpoints de bienvenida y saludo desplegado via CI/CD.
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API actualizada automaticamente con GitHub Actions CI/CD - Diego Olea',
    version: '2.0.0',
    curso: 'Infraestructura y Cómputo en la Nube',
    hora_servidor: new Date().toISOString()
  });
});

app.get('/api/saludo/:nombre', (req, res) => {
  const { nombre } = req.params;
  res.json({
    mensaje: `Hola, ${nombre}! Bienvenido a la práctica de Node.js.`
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
