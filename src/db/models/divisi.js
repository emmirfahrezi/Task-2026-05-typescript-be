'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Divisi extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Divisi.hasMany(models.User, {
        foreignKey: 'divisi_id',
        as: 'users'
      });
    }
  }
  Divisi.init({
    nama_divisi: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Divisi',
  });
  return Divisi;
};