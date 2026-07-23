const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "AALamb8788@",
    database: "testdb"
});

db.connect(err => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});

// API
app.post("/save", (req, res) => {
    console.log(req.body); 
    const { name, salary, password } = req.body;

    const sql = "INSERT INTO users (name, salary, password) VALUES (?, ?, ?)";

    db.query(sql, [name, salary, password], (err, result) => {
        if (err) {
            console.log(err);
            res.send("Error");
        } else {
            res.send("Data Saved Successfully");
        }
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});