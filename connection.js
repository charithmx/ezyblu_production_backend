const mysql = require('mysql');
const env = process.env;
const config = require('./config');


// const connection = mysql.createConnection(config.db);
const pool = mysql.createPool({
    connectionLimit: 10,
    host: env.DB_HOST,
    user: env.DB_USER,
    port: env.DB_PORT,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    insecureAuth : true
});

module.exports = pool;