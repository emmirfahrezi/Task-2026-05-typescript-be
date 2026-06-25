'use strict';

import { Model, Sequelize, DataTypes as TDataTypes, Optional } from 'sequelize';

export interface MenuAttributes {
  id: number;
  namaMenu: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MenuCreationAttributes extends Optional<MenuAttributes, 'id'> {}

module.exports = (sequelize: Sequelize, DataTypes: typeof TDataTypes) => {
  class Menu extends Model<MenuAttributes, MenuCreationAttributes> implements MenuAttributes {
    public id!: number;
    public namaMenu!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      // define association here
    }
  }
  
  Menu.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    namaMenu: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Menu',
  });
  
  return Menu;
};
