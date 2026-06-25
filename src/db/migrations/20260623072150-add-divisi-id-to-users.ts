'use strict';
import { QueryInterface, DataTypes } from 'sequelize';

module.exports = {
  async up (queryInterface: QueryInterface, Sequelize: typeof DataTypes) {
    await queryInterface.addColumn('Users', 'divisi_id', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Divisis',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    });
  },

  async down (queryInterface: QueryInterface, Sequelize: typeof DataTypes) {
    await queryInterface.removeColumn('Users', 'divisi_id');
  }
};

