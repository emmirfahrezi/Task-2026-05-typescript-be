'use strict';
import { Model, Sequelize, DataTypes as TDataTypes, Optional } from 'sequelize';

export interface DivisiAttributes {
  id: number;
  nama_divisi: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DivisiCreationAttributes extends Optional<DivisiAttributes, 'id'> {}

module.exports = (sequelize: Sequelize, DataTypes: typeof TDataTypes) => {
  class Divisi extends Model<DivisiAttributes, DivisiCreationAttributes> implements DivisiAttributes {
    public id!: number;
    public nama_divisi!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      Divisi.hasMany(models.User, {
        foreignKey: 'divisi_id',
        as: 'users'
      });
    }
  }
  
  Divisi.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nama_divisi: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Divisi',
  });
  
  return Divisi;
};
