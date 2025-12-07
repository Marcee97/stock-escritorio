import express from "express";
import { pool } from "./db.js";

const app = express();



app.get("/", async(req, res) => {
    const [rows] = await pool.query("SELECT * FROM registro")

   return res.send(rows)
})

app.listen(3000, () => {
    console.log("server escuchando en el puerto 3000")
})