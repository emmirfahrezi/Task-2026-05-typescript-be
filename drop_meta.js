const { Sequelize } = require('sequelize');
const config = require('./src/config/database.json').development;
const sequelize = new Sequelize(config.database, config.username, config.password, config);
sequelize.query('DROP TABLE IF EXISTS "SequelizeMeta" CASCADE;').then(() => {
  console.log('Dropped SequelizeMeta');
  process.exit(0);
});
