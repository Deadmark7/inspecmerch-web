const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const dataFile = path.join(__dirname, 'data', 'contactos.json');

app.get('/api/estado', (req, res) => {
  res.json({ ok: true, aplicacion: 'InspecMerch S.A.S.', mensaje: 'Servidor Node.js + Express funcionando correctamente' });
});

app.post('/api/contacto', (req, res) => {
  const { nombre, correo, telefono, asunto, mensaje } = req.body;

  if (!nombre || !correo || !asunto || !mensaje) {
    return res.status(400).json({ ok: false, mensaje: 'Completa los campos obligatorios.' });
  }

  let contactos = [];
  try {
    if (fs.existsSync(dataFile)) {
      contactos = JSON.parse(fs.readFileSync(dataFile, 'utf8') || '[]');
    }
  } catch (error) {
    contactos = [];
  }

  contactos.push({
    id: Date.now(),
    nombre,
    correo,
    telefono: telefono || '',
    asunto,
    mensaje,
    fecha: new Date().toISOString()
  });

  fs.writeFileSync(dataFile, JSON.stringify(contactos, null, 2), 'utf8');
  res.status(201).json({ ok: true, mensaje: 'Tu mensaje fue registrado correctamente.' });
});

app.listen(PORT, () => {
  console.log('====================================================');
  console.log('        INSPECMERCH S.A.S. - SERVIDOR ACTIVO');
  console.log('====================================================');
  console.log(`Servidor: http://localhost:${PORT}`);
  console.log('Tecnologías: Node.js + Express + Bootstrap 5');
  console.log('Presiona Ctrl + C para detener el servidor.');
});
