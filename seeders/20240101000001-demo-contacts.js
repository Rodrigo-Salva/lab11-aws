'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {

  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('contacts', [
      {
        nombre:    'Ana',
        apellido:  'García',
        telefono:  '+51 987 654 321',
        email:     'ana.garcia@email.com',
        direccion: 'Av. Arequipa 1234, Lima',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre:    'Carlos',
        apellido:  'Mendoza',
        telefono:  '+51 912 345 678',
        email:     'carlos.mendoza@email.com',
        direccion: 'Jr. Huallaga 567, Lima',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre:    'Lucía',
        apellido:  'Torres',
        telefono:  '+51 945 123 456',
        email:     'lucia.torres@email.com',
        direccion: 'Calle Los Pinos 890, Miraflores',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre:    'Diego',
        apellido:  'Ramírez',
        telefono:  '+51 976 543 210',
        email:     'diego.ramirez@email.com',
        direccion: 'Av. Brasil 2345, Jesús María',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre:    'Sofía',
        apellido:  'López',
        telefono:  '+51 934 567 890',
        email:     'sofia.lopez@email.com',
        direccion: 'Calle Schell 456, Miraflores',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('contacts', null, {});
  }

};
