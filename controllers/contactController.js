'use strict';

const { Contact } = require('../models');

// ─────────────────────────────────────────────────────────────────────────────
// Función auxiliar: extrae mensajes de errores de Sequelize
// ─────────────────────────────────────────────────────────────────────────────
function extractErrors(error) {
  if (error.errors && Array.isArray(error.errors)) {
    return error.errors.map(e => e.message);
  }
  return [error.message || 'Ha ocurrido un error inesperado.'];
}

// ─────────────────────────────────────────────────────────────────────────────
// GET /contactos  →  Listar todos los contactos
// ─────────────────────────────────────────────────────────────────────────────
exports.index = async (req, res) => {
  try {
    const contacts = await Contact.findAll({ order: [['createdAt', 'DESC']] });
    res.render('contacts/index', {
      title:    'Contactos',
      contacts,
      success:  req.query.success || null,
      error:    req.query.error   || null
    });
  } catch (err) {
    console.error(err);
    res.render('contacts/index', {
      title:    'Contactos',
      contacts: [],
      success:  null,
      error:    'No se pudo cargar la lista de contactos.'
    });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /contactos/nuevo  →  Mostrar formulario de creación
// ─────────────────────────────────────────────────────────────────────────────
exports.createForm = (req, res) => {
  res.render('contacts/create', {
    title:   'Nuevo Contacto',
    errors:  [],
    formData: {}
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// POST /contactos  →  Guardar nuevo contacto
// ─────────────────────────────────────────────────────────────────────────────
exports.store = async (req, res) => {
  const { nombre, apellido, telefono, email, direccion } = req.body;

  try {
    await Contact.create({ nombre, apellido, telefono, email, direccion });
    res.redirect('/contactos?success=Contacto+creado+exitosamente.');
  } catch (err) {
    console.error(err);
    res.render('contacts/create', {
      title:    'Nuevo Contacto',
      errors:   extractErrors(err),
      formData: { nombre, apellido, telefono, email, direccion }
    });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /contactos/:id/editar  →  Mostrar formulario de edición
// ─────────────────────────────────────────────────────────────────────────────
exports.editForm = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.redirect('/contactos?error=Contacto+no+encontrado.');
    }

    res.render('contacts/edit', {
      title:   'Editar Contacto',
      contact,
      errors:  []
    });
  } catch (err) {
    console.error(err);
    res.redirect('/contactos?error=Error+al+cargar+el+contacto.');
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /contactos/:id  →  Actualizar contacto
// ─────────────────────────────────────────────────────────────────────────────
exports.update = async (req, res) => {
  const { nombre, apellido, telefono, email, direccion } = req.body;

  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.redirect('/contactos?error=Contacto+no+encontrado.');
    }

    await contact.update({ nombre, apellido, telefono, email, direccion });
    res.redirect('/contactos?success=Contacto+actualizado+exitosamente.');
  } catch (err) {
    console.error(err);

    // Re-renderizar el formulario con los errores y los datos que el usuario ingresó
    const contactWithErrors = {
      id:        req.params.id,
      nombre,
      apellido,
      telefono,
      email,
      direccion
    };

    res.render('contacts/edit', {
      title:   'Editar Contacto',
      contact: contactWithErrors,
      errors:  extractErrors(err)
    });
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /contactos/:id  →  Eliminar contacto
// ─────────────────────────────────────────────────────────────────────────────
exports.destroy = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);

    if (!contact) {
      return res.redirect('/contactos?error=Contacto+no+encontrado.');
    }

    await contact.destroy();
    res.redirect('/contactos?success=Contacto+eliminado+exitosamente.');
  } catch (err) {
    console.error(err);
    res.redirect('/contactos?error=Error+al+eliminar+el+contacto.');
  }
};
