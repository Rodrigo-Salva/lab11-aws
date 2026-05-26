'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class Contact extends Model {
    // Aquí se definen asociaciones si fueran necesarias en el futuro
    static associate(models) {
      // define association here
    }

    // Getter virtual: nombre completo
    get fullName() {
      return `${this.nombre} ${this.apellido}`;
    }
  }

  Contact.init(
    {
      // id es generado automáticamente por Sequelize (autoIncrement + primaryKey)
      nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull:  { msg: 'El nombre es obligatorio.' },
          notEmpty: { msg: 'El nombre no puede estar vacío.' },
          len: {
            args: [2, 100],
            msg: 'El nombre debe tener entre 2 y 100 caracteres.'
          }
        }
      },
      apellido: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
          notNull:  { msg: 'El apellido es obligatorio.' },
          notEmpty: { msg: 'El apellido no puede estar vacío.' },
          len: {
            args: [2, 100],
            msg: 'El apellido debe tener entre 2 y 100 caracteres.'
          }
        }
      },
      telefono: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
          notNull:  { msg: 'El teléfono es obligatorio.' },
          notEmpty: { msg: 'El teléfono no puede estar vacío.' }
        }
      },
      email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: {
          name: 'contacts_email_unique',
          msg: 'Este correo electrónico ya está registrado.'
        },
        validate: {
          notNull:  { msg: 'El correo electrónico es obligatorio.' },
          notEmpty: { msg: 'El correo electrónico no puede estar vacío.' },
          isEmail:  { msg: 'El correo electrónico no tiene un formato válido.' }
        }
      },
      direccion: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: ''
      }
    },
    {
      sequelize,
      modelName: 'Contact',
      tableName: 'contacts',
      timestamps: true   // genera createdAt y updatedAt automáticamente
    }
  );

  return Contact;
};
