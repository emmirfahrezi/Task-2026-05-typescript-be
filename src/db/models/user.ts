'use strict';
import { Model, Sequelize, DataTypes as TDataTypes, Optional } from 'sequelize';

export interface UserAttributes {
  id: number;
  nama: string;
  divisi_id: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserCreationAttributes extends Optional<UserAttributes, 'id'> {}

module.exports = (sequelize: Sequelize, DataTypes: typeof TDataTypes) => {
  class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    public id!: number;
    public nama!: string;
    public divisi_id!: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      User.belongsTo(models.Divisi, {
        foreignKey: 'divisi_id',
        as: 'divisi'
      });
    }
  }
  
  User.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nama: DataTypes.STRING,
    divisi_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'User',
  });
  
  return User;
};
