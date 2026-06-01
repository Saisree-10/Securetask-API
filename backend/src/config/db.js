const { Sequelize } = require('sequelize');
const path = require('path');

// SQLite for zero-setup local dev. Swap dialect/storage for Postgres in prod.
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', '..', 'data.db'),
  logging: false,
});

module.exports = { sequelize };
