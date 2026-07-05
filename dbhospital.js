const mysql = require('mysql2'); // or 'mysql2'

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'hospital2'
});

// Connect once
connection.connect((err) => {
    if (err) throw err;
    console.log("Connected to MySQL successfully!");

    // Run all your queries inside this single connection block
    connection.query("SELECT * FROM patient", (err, result) => {
        if (err) throw err;
        console.log("Patients:", result);
    });

    connection.query("SELECT * FROM doctor", (err, result) => {
        if (err) throw err;
        console.log("Doctors:", result);
    });

    connection.query("SELECT * FROM staff", (err, result) => {
        if (err) throw err;
        console.log("Staff:", result);
        
        // Close the connection when you are completely finished
        connection.end();
    });
});