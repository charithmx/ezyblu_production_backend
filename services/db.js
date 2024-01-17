const mysql = require('mysql2/promise');
const config = require('../config');
const pool = require('../connection');

// async function query(sql, params) {
// const connection = await mysql.createConnection(config.db);
// const [results, ] = await connection.execute(sql, params);
// return results;
// }

async function query(sql, params) {
    return new Promise((resolve, reject) => {
        pool.getConnection(function(err, connection) {
            if (err) throw err; // not connected!

            // Use the connection
            connection.query(sql, params, function(error, results, fields) {
                // When done with the connection, release it.
                connection.release();

                // Handle error after the release.
                if (error) throw error;
                resolve(results);
                // Don't use the connection here, it has been returned to the pool.
            });
        });
    })


    // const [results, ] = await connection.query(sql, params);
    // return data;
}

module.exports = {
    query
}