const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database("./database.db");

// Création de la table
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS reservations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nom TEXT,
            telephone TEXT,
            email TEXT,
            date_event TEXT,
            heure TEXT,
            lieu TEXT,
            service TEXT,
            duree TEXT,
            diffusion TEXT,
            ville TEXT,
            precision TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
});

// API ajouter réservation
app.post("/reservation", (req, res) => {

    const {
        nom,
        telephone,
        email,
        date_event,
        heure,
        lieu,
        service,
        duree,
        diffusion,
        ville,
        precision
    } = req.body;

    db.run(
        `
        INSERT INTO reservations
        (
            nom,
            telephone,
            email,
            date_event,
            heure,
            lieu,
            service,
            duree,
            diffusion,
            ville,
            precision
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
            nom,
            telephone,
            email,
            date_event,
            heure,
            lieu,
            service,
            duree,
            diffusion,
            ville,
            precision
        ],
        function(err) {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                id: this.lastID
            });
        }
    );
});

// Voir toutes les réservations
app.get("/reservations", (req, res) => {

    db.all(
        "SELECT * FROM reservations ORDER BY id DESC",
        [],
        (err, rows) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(rows);
        }
    );
});

app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});