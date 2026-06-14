const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'proyectodb',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'apu2008',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false,
  }
);

sequelize.authenticate()
  .then(() => console.log('DB is connected to PostgreSQL'))
  .catch((err) => console.error('Error al conectar a PostgreSQL:', err));

module.exports = sequelize;