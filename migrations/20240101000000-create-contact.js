'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {

  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('contacts', {

      id: {
        allowNull:     false,
        autoIncrement: true,
        primaryKey:    true,
        type:          Sequelize.INTEGER
      },

      nombre: {
        type:      Sequelize.STRING(100),
        allowNull: false
      },

      apellido: {
        type:      Sequelize.STRING(100),
        allowNull: false
      },

      telefono: {
        type:      Sequelize.STRING(20),
        allowNull: false
      },

      email: {
        type:      Sequelize.STRING(150),
        allowNull: false,
        unique:    true
      },

      direccion: {
        type:         Sequelize.STRING(255),
        allowNull:    true,
        defaultValue: ''
      },

      createdAt: {
        allowNull: false,
        type:      Sequelize.DATE
      },

      updatedAt: {
        allowNull: false,
        type:      Sequelize.DATE
      }

    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('contacts');
  }

};
