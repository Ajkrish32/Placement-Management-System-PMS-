const { Sequelize } = require('sequelize');
require('dotenv').config();

console.log('--- DB Connection Test ---');
console.log('DB_NAME:', process.env.DATABASE_NAME);
console.log('DB_USER:', process.env.DATABASE_USER);
console.log('DB_HOST:', process.env.DATABASE_HOST);
console.log('DB_PORT:', process.env.DATABASE_PORT || 5432);

const sequelize = new Sequelize(process.env.DATABASE_NAME, process.env.DATABASE_USER, process.env.DATABASE_PASSWORD, {
    host: process.env.DATABASE_HOST || '127.0.0.1',
    port: process.env.DATABASE_PORT || 5432,
    dialect: 'postgres',
    logging: console.log,
});

sequelize.authenticate()
    .then(() => {
        console.log('✅ Success! Connection has been established successfully.');
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ Unable to connect to the database:', err.message);
        console.error('Full Error:', err);
        process.exit(1);
    });
