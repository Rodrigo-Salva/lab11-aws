'use strict';

const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/contactController');

// GET    /contactos           → listar todos
router.get('/',               ctrl.index);

// GET    /contactos/nuevo     → formulario de creación
router.get('/nuevo',          ctrl.createForm);

// POST   /contactos           → guardar nuevo
router.post('/',              ctrl.store);

// GET    /contactos/:id/editar → formulario de edición
router.get('/:id/editar',     ctrl.editForm);

// PUT    /contactos/:id       → actualizar (method-override desde el form)
router.put('/:id',            ctrl.update);

// DELETE /contactos/:id       → eliminar (method-override desde el form)
router.delete('/:id',         ctrl.destroy);

module.exports = router;
