'use strict';

require('dotenv').config();   // ← carga .env antes que todo

const express        = require('express');
const path           = require('path');
const methodOverride = require('method-override');
const ejsLayouts     = require('express-ejs-layouts');

const contactRoutes  = require('./routes/contactRoutes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Motor de plantillas ──────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(ejsLayouts);
app.set('layout', 'layout');

// ─── Middlewares ──────────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// ─── Rutas ────────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.render('home', { title: 'Inicio' });
});

app.use('/contactos', contactRoutes);

// ─── 404 ──────────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render('404', { title: 'Página no encontrada' });
});

// ─── Arranque ─────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════════╗');
  console.log(`  ║   🚀  Servidor corriendo en puerto ${PORT}   ║`);
  console.log('  ║   http://localhost:' + PORT + '                   ║');
  console.log('  ╚══════════════════════════════════════════╝');
  console.log('');
});

module.exports = app;
