const { Sequelize } = require('sequelize');
require('dotenv').config();

// Use DATABASE_URL if available (for cloud databases like Neon), otherwise use individual credentials
const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  })
  : (() => {
    const dbName = process.env.DATABASE_NAME || 'placement_system';
    const dbUser = process.env.DATABASE_USER || 'postgres';
    const dbHost = process.env.DATABASE_HOST || '127.0.0.1';
    const dbPort = process.env.DATABASE_PORT || 5432;
    console.log(`📡 Local DB Config: ${dbUser}@${dbHost}:${dbPort}/${dbName}`);
    return new Sequelize(dbName, dbUser, process.env.DATABASE_PASSWORD, {
      host: dbHost,
      port: dbPort,
      dialect: 'postgres',
      logging: false,
    });
  })();

module.exports = sequelize;
